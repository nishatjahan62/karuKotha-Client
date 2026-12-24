import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Local hero images: Nakshi Kantha (public domain, Wikimedia Commons); terracotta vases, gypsum plaque and bamboo baskets (Pexels License).
const ctaBaseClass =
  "group h-12 gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const primaryCtaClass = `${ctaBaseClass} bg-primary text-primary-foreground shadow-soft hover:bg-terracotta-dark hover:shadow-raised`;
const secondaryCtaClass = `${ctaBaseClass} border-border bg-cream-light/70 text-charcoal shadow-soft hover:border-terracotta/40 hover:bg-card hover:text-charcoal hover:shadow-raised`;

const craftCardClass =
  "relative aspect-[3/4] overflow-hidden rounded-[1.5rem] border-[5px] border-cream-light bg-cream-dark shadow-floating ring-1 ring-charcoal/5 sm:rounded-[1.75rem] sm:border-[6px]";

const craftImageSizes =
  "(min-width: 1024px) 15rem, (min-width: 640px) 22vw, 45vw";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div className="mx-auto flex max-w-content flex-col items-center px-4 pb-12 pt-4 text-center sm:px-2 sm:pt-2 lg:px-4 lg:pb-14 lg:pt-4">
        <div className="flex max-w-3xl flex-col items-center">
          <h1
            id="hero-heading"
            className="mt-5 text-center font-display text-[clamp(1.75rem,9vw,2.25rem)] leading-[1.08] font-medium tracking-[-0.02em] text-charcoal sm:mt-6 sm:text-5xl lg:text-[3rem] xl:text-[3.75rem]"
          >
            <span className="block">Own a Piece of Art.</span>{" "}
            <span className="block text-primary">Bring Home a Story.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
            Discover traditional crafts and modern handmade creations from
            talented small businesses.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button asChild className={primaryCtaClass}>
              <Link href="/shop">
                Shop Collection
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </Button>
            <Button asChild variant="outline" className={secondaryCtaClass}>
              <Link href="/about">
                Our Story
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </Button>
          </div>
        </div>

        {/* Craft category gallery */}
        <div className="mt-8 grid w-full max-w-5xl grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:items-start sm:gap-4 lg:mt-12 lg:gap-5">
          <div className={`${craftCardClass} sm:mt-6`}>
            <Image
              src="/images/hero/kantha-embroidery.jpg"
              alt="Hand-embroidered orange flower and green leaf motifs on a traditional Nakshi Kantha"
              fill
              sizes={craftImageSizes}
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>

          <div className={craftCardClass}>
            <Image
              src="/images/hero/gypsum-wall-plaque.jpg"
              alt="Hand holding a round white gypsum wall plaque embossed with botanical leaves and seed pods"
              fill
              sizes={craftImageSizes}
              loading="eager"
              className="object-cover"
            />
          </div>

          <div className={`${craftCardClass} sm:mt-6`}>
            <Image
              src="/images/hero/woven-bamboo-baskets.jpg"
              alt="Two round handwoven bamboo baskets stacked on a bamboo stool"
              fill
              sizes={craftImageSizes}
              loading="eager"
              className="object-cover"
            />
          </div>

          <div className={craftCardClass}>
            <Image
              src="/images/hero/terracotta-vases.jpg"
              alt="Hand-carved terracotta vases decorated with traditional patterns"
              fill
              sizes={craftImageSizes}
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
