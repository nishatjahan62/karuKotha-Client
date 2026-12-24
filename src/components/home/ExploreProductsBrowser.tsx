"use client";

import { AlertCircle, PackageSearch, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  ExploreProductCard,
  ExploreProductCardSkeleton,
} from "@/components/home/ExploreProductCard";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { Category, ProductDetails } from "@/types/catalog";

interface ExploreProductsBrowserProps {
  readonly categories: readonly Category[];
  readonly initialCategoryId: string;
  readonly initialProducts?: readonly ProductDetails[];
}

type ProductsStatus = "loading" | "ready" | "error";

const PRODUCT_LIMIT = 4;

function ProductGridSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading category products</span>
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
      >
        {Array.from({ length: PRODUCT_LIMIT }, (_, index) => (
          <ExploreProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

function ProductsErrorPanel({ onRetry }: { readonly onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-2xl border border-terracotta/20 bg-cream-light px-6 py-12 text-center shadow-soft"
    >
      <span className="flex size-12 items-center justify-center rounded-full border border-terracotta/20 bg-terracotta/5 text-terracotta">
        <AlertCircle
          aria-hidden="true"
          className="size-5"
          strokeWidth={1.75}
        />
      </span>
      <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
        Couldn&apos;t load products
      </h3>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        Something went wrong while fetching products for this category. Please
        try again.
      </p>
      <Button
        type="button"
        onClick={onRetry}
        className="mt-6 h-11 gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <RefreshCw
          aria-hidden="true"
          className="size-4"
          strokeWidth={1.75}
        />
        Try again
      </Button>
    </div>
  );
}

function ProductsEmptyPanel({
  categoryLabel,
}: {
  readonly categoryLabel: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border/80 bg-cream-light px-6 py-12 text-center shadow-soft">
      <span className="flex size-12 items-center justify-center rounded-full border border-border bg-cream-dark/60 text-muted-foreground">
        <PackageSearch
          aria-hidden="true"
          className="size-5"
          strokeWidth={1.75}
        />
      </span>
      <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
        No {categoryLabel} products yet
      </h3>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        Our makers are preparing new pieces for this category. Explore all
        products in the meantime.
      </p>
    </div>
  );
}

export function ExploreProductsBrowser({
  categories,
  initialCategoryId,
  initialProducts,
}: ExploreProductsBrowserProps) {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState(initialCategoryId);
  const [products, setProducts] = useState<readonly ProductDetails[]>(
    initialProducts ?? [],
  );
  const [status, setStatus] = useState<ProductsStatus>(
    initialProducts !== undefined ? "ready" : "loading",
  );
  const [reloadToken, setReloadToken] = useState(0);
  const completedRequestRef = useRef<string | null>(
    initialProducts !== undefined ? `${initialCategoryId}:0` : null,
  );

  useEffect(() => {
    const signature = `${selectedCategoryId}:${reloadToken}`;
    if (completedRequestRef.current === signature) return;

    let cancelled = false;
    setStatus("loading");

    getProducts({
      categoryId: selectedCategoryId,
      page: 1,
      limit: PRODUCT_LIMIT,
      sort: "newest",
    })
      .then((result) => {
        if (cancelled) return;
        completedRequestRef.current = signature;
        setProducts(result.products.slice(0, PRODUCT_LIMIT));
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategoryId, reloadToken]);

  const selectedCategory =
    categories.find((category) => category.id === selectedCategoryId) ??
    categories[0];

  const handleSelectCategory = (categoryId: string) => {
    if (categoryId === selectedCategoryId) return;
    setStatus("loading");
    setSelectedCategoryId(categoryId);
  };

  const handleRetry = () => {
    setStatus("loading");
    setReloadToken((token) => token + 1);
  };

  return (
    <div>
      <div
        role="group"
        aria-label="Browse products by category"
        className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
      >
        {categories.map((category) => {
          const isActive = category.id === selectedCategoryId;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectCategory(category.id)}
              className={cn(
                "inline-flex h-11 items-center justify-center rounded-full border px-5 text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                isActive
                  ? "border-transparent bg-terracotta text-primary-foreground shadow-soft hover:bg-terracotta-dark"
                  : "border-border/80 bg-cream-light/70 text-charcoal/75 shadow-soft hover:-translate-y-0.5 hover:border-terracotta/35 hover:bg-cream-dark/60 hover:text-terracotta",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        className="mt-8 sm:mt-10"
        aria-busy={status === "loading"}
        aria-live="polite"
      >
        {status === "loading" ? (
          <ProductGridSkeleton />
        ) : status === "error" ? (
          <ProductsErrorPanel onRetry={handleRetry} />
        ) : products.length === 0 ? (
          <ProductsEmptyPanel
            categoryLabel={selectedCategory?.label ?? "selected"}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {products.map((details) => (
              <ExploreProductCard
                key={details.product.id}
                {...details}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
