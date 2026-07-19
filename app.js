const express    = require('express');
const bodyParser = require('body-parser');
const path       = require('path');
const fs         = require('fs');

const calculatorRoutes = require('./routes/calculator');
const historyRoutes    = require('./routes/history');
const store             = require('./utils/db');
const { visitorMiddleware } = require('./utils/visitor');

const app  = express();
const PORT = process.env.PORT || 3000;

// Pastikan folder penyimpanan data & unduhan PDF selalu tersedia
['./data', './public/downloads'].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(visitorMiddleware);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', { title: 'Kalkulator HPP - UMKM Sembalun' });
});

app.get('/history', (req, res) => {
  res.render('history', { title: 'Riwayat - UMKM Sembalun' });
});

app.get('/detail/:id', (req, res) => {
  const calc = store.getById(req.params.id);
  if (!calc || calc.device_id !== req.deviceId) {
    return res.status(404).render('404', { title: '404' });
  }
  res.render('detail', {
    title: 'Detail - ' + calc.name,
    calculation: calc,
    items: calc.items || []
  });
});

app.use('/api/calculator', calculatorRoutes);
app.use('/api/history',    historyRoutes);

// 404 untuk rute yang tidak ada
app.use((req, res) => res.status(404).render('404', { title: '404' }));

// Penanganan error terpusat — selalu kirim variabel yang dibutuhkan view
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    title: 'Error',
    message: 'Terjadi kesalahan pada server. Silakan coba lagi.'
  });
});

app.listen(PORT, () => {
  console.log(`Kalkulator HPP UMKM Sembalun berjalan di port ${PORT}`);
  console.log(`Buka di browser: http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  console.log('\nServer dihentikan.');
  process.exit(0);
});
