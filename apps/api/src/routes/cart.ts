import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

export const cartRouter = Router();

// Simple demo cart stored in-memory per process.
// For production, move cart to DB or client-side persistence.
const carts = new Map<string, { productId: number; quantity: number }[]>();

function getCart(userId: string) {
  const existing = carts.get(userId);
  if (existing) return existing;
  const created: { productId: number; quantity: number }[] = [];
  carts.set(userId, created);
  return created;
}

cartRouter.get('/:userId', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  const cart = getCart(userId);

  const productIds = cart.map((i) => i.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds }, isActive: true } });
  const byId = new Map(products.map((p) => [p.id, p]));

  const items = cart
    .map((i) => {
      const product = byId.get(i.productId);
      if (!product) return null;
      return {
        productId: i.productId,
        quantity: i.quantity,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl
        },
        lineTotal: product.price * i.quantity
      };
    })
    .filter(Boolean);

  const total = (items as any[]).reduce((sum, it) => sum + it.lineTotal, 0);
  res.json({ items, total });
});

cartRouter.post('/:userId/add', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  const body = z.object({ productId: z.coerce.number().int().positive(), quantity: z.coerce.number().int().min(1).max(99).default(1) }).parse(req.body);

  const product = await prisma.product.findUnique({ where: { id: body.productId } });
  if (!product || !product.isActive) return res.status(400).json({ error: 'Invalid product' });

  const cart = getCart(userId);
  const existing = cart.find((i) => i.productId === body.productId);
  if (existing) existing.quantity += body.quantity;
  else cart.push({ productId: body.productId, quantity: body.quantity });

  res.json({ ok: true });
});

cartRouter.post('/:userId/update', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  const body = z.object({ productId: z.coerce.number().int().positive(), quantity: z.coerce.number().int().min(0).max(99) }).parse(req.body);

  const cart = getCart(userId);
  const idx = cart.findIndex((i) => i.productId === body.productId);
  if (idx === -1) return res.json({ ok: true });
  if (body.quantity === 0) cart.splice(idx, 1);
  else cart[idx].quantity = body.quantity;

  res.json({ ok: true });
});

cartRouter.post('/:userId/clear', async (req, res) => {
  const userId = z.string().min(1).parse(req.params.userId);
  carts.set(userId, []);
  res.json({ ok: true });
});

