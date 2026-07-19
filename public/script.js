/* Kalkulator HPP Sembalun - logika sisi klien
   Menangani input bahan, slider margin, hasil perhitungan, dan tips */

let rows      = [];
let nextId    = 1;
let lastResult = null;
let saveTimeout = null;

const UNITS = [
  'gram','kg','ml','liter',
  'butir','buah','lembar','sachet',
  'sdm','sdt','pcs','porsi','bungkus','ikat'
];

// UTILS
function fmt(n)    { return Math.round(n).toLocaleString('id-ID'); }
function fmtK(n)   { return n >= 1e6 ? 'Rp ' + (n/1e6).toFixed(1) + ' jt' : 'Rp ' + fmt(n); }
function esc(s)    { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function toNum(v)  { return parseFloat(v) || 0; }

// MARGIN SLIDER
function initMarginSlider() {
  const slider = document.getElementById('margin-slider');
  const fill   = document.getElementById('margin-slider-fill');
  const display = document.getElementById('margin-display');
  if (!slider || !fill || !display) return;

  function update() {
    const val = slider.value;
    const pct = ((val - slider.min) / (slider.max - slider.min)) * 100;
    fill.style.width = pct + '%';
    display.textContent = val;
  }

  slider.addEventListener('input', update);
  update();
}

// ROW MANAGEMENT
function addRow(nama = '', qty = 1, sat = 'gram', harga = 0) {
  const id = 'r' + nextId++;
  rows.push({ id, nama, qty: toNum(qty), sat, harga: toNum(harga) });
  renderTable();
  updateBadge();
  updateGrandTotal();

  const tr = document.querySelector('#tbody tr:last-child');
  if (tr) {
    tr.style.animation = 'row-in 0.22s ease both';
    const firstInput = tr.querySelector('input[type="text"]');
    if (firstInput && !nama) setTimeout(() => firstInput.focus(), 50);
  }
}

function delRow(id) {
  const tr = document.getElementById('tr-' + id);
  if (tr) {
    tr.style.transition = 'all 0.18s ease';
    tr.style.opacity = '0';
    tr.style.transform = 'translateX(8px)';
    setTimeout(() => { rows = rows.filter(r => r.id !== id); renderTable(); updateBadge(); updateGrandTotal(); }, 180);
  } else {
    rows = rows.filter(r => r.id !== id); renderTable(); updateBadge(); updateGrandTotal();
  }
}

function updateRow(id, field, val) {
  const r = rows.find(x => x.id === id);
  if (!r) return;
  r[field] = (field === 'nama' || field === 'sat') ? val : toNum(val);
  updateSubtotals();
  updateGrandTotal();
}

function updateSubtotals() {
  rows.forEach(r => {
    const el = document.getElementById('sub-' + r.id);
    if (el) el.textContent = 'Rp ' + fmt(r.qty * r.harga);
  });
}

function updateGrandTotal() {
  const total = rows.reduce((s, r) => s + r.qty * r.harga, 0);
  const el = document.getElementById('grand-total');
  if (el) el.textContent = 'Total: Rp ' + fmt(total);
}

function updateBadge() {
  const el = document.getElementById('bahan-badge');
  if (el) el.textContent = rows.length + ' bahan';
}

function renderTable() {
  const tb = document.getElementById('tbody');
  if (!tb) return;
  tb.innerHTML = rows.map((r, idx) => `
    <tr id="tr-${r.id}">
      <td class="col-no" data-label="No"><span class="row-num">${idx + 1}</span></td>
      <td class="col-nama" data-label="Nama Bahan">
        <input type="text" value="${esc(r.nama)}" placeholder="cth: bawang merah"
          oninput="updateRow('${r.id}','nama',this.value)">
      </td>
      <td class="col-qty" data-label="Qty">
        <input type="number" value="${r.qty}" min="0" step="any"
          oninput="updateRow('${r.id}','qty',this.value)">
      </td>
      <td class="col-sat" data-label="Satuan">
        <select onchange="updateRow('${r.id}','sat',this.value)">
          ${UNITS.map(u => `<option${r.sat===u?' selected':''}>${u}</option>`).join('')}
        </select>
      </td>
      <td class="col-hrg" data-label="Harga (Rp)">
        <input type="number" value="${r.harga}" min="0" placeholder="0"
          oninput="updateRow('${r.id}','harga',this.value)">
      </td>
      <td class="col-tot" data-label="Subtotal">
        <span class="cell-total" id="sub-${r.id}">Rp ${fmt(r.qty * r.harga)}</span>
      </td>
      <td class="col-del" data-label="">
        <button class="btn-del-row" onclick="delRow('${r.id}')" title="Hapus baris">✕<span class="del-row-label"> Hapus Bahan Ini</span></button>
      </td>
    </tr>
  `).join('');
}

// CALCULATE
async function hitung() {
  if (rows.length === 0) return showToast('Tambahkan minimal 1 bahan dulu ya 😊', 'warn');

  const porsi        = toNum(document.getElementById('porsi')?.value) || 1;
  const targetMargin = toNum(document.getElementById('margin-slider')?.value || document.getElementById('margin')?.value);
  const hJualInput   = toNum(document.getElementById('hjual')?.value);

  const btn = document.querySelector('.btn-primary');
  if (!btn) return;
  const origHTML = btn.innerHTML;
  btn.innerHTML = '<span class="loading-spinner">⏳</span> Menghitung...';
  btn.disabled = true;

  try {
    const res = await fetch('/api/calculator/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: rows.map(r => ({ nama: r.nama, qty: r.qty, satuan: r.sat, harga: r.harga })),
        porsi, targetMargin, hJualInput
      })
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Terjadi kesalahan');

    lastResult = { ...result, porsi, targetMargin };
    renderResults(result, porsi, targetMargin);

    const btnSave = document.getElementById('btn-save');
    if (btnSave) btnSave.classList.add('visible');

    showToast('✅ Perhitungan selesai!', 'ok');
  } catch (err) {
    showToast('Gagal: ' + err.message, 'bad');
  } finally {
    btn.innerHTML = origHTML;
    btn.disabled  = false;
  }
}

