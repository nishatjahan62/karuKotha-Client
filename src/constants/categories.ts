export const CATEGORY_SLUGS = {
  NAKSHI_KANTHA: "nakshi-kantha",
  POTTERY_CLAY: "pottery-clay",
  BAMBOO_CANE: "bamboo-cane",
} as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[keyof typeof CATEGORY_SLUGS];

export interface Category {
  readonly slug: CategorySlug;
  readonly name: string;
  readonly nameEn: string;
}

export const CATEGORIES = [
  {
    slug: CATEGORY_SLUGS.NAKSHI_KANTHA,
    name: "নকশিকাঁথা",
    nameEn: "Nakshi Kantha",
  },
  {
    slug: CATEGORY_SLUGS.POTTERY_CLAY,
    name: "মাটির তৈরি জিনিস",
    nameEn: "Pottery & Clay Crafts",
  },
  {
    slug: CATEGORY_SLUGS.BAMBOO_CANE,
    name: "বাঁশ ও বেতের তৈরি জিনিস",
    nameEn: "Bamboo & Cane Crafts",
  },
] as const satisfies readonly Category[];
