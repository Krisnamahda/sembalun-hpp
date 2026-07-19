const express = require('express');
const router  = express.Router();
const path    = require('path');
const fs      = require('fs');

const { calculateHPP } = require('../utils/hpp-calculator');
const { generatePDF }  = require('../utils/pdf-generator');
const store             = require('../utils/db');

router.post('/calculate', (req, res) => {
  try {
    const { items, porsi, targetMargin, hJualInput } = req.body;
    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ error: 'Minimal 1 bahan harus diisi' });
    }
    res.json(calculateHPP(items, porsi, targetMargin, hJualInput));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/save', (req, res) => {
  try {
    const { name, kategori, catatan, items, porsi, targetMargin, hJualInput } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'Nama wajib diisi' });
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Minimal 1 bahan' });

    const c = calculateHPP(items, porsi, targetMargin, hJualInput);

    const record = store.insert({
      device_id:        req.deviceId,
      name:             name.trim(),
      kategori:         kategori || '',
      catatan:          catatan || '',
      total_batch:      c.totalBatch,
      hpp_per_porsi:    c.hpp,
      harga_jual:       c.hJualFinal,
      margin_actual:    c.marginAktual,
      porsi:            parseInt(porsi, 10) || 1,
      target_margin:    parseFloat(targetMargin) || 0,
      profit_per_porsi: c.profitPerPortsi,
      items:            c.items
    });

    res.json({ success: true, id: record.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/export/:id', async (req, res) => {
  const calc = store.getById(req.params.id);
  if (!calc || calc.device_id !== req.deviceId) {
    return res.status(404).json({ error: 'Tidak ditemukan' });
  }

  const dir = path.join(__dirname, '../public/downloads');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `hpp-${calc.id}-${Date.now()}.pdf`);

  const data = {
    name: calc.name,
    kategori: calc.kategori,
    catatan: calc.catatan,
    totalBatch: calc.total_batch,
    hpp: calc.hpp_per_porsi,
    hJualTarget: calc.harga_jual,
    hJualFinal: calc.harga_jual,
    marginAktual: calc.margin_actual,
    profitPerPortsi: calc.profit_per_porsi,
    porsi: calc.porsi,
    items: (calc.items || []).map(i => ({
      nama: i.nama, qty: i.qty, satuan: i.satuan, harga: i.harga, subtotal: i.subtotal
    }))
  };

  try {
    await generatePDF(data, file);
    res.download(file, `HPP-${calc.name}.pdf`, () => {
      setTimeout(() => { if (fs.existsSync(file)) fs.unlinkSync(file); }, 15000);
    });
  } catch (pe) {
    res.status(500).json({ error: 'Gagal membuat PDF: ' + pe.message });
  }
});

module.exports = router;
