import type { AddOn } from "@/lib/selection";

export type CatalogProduct = {
  id: string;
  name: string;
  desc: string;
  price: number;
  prices?: {
    "5-6": number;
    "8-10": number;
  };
  addOns: AddOn[];
  hasServing?: boolean;
  image?: string;
};

export const COOKIE_PRODUCTS: CatalogProduct[] = [
  {
    id: "vanilla",
    name: "Vanilla",
    desc: "A soft, chewy cookie topped with a delicate sprinkle of sugar.",
    price: 3.0,
    addOns: [{ id: "sugar", label: "Sugar", price: 0 }],
    image: "/__l5e/assets-v1/14834043-bc38-419c-be67-45ad1f81f2c2/cookie-vanilla.png",
  },
  {
    id: "cinnamon",
    name: "Cinnamon",
    desc: "A soft, chewy cookie perfectly mixed with cinnamon sugar.",
    price: 3.0,
    addOns: [{ id: "cinnamon-sugar", label: "Cinnamon Sugar", price: 0 }],
    image: "/__l5e/assets-v1/9bba0606-09bc-43c4-8491-576b7d4a6567/cookie-cinnamon.jpg",
  },
  {
    id: "chocolate-chunks",
    name: "Chocolate Chunks",
    desc: "A soft, chewy cookie loaded with dark and milk chocolate chunks.",
    price: 3.5,
    addOns: [
      { id: "sea-salt", label: "Sea Salt", price: 0 },
      { id: "extra-choc", label: "Extra Chocolate Chunks", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/b875c1d4-d97b-414a-a95f-e2beef10dd5e/cookie-chocolate-chunks.png",
  },
  {
    id: "cookies-cream",
    name: "Cookies & Cream",
    desc: "A soft, chewy cookie packed with milk and white chocolate chunks and cookies-and-cream bits.",
    price: 3.5,
    addOns: [
      { id: "extra-choc", label: "Extra Chocolate Chunks", price: 0.5 },
      { id: "extra-cc", label: "Extra Cookies & Cream Bits", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/2269a25e-da12-484e-a649-3c0ac62e4b1a/cookie-cookies-cream.png",
  },
  {
    id: "peanut-butter",
    name: "Peanut Butter Cookie",
    desc: "A soft, chewy cookie filled with creamy peanut butter, milk and white chocolate, and salty pretzels.",
    price: 3.5,
    addOns: [
      { id: "sea-salt", label: "Sea Salt", price: 0 },
      { id: "extra-choc", label: "Extra Chocolate Chunks", price: 0.5 },
      { id: "extra-pretzels", label: "Extra Pretzels", price: 0.5 },
      { id: "extra-pb", label: "Extra Peanut Butter", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/5a475745-9a14-4866-975f-dba6f0ca5fe6/cookie-peanut-butter.png",
  },
];

export const MATCHA_PRODUCTS: CatalogProduct[] = [
  {
    id: "iced-vanilla-matcha-latte",
    name: "Iced Vanilla Matcha Latte",
    desc: "Vibrant, earthy green tea matcha sweetened with a touch of smooth vanilla.",
    price: 4.0,
    addOns: [
      { id: "extra-matcha", label: "Extra Matcha", price: 0.5 },
      { id: "extra-vanilla", label: "Extra Vanilla Syrup", price: 0.5 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 0.5 },
      { id: "matcha-cold-foam", label: "Matcha Sweet Cream Cold Foam", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/9bf6d4c6-3068-4c83-a8ae-2a039374fbe8/matcha-vanilla.jpg",
  },
  {
    id: "iced-strawberry-matcha-latte",
    name: "Iced Strawberry Matcha Latte",
    desc: "Layers of sweet, house-made strawberry compote, chilled milk, and premium matcha.",
    price: 4.5,
    addOns: [
      { id: "extra-matcha", label: "Extra Matcha", price: 0.5 },
      { id: "extra-strawberry", label: "Extra Strawberry Sauce", price: 0.5 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 0.5 },
      { id: "strawberry-cold-foam", label: "Strawberry Sweet Cream Cold Foam", price: 0.5 },
      { id: "matcha-cold-foam", label: "Matcha Sweet Cream Cold Foam", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/1d91bd09-93d9-4b9c-88c0-0d0021f33900/strawberry-matcha-3.png",
  },
];

export const CAKE_PRODUCTS: CatalogProduct[] = [
  {
    id: "orange-loaf",
    name: "Orange Loaf",
    desc: `A moist orange cake infused with fresh, zesty citrus and topped with a sweet orange glaze.
8-10 serving`,
    price: 15,
    addOns: [{ id: "candied-oranges", label: "Candied Oranges", price: 0.5 }],
    image: "/__l5e/assets-v1/8bdb7966-e533-4060-996c-1bb79f8e0b13/cake-orange-loaf.jpg"
  },
  {
    id: "strawberry-cream",
    name: "Strawberry & Cream",
    desc: "Layers of fluffy vanilla sponge cake filled with house-made strawberry compote and fresh strawberries.",
    price: 15,
    prices: {
      "5-6": 15,
      "8-10": 28
    },
    hasServing: true,
    addOns: [
      { id: "extra-strawberry-sauce", label: "Extra Strawberry Sauce", price: 0.5 },
      { id: "fresh-strawberries", label: "Fresh Strawberries", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/4de82b5d-b64d-49f4-aaaf-5cbc578c64de/cake-strawberry-cream.jpg"
  },
  {
    id: "triple-chocolate",
    name: "Triple Chocolate",
    desc: "Decadent chocolate cake layers filled with smooth chocolate cream and finished with a rich chocolate ganache.",
    price: 15,
    prices: {
      "5-6": 15,
      "8-10": 28
    },
    hasServing: true,
    addOns: [
      { id: "berry-sauce", label: "Berry Sauce", price: 0.5 },
      { id: "peanut-butter", label: "Peanut Butter", price: 0.5 },
      { id: "chocolate-chips", label: "Chocolate Chips", price: 0.5 },
      { id: "candied-oranges", label: "Candied Oranges", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/3d5462ab-2ef6-4999-9fc6-c18c96fa4a66/cake-triple-chocolate.jpg"
  },
];

export const COFFEE_PRODUCTS: CatalogProduct[] = [
  {
    id: "iced-americano",
    name: "Iced Americano",
    desc: "Bold espresso shots topped with chilled water over ice. Crisp and clean.",
    price: 2.5,
    addOns: [
      { id: "orange-juice", label: "Orange Juice", price: 0.5 },
      { id: "banana-cold-foam", label: "Banana Sweet Cream Cold Foam", price: 0.5 },
      { id: "cinnamon-cold-foam", label: "Cinnamon Sweet Cream Cold Foam", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/8bb020f4-efc0-4efe-a529-772122acb5c3/coffee-americano.jpg",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    desc: "Bold espresso and chilled milk over ice. Simple and classic.",
    price: 3.0,
    addOns: [{ id: "extra-espresso", label: "Extra Espresso Shot", price: 0.5 }],
    image: "/__l5e/assets-v1/9ae131bd-3f27-4a01-bafb-5d6f057bc0fa/coffee-latte.jpg",
  },
  {
    id: "vanilla-iced-latte",
    name: "Vanilla Iced Latte",
    desc: "Our smooth signature iced latte infused with sweet vanilla.",
    price: 3.5,
    addOns: [
      { id: "extra-espresso", label: "Extra Espresso Shot", price: 0.5 },
      { id: "extra-vanilla", label: "Extra Vanilla Syrup", price: 0.5 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/6b26a894-91a3-48e2-ae4a-b46ef64dad4e/coffee-vanilla-latte.png",
  },
  {
    id: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    desc: "Bold espresso sweetened with rich, velvety condensed milk.",
    price: 3.5,
    addOns: [{ id: "extra-condensed-milk", label: "Extra Condensed Milk", price: 0.5 }],
    image: "/__l5e/assets-v1/d9e04bbf-0013-4137-8d4f-12b7d658c2a0/coffee-spanish-latte.png",
  },
  {
    id: "cinnamon-roll-latte",
    name: "Cinnamon Roll Latte",
    desc: "Espresso and chilled milk infused with warm cinnamon-sugar flavors.",
    price: 4.0,
    addOns: [
      { id: "extra-espresso", label: "Extra Espresso Shot", price: 0.5 },
      { id: "extra-brown-sugar-cinnamon", label: "Extra Brown Sugar Cinnamon Syrup", price: 0.5 },
      { id: "cinnamon-cold-foam", label: "Cinnamon Sweet Cream Cold Foam", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/e93e7a87-45a6-4dae-a3fd-bb675ee40620/coffee-cinnamon-roll-latte.png",
  },
];

export type Serving = "5-6" | "8-10";
export const SERVING_LABELS: Record<Serving, string> = {
  "5-6": "5–6 Servings",
  "8-10": "8–10 Servings",
};

export function findCatalogProduct(id: string): CatalogProduct | undefined {
  return (
    COOKIE_PRODUCTS.find((p) => p.id === id) ??
    MATCHA_PRODUCTS.find((p) => p.id === id) ??
    CAKE_PRODUCTS.find((p) => p.id === id) ??
    COFFEE_PRODUCTS.find((p) => p.id === id)
  );
}

export function getProductPrice(product: CatalogProduct, serving?: string): number {
  if (product.prices && serving) {
    return product.prices[serving as keyof typeof product.prices];
  }
  return product.price;
}

export const BEST_SELLER_IDS = [
  "chocolate-chunks",
  "cookies-cream",
  "iced-strawberry-matcha-latte",
] as const;

/** Specials override the catalog description with a curated, marketing-forward copy. */
export type SpecialItem = { id: string; desc: string };
export const SPECIAL_ITEMS: SpecialItem[] = [
  {
    id: "chocolate-chunks",
    desc: "No dry, factory-made chips here! Hand-cut premium blocks of milk and dark chocolate that melt into glorious, gooey pools inside our signature soft, chewy dough.",
  },
  {
    id: "triple-chocolate",
    desc: "A mini layered cake, packed with rich cream and soft sponge. Comes ready to enjoy with a printed personalized picture, a candle, matches, and a bamboo fork!",
  },
  {
    id: "cinnamon-roll-latte",
    desc: "Shaken espresso and house-made brown sugar cinnamon syrup, topped with a sweet cream cold foam infused with real molasses. It tastes exactly like a warm, freshly glazed cinnamon roll!",
  },
  {
    id: "iced-strawberry-matcha-latte",
    desc: "Made with a fresh, scratch-made strawberry sauce prepared entirely in-house. No artificial syrups—just pure, jammy fruit paired perfectly with premium, earthy matcha.",
  },
];
