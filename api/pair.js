export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, message: 'Method not allowed' });
  const base = (process.env.BOT_API_URL || 'http://node.jkt48node.id:3534').replace(/\/$/, '');
  try {
    const r = await fetch(`${base}/api/pair`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body || {})
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ ok: false, message: 'Gagal terhubung ke server bot: ' + e.message });
  }
}
