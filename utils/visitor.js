/*
  Memberi setiap pengunjung sebuah "device_id" acak lewat cookie,
  supaya riwayat perhitungan tiap orang terpisah — tanpa perlu
  bikin akun atau login. Cookie ini tersimpan 1 tahun di browser.
*/

const crypto = require('crypto');

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(';').forEach(pair => {
    const idx = pair.indexOf('=');
    if (idx === -1) return;
    const key = pair.slice(0, idx).trim();
    const val = pair.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  });
  return out;
}

function visitorMiddleware(req, res, next) {
  const cookies = parseCookies(req.headers.cookie);
  let deviceId = cookies.device_id;

  if (!deviceId) {
    deviceId = crypto.randomUUID();
    const oneYear = 60 * 60 * 24 * 365;
    res.setHeader('Set-Cookie', `device_id=${deviceId}; Max-Age=${oneYear}; Path=/; SameSite=Lax`);
  }

  req.deviceId = deviceId;
  next();
}

module.exports = { visitorMiddleware };
