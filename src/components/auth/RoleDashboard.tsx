
"use client";

import {
  AlertCircle,
  ArrowRight,
  Box,
  CheckCircle,
  Clock,
  CreditCard,
  Package,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ElementType } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { apiFetch } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";

import type {
  AdminDashboardData,
  CustomerDashboardData,
  DashboardData,
  DashboardOrder,
  SellerDashboardData,
} from "@/types/dashboard";

// Format currency values.
function formatMoney(value: string | number) {
  return `BDT ${Number(value).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// Format dates for dashboard display.
function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Reusable dashboard statistic card.
function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: ElementType;
}) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          {title}
        </p>

        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon size={19} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold">{value}</h3>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

// Reusable status count card.
function StatusCard({
  title,
  count,
}: {
  title: string;
  count: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <span className="text-sm font-medium">{title}</span>

      <span className="rounded-md bg-muted px-3 py-1 text-sm font-semibold">
        {count}
      </span>
    </div>
  );
}

// Display recent orders.
function RecentOrders({
  orders,
  showCustomer = false,
}: {
  orders: DashboardOrder[];
  showCustomer?: boolean;
}) {
  if (!orders.length) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <ShoppingBag className="mx-auto mb-3 text-muted-foreground" />

        <p className="font-medium">No orders yet</p>

        <p className="mt-1 text-sm text-muted-foreground">
          Recent orders will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="divide-y">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium">
                Order #{order.id.slice(-8)}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {formatDate(order.createdAt)}
              </p>

              {showCustomer && order.customer && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {order.customer.name}
                </p>
              )}

              {/* Items may not be included in every dashboard response. */}
              <p className="mt-1 text-xs text-muted-foreground">
                {order.items?.length ?? 0} product(s)
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="text-sm font-semibold">
                {formatMoney(order.totalAmount)}
              </span>

              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main role-based dashboard.
export default function RoleDashboard() {
  const { user } = useAuth();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch dashboard data according to the authenticated user's role.
  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const session = readStoredSession();

      if (!session) {
        setError("Your session has expired. Please log in again.");
        setLoading(false);
        return;
      }

      const endpoint =
        user.role === "ADMIN"
          ? "/admin/dashboard"
          : user.role === "SELLER"
            ? "/dashboard/seller"
            : "/dashboard/customer";

      try {
        const result = await apiFetch<DashboardData>(endpoint, {
          token: session.accessToken,
        });

        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load dashboard data.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    // Run after the effect setup to avoid synchronous state updates.
    const timer = window.setTimeout(() => {
      void loadDashboard();
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [user]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
        <div className="flex items-center gap-2 text-destructive">
          <AlertCircle size={20} />
          <p className="font-semibold">Dashboard unavailable</p>
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          {error}
        </p>
      </div>
    );
  }

  if (!user || !data) return null;

  // Admin dashboard.
  if (user.role === "ADMIN") {
    const admin = data as AdminDashboardData;

    return (
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Admin overview
          </p>

          <h1 className="mt-1 text-2xl font-bold">
            Welcome, {user.name}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Monitor your marketplace activity and performance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Users"
            value={admin.users.total}
            description="All registered users"
            icon={Users}
          />

          <StatCard
            title="Total Products"
            value={admin.products.total}
            description="All marketplace products"
            icon={Package}
          />

          <StatCard
            title="Total Orders"
            value={admin.orders.total}
            description="All marketplace orders"
            icon={ShoppingCart}
          />

          <StatCard
            title="Total Revenue"
            value={formatMoney(admin.revenue)}
            description="Completed payments"
            icon={TrendingUp}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-semibold">Users by Role</h2>

            <div className="space-y-3">
              {admin.users.byRole.map((item) => (
                <StatusCard
                  key={item.role}
                  title={item.role}
                  count={item.count}
                />
              ))}
            </div>
          </section>

          <section className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-semibold">Products by Status</h2>

            <div className="space-y-3">
              {admin.products.byStatus.map((item) => (
                <StatusCard
                  key={item.status}
                  title={item.status}
                  count={item.count}
                />
              ))}
            </div>
          </section>

          <section className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-semibold">Orders by Status</h2>

            <div className="space-y-3">
              {admin.orders.byStatus.map((item) => (
                <StatusCard
                  key={item.status}
                  title={item.status}
                  count={item.count}
                />
              ))}
            </div>
          </section>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <RecentOrders orders={admin.recentOrders ?? []} showCustomer />
        </section>
      </div>
    );
  }

  // Seller dashboard.
  if (user.role === "SELLER") {
    const seller = data as SellerDashboardData;

    return (
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Seller overview
          </p>

          <h1 className="mt-1 text-2xl font-bold">
            Welcome, {user.name}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Track your products, orders and sales.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="My Products"
            value={seller.products.total}
            description="Your total products"
            icon={Package}
          />

          <StatCard
            title="Active Products"
            value={seller.products.active}
            description="Currently listed products"
            icon={CheckCircle}
          />

          <StatCard
            title="Low Stock"
            value={seller.products.lowStock}
            description="Products with stock ≤ 5"
            icon={Box}
          />

          <StatCard
            title="Completed Sales"
            value={formatMoney(seller.sales)}
            description="Your completed product sales"
            icon={TrendingUp}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            title="Total Orders"
            value={seller.orders.total}
            description="Orders containing your products"
            icon={ShoppingCart}
          />

          <StatCard
            title="Inactive Products"
            value={seller.products.inactive}
            description="Your inactive products"
            icon={Clock}
          />
        </div>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 font-semibold">Order Status</h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seller.orders.byStatus.map((item) => (
              <StatusCard
                key={item.status}
                title={item.status}
                count={item.count}
              />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Orders</h2>

            <Link
              href="/seller/orders"
              className="flex items-center gap-1 text-sm font-medium text-primary"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <RecentOrders
            orders={seller.recentOrders ?? []}
            showCustomer
          />
        </section>
      </div>
    );
  }

  // Customer dashboard.
  const customer = data as CustomerDashboardData;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Customer overview
        </p>

        <h1 className="mt-1 text-2xl font-bold">
          Welcome, {user.name}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Track your orders and purchases.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          title="My Orders"
          value={customer.orders.total}
          description="Your total orders"
          icon={ShoppingBag}
        />

        <StatCard
          title="Total Spending"
          value={formatMoney(customer.spending)}
          description="Completed payments"
          icon={CreditCard}
        />
      </div>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="mb-4 font-semibold">Order Status</h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {customer.orders.byStatus.map((item) => (
            <StatusCard
              key={item.status}
              title={item.status}
              count={item.count}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Orders</h2>

          <Link
            href="/customer/orders"
            className="flex items-center gap-1 text-sm font-medium text-primary"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>

        <RecentOrders orders={customer.recentOrders ?? []} />
      </section>
    </div>
  );
}
