import type { Category, CategoryFilter, CategoryTab } from "@/types/catalog";

export const PRODUCT_CATEGORIES = [
  { id: "nakshi-kantha", label: "Nakshi Kantha", slug: "nakshi-kantha" },
  { id: "bamboo-cane", label: "Bamboo & Cane", slug: "bamboo-cane" },
  { id: "clay-pottery", label: "Clay & Pottery", slug: "clay-pottery" },
  { id: "gypsum-resin", label: "Gypsum & Resin", slug: "gypsum-resin" },
] as const satisfies readonly Category[];

export const CATEGORY_HIGHLIGHTS = [
  {
    slug: "nakshi-kantha",
    label: "Nakshi Kantha",
    image: "/images/hero/kantha-embroidery.jpg",
    imageAlt:
      "Hand-embroidered orange flower and green leaf motifs on a traditional Nakshi Kantha",
    blurb: "Hand-stitched quilts, sarees and textiles full of story.",
  },
  {
    slug: "bamboo-cane",
    label: "Bamboo & Cane",
    image: "/images/hero/woven-bamboo-baskets.jpg",
    imageAlt: "Two round handwoven bamboo baskets stacked on a bamboo stool",
    blurb: "Handwoven baskets, trays and lamps in natural bamboo and cane.",
  },
  {
    slug: "clay-pottery",
    label: "Clay & Pottery",
    image: "/images/hero/terracotta-vases.jpg",
    imageAlt:
      "Hand-carved terracotta vases decorated with traditional patterns",
    blurb: "Kiln-fired terracotta and clay pieces shaped by hand.",
  },
  {
    slug: "gypsum-resin",
    label: "Gypsum & Resin",
    image: "/images/hero/gypsum-wall-plaque.jpg",
    imageAlt:
      "Hand holding a round white gypsum wall plaque embossed with botanical leaves and seed pods",
    blurb: "Botanical plaster plaques and luminous resin home decor.",
  },
] as const;

export const DEFAULT_CATEGORY_FILTER: CategoryFilter = "all";

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { value: "all", label: "All Products" },
  ...PRODUCT_CATEGORIES.map(({ id, label }) => ({ value: id, label })),
];
