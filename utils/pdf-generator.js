const PDFDocument = require('pdfkit');
const fs          = require('fs');
const { formatRupiah } = require('./hpp-calculator');

function generatePDF(data, filename) {
  return new Promise((resolve, reject) => {
    try {
      const doc    = new PDFDocument({ size: 'A4', margin: 0 });
      const stream = fs.createWriteStream(filename);
      doc.pipe(stream);

      const W = 595, M = 50;

      // ── Header hijau ──
      doc.rect(0, 0, W, 100).fill('#1a5c38');
      doc.rect(0, 100, W, 6).fill('#f0a500');

      doc.fillColor('#ffffff')
         .fontSize(20).font('Helvetica-Bold')
         .text('Kalkulator HPP UMKM', M, 22);
      doc.fontSize(11).font('Helvetica')
         .text('Desa Sembalun – Laporan Harga Pokok Produksi', M, 48);

      const tgl = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      });
      doc.fontSize(9).fillColor('#a8d5b5').text(tgl, M, 72);

      // ── Nama produk ──
      let y = 128;
      if (data.name) {
        doc.fontSize(18).font('Helvetica-Bold').fillColor('#1a5c38')
           .text(data.name, M, y);
        y += 28;
      }
      if (data.kategori) {
        doc.fontSize(10).font('Helvetica').fillColor('#6b6560')
           .text('Kategori: ' + data.kategori, M, y);
        y += 18;
      }

      // ── Garis ──
      y += 4;
      doc.moveTo(M, y).lineTo(W - M, y).strokeColor('#e2ddd6').lineWidth(1).stroke();
      y += 14;

      // ── Ringkasan kotak ──
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#1a5c38').text('RINGKASAN HASIL', M, y);
      y += 18;

      const boxes = [
        { label: 'Total Biaya Produksi', value: formatRupiah(data.totalBatch), accent: false },
        { label: 'HPP per Porsi',        value: formatRupiah(data.hpp),         accent: true  },
        { label: 'Harga Jual Disarankan',value: formatRupiah(data.hJualTarget), accent: false },
        { label: 'Untung per Porsi',     value: formatRupiah(data.profitPerPortsi), accent: false },
        { label: 'Untung Saat Ini',      value: data.marginAktual.toFixed(1) + '%', accent: false },
        { label: 'Jumlah Porsi',         value: String(data.porsi || '-'),       accent: false },
      ];

      const bw = (W - M * 2 - 10) / 2;
      boxes.forEach((b, i) => {
        const bx = M + (i % 2) * (bw + 10);
        const by = y + Math.floor(i / 2) * 50;
        doc.rect(bx, by, bw, 42)
           .fill(b.accent ? '#d8f3dc' : '#f7f5f0')
           .stroke('#e2ddd6');
        doc.fontSize(9).font('Helvetica').fillColor('#6b6560')
           .text(b.label, bx + 10, by + 8);
        doc.fontSize(14).font('Helvetica-Bold')
           .fillColor(b.accent ? '#1a5c38' : '#1a1714')
           .text(b.value, bx + 10, by + 22, { width: bw - 20 });
      });

      y += Math.ceil(boxes.length / 2) * 50 + 16;

      doc.moveTo(M, y).lineTo(W - M, y).strokeColor('#e2ddd6').lineWidth(1).stroke();
      y += 14;

      // ── Tabel bahan ──
      doc.fontSize(12).font('Helvetica-Bold').fillColor('#1a5c38').text('DETAIL BAHAN BAKU', M, y);
      y += 18;

      const cols = { nama: M, qty: M + 190, sat: M + 260, hrg: M + 330, sub: M + 420 };

      doc.rect(M, y, W - M * 2, 22).fill('#1a5c38');
      doc.fontSize(8).font('Helvetica-Bold').fillColor('#ffffff');
      doc.text('NAMA BAHAN',  cols.nama + 4, y + 7);
      doc.text('QTY',         cols.qty,      y + 7);
      doc.text('SATUAN',      cols.sat,      y + 7);
      doc.text('HARGA',       cols.hrg,      y + 7);
      doc.text('SUBTOTAL',    cols.sub,      y + 7, { width: 80, align: 'right' });
      y += 22;

      data.items.forEach((item, i) => {
        if (y > 730) { doc.addPage(); y = 40; }
        if (i % 2 === 0) doc.rect(M, y, W - M * 2, 20).fill('#f7f5f0').stroke('#e2ddd6');
        doc.fontSize(9).font('Helvetica').fillColor('#1a1714');
        doc.text(item.nama    || '-', cols.nama + 4, y + 6, { width: 182 });
        doc.text(String(item.qty),    cols.qty,      y + 6);
        doc.text(item.satuan  || '-', cols.sat,      y + 6);
        doc.text(formatRupiah(item.harga).replace('Rp ', ''), cols.hrg, y + 6, { width: 82 });
        doc.text(formatRupiah(item.subtotal), cols.sub, y + 6, { width: 80, align: 'right' });
        y += 20;
      });

      doc.rect(M, y, W - M * 2, 22).fill('#f0a500');
      doc.fontSize(9).font('Helvetica-Bold').fillColor('#ffffff');
      doc.text('TOTAL BIAYA PRODUKSI', cols.nama + 4, y + 7);
      doc.text(formatRupiah(data.totalBatch), cols.sub, y + 7, { width: 80, align: 'right' });
      y += 22;

      if (data.catatan) {
        y += 14;
        doc.fontSize(10).font('Helvetica-Bold').fillColor('#1a5c38').text('Catatan:', M, y);
        y += 14;
        doc.fontSize(9).font('Helvetica').fillColor('#1a1714').text(data.catatan, M, y, { width: W - M * 2 });
      }

      // ── Footer ──
      doc.rect(0, 800, W, 42).fill('#1a5c38');
      doc.fontSize(8).font('Helvetica').fillColor('#a8d5b5')
         .text('Kalkulator HPP UMKM Desa Sembalun',
               0, 814, { align: 'center', width: W });

      doc.end();
      stream.on('finish', () => resolve(filename));
      stream.on('error',  reject);
    } catch (err) { reject(err); }
  });
}

module.exports = { generatePDF };
