import { PRODUCT_CATEGORIES } from "@/constants/categories";
import type {
  Category,
  CategoryFilter,
  DeliveryInformation,
  Product,
  ProductDetails,
  Seller,
} from "@/types/catalog";

export const SELLERS = [
  {
    id: "rupa-begum",
    name: "Rupa Begum",
    craft: "Nakshi Kantha artisan",
    location: "Jamalpur, Mymensingh",
    bio: "Rupa has been stitching Nakshi Kantha for over twenty years, turning layered cotton saris into storytelling quilts.",
  },
  {
    id: "ayesha-khatun",
    name: "Ayesha Khatun",
    craft: "Kantha embroiderer",
    location: "Bogura, Rajshahi",
    bio: "Ayesha leads a small collective of women artisans who embroider traditional folk motifs onto soft handloom cotton.",
  },
  {
    id: "karim-mia",
    name: "Karim Mia",
    craft: "Bamboo basket weaver",
    location: "Barishal",
    bio: "Karim learned to split and weave bamboo from his father and now makes durable baskets using seasoned local bamboo.",
  },
  {
    id: "rahima-begum",
    name: "Rahima Begum",
    craft: "Cane & rattan artisan",
    location: "Tangail, Dhaka",
    bio: "Rahima shapes cane and rattan into functional home pieces, finishing every weave by hand.",
  },
  {
    id: "abdul-majid",
    name: "Abdul Majid",
    craft: "Terracotta potter",
    location: "Dhamrai, Dhaka",
    bio: "Abdul fires his pots in a traditional kiln, carrying on a family pottery tradition spanning three generations.",
  },
  {
    id: "shilpi-debi",
    name: "Shilpi Debi",
    craft: "Clay & ceramic artist",
    location: "Rajshahi",
    bio: "Shilpi blends traditional clay techniques with clean, contemporary forms for everyday tables and interiors.",
  },
  {
    id: "tanjina-akter",
    name: "Tanjina Akter",
    craft: "Resin & gypsum artist",
    location: "Dhaka",
    bio: "Tanjina experiments with resin, gold leaf, and mineral pigments to create luminous home accessories.",
  },
  {
    id: "arif-hossain",
    name: "Arif Hossain",
    craft: "Gypsum & plaster artisan",
    location: "Sylhet",
    bio: "Arif casts botanical reliefs and pressed-flower pieces in small batches, finishing each one by hand.",
  },
] as const satisfies readonly Seller[];

export const DELIVERY_INFORMATION: DeliveryInformation = {
  insideDhaka: "2–3 working days · ৳60 delivery",
  outsideDhaka: "4–6 working days · ৳120 delivery",
  dispatch: "Hand-packed and dispatched within 2–3 business days",
  returns: "7-day exchange for unused pieces in original condition",
};

