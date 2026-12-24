"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleX } from "lucide-react";

export default function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
        <CircleX className="mx-auto h-16 w-16 text-destructive" />

        <h1 className="mt-6 text-2xl font-bold text-foreground">
          Payment Cancelled
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
          Your checkout process was cancelled. No successful payment has been
          confirmed. You can return to your cart and try again.
        </p>

        {orderId && (
          <p className="mt-4 text-xs text-muted-foreground">
            Order ID: {orderId}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/cart"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-terracotta-dark"
          >
            Return to Cart
          </Link>

          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-7 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}