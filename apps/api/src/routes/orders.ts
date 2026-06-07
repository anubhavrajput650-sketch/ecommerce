import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

export const ordersRouter = Router();

const carts = (globalThis as any).__ecommerce_carts as Map<string, { productId: number; quantity: number }[]> | undefined;
// We mirror cart storage logic by requiring cart endpoints to be called first.
// In real implementation, carts should be centralized in a module.

ordersRouter.post('/:userId/checkout', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  const body = z.object({
    shippingName: z.string().min(1),
    shippingAddress: z.string().min(1),
    paymentMethod: z.enum(['demo']).default('demo')
  }).parse(req.body);

  // This app uses a demo checkout; we store orders based on the cart from the cart router.
  // We approximate by reading the cart module’s data: in dev this is fine; for strict production centralize.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cartModule = await import('../routes/cart.js');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const internalCarts: Map<string, { productId: number; quantity: number }[]> = (cartModule as any).carts;

  const cart = internalCarts?.get(userId) ?? [];
  if (cart.length === 0) return res.status(400).json({ error: 'Cart is empty' });

  const productIds = cart.map((c) => c.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds }, isActive: true } });
  const productById = new Map(products.map((p) => [p.id, p]));

  const orderItems = cart.map((c) => {
    const p = productById.get(c.productId);
    if (!p) throw new Error('Invalid product in cart');
    return { productId: p.id, quantity: c.quantity, unitPrice: p.price };
  });

  const subtotal = orderItems.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);

  const order = await prisma.order.create({
    data: {
      userId,
      shippingName: body.shippingName,
      shippingAddress: body.shippingAddress,
      paymentMethod: body.paymentMethod,
      subtotal,
      total: subtotal,
      status: 'PLACED',
      items: {
        create: orderItems.map((it) => ({
          productId: it.productId,
          quantity: it.quantity,
          unitPrice: it.unitPrice
        }))
      }
    },
    include: { items: true }
  });

  internalCarts.set(userId, []);

  res.json({ order });
});

ordersRouter.get('/:userId', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } }
  });
  res.json({ orders });
});

