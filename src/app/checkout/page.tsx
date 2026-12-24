"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CreditCard, LockKeyhole } from "lucide-react";

import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { readStoredSession } from "@/lib/auth-storage";
import {
  createOrder,
  createCheckoutSession,
} from "@/lib/checkout-api";

const formatPrice = (amount: number) =>
  `৳${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function CheckoutPage() {
  const { user, status } = useAuth();
  const { cart, subtotal, loading } = useCart();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = cart?.items ?? [];

  const sellerIds = new Set(
    items.map((item) => item.product.sellerId),
  );

  const hasMultipleSellers = sellerIds.size > 1;

  const unavailableItems = items.filter(
    (item) =>
      item.product.status !== "ACTIVE" ||
      item.product.stock < item.quantity,
  );

  async function handlePayment() {
    setError(null);

    if (status !== "authenticated" || !user) {
      setError("Please sign in before checkout.");
      return;
    }

    if (user.role !== "CUSTOMER") {
      setError("Only customers can place orders.");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (hasMultipleSellers) {
      setError(
        "Please keep products from one seller in your cart. Separate orders are required for different sellers.",
      );
      return;
    }

    if (unavailableItems.length > 0) {
      setError(
        "Some products are unavailable or have insufficient stock. Please update your cart.",
      );
      return;
    }

    const session = readStoredSession();

    if (!session || session.user.id !== user.id) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    setProcessing(true);

    try {
      // Create a pending order from the current cart.
      const order = await createOrder(session.accessToken, {
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });

      // Request a Stripe Checkout Session for this order.
      const checkout = await createCheckoutSession(
        session.accessToken,
        order.id,
      );

      // Redirect the customer to Stripe Checkout.
      window.location.assign(checkout.checkoutUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to start checkout. Please try again.",
      );
      setProcessing(false);
    }
  }

  if (status === "loading" || loading) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          Loading checkout...
        </p>
      </main>
    );
  }

  if (status !== "authenticated") {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-3xl font-semibold text-charcoal">
          Sign in required
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          Please sign in to continue with your checkout.
        </p>

        <Link
          href="/login"
          className="mt-6 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground"
        >
          Sign in
        </Link>
      </main>
    );
  }

  if (!cart || items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-3xl font-semibold text-charcoal">
          Your cart is empty
        </h1>

        <Link
          href="/products"
          className="mt-6 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground"
        >
          Explore products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-terracotta"
        >
          <ArrowLeft className="size-4" />
          Back to cart
        </Link>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Almost there
          </p>

          <h1 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Review your order before continuing to secure payment.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <section className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-serif text-xl font-semibold text-charcoal">
                Order Items
              </h2>

              <div className="mt-5 space-y-5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4"
                  >
                    <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      {item.product.imageUrl ? (
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="size-full object-cover"
                        />
                      ) : null}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-charcoal">
                        {item.product.name}
                      </h3>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-charcoal">
                        {formatPrice(
                          Number(item.product.price) * item.quantity,
                        )}
                      </p>

                      {item.product.status !== "ACTIVE" ||
                      item.product.stock < item.quantity ? (
                        <p className="mt-1 text-xs text-destructive">
                          Product unavailable or insufficient stock.
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <LockKeyhole className="size-5 text-terracotta" />

                <h2 className="font-serif text-xl font-semibold text-charcoal">
                  Secure Payment
                </h2>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                You will be redirected to Stripe Checkout to complete your
                payment securely. Your order will be confirmed after the
                payment is verified by our server.
              </p>
            </div>
          </section>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4 text-muted-foreground">
                <span>Items ({items.length})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between gap-4 text-muted-foreground">
                <span>Delivery</span>
                <span>Not included</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between gap-4 text-base font-semibold text-charcoal">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Delivery charges are not currently included in the backend
              order calculation.
            </p>

            {hasMultipleSellers && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
              >
                Your cart contains products from multiple sellers. Please
                place separate orders.
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
              >
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={handlePayment}
              disabled={
                processing ||
                hasMultipleSellers ||
                unavailableItems.length > 0
              }
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CreditCard className="size-4" />
              {processing ? "Preparing payment..." : "Continue to Payment"}
            </button>

            <Link
              href="/cart"
              className="mt-4 flex justify-center text-sm font-medium text-terracotta hover:underline"
            >
              Edit cart
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}