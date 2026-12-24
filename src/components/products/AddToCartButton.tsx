"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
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
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;

    const timeout = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [added]);

  const label = added
    ? quantity > 1
      ? `Added ${quantity} to Cart`
      : "Added to Cart"
    : "Add to Cart";

  return (
    <Button
      type="button"
      data-product-id={productId}
      onClick={() => setAdded(true)}
      className={cn(
        "h-11 gap-2 rounded-full px-5 text-sm font-semibold shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        added
          ? "bg-forest text-primary-foreground hover:bg-forest-dark"
          : "bg-primary text-primary-foreground hover:bg-terracotta-dark",
        className,
      )}
    >
      {added ? (
        <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
      ) : (
        <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.9} />
      )}
      <span aria-live="polite">{label}</span>
    </Button>
  );
}
