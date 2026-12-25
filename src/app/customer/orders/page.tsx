"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, RefreshCw, AlertCircle, ArrowRight } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { apiFetch } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";

interface Order {
  id: string;
  status: string;
  totalAmount: number | string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    unitPrice: number | string;
    product: {
      name: string;
      imageUrl?: string | null;
    };
  }[];
}

function CustomerOrdersContent() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchOrders() {
    setLoading(true);
    setError("");

    try {
      const session = readStoredSession();

      if (!session?.accessToken) {
        throw new Error("Please log in again.");
      }

      const response = await apiFetch<Order[] | { orders: Order[] }>(
        "/orders/my-orders",
        { token: session.accessToken }
      );

      setOrders(Array.isArray(response) ? response : response.orders ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load orders."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchOrders();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Track and manage your purchases.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <RefreshCw className="animate-spin" />
          </div>
        ) : error ? (
          <div className="rounded-xl border p-6 text-center">
            <AlertCircle className="mx-auto mb-3 text-destructive" />
            <p>{error}</p>
            <button
              onClick={() => void fetchOrders()}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
            >
              Try again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-xl border p-10 text-center">
            <Package className="mx-auto mb-3 size-10 text-muted-foreground" />
            <h2 className="font-semibold">No orders yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your purchases will appear here.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
            >
              Explore products <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <article key={order.id} className="rounded-xl border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <div>
                    <p className="font-semibold">
                      Order #{order.id.slice(-8)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-3 py-4">
                  {order.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-medium">
                          {item.product?.name ?? "Product"}
                        </p>
                        <p className="text-muted-foreground">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium">
                        ৳{(
                          Number(item.unitPrice) * item.quantity
                        ).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between border-t pt-4 font-semibold">
                  <span>Total</span>
                  <span>৳{Number(order.totalAmount).toLocaleString()}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CustomerOrdersPage() {
  return (
    <ProtectedRoute allowedRoles={["CUSTOMER"]}>
      <CustomerOrdersContent />
    </ProtectedRoute>
  );
}