import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("products router", () => {
  it("should list all products", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const products = await caller.products.list();

    expect(products).toBeDefined();
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  it("should list featured products", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const products = await caller.products.featured();

    expect(products).toBeDefined();
    expect(Array.isArray(products)).toBe(true);
    products.forEach((product) => {
      expect(product.featured).toBe(1);
    });
  });

  it("should get product by id", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const product = await caller.products.byId({ id: 1 });

    expect(product).toBeDefined();
    if (product) {
      expect(product.id).toBe(1);
      expect(product.title).toBeDefined();
      expect(product.price).toBeGreaterThan(0);
    }
  });

  it("should filter products by category", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const products = await caller.products.byCategory({ category: "Abstrato" });

    expect(products).toBeDefined();
    expect(Array.isArray(products)).toBe(true);
    products.forEach((product) => {
      expect(product.category).toBe("Abstrato");
    });
  });
});
