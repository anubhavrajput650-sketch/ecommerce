'use client';

import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function AddToCartButton({ productId }: { productId: number }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  // Demo user id (no auth)
  const userId = 'demo-user';

  async function add() {
    setLoading(true);
    setMsg(null);
    try {
      const r = await fetch(`${API_BASE}/api/cart/${userId}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      if (!r.ok) {
        const e = await r.json().catch(() => ({}));
        throw new Error(e.error || 'Failed');
      }
      setMsg('Added to cart');
    } catch (err: any) {
      setMsg(err?.message || 'Error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button className="button" onClick={add} disabled={loading}>
        {loading ? 'Adding...' : 'Add to cart'}
      </button>
      {msg ? <div style={{ marginTop: 10, color: 'var(--muted)' }}>{msg}</div> : null}
    </div>
  );
}

