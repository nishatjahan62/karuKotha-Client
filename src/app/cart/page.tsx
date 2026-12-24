
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

const formatPrice = (amount: number) =>
  `৳${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function CartPage() {
  const {
    cart,
    itemsCount,
    subtotal,
    loading,
    error,
    updateItem,
    removeItem,
    clearItems,
  } = useCart();

  const [busyItem, setBusyItem] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  async function handleQuantityChange(
    itemId: string,
    quantity: number,
  ) {
    setBusyItem(itemId);
    setActionError(null);

    try {
      await updateItem(itemId, quantity);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Unable to update quantity.",
      );
    } finally {
      setBusyItem(null);
    }
  }

  async function handleRemove(itemId: string) {
    setBusyItem(itemId);
    setActionError(null);

    try {
      await removeItem(itemId);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Unable to remove this item.",
      );
    } finally {
      setBusyItem(null);
    }
  }

  async function handleClearCart() {
    setClearing(true);
    setActionError(null);

    try {
      await clearItems();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Unable to clear your cart.",
      );
    } finally {
      setClearing(false);
    }
  }

  if (loading && !cart) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-center text-sm text-muted-foreground">
          Loading your cart...
        </p>
      </main>
    );
  }

  if (!cart && error) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md text-center">
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[65vh] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <ShoppingBag className="size-9 text-terracotta" />
        </div>

        <h1 className="mt-6 font-serif text-3xl font-semibold text-charcoal">
          Your cart is empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Discover handmade crafts and find something special for your home.
        </p>

        <Link
          href="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-terracotta-dark"
        >
          <ArrowLeft className="size-4" />
          Explore products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-terracotta"
          >
            <ArrowLeft className="size-4" />
            Continue shopping
          </Link>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Your selection
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Shopping Cart
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {itemsCount} {itemsCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>

            <button
              type="button"
              onClick={handleClearCart}
              disabled={clearing || busyItem !== null}
              className="inline-flex items-center gap-2 text-sm font-medium text-destructive transition-opacity hover:opacity-75 disabled:opacity-50"
            >
              <Trash2 className="size-4" />
              {clearing ? "Clearing..." : "Clear cart"}
            </button>
          </div>
        </div>

        {(actionError || error) && (
          <p
            role="alert"
            className="mb-5 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {actionError || error}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <section className="space-y-4">
            {cart.items.map((item) => {
              const isBusy = busyItem === item.id;
              const price = Number(item.product.price);
              const unavailable =
                item.product.status !== "ACTIVE" || item.product.stock < 1;

              return (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/products/${item.product.id}`}
                    className="size-28 shrink-0 overflow-hidden rounded-xl bg-secondary"
                  >
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center">
                        <ShoppingBag className="size-8 text-muted-foreground" />
                      </div>
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.product.id}`}
                      className="font-semibold text-charcoal transition-colors hover:text-terracotta"
                    >
                      {item.product.name}
                    </Link>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatPrice(price)} each
                    </p>

                    {unavailable && (
                      <p className="mt-2 text-xs text-destructive">
                        This product is currently unavailable.
                      </p>
                    )}

                    {!unavailable && item.quantity > item.product.stock && (
                      <p className="mt-2 text-xs text-destructive">
                        Only {item.product.stock} available. Update quantity.
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          disabled={isBusy || item.quantity <= 1}
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="flex size-9 items-center justify-center rounded-l-full transition-colors hover:bg-secondary disabled:opacity-40"
                        >
                          <Minus className="size-3.5" />
                        </button>

                        <span className="min-w-9 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={
                            isBusy ||
                            unavailable ||
                            item.quantity >= item.product.stock
                          }
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="flex size-9 items-center justify-center rounded-r-full transition-colors hover:bg-secondary disabled:opacity-40"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={isBusy || clearing}
                        onClick={() => handleRemove(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive transition-opacity hover:opacity-70 disabled:opacity-40"
                      >
                        <Trash2 className="size-3.5" />
                        {isBusy ? "Updating..." : "Remove"}
                      </button>
                    </div>
                  </div>

                  <p className="shrink-0 text-right font-semibold tabular-nums text-charcoal">
                    {formatPrice(price * item.quantity)}
                  </p>
                </article>
              );
            })}
          </section>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4 text-muted-foreground">
                <span>Subtotal ({itemsCount} items)</span>
                <span className="font-medium tabular-nums text-charcoal">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-muted-foreground">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between gap-4 text-base font-semibold text-charcoal">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Delivery charges and final order total will be calculated during
              checkout.
            </p>

            <button
              type="button"
              disabled
              className="mt-6 flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground opacity-60"
            >
              Checkout — Coming Next
            </button>

            <Link
              href="/products"
              className="mt-4 flex justify-center text-sm font-medium text-terracotta hover:underline"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
