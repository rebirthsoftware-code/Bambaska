import { categories as defaultMenu, type Category } from "@/data/menu";
import { site as staticSite } from "@/data/site";

/* ───────────── Site details ───────────── */

export type SiteInfo = {
  description: string;
  phone: string;
  email: string;
  address: string;
  addressShort: string;
  instagram: string;
  instagramHandle: string;
  mapsLink: string;
  mapsEmbed: string;
  foundedYear: number;
};

export const defaultSite: SiteInfo = {
  description: staticSite.description,
  phone: staticSite.phone,
  email: staticSite.email,
  address: staticSite.address,
  addressShort: staticSite.addressShort,
  instagram: staticSite.instagram,
  instagramHandle: staticSite.instagramHandle,
  mapsLink: staticSite.mapsLink,
  mapsEmbed: staticSite.mapsEmbed,
  foundedYear: staticSite.foundedYear,
};

export const siteFields: {
  key: keyof SiteInfo;
  label: string;
  hint?: string;
  multiline?: boolean;
  type?: string;
}[] = [
  { key: "phone", label: "Telefon", type: "tel" },
  { key: "address", label: "Adres (tam)" },
  {
    key: "addressShort",
    label: "Adres (kısa)",
    hint: "Açılışta ve menüde görünür.",
  },
  { key: "email", label: "E-posta", type: "email" },
  { key: "instagram", label: "Instagram bağlantısı", type: "url" },
  { key: "instagramHandle", label: "Instagram kullanıcı adı" },
  { key: "mapsLink", label: "Yol tarifi bağlantısı", type: "url" },
  {
    key: "mapsEmbed",
    label: "Harita gömme bağlantısı",
    hint: "Google Haritalar → Paylaş → Harita yerleştir içindeki src adresi.",
    type: "url",
  },
  {
    key: "description",
    label: "Kısa tanıtım",
    hint: "Alt bilgide ve arama sonuçlarında görünür.",
    multiline: true,
  },
  { key: "foundedYear", label: "Kuruluş yılı", type: "number" },
];

/* ───────────── Texts ───────────── */

export type TextField = {
  key: string;
  group: string;
  label: string;
  value: string;
  multiline?: boolean;
  /** One entry per line. */
  list?: boolean;
  /** Supports *yıldız* around the word set in handwriting. */
  accent?: boolean;
  /** Supports {yıl}, replaced with the year being welcomed. */
  year?: boolean;
};

const y = staticSite.foundedYear;

