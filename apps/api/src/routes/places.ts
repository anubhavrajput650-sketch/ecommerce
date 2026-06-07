import { Router } from 'express';
import { z } from 'zod';

export const placesRouter = Router();

placesRouter.get('/nearby', async (req, res) => {
  // Proxy Google Places (server-side) so API key is not exposed to browser.
  const q = z.object({
    lat: z.coerce.number().min(-90).max(90),
    lng: z.coerce.number().min(-180).max(180),
    radiusMeters: z.coerce.number().int().min(1).max(50000).optional().default(3000)
  }).parse(req.query);

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'GOOGLE_PLACES_API_KEY not configured' });

  const url = new URL('https://maps.googleapis.com/maps/api/place/nearbysearch/json');
  url.searchParams.set('location', `${q.lat},${q.lng}`);
  url.searchParams.set('radius', String(q.radiusMeters));
  url.searchParams.set('type', 'store');
  url.searchParams.set('key', apiKey);

  const r = await fetch(url.toString());
  const data = await r.json();

  res.json({ data });
});

