# TaskFlow API

Ekip içindeki görevleri takip etmek için yazdığım küçük bir REST API. Görev ekleyip birine atayabiliyor, durumunu ve önceliğini güncelleyebiliyorsunuz. Node.js ile Backend Programlama eğitiminin bitirme projesi.

Senaryo, veri modeli ve mimari için: [Proje Tanıtım Dokümanı](docs/Proje_Tanitim_Dokumani.md)

## Kurulum

Bilgisayarınızda Node.js 20 veya üstü kurulu olmalı.

```bash
git clone https://github.com/MahirOgulcanDeniz/taskflow-api.git
cd taskflow-api
npm install
npm run dev
```

Terminalde `✅ TaskFlow API çalışıyor` yazısını görünce `http://localhost:3000/gorevler` adresini açabilirsiniz. İlk açılışta liste boş gelir, çünkü veri dosyası repoda yok; ilk görevi ekleyince `data/gorevler.json` oluşuyor.

Başka bir port kullanmak isterseniz `.env.example` dosyasını `.env` adıyla kopyalayıp `PORT` değerini değiştirin. Kod değiştikçe yeniden başlamasını istemiyorsanız `npm run dev` yerine `npm start` yeterli.

## Endpoint'ler

| Metod | URL | Ne yapar |
|---|---|---|
| GET | /gorevler | Tüm görevleri listeler |
| GET | /gorevler/:id | Tek görevi getirir |
| POST | /gorevler | Yeni görev ekler |
| PUT | /gorevler/:id | Görevi günceller |
| DELETE | /gorevler/:id | Görevi siler |

POST için örnek body (sadece `baslik` zorunlu):

```json
{
  "baslik": "Giriş ekranını tasarla",
  "aciklama": "Mobil görünüm de hazırlanacak",
  "oncelik": "yuksek",
  "atanan": "Ahmet"
}
```

Gelen istekler hem terminale hem `logs/erisim.log` dosyasına yazılıyor.

## Postman testleri

Ekran görüntüleri [docs/postman](docs/postman) klasöründe. Başarılı isteklerin yanında 400 ve 404 dönen durumlar da var.

## Kullanılanlar

Node.js, Express 5, dotenv

## Geliştirici

Mahir Oğulcan Deniz
