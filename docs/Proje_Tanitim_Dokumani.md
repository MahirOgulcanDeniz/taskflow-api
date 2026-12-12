# TaskFlow – Proje Tanıtım Dokümanı

## 1. Amaç

TaskFlow, bir ekibin görevlerini tek yerden yönetmesini sağlayan bir REST API'dir. Node.js ve Express ile geliştirilmiştir. Arayüzü yoktur; Postman, web veya mobil uygulama gibi istemciler API'ye HTTP üzerinden bağlanır.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki işleri ve kimin neden sorumlu olduğunu takip etmek istemektedir. Sistem bu ihtiyacı şöyle karşılar:

- Ekip lideri yeni bir görev oluşturur ve bir çalışana atar (`atanan`).
- Göreve öncelik verilir (`oncelik`), böylece hangi işin önce yapılacağı bellidir.
- Çalışan ilerledikçe görevin durumunu günceller (`durum`).
- Ekip tüm görevleri listeler veya tek bir görevin detayına bakar.
- Gereksiz hale gelen görev silinir.

## 3. Veri Modeli

Sistemin tek kaynağı **görev**dir.

| Alan             | Tip           | Açıklama                                                          |
|------------------|---------------|-------------------------------------------------------------------|
| id               | number        | Sunucu tarafından `Date.now()` ile üretilir                       |
| baslik           | string        | Görevin adı, **zorunlu**                                          |
| aciklama         | string / null | Görevin detayı                                                    |
| durum            | string        | `bekliyor` (varsayılan), `devam-ediyor`, `tamamlandi`             |
| oncelik          | string        | `dusuk`, `orta` (varsayılan), `yuksek`                            |
| atanan           | string / null | Görevden sorumlu çalışan                                          |
| olusturmaTarihi  | string        | ISO 8601 tarih, sunucu tarafından atanır                          |
| guncellemeTarihi | string / null | Son güncelleme tarihi, görev hiç güncellenmediyse `null`          |

## 4. API Mimarisi

Bir istek sırasıyla şu katmanlardan geçer:

```
İstemci → logger → express.json() → /gorevler router'ı → dosya.js → data/gorevler.json
                                          ↓
                       eşleşen route yoksa 404, hata olursa hata handler'ı
```

| Dosya                      | Görevi                                                        |
|----------------------------|---------------------------------------------------------------|
| `src/server.js`            | `.env` ayarlarını yükler, sunucuyu başlatır                   |
| `src/app.js`               | Middleware'leri, router'ı ve hata yönetimini bir araya getirir |
| `src/routes/gorevler.js`   | Görev endpoint'leri (CRUD)                                    |
| `src/middleware/logger.js` | Her isteğin metodunu, adresini, sonucunu ve süresini loglar   |
| `src/utils/dosya.js`       | Görevleri JSON dosyasından okur ve dosyaya kaydeder           |
| `src/utils/logYaz.js`      | Log satırlarını `logs/erisim.log` dosyasına ekler             |

**Veri saklama:** Görevler JSON dosyasında tutulduğu için sunucu yeniden başlasa da kaybolmaz. Kaydetmeden önce dosyanın yedeği alınır, yeni içerik geçici dosyaya yazılıp asıl dosyanın yerine konur. Böylece yazma yarıda kesilirse mevcut veri bozulmaz.

## 5. Endpoint Listesi

| Metod  | URL           | Açıklama              | Başarılı | Hatalı                |
|--------|---------------|-----------------------|----------|-----------------------|
| GET    | /gorevler     | Tüm görevleri listele | 200      | –                     |
| GET    | /gorevler/:id | Tek görev getir       | 200      | 404 (görev yok)       |
| POST   | /gorevler     | Yeni görev ekle       | 201      | 400 (`baslik` eksik)  |
| PUT    | /gorevler/:id | Görevi güncelle       | 200      | 400 (`baslik` boş), 404 (görev yok) |
| DELETE | /gorevler/:id | Görevi sil            | 200      | 404 (görev yok)       |

Yanıtlar ortak bir biçim kullanır:

```json
{ "basarili": true, "data": { } }
{ "basarili": false, "hata": "Görev bulunamadı" }
```
