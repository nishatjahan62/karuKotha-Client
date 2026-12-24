"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  readonly productName: string;
  readonly images: readonly [string, ...string[]];
  readonly imageAlt: string;
}

export function ProductGallery({
  productName,
  images,
  imageAlt,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];
  const activeAlt =
    activeIndex === 0
      ? imageAlt
      : `Detail view ${activeIndex + 1} of ${productName}`;

  return (
    <div className="min-w-0 lg:sticky lg:top-28">
      <div className="rounded-[1.75rem] border-[6px] border-cream-light bg-cream-light shadow-raised ring-1 ring-border/80">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-cream-dark">
          <Image
            src={activeImage}
            alt={activeAlt}
            fill
            sizes="(min-width: 1024px) 620px, (min-width: 640px) 90vw, 92vw"
            loading="eager"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {images.map((image, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1} of ${images.length}: ${
                index === 0 ? imageAlt : `detail view of ${productName}`
              }`}
              aria-pressed={isActive}
              className={cn(
                "group relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-cream-dark transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                isActive
                  ? "border-terracotta shadow-soft"
                  : "border-border/70 opacity-70 hover:border-terracotta/50 hover:opacity-100",
              )}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 200px, 30vw"
                loading="eager"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              />
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-2 text-center text-xs text-muted-foreground"
      >
        Showing image {activeIndex + 1} of {images.length}
      </p>
    </div>
  );
}