export const PRODUCTS = [
  {
    id: "nakshi-kantha-throw",
    name: "Hand-Embroidered Nakshi Kantha Throw",
    categoryId: "nakshi-kantha",
    price: 4850,
    shortDescription:
      "A soft cotton throw layered with folk motifs and fine running stitches.",
    description:
      "Woven from layered cotton saris and finished with dense hand embroidery, this Nakshi Kantha throw brings colour and comfort to a sofa or bed. Each motif is stitched by hand, so no two pieces are exactly alike.",
    images: [
      "/images/products/nakshi-kantha-throw/image-1.jpg",
      "/images/products/nakshi-kantha-throw/image-2.jpg",
      "/images/products/nakshi-kantha-throw/image-3.jpg",
    ],
    imageAlt:
      "Hand-embroidered Nakshi Kantha quilt with colorful floral and geometric folk motifs",
    stock: 7,
    specifications: {
      material: "Layered cotton with cotton embroidery thread",
      dimensions: "220 × 180 cm",
      color: "Ivory, terracotta & indigo",
    },
    sellerId: "rupa-begum",
    featured: true,
  },
  {
    id: "kantha-cushion-cover",
    name: "Hand-Embroidered Kantha Cushion Cover",
    categoryId: "nakshi-kantha",
    price: 1250,
    shortDescription:
      "A crisp cotton cover with folk-style flowers stitched in blue and red.",
    description:
      "This cushion cover pairs soft handloom cotton with traditional Kantha stitching. The floral motif is embroidered by hand, making it an easy accent for a sofa, bed, or reading chair. Fits a 45 × 45 cm cushion insert.",
    images: [
      "/images/products/kantha-cushion-cover/image-1.jpg",
      "/images/products/kantha-cushion-cover/image-2.jpg",
      "/images/products/kantha-cushion-cover/image-3.jpg",
    ],
    imageAlt:
      "Hand-embroidered white cotton cushion cover with blue and red floral Kantha motifs",
    stock: 14,
    specifications: {
      material: "Handloom cotton with cotton thread embroidery",
      dimensions: "45 × 45 cm",
      color: "Off-white, cobalt blue & crimson",
    },
    sellerId: "ayesha-khatun",
    featured: false,
  },
  {
    id: "kantha-cotton-saree",
    name: "Kantha-Stitched Cotton Saree",
    categoryId: "nakshi-kantha",
    price: 3650,
    shortDescription:
      "A breathable handloom saree with delicate all-over Kantha stitching.",
    description:
      "Lightweight and soft against the skin, this cotton saree features fine running Kantha stitches across a muted floral print. Finished with a contrast woven border and an unstitched blouse piece.",
    images: [
      "/images/products/kantha-cotton-saree/image-1.jpg",
      "/images/products/kantha-cotton-saree/image-2.jpg",
      "/images/products/kantha-cotton-saree/image-3.jpg",
    ],
    imageAlt:
      "Close-up of a blue-green floral cotton saree with Kantha stitching and a striped border",
    stock: 5,
    specifications: {
      material: "Handloom cotton with Kantha stitching",
      dimensions: "5.5 m saree · 80 cm blouse piece",
      color: "Sage, indigo & soft red",
    },
    sellerId: "ayesha-khatun",
    featured: false,
  },
  {
    id: "kantha-bed-runner",
    name: "Hand-Stitched Kantha Bed Runner",
    categoryId: "nakshi-kantha",
    price: 2750,
    shortDescription:
      "A warm layered runner with concentric Kantha stitching in earthy tones.",
    description:
      "Add texture and a handmade touch to the foot of your bed with this hand-stitched Kantha runner. The concentric pattern is built up row by row in warm earth tones, with a soft cotton reverse.",
    images: [
      "/images/products/kantha-bed-runner/image-1.jpg",
      "/images/products/kantha-bed-runner/image-2.jpg",
      "/images/products/kantha-bed-runner/image-3.jpg",
    ],
    imageAlt:
      "Hand-stitched Kantha bed runner with concentric square patterns in earth tones",
    stock: 9,
    specifications: {
      material: "Layered cotton with Kantha embroidery",
      dimensions: "180 × 60 cm",
      color: "Sand, clay & charcoal",
    },
    sellerId: "rupa-begum",
    featured: false,
  },
  {
    id: "handwoven-bamboo-storage-basket",
    name: "Handwoven Bamboo Storage Basket",
    categoryId: "bamboo-cane",
    price: 950,
    shortDescription:
      "A sturdy woven basket for storing linens, toys, or everyday essentials.",
    description:
      "Each basket is woven from seasoned bamboo strips and finished with a smooth rim for comfortable carrying. The natural tone and open weave make it equally useful as storage or as a decorative piece.",
    images: [
      "/images/products/handwoven-bamboo-storage-basket/image-1.jpg",
      "/images/products/handwoven-bamboo-storage-basket/image-2.jpg",
      "/images/products/handwoven-bamboo-storage-basket/image-3.jpg",
    ],
    imageAlt:
      "Collection of handwoven bamboo storage baskets hanging in a traditional craft shop",
    stock: 16,
    specifications: {
      material: "Seasoned bamboo",
      dimensions: "32 cm diameter × 28 cm height",
      color: "Natural honey brown",
    },
    sellerId: "karim-mia",
    featured: true,
  },
  {
    id: "cane-serving-tray",
    name: "Handwoven Cane Serving Tray",
    categoryId: "bamboo-cane",
    price: 1450,
    shortDescription:
      "A lightweight woven tray with a raised rim for breakfast or tea.",
    description:
      "This serving tray is handwoven from natural cane with a gently raised rim and integrated side handles. Use it to carry tea, breakfast, or your favourite candles and small decor.",
    images: [
      "/images/products/cane-serving-tray/image-1.jpg",
      "/images/products/cane-serving-tray/image-2.jpg",
      "/images/products/cane-serving-tray/image-3.jpg",
    ],
    imageAlt:
      "Rectangular handwoven cane serving tray styled with a cup of tea and green palm leaf",
    stock: 11,
    specifications: {
      material: "Natural cane with bamboo rim",
      dimensions: "42 × 28 cm",
      color: "Warm honey",
    },
    sellerId: "rahima-begum",
    featured: false,
  },
  {
    id: "woven-bamboo-fruit-basket",
    name: "Woven Bamboo Fruit Basket",
    categoryId: "bamboo-cane",
    price: 880,
    shortDescription:
      "A charming hanging basket that keeps fruit fresh and within reach.",
    description:
      "Handwoven from flexible bamboo strips, this basket can hang from a ceiling hook or rest on a countertop. The open weave allows air to circulate around fruit, while the sturdy base supports daily use.",
    images: [
      "/images/products/woven-bamboo-fruit-basket/image-1.jpg",
      "/images/products/woven-bamboo-fruit-basket/image-2.jpg",
      "/images/products/woven-bamboo-fruit-basket/image-3.jpg",
    ],
    imageAlt:
      "Handwoven bamboo fruit basket hanging from ropes and filled with bananas and citrus",
    stock: 18,
    specifications: {
      material: "Woven bamboo with jute hanging rope",
      dimensions: "30 cm diameter × 14 cm deep",
      color: "Natural tan",
    },
    sellerId: "karim-mia",
    featured: false,
  },
  {
    id: "cane-pendant-lamp",
    name: "Handwoven Cane Pendant Lamp",
    categoryId: "bamboo-cane",
    price: 2450,
    shortDescription:
      "A sculptural woven lampshade that casts a warm, patterned glow.",
    description:
      "Woven by hand over a sturdy bamboo frame, this pendant lamp adds texture and soft light to a dining area or bedside. The open weave creates gentle shadows on the walls. Electrical fitting and bulb are not included.",
    images: [
      "/images/products/cane-pendant-lamp/image-1.jpg",
      "/images/products/cane-pendant-lamp/image-2.jpg",
      "/images/products/cane-pendant-lamp/image-3.jpg",
    ],
    imageAlt:
      "Handwoven cane pendant lamp glowing warmly against a dark background",
    stock: 6,
    specifications: {
      material: "Cane over bamboo frame",
      dimensions: "35 cm diameter × 28 cm height",
      color: "Natural amber",
    },
    sellerId: "rahima-begum",
    featured: false,
  },
  {
    id: "terracotta-vase-trio",
    name: "Terracotta Vase Trio",
    categoryId: "clay-pottery",
    price: 2890,
    shortDescription:
      "Three hand-thrown clay vases in warm, sun-baked terracotta.",
    description:
      "Shaped on a potter's wheel and fired in a traditional kiln, this trio of terracotta vases brings warmth to any shelf or table. Pair them together with dried stems or display each piece on its own.",
    images: [
      "/images/products/terracotta-vase-trio/image-1.jpg",
      "/images/products/terracotta-vase-trio/image-2.jpg",
      "/images/products/terracotta-vase-trio/image-3.jpg",
    ],
    imageAlt:
      "Three hand-thrown terracotta vases in warm sunlight",
    stock: 8,
    specifications: {
      material: "Natural terracotta clay",
      dimensions: "Heights 18, 24 & 30 cm",
      color: "Burnt terracotta",
    },
    sellerId: "abdul-majid",
    featured: true,
  },
  {
    id: "clay-rice-bowl-set",
    name: "Handmade Clay Rice Bowl Set",
    categoryId: "clay-pottery",
    price: 1680,
    shortDescription:
      "Four food-safe clay bowls with a natural, earthy finish.",
    description:
      "Hand-shaped from natural clay and fired for everyday durability, these bowls are ideal for rice, soup, or desserts. Slight variations in tone and shape make each set one of a kind.",
    images: [
      "/images/products/clay-rice-bowl-set/image-1.jpg",
      "/images/products/clay-rice-bowl-set/image-2.jpg",
      "/images/products/clay-rice-bowl-set/image-3.jpg",
    ],
    imageAlt:
      "Rows of handmade clay bowls and terracotta pottery drying in the sun",
    stock: 12,
    specifications: {
      material: "Food-safe terracotta clay",
      dimensions: "Set of 4 · 12 cm diameter each",
      color: "Natural terracotta",
    },
    sellerId: "shilpi-debi",
    featured: false,
  },
  {
    id: "terracotta-water-pitcher",
    name: "Terracotta Water Pitcher",
    categoryId: "clay-pottery",
    price: 1190,
    shortDescription:
      "A traditional clay pitcher that keeps drinking water cool and fresh.",
    description:
      "Made from porous natural terracotta, this pitcher is designed to keep water naturally cool through evaporation. The classic shape and hand-finished rim make it a practical piece for everyday dining.",
    images: [
      "/images/products/terracotta-water-pitcher/image-1.jpg",
      "/images/products/terracotta-water-pitcher/image-2.jpg",
      "/images/products/terracotta-water-pitcher/image-3.jpg",
    ],
    imageAlt:
      "Traditional terracotta water pitchers and clay pots arranged together",
    stock: 15,
    specifications: {
      material: "Food-safe natural terracotta",
      dimensions: "1.2 L capacity · 24 cm height",
      color: "Deep terracotta",
    },
    sellerId: "abdul-majid",
    featured: false,
  },
  {
    id: "black-clay-vase",
    name: "Handcrafted Black Clay Vase",
    categoryId: "clay-pottery",
    price: 1350,
    shortDescription:
      "A sculptural matte-black vase shaped and finished by hand.",
    description:
      "This tall vase is shaped by hand from rich dark clay and given a soft matte finish. Its understated silhouette works beautifully with dried flowers, branches, or as a standalone accent.",
    images: [
      "/images/products/black-clay-vase/image-1.jpg",
      "/images/products/black-clay-vase/image-2.jpg",
      "/images/products/black-clay-vase/image-3.jpg",
    ],
    imageAlt:
      "Collection of handcrafted matte black clay vases with carved patterns",
    stock: 10,
    specifications: {
      material: "Stoneware clay with matte glaze",
      dimensions: "26 cm height × 14 cm diameter",
      color: "Matte charcoal",
    },
    sellerId: "shilpi-debi",
    featured: false,
  },
  {
    id: "gold-leaf-resin-tray",
    name: "Gold-Leaf Oval Resin Tray",
    categoryId: "gypsum-resin",
    price: 2650,
    shortDescription:
      "An oval resin tray finished with delicate gold leaf and botanical detail.",
    description:
      "A glossy food-safe resin tray with a soft ivory base and hand-applied gold leaf, finished with tiny pressed botanicals. Use it for serving or as an elegant landing spot for jewellery and keepsakes.",
    images: [
      "/images/products/gold-leaf-resin-tray/image-1.jpg",
      "/images/products/gold-leaf-resin-tray/image-2.jpg",
      "/images/products/gold-leaf-resin-tray/image-3.jpg",
    ],
    imageAlt:
      "Oval ivory resin tray with gold leaf accents styled beside dried grasses",
    stock: 7,
    specifications: {
      material: "Epoxy resin, gold leaf & gypsum base",
      dimensions: "38 × 18 cm",
      color: "Ivory & muted gold",
    },
    sellerId: "tanjina-akter",
    featured: true,
  },
  {
    id: "botanical-gypsum-wall-plaque",
    name: "Botanical Gypsum Wall Plaque",
    categoryId: "gypsum-resin",
    price: 1850,
    shortDescription:
      "A cast gypsum plaque with raised botanical stems and seed heads.",
    description:
      "Cast from a hand-carved pattern, this round gypsum plaque captures the texture of wild stems and seed heads in crisp detail. Hang it above a console or group it with other small wall pieces.",
    images: [
      "/images/products/botanical-gypsum-wall-plaque/image-1.jpg",
      "/images/products/botanical-gypsum-wall-plaque/image-2.jpg",
      "/images/products/botanical-gypsum-wall-plaque/image-3.jpg",
    ],
    imageAlt:
      "Round white gypsum wall plaque embossed with botanical stems and seed heads",
    stock: 12,
    specifications: {
      material: "Cast gypsum with mineral sealant",
      dimensions: "30 cm diameter × 3 cm depth",
      color: "Chalk white",
    },
    sellerId: "arif-hossain",
    featured: false,
  },
  {
    id: "marble-effect-resin-coasters",
    name: "Marble-Effect Resin Coaster Set",
    categoryId: "gypsum-resin",
    price: 1150,
    shortDescription:
      "Four swirl-patterned coasters that bring a soft marble look to the table.",
    description:
      "Each coaster is poured and swirled by hand in ivory, blush, and terracotta tones, so every set has its own distinct pattern. The smooth resin surface wipes clean easily and protects tables from marks.",
    images: [
      "/images/products/marble-effect-resin-coasters/image-1.jpg",
      "/images/products/marble-effect-resin-coasters/image-2.jpg",
      "/images/products/marble-effect-resin-coasters/image-3.jpg",
    ],
    imageAlt:
      "Marble-effect resin coasters and trinket tray in ivory and terracotta swirls",
    stock: 20,
    specifications: {
      material: "Food-safe epoxy resin with mineral pigment",
      dimensions: "Set of 4 · 10 cm diameter each",
      color: "Ivory, blush & terracotta swirl",
    },
    sellerId: "tanjina-akter",
    featured: false,
  },
  {
    id: "pressed-flower-resin-wall-art",
    name: "Pressed-Flower Resin Wall Art",
    categoryId: "gypsum-resin",
    price: 2950,
    shortDescription:
      "A deep-green resin panel set with hand-pressed seasonal flowers.",
    description:
      "Real pressed flowers are arranged by hand and sealed beneath a clear resin surface, giving this wall piece a luminous, glasslike depth. The dark botanical backdrop makes it a striking addition to a gallery wall or bedside.",
    images: [
      "/images/products/pressed-flower-resin-wall-art/image-1.jpg",
      "/images/products/pressed-flower-resin-wall-art/image-2.jpg",
      "/images/products/pressed-flower-resin-wall-art/image-3.jpg",
    ],
    imageAlt:
      "Pressed pink and white flowers set in a deep green rectangular resin wall panel",
    stock: 5,
    specifications: {
      material: "Epoxy resin, pressed flowers & wood frame",
      dimensions: "40 × 30 cm",
      color: "Deep emerald, blush & white",
    },
    sellerId: "arif-hossain",
    featured: false,
  },
] as const satisfies readonly Product[];

const categoryById = new Map<string, Category>(
  PRODUCT_CATEGORIES.map((category) => [category.id, category]),
);

const sellerById = new Map<string, Seller>(
  SELLERS.map((seller) => [seller.id, seller]),
);

function resolveProductDetails(product: Product): ProductDetails | undefined {
  const category = categoryById.get(product.categoryId);
  const seller = sellerById.get(product.sellerId);

  if (!category || !seller) return undefined;

  return { product, category, seller };
}

export function getProductsForCategory(
  filter: CategoryFilter,
): ProductDetails[] {
  const matchingProducts =
    filter === "all"
      ? PRODUCTS.filter((product) => product.featured)
      : PRODUCTS.filter((product) => product.categoryId === filter);

  return matchingProducts
    .map((product) => resolveProductDetails(product))
    .filter((details): details is ProductDetails => details !== undefined);
}

export function getProductDetails(id: string): ProductDetails | undefined {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) return undefined;

  return resolveProductDetails(product);
}

export function getProductIds() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}
