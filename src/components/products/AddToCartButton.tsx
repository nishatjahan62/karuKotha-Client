
"use client";

import { Check, Loader2, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  readonly productId: string;
  readonly quantity?: number;
  readonly className?: string;
}

export function AddToCartButton({
  productId,
  quantity = 1,
  className,
}: AddToCartButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { user, status } = useAuth();
  const { addItem } = useCart();

  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!added) return;

    const timeout = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [added]);

  async function handleAddToCart() {
    setError(null);

    if (status === "loading") return;

    if (status !== "authenticated") {
      const currentPath = `${pathname}${
        searchParams.toString() ? `?${searchParams.toString()}` : ""
      }`;

      router.push(`/register?next=${encodeURIComponent(currentPath)}`);
      return;
    }

    if (user?.role !== "CUSTOMER") {
      setError("Only customer accounts can add products to the cart.");
      return;
    }

    setLoading(true);

    try {
      await addItem(productId, quantity);
      setAdded(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to add this product.",
      );
    } finally {
      setLoading(false);
    }
  }

  const label = loading
    ? "Adding..."
    : added
      ? quantity > 1
        ? `Added ${quantity} to Cart`
        : "Added to Cart"
      : "Add to Cart";

  return (
    <div className="space-y-2">
      <Button
        type="button"
        disabled={loading || status === "loading"}
        onClick={handleAddToCart}
        className={cn(
          "h-11 gap-2 rounded-full px-5 text-sm font-semibold shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          added
            ? "bg-forest text-primary-foreground hover:bg-forest-dark"
            : "bg-primary text-primary-foreground hover:bg-terracotta-dark",
          className,
        )}
      >
        {loading ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : added ? (
          <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
        ) : (
          <ShoppingBag
            aria-hidden="true"
            className="size-4"
            strokeWidth={1.9}
          />
        )}
        <span aria-live="polite">{label}</span>
      </Button>

      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
