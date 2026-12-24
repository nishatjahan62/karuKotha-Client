"use client";

import { ProductCard } from "@/components/products/ProductCard";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { CategoryFilter, ProductTabGroup } from "@/types/catalog";

interface ProductBrowserProps {
  readonly groups: readonly ProductTabGroup[];
  readonly defaultTab: CategoryFilter;
}

export function ProductBrowser({ groups, defaultTab }: ProductBrowserProps) {
  return (
    <Tabs defaultValue={defaultTab} className="mt-8 items-center gap-7 sm:mt-10">
      <TabsList
        aria-label="Browse products by category"
        className="group-data-horizontal/tabs:h-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-cream-light/70 p-1.5 text-muted-foreground shadow-soft sm:rounded-[2rem]"
      >
        {groups.map((group) => (
          <TabsTrigger
            key={group.value}
            value={group.value}
            className="h-auto flex-none rounded-full px-3.5 py-2 text-[0.8125rem] font-medium text-muted-foreground transition-all duration-200 hover:bg-cream-dark/70 hover:text-charcoal focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none data-active:bg-terracotta data-active:text-primary-foreground data-active:shadow-soft data-active:hover:bg-terracotta-dark data-active:hover:text-primary-foreground sm:px-4 sm:text-sm"
          >
            {group.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {groups.map((group) => (
        <TabsContent
          key={group.value}
          value={group.value}
          className="w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {group.products.map((details) => (
              <ProductCard key={details.product.id} {...details} />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
