import { MapPin } from "lucide-react";
import type { Seller } from "@/types/catalog";

interface SellerCardProps {
  readonly seller: Seller;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function SellerCard({ seller }: SellerCardProps) {
  return (
    <section
      aria-labelledby="seller-heading"
      className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft sm:p-6"
    >
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sand-light/70 font-display text-base font-semibold text-charcoal ring-1 ring-sand-dark/40"
        >
          {getInitials(seller.name)}
        </div>
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase">
            Meet the Maker
          </p>
          <h2
            id="seller-heading"
            className="mt-0.5 font-display text-xl font-semibold text-charcoal"
          >
            {seller.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            {seller.craft}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        {seller.bio}
      </p>
      <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <MapPin
          aria-hidden="true"
          className="size-3.5 shrink-0 text-terracotta/80"
          strokeWidth={1.75}
        />
        {seller.location}
      </p>
    </section>
  );
}
