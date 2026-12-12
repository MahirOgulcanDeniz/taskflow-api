const fs = require('fs');
const path = require('path');

const LOG = path.join(__dirname, '../../logs/erisim.log');

// logs/ repoda yok, ilk çalıştırmada oluşsun
fs.mkdirSync(path.dirname(LOG), { recursive: true });

function logYaz(satir) {
  fs.appendFile(LOG, `${new Date().toISOString()} ${satir}\n`, (err) => {
    // log yazılamadı diye API durmasın
    if (err) console.error('Log yazılamadı:', err.message);
  });
}

module.exports = logYaz;
