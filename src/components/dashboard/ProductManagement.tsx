
"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Eye,
  Loader2,
  Package,
  RefreshCw,
  Search,
  Trash2,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

import { apiFetch, ApiError } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";

type ProductStatus = "ACTIVE" | "INACTIVE";

interface Product {
  id: string;
  name: string;
  price: number | string;
  stock: number;
  status: ProductStatus;
  imageUrl?: string | null;
  category?: {
    id: string;
    name: string;
  } | null;
  seller?: {
    id: string;
    name: string;
    shopName?: string | null;
  } | null;
  createdAt?: string;
}

interface ProductResponse {
  products: Product[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface ProductManagementProps {
  role: "ADMIN" | "SELLER";
}

function formatMoney(amount: number | string) {
  return `৳${Number(amount).toLocaleString("en-BD")}`;
}

function formatDate(date?: string) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export default function ProductManagement({
  role,
}: ProductManagementProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Fetch products whenever the role or refresh key changes.
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const session = readStoredSession();

        if (!session?.accessToken) {
          throw new Error("Your session has expired. Please log in again.");
        }

        // Sellers use a protected endpoint that filters by authenticated user ID.
        // Admins use their separate endpoint to see all products.
        const endpoint =
          role === "ADMIN"
            ? "/admin/products"
            : "/products/my-products";

        const result = await apiFetch<ProductResponse | Product[]>(
          endpoint,
          {
            token: session.accessToken,
          },
        );

        // Support both paginated and plain-array API responses.
        const productList = Array.isArray(result)
          ? result
          : result.products ?? [];

        if (isMounted) {
          setProducts(productList);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadProducts();

    return () => {
      isMounted = false;
    };
  }, [role, refreshKey]);

  // Search and status filtering are applied to the loaded products.
  const filteredProducts = products.filter((product) => {
    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm) ||
      product.category?.name?.toLowerCase().includes(searchTerm);

    const matchesStatus =
      statusFilter === "ALL" || product.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Change product status. Only admins can use this action.
  async function handleStatusChange(product: Product) {
    if (role !== "ADMIN") return;

    const nextStatus: ProductStatus =
      product.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

    const confirmed = window.confirm(
      `Are you sure you want to mark "${product.name}" as ${nextStatus.toLowerCase()}?`,
    );

    if (!confirmed) return;

    setActionLoading(product.id);
    setError("");

    try {
      const session = readStoredSession();

      if (!session?.accessToken) {
        throw new Error("Your session has expired. Please log in again.");
      }

      await apiFetch(`/admin/products/${product.id}/status`, {
        method: "PATCH",
        token: session.accessToken,
        body: JSON.stringify({
          status: nextStatus,
        }),
      });

      setProducts((currentProducts) =>
        currentProducts.map((item) =>
          item.id === product.id
            ? { ...item, status: nextStatus }
            : item,
        ),
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(null);
    }
  }

  // Sellers can delete only their own products.
  async function handleDelete(product: Product) {
    if (role !== "SELLER") return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`,
    );

    if (!confirmed) return;

    setActionLoading(product.id);
    setError("");

    try {
      const session = readStoredSession();

      if (!session?.accessToken) {
        throw new Error("Your session has expired. Please log in again.");
      }

      await apiFetch(`/products/${product.id}`, {
        method: "DELETE",
        token: session.accessToken,
      });

      setProducts((currentProducts) =>
        currentProducts.filter((item) => item.id !== product.id),
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(null);
    }
  }

  const activeCount = products.filter(
    (product) => product.status === "ACTIVE",
  ).length;

  const inactiveCount = products.filter(
    (product) => product.status === "INACTIVE",
  ).length;

  const lowStockCount = products.filter(
    (product) => product.stock <= 5,
  ).length;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {role === "ADMIN" ? "Product Management" : "My Products"}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {role === "ADMIN"
            ? "Manage and monitor products across KaruKotha."
            : "Manage the products you have added to KaruKotha."}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Total Products"
          value={products.length}
          icon={<Package className="h-5 w-5" />}
        />

        <SummaryCard
          title="Active Products"
          value={activeCount}
          icon={<ToggleRight className="h-5 w-5" />}
        />

        <SummaryCard
          title="Inactive Products"
          value={inactiveCount}
          icon={<ToggleLeft className="h-5 w-5" />}
        />

        <SummaryCard
          title="Low Stock"
          value={lowStockCount}
          icon={<AlertCircle className="h-5 w-5" />}
        />
      </div>

      {/* Product list */}
      <section className="rounded-xl border bg-card">
        <div className="flex flex-col gap-4 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">All Products</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products or categories..."
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>

        {/* Error state */}
        {error && (
          <div className="mx-4 mb-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 className="h-7 w-7 animate-spin" />
            <p className="text-sm">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty state */
          <div className="flex min-h-56 flex-col items-center justify-center px-4 text-center">
            <div className="mb-3 rounded-full bg-muted p-4">
              <Package className="h-7 w-7 text-muted-foreground" />
            </div>

            <h3 className="font-semibold">
              {products.length === 0
                ? "No products found"
                : "No matching products"}
            </h3>

            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              {products.length === 0
                ? role === "SELLER"
                  ? "You have not added any products yet."
                  : "There are no products available."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          /* Product table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  {role === "ADMIN" && (
                    <th className="px-4 py-3 font-medium">Seller</th>
                  )}
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="transition hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-11 w-11 rounded-lg border object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-muted">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}

                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Added {formatDate(product.createdAt)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {role === "ADMIN" && (
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">
                            {product.seller?.shopName ||
                              product.seller?.name ||
                              "Unknown seller"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {product.seller?.name || ""}
                          </p>
                        </div>
                      </td>
                    )}

                    <td className="px-4 py-3 text-muted-foreground">
                      {product.category?.name || "Uncategorized"}
                    </td>

                    <td className="px-4 py-3 font-medium">
                      {formatMoney(product.price)}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={
                          product.stock <= 5
                            ? "font-medium text-destructive"
                            : "text-foreground"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          product.status === "ACTIVE"
                            ? "bg-green-500/10 text-green-700 dark:text-green-400"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          title="View product"
                          onClick={() =>
                            window.open(
                              `/products/${product.id}`,
                              "_blank",
                              "noopener,noreferrer",
                            )
                          }
                          className="rounded-lg border p-2 transition hover:bg-muted"
                        >
                          <Eye className="h-4 w-4" />
                        </button>

                        {role === "ADMIN" && (
                          <button
                            type="button"
                            title={
                              product.status === "ACTIVE"
                                ? "Deactivate product"
                                : "Activate product"
                            }
                            disabled={actionLoading === product.id}
                            onClick={() => void handleStatusChange(product)}
                            className="rounded-lg border p-2 transition hover:bg-muted disabled:opacity-50"
                          >
                            {actionLoading === product.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : product.status === "ACTIVE" ? (
                              <ToggleRight className="h-4 w-4" />
                            ) : (
                              <ToggleLeft className="h-4 w-4" />
                            )}
                          </button>
                        )}

                        {role === "SELLER" && (
                          <button
                            type="button"
                            title="Delete product"
                            disabled={actionLoading === product.id}
                            onClick={() => void handleDelete(product)}
                            className="rounded-lg border p-2 text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
                          >
                            {actionLoading === product.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

// Small reusable summary card.
function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <span className="text-muted-foreground">{icon}</span>
      </div>

      <p className="mt-3 text-2xl font-bold tabular-nums">{value}</p>
    </div>
  );
}
