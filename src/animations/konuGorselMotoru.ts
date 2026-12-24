/**
 * Konu anlatımlarının içindeki görsellerin listesi (saf).
 * Hareketli olanların çizimi `konuFilmleri.ts`, resimli bilgi kartlarının içeriği `konuBilgileri.ts` dosyasındadır.
 */
import { KONU_BILGILERI } from "./konuBilgileri.ts";
import { KONU_FILM_IDS } from "./konuFilmleri.ts";

export interface GorselMeta {
  baslik: string;
  altBaslik: string;
}

export const KONU_GORSEL_META: Record<string, GorselMeta> = {
  // Hareketli sahneler
  "takip-mesafesi": { baslik: "Takip Mesafesi", altBaslik: "Hızın yarısı kadar metre: 90 km/s hızda en az 45 m" },
  "2-saniye": { baslik: "2 Saniye (88 - 89) Kuralı", altBaslik: "Takip mesafesini saniyeyle ölç" },
  "yaya-gecit-diyagram": { baslik: "Yaya Geçidinde İlk Geçiş Hakkı", altBaslik: "Yaya geçidine yaklaşırken yavaşla, gerekirse dur" },
  "sollama-kural": { baslik: "Güvenli Sollama Aşamaları", altBaslik: "Ayna → Sol sinyal → Geçiş → Sağ sinyal" },
  "gecis-onceligi": { baslik: "Kavşakta Öncelik Hiyerarşisi", altBaslik: "Polis → Işık → Levha → Yer çizgisi" },
  "polis-isaretleri": { baslik: "Trafik Polisi El-Kol İşaretleri", altBaslik: "Omuz yönü geçer, ön ve arka yön durur" },
  "isik-sirasi": { baslik: "Trafik Işığının Sırası", altBaslik: "Işıkların sırası ve yanıp sönen ışıklar" },
  "park-egim": { baslik: "Eğimli Yolda Park ve Tekerlek Yönü", altBaslik: "Yokuşta tekerleği ne yöne çevirmelisin?" },
  "far-turleri": { baslik: "Far Kullanımı ve Gece Sürüşü", altBaslik: "Kısa far 25 m · Uzun far 100 m" },
  "tyd-30-2": { baslik: "Temel Yaşam Desteği (30 : 2)", altBaslik: "30 göğüs basısı ve 2 kurtarıcı nefes" },
  heimlich: { baslik: "Heimlich Manevrası (Tam Tıkanma)", altBaslik: "Soluk yolu tam tıkandığında uygulanır" },
  "dort-zaman": { baslik: "4 Zamanlı Motor Çevrimi", altBaslik: "Emme → Sıkıştırma → Ateşleme → Egzoz" },
  "vites-akisi": { baslik: "Güç Aktarma Organları Akışı", altBaslik: "Motorun gücü tekerleğe hangi yoldan gider?" },
  "abs-sema": { baslik: "ABS ile Frenleme Karşılaştırması", altBaslik: "Fren sırasında tekerleğin kilitlenmesini önler" },
  "sok-pozisyonu": { baslik: "Şok Pozisyonu Uygulaması", altBaslik: "Bacaklar 30 cm yukarıda, hasta sıcak tutulur" },
  "koma-pozisyonu": { baslik: "Koma (Yarı Yüzükoyun Yan Yatış)", altBaslik: "Bilinci kapalı ama solunumu olan hastaya verilir" },

  // Resimli bilgi kartları
  "hiz-tablosu": { baslik: "Yasal Hız Sınırları", altBaslik: "Otomobiller için azami hızlar" },
  "levha-sekilleri": { baslik: "Trafik Levhası Şekil ve Renk Kodları", altBaslik: "Şekle bakarak levha grubunu 1 saniyede tanı" },
  "yol-cizgileri": { baslik: "Yol Çizgileri ve Anlamları", altBaslik: "Devamlı: geçme · Kesik: serbest · Taralı alan: girilmez" },
  "yol-kesit": { baslik: "Karayolu Platform Kesiti", altBaslik: "Banket, taşıt yolu, şerit ve ayırıcı (refüj)" },
  "park-yasak": { baslik: "Duraklama ve Park Mesafe Kuralları", altBaslik: "5 m kavşak/yangın · 15 m durak · 150 m'den görünen reflektör" },
  "emniyet-kemeri": { baslik: "Kemer, Hava Yastığı ve Çocuk Koltuğu", altBaslik: "Kemer ön-arka zorunlu · Airbag tek başına korumaz" },
  "belge-kontrol": { baslik: "Araçta Bulunması Zorunlu Belgeler", altBaslik: "Ehliyet, ruhsat, trafik sigortası ve geçerli muayene" },
  "cips-sirasi": { baslik: "Geçiş Üstünlüğü CİPS Sırası", altBaslik: "Aynı anda karşılaşan geçiş üstünlüğü olan araçların sırası" },
  "abc-diyagram": { baslik: "İlk Yardımın ABC'si", altBaslik: "A: Hava Yolu · B: Solunum (Bak-Dinle-Hisset 10 sn) · C: Dolaşım" },
  "ilk-yardim-oncelik": { baslik: "İlk Yardımın KBK Sırası", altBaslik: "Koruma → Bildirme → Kurtarma" },
  "yasam-zinciri": { baslik: "Hayat Kurtarma (Yaşam) Zinciri", altBaslik: "İlk 3 halkada ilk yardımcı, son halkada sağlık ekibi" },
  "kanama-turleri": { baslik: "Kanama Türleri Karşılaştırması", altBaslik: "Atardamar (fışkıran açık kırmızı) en tehlikelisidir" },
  "kirik-turleri": { baslik: "Kırık, Çıkık ve Burkulma Farkları", altBaslik: "Hiçbiri yerine oturtulmaz · Olduğu gibi tespit edilir" },
  "gosterge-renkler": { baslik: "Gösterge Paneli İkaz Renk Kodları", altBaslik: "Kırmızı = Hemen durdur · Sarı = Servise git · Yeşil/Mavi = Bilgi" },
  "lastik-basinc": { baslik: "Lastik Basıncı ve Aşınma Bölgeleri", altBaslik: "Düşük basınç kenarlardan · Yüksek basınç ortadan aşındırır" },
  "egzoz-renkler": { baslik: "Egzoz Duman Rengine Göre Arıza Teşhisi", altBaslik: "Siyah: yakıt zengin · Mavi: yağ yakma · Beyaz: su/conta" },
  "trafik-degerler": { baslik: "Trafik Adabı ve Hak İhlalleri", altBaslik: "Birey, toplum, kamu, yaşam ve çevre haklarını koru" },
  "ofke-kontrol": { baslik: "Trafikte Öfke Yönetimi: 4 Adım", altBaslik: "Sen dili çatışma çıkarır · Ben dili ve nefes sakinleştirir" },
  "alkol-etki": { baslik: "Alkol ve Yorgunluğun Sürüşe Etkisi", altBaslik: "Yasal sınırlar ve belgenin geri alınma süreleri" },
};

export const KONU_ANIM_IDS: ReadonlySet<string> = new Set(KONU_FILM_IDS);
export const KONU_BILGI_IDS: ReadonlySet<string> = new Set(Object.keys(KONU_BILGILERI));
export const KONU_GORSEL_IDS = Object.keys(KONU_GORSEL_META);