export const textFields: TextField[] = [
  // Anasayfa
  {
    group: "Anasayfa",
    key: "home.hero.title",
    label: "Açılış başlığı",
    accent: true,
    value: "Her lokmada *bambaşka* bir mutluluk.",
  },
  {
    group: "Anasayfa",
    key: "home.hero.lede",
    label: "Açılış açıklaması",
    multiline: true,
    value: `Taptaze pişen waffle, Belçika çikolatası ve sıcacık bir atmosfer. ${y}’dan beri Karabük’te.`,
  },
  {
    group: "Anasayfa",
    key: "home.marquee",
    label: "Kayan şerit",
    list: true,
    multiline: true,
    value:
      "Taze Waffle\nBelçika Çikolatası\nCheesecake\nÇıtır Profiterol\nTürk Kahvesi\nSen Başkasın\nKarabük · 2019",
  },
  {
    group: "Anasayfa",
    key: "home.showcase.title",
    label: "Vitrin başlığı",
    value: "Menümüzün yıldızları.",
  },
  {
    group: "Anasayfa",
    key: "home.showcase.desc",
    label: "Vitrin açıklaması",
    multiline: true,
    value:
      "Üzerine gelin, yakından bakın. Her biri kendi reçetemizle hazırlanır.",
  },
  {
    group: "Anasayfa",
    key: "home.bento.title",
    label: "Kategoriler başlığı",
    value: "Menüde ne var?",
  },
  {
    group: "Anasayfa",
    key: "home.bento.desc",
    label: "Kategoriler açıklaması",
    value: "Bir kategori seçin, doğrudan o bölüme gidin.",
  },
  {
    group: "Anasayfa",
    key: "home.ing.lead",
    label: "Malzeme cümlesi: giriş",
    value: "Üstünde ne mi var?",
  },
  {
    group: "Anasayfa",
    key: "home.ing.a",
    label: "Malzeme cümlesi: 1. malzeme (el yazısı)",
    value: "Belçika çikolatası,",
  },
  {
    group: "Anasayfa",
    key: "home.ing.b",
    label: "Malzeme cümlesi: 2. malzeme",
    value: "file Antep fıstığı ve",
  },
  {
    group: "Anasayfa",
    key: "home.ing.c",
    label: "Malzeme cümlesi: 3. malzeme",
    value: "mevsim meyveleri.",
  },
  {
    group: "Anasayfa",
    key: "home.ing.sub",
    label: "Malzeme cümlesi: alt yazı",
    multiline: true,
    value:
      "Sütlü ve fildişi çikolata, bitter sos, muz, kivi, çilek ve file fındık. Hangisini seveceğinize siz karar verin.",
  },
  {
    group: "Anasayfa",
    key: "home.about.title",
    label: "Hakkımızda başlığı",
    value: "Yalnızca waffle değil, mutluluk da üretiyoruz.",
  },
  {
    group: "Anasayfa",
    key: "home.about.p1",
    label: "Hakkımızda 1. paragraf",
    multiline: true,
    value: `Bambaşka Waffle, kaliteyi lezzetle buluşturduğu yola ${y} yılında Karabük’te çıktı. Sektördeki açığı fark edip kendi özgün reçeteleriyle tasarladığı menüsüyle, şehrin ilk geniş ürün yelpazesine sahip waffle markası oldu.`,
  },
  {
    group: "Anasayfa",
    key: "home.about.p2",
    label: "Hakkımızda 2. paragraf",
    multiline: true,
    value:
      "Modern ve samimi atmosferiyle misafirlerine yalnızca eşsiz tatlar sunmakla kalmıyor, keyifli bir deneyim de yaşatıyor.",
  },
  {
    group: "Anasayfa",
    key: "home.box.title",
    label: "Box başlığı",
    accent: true,
    value: "Bambaşka Box: masaya gelen *en keyifli* kutu.",
  },
  {
    group: "Anasayfa",
    key: "home.box.desc",
    label: "Box açıklaması",
    multiline: true,
    value:
      "Dokuz bölme, tek kutu. Waffle, brownie ve çıtır profiterolün yanında taze meyveler ve daldırmak için iki porsiyon çikolata. Arkadaşlarınızla paylaşmak için tasarlandı.",
  },
  {
    group: "Anasayfa",
    key: "home.box.items",
    label: "Box içeriği etiketleri",
    list: true,
    multiline: true,
    value:
      "Waffle çubukları\nBrownie cake\nÇıtır profiterol\nMevsim meyveleri\nFile fındık\nFile Antep fıstığı\n2 porsiyon çikolata",
  },
  {
    group: "Anasayfa",
    key: "home.venue.title",
    label: "Mekân başlığı",
    value: "Sıcak, modern ve samimi bir mekân.",
  },
  {
    group: "Anasayfa",
    key: "home.venue.desc",
    label: "Mekân açıklaması",
    multiline: true,
    value:
      "Mermer masalar, altın detaylar ve yumuşak ışık. İster bir fincan kahveyle çalışın, ister arkadaşlarınızla tatlı bir mola verin.",
  },
  {
    group: "Anasayfa",
    key: "home.franchise.title",
    label: "Franchise bandı başlığı",
    accent: true,
    value: "Bu heyecana *sen de* ortak ol.",
  },
  {
    group: "Anasayfa",
    key: "home.franchise.desc",
    label: "Franchise bandı açıklaması",
    multiline: true,
    value:
      "Kendi şehrinde bir Bambaşka Waffle açmak ister misin? Başvurunu bırak, seninle iletişime geçelim.",
  },
  {
    group: "Anasayfa",
    key: "home.visit.title",
    label: "Ziyaret başlığı",
    value: "Karabük’te, 100. Yıl’da sizi bekliyoruz.",
  },
  {
    group: "Anasayfa",
    key: "home.visit.desc",
    label: "Ziyaret açıklaması",
    multiline: true,
    value:
      "Tatlı bir mola, bir fincan Türk kahvesi ya da arkadaşlarınızla paylaşacağınız bir Bambaşka Box için uğrayın.",
  },

  // Menü
  {
    group: "Menü sayfası",
    key: "menu.hero.title",
    label: "Başlık",
    accent: true,
    value: "Tatlı bir *seçim* yapın.",
  },
  {
    group: "Menü sayfası",
    key: "menu.hero.desc",
    label: "Açıklama",
    multiline: true,
    value:
      "Her ürün kendi mutfağımızda, kendi reçetemizle, günlük taze hazırlanır.",
  },
  {
    group: "Menü sayfası",
    key: "menu.note.title",
    label: "Alt not başlığı",
    value: "Alerjiniz mi var?",
  },
  {
    group: "Menü sayfası",
    key: "menu.note.desc",
    label: "Alt not",
    multiline: true,
    value:
      "İçerik ve alerjen bilgisi için siparişten önce ekibimize danışın. Fiyatlar güncel menümüzü yansıtır ve değişiklik gösterebilir.",
  },

  // Hakkımızda
  {
    group: "Hakkımızda",
    key: "about.hero.title",
    label: "Başlık",
    accent: true,
    value: "Waffle dünyasında *yeni* bir deneyim.",
  },
  {
    group: "Hakkımızda",
    key: "about.story.title",
    label: "Hikâye başlığı",
    value: "Kaliteyi lezzetle buluşturan bir yolculuk.",
  },
  {
    group: "Hakkımızda",
    key: "about.story.caption",
    label: "Yıl altı yazısı",
    value: "Karabük’te yola çıktığımız yıl",
  },
  {
    group: "Hakkımızda",
    key: "about.p1",
    label: "1. paragraf",
    multiline: true,
    value: `Bambaşka Waffle, kaliteyi lezzetle buluşturduğu yola ${y} yılında çıktı ve o günden bugüne müşteri memnuniyeti ve yenilikçilik anlayışıyla tatlı bir yolculuğa imza attı. Karabük’te sektördeki açığı fark ederek, kendi özgün reçeteleriyle tasarladığı menüsüyle lezzet dünyasında fark yaratıyor.`,
  },
  {
    group: "Hakkımızda",
    key: "about.p2",
    label: "2. paragraf",
    multiline: true,
    value:
      "Bambaşka Waffle yalnızca waffle değil, mutluluk da üretiyor. Modern ve samimi atmosferiyle misafirlerine eşsiz tatlar sunmakla kalmıyor, aynı zamanda keyifli bir deneyim yaşatıyor.",
  },
  {
    group: "Hakkımızda",
    key: "about.p3",
    label: "3. paragraf",
    multiline: true,
    value:
      "Karabük’ün ilk geniş ürün yelpazesiyle öne çıkan waffle markası olarak, yenilikçi tatlar ve kaliteli hizmet anlayışımızla fark yaratmaya devam ediyoruz. Bizimle bu lezzetli yolculuğa katılın ve her lokmada mutluluğu keşfedin.",
  },
  {
    group: "Hakkımızda",
    key: "about.quote",
    label: "Alıntı",
    accent: true,
    multiline: true,
    value:
      "Modern ve samimi ortamlarımızda, sadece waffle değil, *mutluluk da* üretiyoruz. Sizi lezzetli bir deneyime davet ediyoruz.",
  },
  {
    group: "Hakkımızda",
    key: "about.quote.by",
    label: "Alıntı imzası",
    value: "Bambaşka Waffle, Karabük",
  },
  {
    group: "Hakkımızda",
    key: "about.venue.title",
    label: "Mekân başlığı",
    value: "Gelin, bir fincan kahve eşliğinde tanışalım.",
  },
  {
    group: "Hakkımızda",
    key: "about.venue.desc",
    label: "Mekân açıklaması",
    multiline: true,
    value:
      "Mermer masalar, sıcak ışık ve altın detaylar. Mekânımızı yakından görün ya da hemen menüye göz atın.",
  },

  // Konseptimiz
  {
    group: "Konseptimiz",
    key: "concept.hero.title",
    label: "Başlık",
    accent: true,
    value: "Sıcak, modern, *samimi*.",
  },
  {
    group: "Konseptimiz",
    key: "concept.hero.desc",
    label: "Açıklama",
    multiline: true,
    value:
      "Bambaşka Waffle’ın rahat ve sıcak atmosferinde hem çalışabilir hem de taze waffle’larımızı deneyimleyebilirsiniz.",
  },
  {
    group: "Konseptimiz",
    key: "concept.intro.title",
    label: "Giriş başlığı",
    value: "Bir waffle dükkânından fazlası.",
  },
  {
    group: "Konseptimiz",
    key: "concept.intro.desc",
    label: "Giriş açıklaması",
    multiline: true,
    value: "Konseptimiz, tabaktaki lezzet kadar mekânın hissini de önemser.",
  },
  {
    group: "Konseptimiz",
    key: "concept.details",
    label: "Mekân detayları (Başlık: açıklama)",
    list: true,
    multiline: true,
    value:
      "Işık: Sıcak tonlu aydınlatma ve içten ışıklı kemerli nişler.\nMalzeme: Mermer masa yüzeyleri, altın metal detaylar, ahşap sandalyeler.\nRenk: Orman yeşili ve altın; krem ve pudra pembesiyle dengeli.\nVitrin: Girişte tatlı vitrini ve açık servis bankosu.",
  },
  {
    group: "Konseptimiz",
    key: "concept.gallery.title",
    label: "Galeri başlığı",
    value: "Mekân görselleri.",
  },
  {
    group: "Konseptimiz",
    key: "concept.gallery.desc",
    label: "Galeri açıklaması",
    value: "Büyütmek için bir fotoğrafa dokunun.",
  },
  {
    group: "Konseptimiz",
    key: "concept.cta.title",
    label: "Alt bant başlığı",
    accent: true,
    value: "Bu heyecana *sen de* ortak ol.",
  },
  {
    group: "Konseptimiz",
    key: "concept.cta.desc",
    label: "Alt bant açıklaması",
    multiline: true,
    value:
      "Kendi şehrinizde bir Bambaşka Waffle açmak isterseniz başvurunuzu bırakın, sizinle iletişime geçelim.",
  },

  // Franchise
  {
    group: "Franchise",
    key: "franchise.hero.title",
    label: "Başlık",
    accent: true,
    value: "Bu heyecana *sen de* ortak ol.",
  },
  {
    group: "Franchise",
    key: "franchise.hero.desc",
    label: "Açıklama",
    multiline: true,
    value: "Formu doldur, ekibimiz seninle iletişime geçsin.",
  },
  {
    group: "Franchise",
    key: "franchise.why.title",
    label: "Neden başlığı",
    value: "Neden Bambaşka Waffle?",
  },
  {
    group: "Franchise",
    key: "franchise.why.items",
    label: "Nedenler (Başlık: açıklama)",
    list: true,
    multiline: true,
    value:
      "2019’dan beri Karabük’te: Kaliteyi lezzetle buluşturma yolculuğu 2019’da başladı.\nÖzgün bir menü: Kendi reçeteleriyle tasarlanmış, Karabük’ün ilk geniş ürün yelpazeli waffle menüsü.\nTanınan bir mekân dili: Orman yeşili, altın detaylar, mermer masalar ve sıcak ışık.",
  },

  // Yılbaşı teması (yalnızca tema açıkken görünür)
  {
    group: "Yılbaşı",
    key: "festive.hero.title",
    label: "Açılış başlığı",
    accent: true,
    value: "Yeni yıla *bambaşka* bir tatla girin.",
  },
  {
    group: "Yılbaşı",
    key: "festive.hero.lede",
    label: "Açılış açıklaması",
    multiline: true,
    value:
      "Taptaze waffle, Belçika çikolatası ve sıcacık bir atmosfer. Yılın en tatlı günlerinde Karabük’te sizi bekliyoruz.",
  },
  {
    group: "Yılbaşı",
    key: "festive.marquee",
    label: "Kayan şerit",
    list: true,
    multiline: true,
    year: true,
    value:
      "Mutlu Yıllar\nHoş Geldin {yıl}\nTaze Waffle\nBelçika Çikolatası\nSıcak Çikolata\nÇıtır Profiterol\nSen Başkasın",
  },
  {
    group: "Yılbaşı",
    key: "festive.band.title",
    label: "Kutlama bandı başlığı",
    accent: true,
    value: "Yeni yılınız *bambaşka* olsun.",
  },
  {
    group: "Yılbaşı",
    key: "festive.band.desc",
    label: "Kutlama bandı açıklaması",
    multiline: true,
    year: true,
    value:
      "Yılın son günlerinde sevdiklerinizle tatlı bir mola verin. {yıl} hepimize mutluluk getirsin.",
  },

  // İletişim
  {
    group: "İletişim",
    key: "contact.hero.title",
    label: "Başlık",
    accent: true,
    value: "Bizimle *iletişime* geçin.",
  },
  {
    group: "İletişim",
    key: "contact.hero.desc",
    label: "Açıklama",
    multiline: true,
    value:
      "Sorularınız, önerileriniz ya da sadece merhaba demek için. Karabük 100. Yıl’da kapımız açık.",
  },
  {
    group: "İletişim",
    key: "contact.list.title",
    label: "Liste başlığı",
    value: "Bize ulaşın.",
  },
  {
    group: "İletişim",
    key: "contact.cta.title",
    label: "Alt bant başlığı",
    value: "Franchise hakkında mı konuşmak istiyorsunuz?",
  },
  {
    group: "İletişim",
    key: "contact.cta.desc",
    label: "Alt bant açıklaması",
    value: "Başvuru formunu doldurun, ekibimiz sizinle iletişime geçsin.",
  },
];