// RENDER RESULTS
function renderResults(r, porsi, targetMargin) {
  const { totalBatch, hpp, hJualTarget, hJualFinal, marginAktual, profitPerPortsi, items } = r;

  // Metrics
  const isPositive = profitPerPortsi >= 0;
  document.getElementById('metric-grid').innerHTML = `
    <div class="metric-card">
      <div class="m-icon">💰</div>
      <div class="m-label">Total Biaya Produksi</div>
      <div class="m-val mono">Rp ${fmt(totalBatch)}</div>
      <div class="m-sub">${rows.length} jenis bahan</div>
    </div>
    <div class="metric-card highlight">
      <div class="m-icon">🏷️</div>
      <div class="m-label">HPP per Porsi</div>
      <div class="m-val mono">Rp ${fmt(hpp)}</div>
      <div class="m-sub">${fmt(porsi)} porsi sekali produksi</div>
    </div>
    <div class="metric-card">
      <div class="m-icon">💵</div>
      <div class="m-label">Harga Jual Disarankan</div>
      <div class="m-val mono">Rp ${fmt(hJualTarget)}</div>
      <div class="m-sub">target untung ${targetMargin}%</div>
    </div>
    <div class="metric-card">
      <div class="m-icon">${isPositive ? '📈' : '📉'}</div>
      <div class="m-label">Untung per Porsi</div>
      <div class="m-val mono ${isPositive ? 'positive' : 'negative'}">Rp ${fmt(profitPerPortsi)}</div>
      <div class="m-sub">untung ${marginAktual.toFixed(1)}%</div>
    </div>
  `;

  // Margin Analysis
  const ok   = marginAktual >= targetMargin;
  const mid  = marginAktual >= targetMargin * 0.6;
  const alertCls   = ok ? 'ok' : mid ? 'warn' : 'bad';
  const alertIcon  = ok ? '🎉' : mid ? '⚠️' : '🚨';
  const alertTitle = ok  ? 'Untungnya sudah sesuai target!'
    : mid ? 'Untungnya hampir sesuai target'
    : 'Untungnya masih jauh dari target';
  const alertMsg = ok
    ? `Untung kamu sekarang ${marginAktual.toFixed(1)}%, sudah lebih tinggi dari target ${targetMargin}%. Usahamu sudah menguntungkan!`
    : mid
    ? `Untung kamu sekarang ${marginAktual.toFixed(1)}%, target kamu ${targetMargin}%. Coba naikkan sedikit harga jual atau cari bahan yang lebih murah.`
    : `Untung kamu sekarang ${marginAktual.toFixed(1)}%, masih jauh dari target ${targetMargin}%. Coba cek lagi harga bahan atau harga jualnya.`;
  const barClsFill = ok ? '' : mid ? 'warn' : 'danger';
  // Skala bersama untuk bar & garis target, supaya keduanya sebanding
  const scaleMax    = Math.max(marginAktual, targetMargin, 1) * 1.15;
  const barPct      = Math.min(100, Math.max((marginAktual / scaleMax) * 100, 0));
  const targetLinePct = Math.min(100, Math.max((targetMargin / scaleMax) * 100, 0));

  document.getElementById('margin-body').innerHTML = `
    <div class="alert-box ${alertCls}">
      <div class="alert-icon">${alertIcon}</div>
      <div class="alert-text">
        <strong>${alertTitle}</strong>
        <span>${alertMsg}</span>
      </div>
    </div>
    <div class="margin-bar-container">
      <div class="margin-bar-header">
        <div class="margin-bar-left">Untung saat ini: <strong>${marginAktual.toFixed(1)}%</strong></div>
        <div class="margin-bar-right">Target: ${targetMargin}%</div>
      </div>
      <div class="bar-track">
        <div class="bar-fill ${barClsFill}" style="width:0%" id="bar-fill-anim"></div>
        <div class="bar-target-line" style="left:${targetLinePct}%"></div>
      </div>
    </div>
    <div class="compare-grid">
      <div class="compare-cell">
        <div class="cc-label">Harga Minimal (supaya tidak rugi)</div>
        <div class="cc-val">Rp ${fmt(hpp)}</div>
      </div>
      <div class="compare-cell">
        <div class="cc-label">Harga Sesuai Target Untung</div>
        <div class="cc-val">Rp ${fmt(hJualTarget)}</div>
      </div>
      <div class="compare-cell">
        <div class="cc-label">Harga Jual yang Dipakai</div>
        <div class="cc-val">Rp ${fmt(hJualFinal)}</div>
      </div>
      <div class="compare-cell">
        <div class="cc-label">Untung Total Sekali Produksi</div>
        <div class="cc-val">Rp ${fmt(profitPerPortsi * porsi)}</div>
      </div>
    </div>
  `;
  setTimeout(() => {
    const fill = document.getElementById('bar-fill-anim');
    if (fill) fill.style.width = Math.min(barPct, 100) + '%';
  }, 80);

  // Detail per bahan
  const sorted = [...items]
    .map(i => ({ ...i, subtotal: i.subtotal || i.qty * i.harga }))
    .sort((a, b) => b.subtotal - a.subtotal);

  document.getElementById('detail-body').innerHTML = `
    <div class="detail-list">
      ${sorted.map((i, idx) => {
        const pct = totalBatch > 0 ? (i.subtotal / totalBatch * 100) : 0;
        return `
          <div class="detail-item">
            <div class="di-rank">${idx + 1}</div>
            <div class="di-body">
              <div class="di-name">${esc(i.nama) || '(tanpa nama)'}</div>
              <div class="di-meta">${i.qty} ${i.satuan || ''} · Rp ${fmt(i.harga)} / ${i.satuan || 'unit'}</div>
              <div class="di-bar-wrap"><div class="di-bar-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="di-right">
              <span class="di-amount">Rp ${fmt(i.subtotal)}</span>
              <span class="di-pct">${pct.toFixed(1)}%</span>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;

  // Top 3 Podium
  const MEDALS = ['🥇', '🥈', '🥉'];
  const RANK_COLORS = ['#f0a030', '#7b78d4', '#d4632d'];
  const PODIUM_CLASSES = ['rank-1', 'rank-2', 'rank-3'];

  document.getElementById('top3-body').innerHTML = `
    <div class="podium-list">
      ${sorted.slice(0, 3).map((i, idx) => {
        const pct = totalBatch > 0 ? (i.subtotal / totalBatch * 100) : 0;
        return `
          <div class="podium-item ${PODIUM_CLASSES[idx]}">
            <div class="podium-medal">${MEDALS[idx]}</div>
            <div class="podium-body">
              <div class="podium-name">${esc(i.nama) || '(tanpa nama)'}</div>
              <div class="podium-bar-row">
                <div class="podium-track">
                  <div class="podium-fill" style="width:${pct}%;background:${RANK_COLORS[idx]}"></div>
                </div>
                <div class="podium-pct" style="color:${RANK_COLORS[idx]}">${pct.toFixed(1)}%</div>
              </div>
            </div>
            <div class="podium-cost">
              <div class="podium-cost-val">Rp ${fmt(i.subtotal)}</div>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;

  // Smart Tips
  const tips = buildTips(r, targetMargin, sorted, totalBatch, porsi);
  document.getElementById('tips-body').innerHTML = `
    <div class="tips-grid">
      ${tips.map(t => `
        <div class="tip-item">
          <div class="tip-icon-wrap">${t.icon}</div>
          <div>
            <div class="tip-title">${t.title}</div>
            <div class="tip-desc">${t.desc}</div>
          </div>
        </div>`).join('')}
    </div>
  `;

  /* Show section */
  const sec = document.getElementById('results-section');
  sec.classList.add('show');
  setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
}

