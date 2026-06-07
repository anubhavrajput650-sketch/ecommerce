'use client';

import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type Place = {
  place_id: string;
  name: string;
  vicinity?: string;
};

export default function LocatorPage() {
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [radius, setRadius] = useState(3000);
  const [results, setResults] = useState<Place[]>([]);
  const [status, setStatus] = useState<string>('');

  async function findNearby() {
    if (lat == null || lng == null) return;
    setStatus('Searching...');
    const r = await fetch(`${API_BASE}/api/places/nearby?lat=${lat}&lng=${lng}&radiusMeters=${radius}`);
    const data = await r.json();
    const list = (data?.data?.results ?? []) as Place[];
    setResults(list);
    setStatus(data?.data?.status ? `Google Places status: ${data.data.status}` : '');
  }

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus('Geolocation not available');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
      },
      () => setStatus('Location permission denied')
    );
  }, []);

  return (
    <div>
      <div className="container" style={{ padding: '22px 16px 42px' }}>
        <h2 style={{ margin: '0 0 6px' }}>Store Locator</h2>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Uses Google Places API (proxied by the backend).</p>

        <div style={{ marginTop: 18 }} className="card">
          <div style={{ padding: 16, display: 'grid', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Radius (meters)</div>
                <input className="input" type="number" min={100} max={50000} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
              </div>
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 6 }}>Coordinates</div>
                <div className="card" style={{ padding: 12 }}>
                  {lat != null && lng != null ? `${lat.toFixed(5)}, ${lng.toFixed(5)}` : 'Getting location...'}
                </div>
              </div>
            </div>

            <button className="button" disabled={lat == null || lng == null} onClick={findNearby}>
              Find nearby stores
            </button>

            {status ? <div style={{ color: 'var(--muted)' }}>{status}</div> : null}
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {results.map((p) => (
              <div key={p.place_id} className="card" style={{ padding: 14 }}>
                <div style={{ fontWeight: 900 }}>{p.name}</div>
                <div style={{ color: 'var(--muted)', marginTop: 6 }}>{p.vicinity ?? '—'}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

