"use client";

import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { Button } from "@/components/ui/button";

interface ProductPurchasePanelProps {
  readonly productId: string;
  readonly stock: number;
}

export function ProductPurchasePanel({
  productId,
  stock,
}: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);
  const maxQuantity = Math.max(1, Math.min(stock, 10));

  const updateQuantity = (delta: number) => {
    setQuantity((current) =>
      Math.min(maxQuantity, Math.max(1, current + delta)),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div
          role="group"
          aria-label="Choose quantity"
          className="inline-flex h-12 items-center rounded-full border border-border bg-cream-light p-1 shadow-soft"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Decrease quantity"
            onClick={() => updateQuantity(-1)}
            disabled={quantity <= 1}
            className="size-10 rounded-full text-charcoal hover:bg-cream-dark hover:text-terracotta focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Minus aria-hidden="true" className="size-4" strokeWidth={1.9} />
          </Button>
          <output
            aria-live="polite"
            className="min-w-9 text-center text-sm font-semibold text-charcoal tabular-nums"
          >
            {quantity}
          </output>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Increase quantity"
            onClick={() => updateQuantity(1)}
            disabled={quantity >= maxQuantity}
            className="size-10 rounded-full text-charcoal hover:bg-cream-dark hover:text-terracotta focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={1.9} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Up to {maxQuantity} per order
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <AddToCartButton
          productId={productId}
          quantity={quantity}
          className="h-12 px-6 sm:flex-1"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setNotice(
              "Checkout is coming soon. This is a preview storefront.",
            )
          }
          className="h-12 gap-2 rounded-full border-terracotta/30 bg-cream-light px-6 text-sm font-semibold text-terracotta shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:bg-cream-dark/50 hover:text-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-1"
        >
          Buy Now
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </Button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="min-h-5 text-sm text-muted-foreground"
      >
        {notice}
      </p>
    </div>
  );
}
