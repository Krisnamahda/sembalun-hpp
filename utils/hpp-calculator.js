function calculateHPP(items, porsi, targetMargin, hJualInput) {
  if (!items || items.length === 0) throw new Error('Minimal ada 1 bahan');

  const porsiNum  = parseFloat(porsi)        || 1;
  const marginNum = parseFloat(targetMargin) || 0;
  const hJualIn   = parseFloat(hJualInput)   || 0;

  const totalBatch = items.reduce((s, i) =>
    s + (parseFloat(i.qty) || 0) * (parseFloat(i.harga) || 0), 0);

  const hpp         = totalBatch / porsiNum;
  const hJualTarget = marginNum < 100 ? hpp / (1 - marginNum / 100) : hpp * 2;
  const hJualFinal  = hJualIn > 0 ? hJualIn : hJualTarget;
  const marginAkt   = hJualFinal > 0 ? ((hJualFinal - hpp) / hJualFinal) * 100 : 0;
  const profit      = hJualFinal - hpp;

  return {
    totalBatch:      Math.round(totalBatch),
    hpp:             Math.round(hpp),
    hJualTarget:     Math.round(hJualTarget),
    hJualFinal:      Math.round(hJualFinal),
    marginAktual:    parseFloat(marginAkt.toFixed(2)),
    profitPerPortsi: Math.round(profit),
    items: items.map(i => ({
      nama:     i.nama    || '',
      qty:      parseFloat(i.qty)   || 0,
      satuan:   i.satuan  || i.sat  || '',
      harga:    parseFloat(i.harga) || 0,
      subtotal: Math.round((parseFloat(i.qty) || 0) * (parseFloat(i.harga) || 0))
    }))
  };
}

function formatRupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

module.exports = { calculateHPP, formatRupiah };