// SMART TIPS ENGINE
function buildTips(r, targetMargin, sorted, totalBatch, porsi) {
  const tips = [];
  const { hpp, hJualFinal, marginAktual, profitPerPortsi } = r;

  if (marginAktual < targetMargin) {
    const naik = Math.ceil(hpp / (1 - targetMargin / 100));
    tips.push({ icon: '💡', title: 'Sesuaikan harga jual', desc: `Harga jual minimal Rp ${fmt(naik)} untuk untung ${targetMargin}%. Coba naikkan bertahap agar pelanggan tidak kaget.` });
  }
  if (sorted.length > 0 && (sorted[0].subtotal / totalBatch) > 0.4) {
    tips.push({ icon: '🔍', title: 'Fokus di bahan terbesar', desc: `"${sorted[0].nama || '-'}" menyumbang ${(sorted[0].subtotal/totalBatch*100).toFixed(0)}% biaya. Cari supplier lebih murah atau beli grosir.` });
  }
  if (marginAktual >= targetMargin && profitPerPortsi > 0) {
    const potensiMonthly = profitPerPortsi * porsi * 20;
    tips.push({ icon: '📦', title: 'Skala produksi lebih besar', desc: `Potensi profit ~Rp ${fmtK(potensiMonthly)} per bulan jika produksi 20x. Sudah saatnya tambah kapasitas!` });
  }
  if (hJualFinal <= hpp) {
    tips.push({ icon: '🚨', title: 'Bahaya: jual di bawah HPP!', desc: `Setiap porsi yang terjual merugi Rp ${fmt(hpp - hJualFinal)}. Naikkan harga segera!` });
  }
  tips.push({ icon: '📊', title: 'Rutin perbarui data harga', desc: 'Harga bahan bisa berubah tiap bulan. Simpan perhitungan ini dan bandingkan dengan bulan berikutnya.' });
  if (sorted.length >= 3) {
    tips.push({ icon: '🤝', title: 'Beli bahan bareng UMKM lain', desc: 'Pembelian kolektif bisa hemat 15–25% dari harga eceran. Hubungi komunitas UMKM Sembalun!' });
  }
  if (marginAktual >= 40) {
    tips.push({ icon: '🎯', title: 'Untung bagus! Coba variasi produk', desc: `Dengan untung ${marginAktual.toFixed(0)}%, usahamu sudah sehat. Pertimbangkan menambah varian baru untuk memperluas pasar.` });
  }

  return tips.slice(0, 4);
}

