const logYaz = require('../utils/logYaz');

const YESIL = '\x1b[32m';
const KIRMIZI = '\x1b[31m';
const SIFIRLA = '\x1b[0m';

const logger = (req, res, next) => {
  const baslangic = Date.now();

  // status kodu yanıt gidince belli oluyor, o yüzden finish bekleniyor
  res.on('finish', () => {
    const sure = Date.now() - baslangic;
    const zaman = new Date().toLocaleString('tr-TR');
    const renk = res.statusCode < 400 ? YESIL : KIRMIZI;

    const url = req.originalUrl; // req.url router içinde /gorevler kısmını kaybediyor

    console.log(`${zaman} ${renk}[${res.statusCode}]${SIFIRLA} ${req.method.padEnd(7)} ${url.padEnd(30)} ${sure} ms`);
    logYaz(`${req.method} ${url} ${res.statusCode} ${sure}ms`);
  });

  next();
};

module.exports = logger;
