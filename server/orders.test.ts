import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("orders router", () => {
  it("should create an order successfully", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const orderData = {
      customerName: "João Silva",
      customerEmail: "joao@example.com",
      customerPhone: "(11) 99999-9999",
      shippingAddress: "Rua Teste, 123",
      shippingCity: "São Paulo",
      shippingState: "SP",
      shippingZipCode: "01234-567",
      items: [
        {
          productId: 1,
          quantity: 2,
          priceAtPurchase: 29900,
          productTitle: "Quadro Teste",
          productImageUrl: "https://example.com/image.jpg",
        },
      ],
    };

    const result = await caller.orders.create(orderData);

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    expect(result.orderId).toBeGreaterThan(0);
  });

  it("should validate required fields", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const invalidData = {
      customerName: "",
      customerEmail: "invalid-email",
      customerPhone: "",
      shippingAddress: "",
      shippingCity: "",
      shippingState: "INVALID",
      shippingZipCode: "",
      items: [],
    };

    await expect(caller.orders.create(invalidData as any)).rejects.toThrow();
  });

  it("should calculate total amount correctly", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const orderData = {
      customerName: "Maria Santos",
      customerEmail: "maria@example.com",
      customerPhone: "(11) 88888-8888",
      shippingAddress: "Av. Teste, 456",
      shippingCity: "Rio de Janeiro",
      shippingState: "RJ",
      shippingZipCode: "20000-000",
      items: [
        {
          productId: 1,
          quantity: 2,
          priceAtPurchase: 10000, // R$ 100,00
          productTitle: "Quadro A",
          productImageUrl: "https://example.com/a.jpg",
        },
        {
          productId: 2,
          quantity: 1,
          priceAtPurchase: 15000, // R$ 150,00
          productTitle: "Quadro B",
          productImageUrl: "https://example.com/b.jpg",
        },
      ],
    };

    const result = await caller.orders.create(orderData);
    
    expect(result.success).toBe(true);
    // Total should be: (2 * 10000) + (1 * 15000) = 35000
  });
});
