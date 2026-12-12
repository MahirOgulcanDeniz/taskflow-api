const fs = require('fs');
const path = require('path');

const DOSYA_YOLU = path.join(__dirname, '../../data/gorevler.json');
const YEDEK_YOLU = `${DOSYA_YOLU}.bak`;
const GECICI_YOL = `${DOSYA_YOLU}.tmp`;

// data/ da repoda yok, klasör olmazsa ilk kayıt hata verir
fs.mkdirSync(path.dirname(DOSYA_YOLU), { recursive: true });

function gorevleriOku() {
  try {
    const icerik = fs.readFileSync(DOSYA_YOLU, 'utf8');
    return JSON.parse(icerik);
  } catch (err) {
    if (err.code === 'ENOENT') return []; // henüz hiç görev eklenmemiş
    if (err instanceof SyntaxError) {
      console.error('gorevler.json bozuk, .bak yedeğinden geri dönülebilir:', err.message);
      return [];
    }
    throw err;
  }
}

function gorevleriKaydet(gorevler) {
  try {
    const metin = JSON.stringify(gorevler, null, 2);

    if (fs.existsSync(DOSYA_YOLU)) fs.copyFileSync(DOSYA_YOLU, YEDEK_YOLU);

    // direkt asıl dosyaya yazarken sunucu kapanırsa veri yarım kalır
    fs.writeFileSync(GECICI_YOL, metin, 'utf8');
    fs.renameSync(GECICI_YOL, DOSYA_YOLU);
    return true;
  } catch (err) {
    console.error('Görevler kaydedilemedi:', err.message);
    return false;
  }
}

module.exports = { gorevleriOku, gorevleriKaydet };
