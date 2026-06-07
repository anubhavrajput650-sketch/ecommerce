import Header from '../../components/Header';
import AddToCartButton from './AddToCartButton';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
};

export default async function ProductPage({ params }: { params: { id: string } }) {
  const r = await fetch(`${API_BASE}/api/products/${params.id}`, { cache: 'no-store' });
  const data = await r.json();
  const product = data.product as Product;

  return (
    <div>
      <Header />
      <main className="container" style={{ padding: '22px 16px 42px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, alignItems: 'start' }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: 420, objectFit: 'cover' }} />
          </div>
          <div>
            <div className="badge">{product.category}</div>
            <h2 style={{ margin: '10px 0 10px', fontSize: 34, letterSpacing: -0.6 }}>{product.name}</h2>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>{product.description}</p>
            <div style={{ marginTop: 14, fontSize: 26, fontWeight: 900 }}>${(product.price / 100).toFixed(2)}</div>

            <div style={{ marginTop: 18 }}>
              <AddToCartButton productId={product.id} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

