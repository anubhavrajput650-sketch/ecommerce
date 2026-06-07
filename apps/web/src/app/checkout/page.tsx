'use client';

import { useEffect, useMemo, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type CartLine = {
  productId: number;
  quantity: number;
  product: { id: number; name: string; price: number; imageUrl: string };
  lineTotal: number;
};

type CartResponse = { items: CartLine[]; total: number };

export default function CheckoutPage() {
  const userId = 'demo-user';
  const [cart, setCart] = useState<CartResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderId, setOrderId] = useState<number | null>(null);

  async function loadCart() {
    const r = await fetch(`${API_BASE}/api/cart/${userId}`);
    const data = (await r.json()) as CartResponse;
    setCart(data);
  }

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalDollars = useMemo(() => {
    const total = cart?.total ?? 0;
    return (total / 100).toFixed(2);
  }, [cart]);

  async function updateQty(productId: number, quantity: number) {
    await fetch(`${API_BASE}/api/cart/${userId}/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    await loadCart();
  }

  async function checkout() {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}/api/orders/${userId}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingName,
          shippingAddress,
          paymentMethod: 'demo'
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.error || 'Checkout failed');
      setOrderId(data.order.id);
      await loadCart();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="container" style={{ padding: '22px 16px 42px' }}>
        <h2 style={{ margin: '0 0 6px' }}>Cart & Checkout</h2>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Demo checkout places an order in the backend.</p>

        <div style={{ marginTop: 18 }} className="card">
          <div style={{ padding: 16 }}>
            {!cart || cart.items.length === 0 ? (
              <div style={{ color: 'var(--muted)' }}>Your cart is empty.</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 18 }}>
                <div>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {cart.items.map((line) => (
                      <div key={line.productId} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <img src={line.product.imageUrl} alt={line.product.name} style={{ width: 68, height: 68, objectFit: 'cover', borderRadius: 12 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 900 }}>{line.product.name}</div>
                          <div style={{ color: 'var(--muted)', fontSize: 12 }}>${(line.product.price / 100).toFixed(2)}</div>
                        </div>
                        <div style={{ width: 190, display: 'flex', justifyContent: 'flex-end', gap: 8, alignItems: 'center' }}>
                          <input
                            className="input"
                            style={{ width: 90, textAlign: 'center' }}
                            type="number"
                            min={0}
                            max={99}
                            value={line.quantity}
                            onChange={(e) => updateQty(line.productId, Number(e.target.value))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 900, marginBottom: 10 }}>Order summary</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', marginBottom: 8 }}>
                    <span>Subtotal</span>
                    <span>${totalDollars}</span>
                  </div>
                  <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '12px 0' }} />
                  <div style={{ display: 'grid', gap: 10 }}>
                    <input className="input" placeholder="Full name" value={shippingName} onChange={(e) => setShippingName(e.target.value)} />
                    <textarea
                      className="input"
                      placeholder="Shipping address"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      rows={3}
                      style={{ resize: 'none' }}
                    />
                    <button className="button" onClick={checkout} disabled={loading || !shippingName || !shippingAddress}>
                      {loading ? 'Placing...' : 'Place order (demo)'}
                    </button>
                    {orderId ? <div style={{ color: 'var(--muted)' }}>Order placed! ID: {orderId}</div> : null}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

