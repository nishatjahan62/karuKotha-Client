import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { DeliveryDetails } from "@/components/products/DeliveryDetails";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductPurchasePanel } from "@/components/products/ProductPurchasePanel";
import { SellerCard } from "@/components/products/SellerCard";
import { Badge } from "@/components/ui/badge";
import { DELIVERY_INFORMATION } from "@/data/products";
import { formatPrice, formatStockLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ProductDetails } from "@/types/catalog";

const breadcrumbLinkClass =
  "rounded-sm transition-colors duration-200 hover:text-terracotta focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

export function ProductDetail({
  product,
  category,
  seller,
}: ProductDetails) {
  const isLowStock = product.stock <= 3;
  const specifications = [
    { label: "Material", value: product.specifications.material },
    { label: "Dimensions", value: product.specifications.dimensions },
    { label: "Color", value: product.specifications.color },
  ];

  return (
    <main className="bg-cream pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className={breadcrumbLinkClass}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-muted-foreground/70" />
            </li>
            <li>
              <Link href="/#explore-creations" className={breadcrumbLinkClass}>
                Explore
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-muted-foreground/70" />
            </li>
            <li aria-current="page" className="font-medium text-charcoal">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-10 xl:gap-14">
          <ProductGallery
            productName={product.name}
            images={product.images}
            imageAlt={product.imageAlt}
          />

          <div className="min-w-0">
            <Badge
              variant="outline"
              className="h-7 rounded-full border-terracotta/25 bg-cream-light px-3.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-terracotta uppercase shadow-soft"
            >
              {category.label}
            </Badge>

            <h1 className="mt-4 font-display text-3xl leading-[1.14] font-medium tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.5rem]">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
              <p className="font-display text-3xl font-semibold tracking-[-0.01em] text-terracotta sm:text-[2.125rem]">
                {formatPrice(product.price)}
              </p>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
                  isLowStock
                    ? "border-terracotta/25 bg-terracotta/5 text-terracotta-dark"
                    : "border-forest/20 bg-forest/5 text-forest",
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                {formatStockLabel(product.stock)}
              </span>
            </div>

            <p className="mt-5 text-base leading-7 text-muted-foreground sm:leading-8">
              {product.description}
            </p>

            <div className="mt-7 border-t border-border/70 pt-6">
              <ProductPurchasePanel
                productId={product.id}
                stock={product.stock}
              />
            </div>

            <section aria-labelledby="specifications-heading" className="mt-7">
              <h2
                id="specifications-heading"
                className="font-display text-xl font-semibold text-charcoal"
              >
                Specifications
              </h2>
              <dl className="mt-3 grid gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-soft sm:grid-cols-3 sm:gap-3 sm:p-6">
                {specifications.map((specification) => (
                  <div
                    key={specification.label}
                    className="border-border/60 sm:border-l sm:pl-4 sm:first:border-l-0 sm:first:pl-0"
                  >
                    <dt className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      {specification.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-6 text-charcoal">
                      {specification.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="mt-6 grid gap-5">
              <SellerCard seller={seller} />
              <DeliveryDetails delivery={DELIVERY_INFORMATION} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
