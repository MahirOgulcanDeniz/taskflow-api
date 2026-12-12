const express = require('express');
const { gorevleriOku, gorevleriKaydet } = require('../utils/dosya');

const router = express.Router();

const KAYIT_HATASI = 'Değişiklik dosyaya kaydedilemedi';
const BASLIK_HATASI = 'baslik alanı zorunludur';

const baslikGecerli = (baslik) => typeof baslik === 'string' && baslik.trim() !== '';

router.get('/', (req, res) => {
  const gorevler = gorevleriOku();
  res.json({ basarili: true, adet: gorevler.length, data: gorevler });
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const bulunanGorev = gorevleriOku().find((gorev) => gorev.id === id);

  if (!bulunanGorev) {
    return res.status(404).json({ basarili: false, hata: 'Görev bulunamadı' });
  }

  res.json({ basarili: true, data: bulunanGorev });
});

router.post('/', (req, res, next) => {
  // body hiç gönderilmezse req.body undefined geliyor
  const { baslik, aciklama, durum, oncelik, atanan } = req.body || {};

  if (!baslikGecerli(baslik)) {
    return res.status(400).json({ basarili: false, hata: BASLIK_HATASI });
  }

  const yeniGorev = {
    id: Date.now(),
    baslik: baslik.trim(),
    aciklama: aciklama || null,
    durum: durum || 'bekliyor',
    oncelik: oncelik || 'orta',
    atanan: atanan || null,
    olusturmaTarihi: new Date().toISOString(),
    guncellemeTarihi: null,
  };

  const gorevler = gorevleriOku();
  gorevler.push(yeniGorev);
  if (!gorevleriKaydet(gorevler)) return next(new Error(KAYIT_HATASI));

  res.status(201).json({ basarili: true, mesaj: 'Görev eklendi', data: yeniGorev });
});

router.put('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const gorevler = gorevleriOku();
  const index = gorevler.findIndex((gorev) => gorev.id === id);

  if (index === -1) {
    return res.status(404).json({ basarili: false, hata: 'Görev bulunamadı' });
  }

  const yeniBilgiler = { ...req.body };

  // baslik göndermek şart değil ama gönderildiyse boş olamaz
  if ('baslik' in yeniBilgiler) {
    if (!baslikGecerli(yeniBilgiler.baslik)) {
      return res.status(400).json({ basarili: false, hata: BASLIK_HATASI });
    }
    yeniBilgiler.baslik = yeniBilgiler.baslik.trim();
  }

  gorevler[index] = {
    ...gorevler[index],
    ...yeniBilgiler,
    // body'den gelse bile bunlar değişmesin
    id: gorevler[index].id,
    olusturmaTarihi: gorevler[index].olusturmaTarihi,
    guncellemeTarihi: new Date().toISOString(),
  };
  if (!gorevleriKaydet(gorevler)) return next(new Error(KAYIT_HATASI));

  res.json({ basarili: true, data: gorevler[index] });
});

router.delete('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const gorevler = gorevleriOku();
  const index = gorevler.findIndex((gorev) => gorev.id === id);

  if (index === -1) {
    return res.status(404).json({ basarili: false, hata: 'Görev bulunamadı' });
  }

  const silinen = gorevler.splice(index, 1)[0];
  if (!gorevleriKaydet(gorevler)) return next(new Error(KAYIT_HATASI));

  res.json({ basarili: true, mesaj: 'Görev silindi', data: silinen });
});

module.exports = router;
