import type { AddOn } from "@/lib/selection";

export type CatalogProduct = {
  id: string;
  name: string;
  desc: string;
  price: number;
  prices?: Partial<Record<Serving, number>>;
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
    image: "/__l5e/assets-v1/edb18f6b-a79f-4eff-a366-921f3acb02fa/cookie-vanilla.png",
  },
  {
    id: "cinnamon",
    name: "Cinnamon",
    desc: "A soft, chewy cookie perfectly mixed with cinnamon sugar.",
    price: 3.0,
    addOns: [{ id: "cinnamon-sugar", label: "Cinnamon Sugar", price: 0 }],
    image: "/__l5e/assets-v1/151e4858-248e-4550-8a20-9b132d25c404/cookie-cinnamon.jpg",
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
    image: "/__l5e/assets-v1/2b0416b0-1d5c-4817-896a-4e5ce84bbefe/cookie-chocolate-chunks.png",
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
    image: "/__l5e/assets-v1/d596d7eb-0948-4392-9ca6-aad366fe31c5/cookie-cookies-cream.png",
  },
  {
    id: "peanut-butter",
    name: "Peanut Butter",
    desc: "A soft, chewy cookie filled with creamy peanut butter, milk and white chocolate, and salty pretzels.",
    price: 3.5,
    addOns: [
      { id: "sea-salt", label: "Sea Salt", price: 0 },
      { id: "extra-choc", label: "Extra Chocolate Chunks", price: 0.5 },
      { id: "extra-pretzels", label: "Extra Pretzels", price: 0.5 },
      { id: "extra-pb", label: "Extra Peanut Butter", price: 0.5 },
    ],
    image: "/__l5e/assets-v1/ab6bbec8-f10f-4278-877e-6a9b99c04e4f/cookie-peanut-butter.png",
  },
];

export const MATCHA_PRODUCTS: CatalogProduct[] = [
  {
    id: "iced-vanilla-matcha-latte",
    name: "Iced Vanilla Matcha Latte",
    desc: "Vibrant, earthy green tea matcha sweetened with a touch of smooth vanilla.",
    price: 4.0,
    addOns: [
      { id: "extra-matcha", label: "Extra Matcha", price: 1 },
      { id: "extra-vanilla", label: "Extra Vanilla Syrup", price: 0.75 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 1.5 },
      { id: "matcha-cold-foam", label: "Matcha Sweet Cream Cold Foam", price: 1.75 },
    ],
    image: "/__l5e/assets-v1/683848ed-0c02-4eed-a071-c85b6ad68d48/matcha-vanilla.jpg",
  },
  {
    id: "iced-strawberry-matcha-latte",
    name: "Iced Strawberry Matcha Latte",
    desc: "Layers of sweet, house-made strawberry compote, chilled milk, and premium matcha.",
    price: 4.5,
    addOns: [
      { id: "extra-matcha", label: "Extra Matcha", price: 1 },
      { id: "extra-strawberry", label: "Extra Strawberry Sauce", price: 1 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 1.5 },
      { id: "strawberry-cold-foam", label: "Strawberry Sweet Cream Cold Foam", price: 1.75 },
      { id: "matcha-cold-foam", label: "Matcha Sweet Cream Cold Foam", price: 1.75 },
    ],
    image: "/__l5e/assets-v1/839292ee-2f46-4737-9e33-f144554e5282/strawberry-matcha-3.png",
  },
];

