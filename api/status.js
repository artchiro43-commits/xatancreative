export default async function handler(req, res) {
  const base = (process.env.BOT_API_URL || 'http://node.jkt48node.id:3534').replace(/\/$/, '');
  const number = req.query?.number ? `?number=${encodeURIComponent(req.query.number)}` : '';
  try {
    const r = await fetch(`${base}/api/status${number}`);
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ ok: false, message: 'Gagal cek status server: ' + e.message });
  }
}