export const defaultTexts: Record<string, string> = Object.fromEntries(
  textFields.map((f) => [f.key, f.value]),
);

/* ───────────── Media slots ───────────── */

export type MediaSlot = {
  key: string;
  group: string;
  label: string;
  kind: "image" | "video";
  value: string;
  hint?: string;
};

export const mediaSlots: MediaSlot[] = [
  {
    group: "Anasayfa",
    key: "hero.video",
    label: "Açılış videosu (dikey, 9:16)",
    kind: "video",
    value: "/video/hero.mp4",
    hint: "Panelden en fazla 4 MB yüklenir. Daha büyük video için dosyayı depoya ekleyip bağlantısını yapıştırın.",
  },
  {
    group: "Anasayfa",
    key: "hero.poster",
    label: "Açılış videosu kapak karesi",
    kind: "image",
    value: "/video/hero-poster.webp",
  },
  {
    group: "Anasayfa",
    key: "home.ing.a",
    label: "Malzeme cümlesi: 1. küçük görsel",
    kind: "image",
    value: "/images/menu/belgian-waffle.webp",
  },
  {
    group: "Anasayfa",
    key: "home.ing.b",
    label: "Malzeme cümlesi: 2. küçük görsel",
    kind: "image",
    value: "/images/menu/fistik-ruyasi-waffle.webp",
  },
  {
    group: "Anasayfa",
    key: "home.ing.c",
    label: "Malzeme cümlesi: 3. küçük görsel",
    kind: "image",
    value: "/images/menu/bambaska-waffle.webp",
  },
  {
    group: "Anasayfa",
    key: "home.about.image",
    label: "Hakkımızda görseli",
    kind: "image",
    value: "/images/hero/bowl-hands.webp",
  },
  {
    group: "Anasayfa",
    key: "home.box.image",
    label: "Bambaşka Box görseli",
    kind: "image",
    value: "/images/menu/bambaska-box.webp",
  },
  {
    group: "Anasayfa",
    key: "home.franchise.image",
    label: "Franchise bandı arka planı",
    kind: "image",
    value: "/images/hero/box.webp",
  },
  {
    group: "Anasayfa",
    key: "home.visit.image",
    label: "Ziyaret kartı görseli",
    kind: "image",
    value: "/images/mekan/mekan-3.webp",
  },
  {
    group: "Menü sayfası",
    key: "menu.hero.image",
    label: "Başlık görseli",
    kind: "image",
    value: "/images/hero/box.webp",
  },
  {
    group: "Hakkımızda",
    key: "about.hero.image",
    label: "Başlık görseli",
    kind: "image",
    value: "/images/hero/about.webp",
  },
  {
    group: "Hakkımızda",
    key: "about.quote.image",
    label: "Alıntı görseli",
    kind: "image",
    value: "/images/hero/bowl-hands.webp",
  },
  {
    group: "Hakkımızda",
    key: "about.venue.image",
    label: "Mekân görseli",
    kind: "image",
    value: "/images/mekan/mekan-1.webp",
  },
  {
    group: "Konseptimiz",
    key: "concept.hero.image",
    label: "Başlık görseli",
    kind: "image",
    value: "/images/mekan/mekan-2.webp",
  },
  {
    group: "Konseptimiz",
    key: "concept.intro.image",
    label: "Giriş görseli",
    kind: "image",
    value: "/images/hero/concept.webp",
  },
  {
    group: "Konseptimiz",
    key: "concept.video",
    label: "Mekân videosu (dikey)",
    kind: "video",
    value: "/video/mekan.mp4",
    hint: "Panelden en fazla 4 MB yüklenir.",
  },
  {
    group: "Konseptimiz",
    key: "concept.video.poster",
    label: "Mekân videosu kapak karesi",
    kind: "image",
    value: "/images/mekan/mekan-3.webp",
  },
  {
    group: "Franchise",
    key: "franchise.hero.image",
    label: "Başlık görseli",
    kind: "image",
    value: "/images/mekan/mekan-1.webp",
  },
  {
    group: "Franchise",
    key: "franchise.side.image",
    label: "Yan görsel",
    kind: "image",
    value: "/images/hero/concept.webp",
  },
];

