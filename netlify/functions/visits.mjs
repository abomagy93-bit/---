// Real visitor counter backed by hits.sh (free, no signup).
// Each page load calls this function once; the function fetches the hits.sh
// badge (one request = one counted hit) and returns the real hit total plus
// the owner's base of 1000 for past visits.
export default async () => {
  try {
    const r = await fetch('https://hits.sh/kareem-ashmawy.netlify.app.svg', {
      headers: { 'User-Agent': 'kareem-ashmawy-site-counter/1.0' },
      cache: 'no-store',
    });
    const t = await r.text();
    const m = t.match(/aria-label="hits: (\d+)"/);
    const hits = m ? parseInt(m[1], 10) : 0;
    return Response.json(
      { count: hits + 1000, hits },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (e) {
    return Response.json(
      { count: 1000, hits: 0, degraded: true },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }
};
