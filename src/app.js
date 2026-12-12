const express = require('express');
const logger = require('./middleware/logger');
const gorevlerRouter = require('./routes/gorevler');

const app = express();

// json'dan önce olmalı, yoksa bozuk JSON gelen istekler loglanmıyor
app.use(logger);
app.use(express.json());

app.use('/gorevler', gorevlerRouter);

// buraya kadar hiçbir route yakalamadıysa adres yoktur
app.use((req, res) => {
  res.status(404).json({ basarili: false, hata: `Bulunamadı: ${req.method} ${req.originalUrl}` });
});

// next kullanılmıyor ama silme, Express hata handler'ını 4 parametreden tanıyor
app.use((err, req, res, next) => {
  console.error('Hata:', err.message);
  res.status(err.status || 500).json({ basarili: false, hata: err.message || 'Sunucu hatası' });
});

module.exports = app;
