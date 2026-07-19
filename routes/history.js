const express = require('express');
const router  = express.Router();
const store   = require('../utils/db');

router.get('/', (req, res) => {
  try {
    const rows = store.all()
      .filter(r => r.device_id === req.deviceId)
      .slice()
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 200)
      .map(r => ({
        id: r.id,
        name: r.name,
        kategori: r.kategori,
        hpp_per_porsi: r.hpp_per_porsi,
        harga_jual: r.harga_jual,
        margin_actual: r.margin_actual,
        porsi: r.porsi,
        target_margin: r.target_margin,
        total_batch: r.total_batch,
        created_at: r.created_at
      }));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stats', (req, res) => {
  try {
    const rows = store.all().filter(r => r.device_id === req.deviceId);
    const total = rows.length;
    const avgMargin  = total ? rows.reduce((s, r) => s + (r.margin_actual || 0), 0) / total : 0;
    const totalBiaya = rows.reduce((s, r) => s + (r.total_batch || 0), 0);
    res.json({ total, avg_margin: avgMargin, total_biaya: totalBiaya });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  const calc = store.getById(req.params.id);
  if (!calc || calc.device_id !== req.deviceId) {
    return res.status(404).json({ error: 'Tidak ditemukan' });
  }
  res.json({ calculation: calc, items: calc.items || [] });
});

router.delete('/:id', (req, res) => {
  try {
    const calc = store.getById(req.params.id);
    if (!calc || calc.device_id !== req.deviceId) {
      return res.status(404).json({ error: 'Tidak ditemukan' });
    }
    store.remove(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
