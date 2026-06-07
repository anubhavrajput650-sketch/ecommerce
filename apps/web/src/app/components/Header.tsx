import Link from 'next/link';

export default function Header() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 5, backdropFilter: 'blur(10px)', background: 'rgba(15,17,21,0.7)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
        <Link href="/" style={{ textDecoration: 'none', fontWeight: 900, letterSpacing: -0.4, fontSize: 20 }}>
          ShopSphere
          <span style={{ color: 'var(--brand)' }}>.</span>
        </Link>

        <nav style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <Link href="/" style={{ textDecoration: 'none', color: 'var(--muted)' }}>Home</Link>
          <Link href="/locator" style={{ textDecoration: 'none', color: 'var(--muted)' }}>Locator</Link>
          <Link href="/orders" style={{ textDecoration: 'none', color: 'var(--muted)' }}>Orders</Link>
          <Link href="/checkout" style={{ textDecoration: 'none', color: 'var(--muted)' }}>Cart / Checkout</Link>
        </nav>
      </div>
    </header>
  );
}

