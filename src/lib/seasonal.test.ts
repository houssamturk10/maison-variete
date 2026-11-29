import { describe, expect, test } from "bun:test";
import { SEASONAL_PRODUCTS, getProductPrice } from "./catalog";

describe("seasonal items", () => {
  test("contains exactly two items at $10 each", () => {
    expect(SEASONAL_PRODUCTS).toHaveLength(2);
    expect(SEASONAL_PRODUCTS.map((product) => getProductPrice(product))).toEqual([10, 10]);
  });
  test("neither seasonal item offers add-ons", () => {
    expect(SEASONAL_PRODUCTS.map((product) => product.addOns)).toEqual([[], []]);
  });
});