'use client';

import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type Order = {
  id: number;
  status: string;
  total: number;
  createdAt: string;
  items: { id: number; quantity: number; unitPrice: number; product: { name: string; imageUrl: string } }[];
};

export default function OrdersPage() {
  const userId = 'demo-user';
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    (async () => {
      const r = await fetch(`${API_BASE}/api/orders/${userId}`);
      const data = await r.json();
      setOrders(data.orders);
    })();
  }, []);

  return (
    <div>
      <div className="container" style={{ padding: '22px 16px 42px' }}>
        <h2 style={{ margin: '0 0 6px' }}>Your Orders</h2>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Demo orders stored in SQLite.</p>

        <div style={{ marginTop: 18, display: 'grid', gap: 14 }}>
          {orders.length === 0 ? (
            <div className="card" style={{ padding: 16, color: 'var(--muted)' }}>No orders yet.</div>
          ) : (
            orders.map((o) => (
              <div key={o.id} className="card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 900 }}>Order #{o.id}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 12 }}>{new Date(o.createdAt).toLocaleString()}</div>
                  </div>
                  <div style={{ fontWeight: 900 }}>${(o.total / 100).toFixed(2)}</div>
                </div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '12px 0' }} />
                <div style={{ display: 'grid', gap: 8 }}>
                  {o.items.map((it) => (
                    <div key={it.id} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <img src={it.product.imageUrl} alt={it.product.name} style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: 13 }}>{it.product.name}</div>
                        <div style={{ color: 'var(--muted)', fontSize: 12 }}>Qty: {it.quantity}</div>
                      </div>
                      <div style={{ color: 'var(--muted)', fontWeight: 800 }}>${((it.unitPrice * it.quantity) / 100).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

