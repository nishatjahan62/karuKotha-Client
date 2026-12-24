import { ArrowUpRight, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { ProductDetails } from "@/types/catalog";

const cardImageSizes =
  "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

export function ExploreProductCard({
  product,
  category,
  seller,
}: ProductDetails) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/35 hover:shadow-raised">
      <Link
        href={`/products/${product.id}`}
        className="flex flex-1 flex-col rounded-t-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.imageAlt}
              fill
              sizes={cardImageSizes}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center text-sm text-muted-foreground"
              role="img"
              aria-label="Product image unavailable"
            >
              Image unavailable
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <Badge
            variant="outline"
            className="absolute top-3 left-3 h-6 rounded-full border-border/70 bg-cream-light/95 px-2.5 text-[0.6875rem] font-medium tracking-wide text-charcoal shadow-soft backdrop-blur-sm"
          >
            {category.label}
          </Badge>
        </div>

        <div className="flex flex-1 flex-col px-4 pt-4 sm:px-5 sm:pt-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.01em] text-charcoal transition-colors duration-200 group-hover:text-terracotta sm:text-xl">
              {product.name}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-terracotta/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
              strokeWidth={1.75}
            />
          </div>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {product.shortDescription}
          </p>

          <div className="mt-auto flex flex-col gap-2 pt-4">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <UserRound
                aria-hidden="true"
                className="size-3.5 text-terracotta/70"
                strokeWidth={1.75}
              />
              By{" "}
              <span className="font-medium text-charcoal/80">{seller.name}</span>
            </p>
            <p className="font-display text-2xl font-semibold tracking-[-0.01em] text-charcoal">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>
      </Link>

      <div className="flex flex-col gap-2 px-4 pt-3 pb-4 sm:px-5 sm:pb-5">
        <AddToCartButton productId={product.id} className="w-full" />
        <Button
          asChild
          variant="outline"
          className="h-11 w-full gap-2 rounded-full border-terracotta/30 bg-cream-light px-5 text-sm font-semibold text-terracotta shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:bg-cream-dark/50 hover:text-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Link href={`/products/${product.id}`}>
            View Details
            <ArrowUpRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.75}
            />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export function ExploreProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft">
      <div className="aspect-[4/3] animate-pulse bg-cream-dark" />
      <div className="space-y-3 px-4 pt-4 sm:px-5 sm:pt-5">
        <div className="h-5 w-4/5 animate-pulse rounded-full bg-cream-dark" />
        <div className="h-4 w-full animate-pulse rounded-full bg-cream-dark" />
        <div className="h-4 w-2/3 animate-pulse rounded-full bg-cream-dark" />
        <div className="mt-4 h-7 w-28 animate-pulse rounded-full bg-cream-dark" />
      </div>
      <div className="space-y-2 px-4 pt-3 pb-4 sm:px-5 sm:pb-5">
        <div className="h-11 w-full animate-pulse rounded-full bg-cream-dark" />
        <div className="h-11 w-full animate-pulse rounded-full bg-cream-dark" />
      </div>
    </div>
  );
}
