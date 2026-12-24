import { ArrowLeft, PackageSearch } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <main className="bg-cream">
      <div className="mx-auto flex min-h-[60vh] max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        <div className="flex size-16 items-center justify-center rounded-full border border-terracotta/20 bg-cream-light text-terracotta shadow-soft">
          <PackageSearch
            aria-hidden="true"
            className="size-7"
            strokeWidth={1.6}
          />
        </div>
        <p className="mt-5 text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase">
          Product not found
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal sm:text-4xl">
          This handcrafted piece isn&apos;t here.
        </h1>
        <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
          The product may have been moved or the link may be incorrect. Explore
          the collection to discover something made by hand.
        </p>
        <Button
          asChild
          className="mt-7 h-12 gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Link href="/#explore-creations">
            <ArrowLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.9}
            />
            Back to Explore Handmade Creations
          </Link>
        </Button>
      </div>
    </main>
  );
}
