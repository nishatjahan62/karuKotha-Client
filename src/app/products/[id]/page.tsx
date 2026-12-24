import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/products/ProductDetail";
import { ApiError } from "@/lib/api";
import { getProductById } from "@/lib/catalog";
import type { ProductDetails } from "@/types/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

function ProductDetailFallback() {
  return (
    <main
      aria-busy="true"
      className="bg-cream pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12"
    >
      <span role="status" className="sr-only">
        Loading product details
      </span>
      <div
        aria-hidden="true"
        className="mx-auto max-w-content px-4 sm:px-6 lg:px-8"
      >
        <div className="h-4 w-52 animate-pulse rounded-full bg-cream-dark" />
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-14">
          <div className="space-y-3">
            <div className="aspect-[4/3] animate-pulse rounded-[1.75rem] bg-cream-dark" />
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="aspect-[4/3] animate-pulse rounded-xl bg-cream-dark"
                />
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="h-7 w-28 animate-pulse rounded-full bg-cream-dark" />
            <div className="h-11 w-4/5 animate-pulse rounded-xl bg-cream-dark" />
            <div className="h-9 w-36 animate-pulse rounded-xl bg-cream-dark" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full animate-pulse rounded-full bg-cream-dark" />
              <div className="h-4 w-11/12 animate-pulse rounded-full bg-cream-dark" />
              <div className="h-4 w-3/4 animate-pulse rounded-full bg-cream-dark" />
            </div>
            <div className="h-24 animate-pulse rounded-2xl bg-cream-dark" />
          </div>
        </div>
      </div>
    </main>
  );
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const details = await getProductById(id);

    return {
      title: `${details.product.name} | KaruKotha`,
      description: details.product.shortDescription,
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return {
        title: "Product Not Found | KaruKotha",
        description: "The requested handmade product could not be found.",
      };
    }

    return {
      title: "Product | KaruKotha",
      description: "Explore handmade crafts and traditional artistry.",
    };
  }
}

async function ProductDetailsContent({ params }: ProductPageProps) {
  const { id } = await params;
  let details: ProductDetails;

  try {
    details = await getProductById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  return <ProductDetail {...details} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductDetailFallback />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