// SAVE
async function saveCalculation() {
  const nama = document.getElementById('nama')?.value || '';
  if (!nama.trim()) return showToast('Isi nama produk/perhitungan dulu ya 😊', 'warn');
  if (!lastResult)  return showToast('Klik "Hitung HPP" terlebih dahulu', 'warn');

  const porsi        = toNum(document.getElementById('porsi')?.value) || 1;
  const targetMargin = toNum(document.getElementById('margin-slider')?.value || document.getElementById('margin')?.value);
  const hJualInput   = toNum(document.getElementById('hjual')?.value);
  const kategori     = document.getElementById('kategori')?.value || '';
  const catatan      = document.getElementById('catatan')?.value || '';

  const btn = document.getElementById('btn-save');
  const orig = btn.innerHTML;
  btn.innerHTML = '<span class="loading-spinner">⏳</span> Menyimpan...';
  btn.disabled  = true;

  try {
    const res  = await fetch('/api/calculator/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nama.trim(), kategori, catatan,
        items: rows.map(r => ({ nama: r.nama, qty: r.qty, satuan: r.sat, harga: r.harga })),
        porsi, targetMargin, hJualInput
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
    showToast(`💾 Tersimpan! Lihat di menu Riwayat.`, 'ok');
    document.getElementById('nama').value = '';
  } catch (err) {
    showToast('Gagal: ' + err.message, 'bad');
  } finally {
    btn.innerHTML = orig;
    btn.disabled  = false;
  }
}

// TOAST
function showToast(msg, type = 'ok') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span class="toast-icon">${type === 'ok' ? '✅' : type === 'warn' ? '⚠️' : '❌'}</span><span>${msg}</span>`;
  document.body.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .3s, transform .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; setTimeout(() => el.remove(), 300); }, 3500);
}

// INIT
document.addEventListener('DOMContentLoaded', function () {
  initMarginSlider();

  const addBtn = document.getElementById('btn-add-row');
  if (addBtn) addBtn.addEventListener('click', () => addRow());

  /* Default rows */
  addRow('Bawang merah',  500, 'gram',  18000);
  addRow('Cabai rawit',   300, 'gram',  25000);
  addRow('Gula merah',    250, 'gram',  12000);
  addRow('Minyak goreng', 200, 'ml',    18000);
  addRow('Kemasan',        12, 'pcs',     600);
});
