"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_PRODUCT_SORT,
  PRODUCT_SORT_OPTIONS,
} from "@/constants/products";
import { cn } from "@/lib/utils";
import type { Category, ProductSort } from "@/types/catalog";

export interface ProductFilterValues {
  readonly search: string;
  readonly category: string;
  readonly minPrice: string;
  readonly maxPrice: string;
  readonly sort: ProductSort;
}

interface ProductFiltersProps {
  readonly categories: readonly Category[];
  readonly values: ProductFilterValues;
}

const labelClass =
  "mb-1.5 block text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase";

const fieldClass =
  "h-11 w-full rounded-full border border-border bg-cream-light px-4 text-sm text-charcoal shadow-soft transition-colors duration-200 placeholder:text-muted-foreground/70 focus-visible:border-terracotta/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function isProductSort(value: string): value is ProductSort {
  return PRODUCT_SORT_OPTIONS.some((option) => option.value === value);
}

export function ProductFilters({ categories, values }: ProductFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const submitFromChange = (form: HTMLFormElement | null) => {
    form?.requestSubmit();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const search = String(formData.get("search") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const minPriceRaw = String(formData.get("minPrice") ?? "").trim();
    const maxPriceRaw = String(formData.get("maxPrice") ?? "").trim();
    const sortRaw = String(formData.get("sort") ?? DEFAULT_PRODUCT_SORT);
    const sort = isProductSort(sortRaw) ? sortRaw : DEFAULT_PRODUCT_SORT;

    const minPrice = minPriceRaw === "" ? undefined : Number(minPriceRaw);
    const maxPrice = maxPriceRaw === "" ? undefined : Number(maxPriceRaw);

    if (
      (minPrice !== undefined &&
        (!Number.isFinite(minPrice) || minPrice < 0)) ||
      (maxPrice !== undefined &&
        (!Number.isFinite(maxPrice) || maxPrice < 0))
    ) {
      setError("Enter valid prices of 0 or more.");
      return;
    }

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      minPrice > maxPrice
    ) {
      setError("Minimum price cannot exceed maximum price.");
      return;
    }

    setError(null);

    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (minPrice !== undefined) params.set("minPrice", String(minPrice));
    if (maxPrice !== undefined) params.set("maxPrice", String(maxPrice));
    if (sort !== DEFAULT_PRODUCT_SORT) params.set("sort", sort);

    const query = params.toString();

    startTransition(() => {
      router.push(query ? `/products?${query}` : "/products");
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isPending}
      className="mt-10 rounded-2xl border border-border/80 bg-card p-4 shadow-soft sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.5fr_1.1fr_0.8fr_0.8fr_1.1fr_auto] xl:items-end">
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="product-search" className={labelClass}>
            Search
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground/80"
              strokeWidth={1.75}
            />
            <input
              id="product-search"
              name="search"
              type="search"
              defaultValue={values.search}
              placeholder="Search products..."
              autoComplete="off"
              className={cn(fieldClass, "pl-10")}
            />
          </div>
        </div>

        <div>
          <label htmlFor="product-category" className={labelClass}>
            Category
          </label>
          <select
            id="product-category"
            name="category"
            defaultValue={values.category}
            onChange={(event) => submitFromChange(event.currentTarget.form)}
            className={cn(fieldClass, "cursor-pointer pr-8")}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="product-min-price" className={labelClass}>
            Min price
          </label>
          <input
            id="product-min-price"
            name="minPrice"
            type="number"
            inputMode="numeric"
            min={0}
            defaultValue={values.minPrice}
            placeholder="0"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="product-max-price" className={labelClass}>
            Max price
          </label>
          <input
            id="product-max-price"
            name="maxPrice"
            type="number"
            inputMode="numeric"
            min={0}
            defaultValue={values.maxPrice}
            placeholder="Any"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="product-sort" className={labelClass}>
            Sort by
          </label>
          <select
            id="product-sort"
            name="sort"
            defaultValue={values.sort}
            onChange={(event) => submitFromChange(event.currentTarget.form)}
            className={cn(fieldClass, "cursor-pointer pr-8")}
          >
            {PRODUCT_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-2 xl:col-span-1">
          <Button
            type="submit"
            disabled={isPending}
            className="h-11 flex-1 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none"
          >
            {isPending ? "Updating..." : "Apply"}
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 flex-1 rounded-full border-terracotta/30 bg-cream-light px-5 text-sm font-semibold text-terracotta shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:bg-cream-dark/50 hover:text-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none"
          >
            <Link href="/products">Reset</Link>
          </Button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p aria-hidden="true" className="mt-3 h-5" />
      )}
    </form>
  );
}
