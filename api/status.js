export default async function handler(req, res) {
  const phone = String(req.query.phone || '').replace(/\D/g, '');
  if (!phone) {
    return res.status(400).json({ ok: false, error: 'Nomor wajib diisi' });
  }

  try {
    const response = await fetch(`http://nodecp.zyrostore.id:3196/api/status/${phone}`);
    const data = await response.json().catch(() => ({}));
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Gagal mengecek status: ' + (err.message || err)
    });
  }
}
