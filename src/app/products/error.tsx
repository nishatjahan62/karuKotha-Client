"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductsError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="bg-cream pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div
          role="alert"
          className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-terracotta/20 bg-cream-light px-6 py-14 text-center shadow-soft"
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-terracotta/20 bg-terracotta/5 text-terracotta">
            <AlertCircle
              aria-hidden="true"
              className="size-6"
              strokeWidth={1.7}
            />
          </span>
          <h1 className="mt-5 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
            We couldn&apos;t load the product collection right now. Please try
            again.
          </p>
          <Button
            type="button"
            onClick={() => retry()}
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
      </div>
    </main>
  );
}
