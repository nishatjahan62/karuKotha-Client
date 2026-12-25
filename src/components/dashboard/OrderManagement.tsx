
"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShoppingCart, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";
import type { UserRole } from "@/types/auth";

type DashboardRole = Extract<UserRole, "ADMIN" | "SELLER" | "CUSTOMER">;

interface Order {
  id: string;
  status: string;
  totalAmount: number | string;
  createdAt: string;
  customer?: {
    name: string;
    email?: string;
  };
  items?: Array<{
    id?: string;
    quantity: number;
    unitPrice?: number | string;
    product?: {
      name: string;
    };
  }>;
  payment?: {
    status: string;
  };
}

interface OrderManagementProps {
  role: DashboardRole;
}

function getOrders(payload: unknown): Order[] {
  if (Array.isArray(payload)) return payload as Order[];

  if (payload && typeof payload === "object") {
    const data = payload as Record<string, unknown>;

    if (Array.isArray(data.orders)) return data.orders as Order[];
    if (Array.isArray(data.items)) return data.items as Order[];
  }

  return [];
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function OrderManagement({
  role,
}: OrderManagementProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = readStoredSession()?.accessToken;

      if (!token) throw new Error("Your session has expired.");

      const endpoint =
        role === "ADMIN"
          ? "/admin/orders"
          : role === "SELLER"
            ? "/orders/seller-orders"
            : "/orders/my-orders";

      const result = await apiFetch<unknown>(endpoint, { token });
      setOrders(getOrders(result));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load orders.",
      );
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadOrders();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadOrders, refreshKey]);

  async function openOrder(order: Order) {
    try {
      const token = readStoredSession()?.accessToken;

      if (!token) throw new Error("Your session has expired.");

      const endpoint =
        role === "ADMIN"
          ? `/admin/orders/${order.id}`
          : `/orders/${order.id}`;

      const result = await apiFetch<Order>(endpoint, { token });
      setSelectedOrder(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load order details.",
      );
    }
  }

  async function updateSellerOrder(order: Order) {
    const nextStatus =
      order.status === "PAID"
        ? "SHIPPED"
        : order.status === "SHIPPED"
          ? "DELIVERED"
          : null;

    if (!nextStatus) return;

    setActionId(order.id);
    setError("");

    try {
      const token = readStoredSession()?.accessToken;

      await apiFetch(`/orders/${order.id}/status`, {
        method: "PATCH",
        token,
        body: JSON.stringify({ status: nextStatus }),
      });

      setOrders((current) =>
        current.map((item) =>
          item.id === order.id
            ? { ...item, status: nextStatus }
            : item,
        ),
      );

      setSelectedOrder((current) =>
        current?.id === order.id
          ? { ...current, status: nextStatus }
          : current,
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update order.",
      );
    } finally {
      setActionId(null);
    }
  }

  async function cancelCustomerOrder(order: Order) {
    if (order.status !== "PENDING") return;

    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    setActionId(order.id);
    setError("");

    try {
      const token = readStoredSession()?.accessToken;

      await apiFetch(`/orders/${order.id}/cancel`, {
        method: "PATCH",
        token,
      });

      setOrders((current) =>
        current.map((item) =>
          item.id === order.id
            ? { ...item, status: "CANCELLED" }
            : item,
        ),
      );

      setSelectedOrder((current) =>
        current?.id === order.id
          ? { ...current, status: "CANCELLED" }
          : current,
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not cancel order.",
      );
    } finally {
      setActionId(null);
    }
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer?.name?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statuses = Array.from(new Set(orders.map((order) => order.status)));

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">
          {role === "ADMIN"
            ? "Order Management"
            : role === "SELLER"
              ? "Customer Orders"
              : "My Orders"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {role === "ADMIN"
            ? "Monitor marketplace orders."
            : role === "SELLER"
              ? "Review and process orders containing your products."
              : "Track your purchases and order status."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_200px_auto]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by order ID or customer..."
          className="h-11 rounded-lg border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="h-11 rounded-lg border bg-background px-3 text-sm"
        >
          <option value="ALL">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setRefreshKey((value) => value + 1)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium hover:bg-muted"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-xl border bg-background">
        {loading ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            Loading orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-10 text-center">
            <ShoppingCart className="h-9 w-9 text-muted-foreground" />
            <p className="font-medium">No orders found</p>
            <p className="text-sm text-muted-foreground">
              Orders will appear here when available.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-muted/60 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  {role !== "CUSTOMER" && (
                    <th className="px-4 py-3 font-medium">Customer</th>
                  )}
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30">
                    <td className="px-4 py-4 font-medium">
                      #{order.id.slice(-8)}
                    </td>
                    {role !== "CUSTOMER" && (
                      <td className="px-4 py-4">
                        {order.customer?.name ?? "—"}
                      </td>
                    )}
                    <td className="px-4 py-4 text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      ৳{Number(order.totalAmount).toLocaleString("en-BD")}
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => void openOrder(order)}
                          className="rounded-lg border px-3 py-2 text-xs font-medium hover:bg-muted"
                        >
                          Details
                        </button>

                        {role === "SELLER" &&
                          ["PAID", "SHIPPED"].includes(order.status) && (
                            <button
                              type="button"
                              disabled={actionId === order.id}
                              onClick={() => void updateSellerOrder(order)}
                              className="rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground disabled:opacity-50"
                            >
                              {actionId === order.id
                                ? "Saving..."
                                : order.status === "PAID"
                                  ? "Ship"
                                  : "Deliver"}
                            </button>
                          )}

                        {role === "CUSTOMER" &&
                          order.status === "PENDING" && (
                            <button
                              type="button"
                              disabled={actionId === order.id}
                              onClick={() => void cancelCustomerOrder(order)}
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 disabled:opacity-50"
                            >
                              Cancel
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
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filteredOrders.length} of {orders.length} orders
      </p>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl bg-background p-5 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Order Details</h2>
                <p className="text-sm text-muted-foreground">
                  #{selectedOrder.id}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close order details"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Status</span>
                <strong>{selectedOrder.status}</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Date</span>
                <strong>{formatDate(selectedOrder.createdAt)}</strong>
              </div>
              {selectedOrder.customer && (
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Customer</span>
                  <strong>{selectedOrder.customer.name}</strong>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Total</span>
                <strong>
                  ৳{Number(selectedOrder.totalAmount).toLocaleString("en-BD")}
                </strong>
              </div>
            </div>

            <div className="mt-5 border-t pt-4">
              <h3 className="mb-3 font-semibold">Items</h3>
              {selectedOrder.items?.length ? (
                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={item.id ?? index}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <span>
                        {item.product?.name ?? "Product"} × {item.quantity}
                      </span>
                      <span>
                        ৳
                        {(
                          Number(item.unitPrice ?? 0) * item.quantity
                        ).toLocaleString("en-BD")}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No item details available.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