export const defaultMedia: Record<string, string> = Object.fromEntries(
  mediaSlots.map((s) => [s.key, s.value]),
);

/* ───────────── Photo lists ───────────── */

export type Photo = { src: string; alt: string };

export const defaultGallery: Photo[] = [
  {
    src: "/images/mekan/mekan-1.webp",
    alt: "Kemerli nişler ve mermer masalar",
  },
  {
    src: "/images/mekan/mekan-2.webp",
    alt: "Pembe duvarlar ve altın detaylar",
  },
  { src: "/images/mekan/mekan-3.webp", alt: "BW logolu oturma alanı" },
  { src: "/images/mekan/mekan-4.webp", alt: "Tatlı vitrini ve servis bankosu" },
];

export const defaultInstagram: Photo[] = [
  { src: "/images/menu/bambaska-croissant.webp", alt: "Bambaşka Croissant" },
  { src: "/images/hero/magnolia.webp", alt: "Magnolia" },
  { src: "/images/menu/citir-profiterol.webp", alt: "Çıtır Profiterol" },
  { src: "/images/mekan/mekan-3.webp", alt: "Mekândan bir köşe" },
  { src: "/images/menu/basque-cheesecake.webp", alt: "Basque Cheesecake" },
  { src: "/images/hero/bowl-hands.webp", alt: "Waffle Bowl" },
];

/* ───────────── The whole document ───────────── */

/** Which look the site wears. "auto" turns the New Year look on by itself in season. */
export type ThemeSetting = "auto" | "normal" | "yilbasi";
export const themeSettings: readonly ThemeSetting[] = [
  "auto",
  "normal",
  "yilbasi",
];

/** Worked out from the setting and today's date; never stored. */
export type Season = { festive: boolean; year: number };

export type Content = {
  theme: ThemeSetting;
  season: Season;
  site: SiteInfo;
  menu: Category[];
  texts: Record<string, string>;
  media: Record<string, string>;
  gallery: Photo[];
  instagram: Photo[];
  updatedAt: string | null;
};

export const defaultContent: Content = {
  theme: "auto",
  season: { festive: false, year: 0 },
  site: defaultSite,
  menu: defaultMenu,
  texts: defaultTexts,
  media: defaultMedia,
  gallery: defaultGallery,
  instagram: defaultInstagram,
  updatedAt: null,
};
