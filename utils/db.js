/*
  Penyimpanan data sederhana berbasis file JSON.
  Dipakai sebagai pengganti database SQLite supaya aplikasi tidak
  bergantung pada modul native yang sering gagal ter-install di
  layanan hosting gratis/terbatas.
*/

const fs   = require('fs');
const path = require('path');

const DATA_DIR  = path.join(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'calculations.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ nextId: 1, calculations: [] }, null, 2));
  }
}

function readStore() {
  ensureStore();
  try {
    const raw    = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.calculations)) parsed.calculations = [];
    if (!Number.isInteger(parsed.nextId)) parsed.nextId = 1;
    return parsed;
  } catch (err) {
    // File korup — cadangkan lalu mulai ulang supaya aplikasi tetap jalan
    try { fs.copyFileSync(DATA_FILE, DATA_FILE + '.rusak-' + Date.now()); } catch (_) {}
    const fresh = { nextId: 1, calculations: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(fresh, null, 2));
    return fresh;
  }
}

function writeStore(store) {
  ensureStore();
  const tmpFile = DATA_FILE + '.tmp';
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2));
  fs.renameSync(tmpFile, DATA_FILE);
}

function all() {
  return readStore().calculations;
}

function getById(id) {
  const idNum = Number(id);
  if (!Number.isFinite(idNum)) return null;
  return readStore().calculations.find(c => c.id === idNum) || null;
}

function insert(fields) {
  const store  = readStore();
  const id     = store.nextId++;
  const record = Object.assign({ id, created_at: new Date().toISOString() }, fields);
  store.calculations.push(record);
  writeStore(store);
  return record;
}

function remove(id) {
  const idNum = Number(id);
  const store = readStore();
  const before = store.calculations.length;
  store.calculations = store.calculations.filter(c => c.id !== idNum);
  writeStore(store);
  return store.calculations.length < before;
}

function stats() {
  const rows  = all();
  const total = rows.length;
  const avgMargin  = total ? rows.reduce((s, r) => s + (r.margin_actual || 0), 0) / total : 0;
  const totalBiaya = rows.reduce((s, r) => s + (r.total_batch || 0), 0);
  return { total, avg_margin: avgMargin, total_biaya: totalBiaya };
}

module.exports = { all, getById, insert, remove, stats };
