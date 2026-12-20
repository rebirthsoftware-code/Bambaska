# Bambaşka Waffle

Bambaşka Waffle'ın (Karabük) kurumsal web sitesi. Eski PHP sitesinin içeriği korunarak Next.js ile yeniden tasarlandı.

## Geliştirme

```bash
npm install
npm run dev
```

Site <http://localhost:3000> adresinde açılır.

## Komutlar

| Komut           | Açıklama                      |
| --------------- | ----------------------------- |
| `npm run dev`   | Geliştirme sunucusu           |
| `npm run build` | Üretim derlemesi              |
| `npm run start` | Üretim sunucusu               |
| `npm run lint`  | ESLint                        |

## Yapı

- `src/app/(site)` — herkese açık sayfalar: `/`, `/menu`, `/hakkimizda`, `/konseptimiz`, `/franchise`, `/iletisim`, `/aydinlatma-metni`
- `src/app/admin` — yönetim paneli, `src/app/api/admin/upload` — panelin dosya yükleme ucu
- `src/components` — paylaşılan bileşenler, `src/components/admin` — panelin düzenleyicileri
- `src/content` — panelden düzenlenebilen alanların tanımı (`schema.ts`) ve varsayılan içerik
- `src/data` — varsayılan menü, iletişim bilgileri ve navigasyon
- `src/lib` — içerik deposu (`content.ts`, `github.ts`), oturum (`auth.ts`), ayarlar (`config.ts`)
- `public/images`, `public/video` — varsayılan görseller ve videolar, `public/panel` — panelin uygulama simgeleri

## Yönetim paneli

Panel `/admin` adresindedir ve telefonda ana ekrana eklenip uygulama gibi açılabilir. Dört sekmesi vardır:

- **Menü:** fiyatlar, ürünler, kategoriler, fotoğraflar, toplu zam, ürünü sitede gizleme
- **Metinler:** bütün sayfalardaki başlık ve paragraflar
- **Görseller:** sayfa görselleri, videolar, mekân galerisi, Instagram şeridi
- **Bilgiler:** telefon, adres, e-posta, Instagram, harita

### Yılbaşı görünümü

Site, panelin **Bilgiler** sekmesindeki **Site teması** kartından üç duruma alınır:

- **Otomatik** (varsayılan): yılbaşı görünümü 1 Aralık'ta açılır, 5 Ocak'tan sonra kendiliğinden kapanır.
- **Yılbaşı**: tarih ne olursa olsun açık kalır.
- **Normal**: kapalıdır, site her zamanki hâlindedir.

Yılbaşı görünümü ayrı bir katmandır (`src/components/festive`, `public/images/yilbasi`, `globals.css` içindeki `[data-theme="yilbasi"]` kuralları); kapatıldığında sitenin her zamanki tasarımına dokunulmamış olur. Yılbaşı metinleri **Metinler** sekmesindeki **Yılbaşı** grubundan değişir.

### İçerik nerede durur?

Panel her şeyi bu deponun `content` dalına yazar: `content.json` (menü, metinler, bilgiler) ve `media/` (yüklenen dosyalar). Dal ilk kayıtta kendiliğinden oluşur ve içindeki `vercel.json` sayesinde Vercel bu dal için derleme başlatmaz; yani kaydetmek derleme hakkı harcamaz. Site içeriği GitHub'dan okur ve önbelleğe alır; panelde kaydedince önbellek anında yenilenir.

Yüklenen dosyalar jsDelivr üzerinden, kayıt anındaki commit'e sabitlenmiş bağlantılarla sunulur (`https://cdn.jsdelivr.net/gh/<depo>@<commit>/media/<dosya>`). Harici bir depolama servisi kullanılmaz.

Panelden yükleme sınırı dosya başına 4 MB'dir (fotoğraflar tarayıcıda küçültülür). Daha büyük bir video için dosyayı depoya ekleyin ve paneldeki **Bağlantı** düğmesine GitHub bağlantısını yapıştırın; panel onu CDN bağlantısına çevirir.

### Kurulum

Vercel → Project → Settings → Environment Variables altında iki değişken tanımlayın, ardından yeniden yayınlayın:

| Değişken         | Değer                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------- |
| `ADMIN_PASSWORD` | Panel şifresi, en az 8 karakter                                                         |
| `GITHUB_TOKEN`   | Yalnızca bu depo için, "Contents: Read and write" yetkili fine-grained erişim anahtarı |

Yerelde denemek için `.env.local` dosyasına `ADMIN_PASSWORD=...` ve `CONTENT_STORE=file` yazın; içerik `.data/` klasöründe tutulur.

## Franchise formu

Form bir Server Action ile sunucuda doğrulanır ve başvuru yönetim paneline düşer: `/admin/basvurular`.

- **Saklama:** Başvurular içerik dalındaki `private.enc` dosyasında tutulur. Depo herkese açık olduğu için dosya sunucudan çıkmadan şifrelenir (AES-256-GCM); depoda okunabilir kişisel veri bulunmaz.
- **Bildirim:** Panelde Başvurular sekmesinden "Bu cihazda bildirimleri aç" ile açılır. Yeni başvuru geldiğinde kayıtlı cihazlara Web Push bildirimi gider. iPhone'da bildirim yalnızca panel ana ekrana eklenip oradan açıldığında çalışır.
- **`PANEL_SECRET` (önerilir):** En az 32 karakterlik rastgele bir değer. Tanımlı değilse şifreleme anahtarı `GITHUB_TOKEN` değerinden türetilir; o durumda token yenilenince eski başvurular okunamaz ve bildirimler cihazlarda yeniden açılmalıdır. `PANEL_SECRET` eklendiğinde mevcut başvurular ilk kayıtta yeni anahtara taşınır.
- **`FRANCHISE_WEBHOOK_URL` (isteğe bağlı):** Tanımlıysa başvuru ayrıca JSON olarak o adrese POST edilir.

Başvuru ne panele ne de webhook adresine ulaşabilirse ziyaretçiye hata gösterilir; başvuru sessizce kaybolmaz. Bkz. `.env.example`.