export const CAKE_PRODUCTS: CatalogProduct[] = [
  {
    id: "orange-loaf",
    name: "Orange Loaf",
    desc: `A moist orange cake infused with fresh, zesty citrus and topped with a sweet orange glaze.
7-8 serving`,
    price: 20,
    addOns: [{ id: "candied-oranges", label: "Candied Oranges", price: 2 }],
    image: "/__l5e/assets-v1/51c22b0a-2c55-4211-a845-8c88a58e23fb/cake-orange-loaf.jpg"
  },
  {
    id: "strawberry-cream",
    name: "Strawberry & Cream",
    desc: "Layers of fluffy vanilla sponge cake filled with house-made strawberry compote and fresh strawberries.",
    price: 20,
    prices: {
      "5-6": 20,
      "8-10": 30
    },
    hasServing: true,
    addOns: [
      { id: "extra-strawberry-sauce", label: "Extra Strawberry Sauce", price: 3 },
      { id: "fresh-strawberries", label: "Fresh Strawberries", price: 2 },
    ],
    image: "/__l5e/assets-v1/69b26e5d-aae4-4de6-bdcf-62a457856357/cake-strawberry-cream.jpg"
  },
  {
    id: "triple-chocolate",
    name: "Triple Chocolate",
    desc: "Decadent chocolate cake layers filled with smooth chocolate cream and finished with a rich chocolate ganache.",
    price: 20,
    prices: {
      "5-6": 20,
      "8-10": 30
    },
    hasServing: true,
    addOns: [
      { id: "berry-sauce", label: "Berry Sauce", price: 3 },
      { id: "peanut-butter", label: "Peanut Butter", price: 2 },
      { id: "chocolate-chips", label: "Chocolate Chips", price: 2 },
      { id: "candied-oranges", label: "Candied Oranges", price: 2 },
    ],
    image: "/__l5e/assets-v1/58a4dadd-92d5-4c52-986b-c430ce46a3d5/cake-triple-chocolate.jpg"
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
      { id: "banana-cold-foam", label: "Banana Sweet Cream Cold Foam", price: 1.5 },
      { id: "cinnamon-cold-foam", label: "Cinnamon Sweet Cream Cold Foam", price: 1 },
    ],
    image: "/__l5e/assets-v1/d6017188-e640-4608-93f2-9dc1222c77a6/coffee-americano.jpg",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    desc: "Bold espresso and chilled milk over ice. Simple and classic.",
    price: 3.0,
    addOns: [{ id: "extra-espresso", label: "Extra Espresso Shot", price: 1 }],
    image: "/__l5e/assets-v1/09df241f-49bd-4976-a60e-5553e5328f98/coffee-latte.jpg",
  },
  {
    id: "vanilla-iced-latte",
    name: "Vanilla Iced Latte",
    desc: "Our smooth signature iced latte infused with sweet vanilla.",
    price: 3.5,
    addOns: [
      { id: "extra-espresso", label: "Extra Espresso Shot", price: 1 },
      { id: "extra-vanilla", label: "Extra Vanilla Syrup", price: 0.75 },
      { id: "vanilla-cold-foam", label: "Vanilla Sweet Cream Cold Foam", price: 1.5 },
    ],
    image: "/__l5e/assets-v1/3f90f195-afda-45d2-85cc-ad6379b8be89/coffee-vanilla-latte.png",
  },
  {
    id: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    desc: "Bold espresso sweetened with rich, velvety condensed milk.",
    price: 3.5,
    addOns: [
      { id: "extra-condensed-milk", label: "Extra Condensed Milk", price: 0.75 },
      { id: "extra-espresso", label: "Extra Espresso Shot", price: 1 },
    ],
    image: "/__l5e/assets-v1/91305eb1-1420-44b5-aa80-1f48c18558cc/coffee-spanish-latte.png",
  },
  {
    id: "cinnamon-roll-latte",
    name: "Cinnamon Roll Latte",
    desc: "Espresso and chilled milk infused with warm cinnamon-sugar flavors.",
    price: 4.0,
    addOns: [
      { id: "extra-espresso", label: "Extra Espresso Shot", price: 1 },
      { id: "extra-brown-sugar-cinnamon", label: "Extra Brown Sugar Cinnamon Syrup", price: 0.75 },
      { id: "cinnamon-cold-foam", label: "Cinnamon Sweet Cream Cold Foam", price: 1 },
    ],
    image: "/__l5e/assets-v1/28b9d9db-00ea-4485-a1da-7149e52fe75c/coffee-cinnamon-roll-latte.png",
  },
];

export type Serving = "5-6" | "7-8" | "8-10";
export const SERVING_LABELS: Record<Serving, string> = {
  "5-6": "5–6 Servings",
  "7-8": "7–8 Servings",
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
    const price = product.prices[serving as Serving];
    if (price !== undefined) return price;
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
