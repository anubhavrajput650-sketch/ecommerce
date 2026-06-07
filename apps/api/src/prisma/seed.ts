import { prisma } from '../prismaClient.js';

const products = [
  {
    name: 'Aurora Wireless Headphones',
    description: 'Comfort fit, punchy bass, and all-day battery life.',
    price: 4999,
    imageUrl: 'https://images.unsplash.com/photo-1518441316845-78d4f7f8f7f7?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
  },
  {
    name: 'Nimbus Smart Watch',
    description: 'Fitness tracking, notifications, and a sleek display.',
    price: 7999,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
  },
  {
    name: 'Boreal Coffee Maker',
    description: 'Brew cafe-quality coffee at home.',
    price: 3499,
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    category: 'Home',
  },
  {
    name: 'Satin Bedding Set',
    description: 'Soft, breathable sheets with a luxurious feel.',
    price: 2599,
    imageUrl: 'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=800&q=80',
    category: 'Home',
  },
  {
    name: 'Trail Running Shoes',
    description: 'Lightweight cushioning designed for daily runs.',
    price: 5999,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
  },
  {
    name: 'Everyday Backpack',
    description: 'Durable build with organized compartments.',
    price: 3299,
    imageUrl: 'https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
  }
];

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { id: undefined as any },
      update: {},
      create: p
    }).catch(async () => {
      // If upsert fails due to undefined id, fallback to create-after-check by name.
      const exists = await prisma.product.findFirst({ where: { name: p.name } });
      if (!exists) await prisma.product.create({ data: p });
    });
  }

  // eslint-disable-next-line no-console
  console.log('Seed complete');
}

main().finally(async () => {
  await prisma.$disconnect();
});

