import Link from 'next/link';
import ProductGrid from './components/ProductGrid';
import Header from './components/Header';

export default async function HomePage() {
  return (
    <div>
      <Header />
      <main className="container" style={{ padding: '18px 0 42px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="badge">Free delivery over $50</div>
            <h1 style={{ margin: '10px 0 8px', fontSize: 34, letterSpacing: -0.5 }}>Shop the best deals</h1>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Amazon-inspired UI with a fully working cart + checkout.</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/locator" className="button" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
              Store Locator
            </Link>
            <Link href="/checkout" className="button" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', background: 'rgba(255,153,0,0.85)' }}>
              Checkout
            </Link>
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <ProductGrid />
        </div>
      </main>
    </div>
  );
}

