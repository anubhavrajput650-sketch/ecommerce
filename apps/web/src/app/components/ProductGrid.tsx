import Link from 'next/link';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
};

async function getProducts(): Promise<Product[]> {
  const r = await fetch(`${API_BASE}/api/products?limit=24`, { next: { revalidate: 60 } });
  const data = await r.json();
  return data.items as Product[];
}

export default async function ProductGrid() {
  const products = await getProducts();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
      {products.map((p) => (
        <Link key={p.id} href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
          <div className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
            <img
              src={p.imageUrl}
              alt={p.name}
              style={{ width: '100%', height: 170, objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6, minHeight: 36 }}>
                {p.name}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 10 }}>{p.category}</div>
              <div style={{ fontWeight: 900 }}>${(p.price / 100).toFixed(2)}</div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

