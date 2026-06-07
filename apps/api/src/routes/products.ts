import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

export const productsRouter = Router();

productsRouter.get('/', async (req, res) => {
  const q = z.string().optional().parse(req.query.q);
  const category = z.string().optional().parse(req.query.category);
  const limit = z.coerce.number().int().min(1).max(50).optional().parse(req.query.limit);

  const where: any = { isActive: true };
  if (category) where.category = category;
  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } }
    ];
  }

  const items = await prisma.product.findMany({
    where,
    take: limit ?? 24,
    orderBy: { createdAt: 'desc' }
  });

  res.json({ items });
});

productsRouter.get('/:id', async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product || !product.isActive) return res.status(404).json({ error: 'Not found' });
  res.json({ product });
});

