import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    list: publicProcedure.query(async () => {
      const { getAllProducts } = await import("./db");
      return getAllProducts();
    }),
    featured: publicProcedure.query(async () => {
      const { getFeaturedProducts } = await import("./db");
      return getFeaturedProducts();
    }),
    byId: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      const { getProductById } = await import("./db");
      return getProductById(input.id);
    }),
    byCategory: publicProcedure.input(z.object({ category: z.string() })).query(async ({ input }) => {
      const { getProductsByCategory } = await import("./db");
      return getProductsByCategory(input.category);
    }),
  }),

  orders: router({
    create: publicProcedure
      .input(
        z.object({
          customerName: z.string().min(1),
          customerEmail: z.string().email(),
          customerPhone: z.string().min(1),
          shippingAddress: z.string().min(1),
          shippingCity: z.string().min(1),
          shippingState: z.string().length(2),
          shippingZipCode: z.string().min(1),
          items: z.array(
            z.object({
              productId: z.number(),
              quantity: z.number().min(1),
              priceAtPurchase: z.number(),
              productTitle: z.string(),
              productImageUrl: z.string(),
            })
          ),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const { createOrder, createOrderItems } = await import("./db");
        
        const totalAmount = input.items.reduce(
          (sum, item) => sum + item.priceAtPurchase * item.quantity,
          0
        );

        const orderId = await createOrder({
          userId: ctx.user?.id || 0,
          status: "pending",
          totalAmount,
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          customerPhone: input.customerPhone,
          shippingAddress: input.shippingAddress,
          shippingCity: input.shippingCity,
          shippingState: input.shippingState,
          shippingZipCode: input.shippingZipCode,
        });

        const orderItemsData = input.items.map((item) => ({
          orderId,
          productId: item.productId,
          quantity: item.quantity,
          priceAtPurchase: item.priceAtPurchase,
          productTitle: item.productTitle,
          productImageUrl: item.productImageUrl,
        }));

        await createOrderItems(orderItemsData);

        return { orderId, success: true };
      }),
    
    myOrders: protectedProcedure.query(async ({ ctx }) => {
      const { getUserOrders } = await import("./db");
      return getUserOrders(ctx.user.id);
    }),
    
    byId: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input, ctx }) => {
      const { getOrderById, getOrderItems } = await import("./db");
      const order = await getOrderById(input.id);
      
      if (!order || order.userId !== ctx.user.id) {
        throw new Error("Order not found");
      }
      
      const items = await getOrderItems(input.id);
      return { ...order, items };
    }),
  }),
});

export type AppRouter = typeof appRouter;
