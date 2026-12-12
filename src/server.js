require('dotenv').config({ quiet: true });
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => {
  // port doluysa hata buraya düşüyor
  if (err) {
    console.error('Sunucu başlatılamadı:', err.message);
    process.exit(1);
  }
  console.log(`✅ TaskFlow API çalışıyor: http://localhost:${PORT}`);
});
