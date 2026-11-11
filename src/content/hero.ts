/**
 * Ana sayfa hero içeriği — hero'yu değiştirmek için yalnızca bu dosyayı düzenleyin.
 *
 * Görsel kuralları:
 * - En az 1920×1080, yatay (16:9 veya daha geniş).
 * - Ana obje görselin SAĞ yarısında olsun; metin solda, görselin üstünde durur.
 * - Metin her zaman bir gradyanın üstünde durur. Görsel açık renkliyse `overlay: "strong"` seçin.
 * - Dar ekranda kadraj bozuluyorsa `imageMobile` ile dikey/kare bir görsel verin.
 * - `image` boş bırakılırsa hero, yeşil ışıklı koyu zemine düşer.
 */

export type HeroOverlay = "light" | "medium" | "strong";

export type HeroContent = {
  /** Küçük yeşil rozet, ör. "Öne Çıkan". */
  tag: string;
  /** Başlığın üstündeki kısa etiket. */
  kicker?: string;
  title: string;
  excerpt?: string;
  href: string;
  /** Okuma bağlantısının metni. */
  ctaLabel?: string;
  image?: string;
  /** Dar ekranlarda (≤720px) kullanılacak ayrı görsel. */
  imageMobile?: string;
  /** Görselin kadrajda tutulacak noktası (CSS object-position), ör. "70% center". */
  focus?: string;
  /** Mobilde kadraj noktası; verilmezse `focus` kullanılır. */
  focusMobile?: string;
  /** Metnin arkasındaki gradyanın koyuluğu. */
  overlay?: HeroOverlay;
};

export const hero: HeroContent = {
  tag: "Öne Çıkan",
  kicker: "GTA 6 · Grafik karşılaştırması",
  title: "GTA 6 Grafik Karşılaştırması: Önceki GTA Oyunları ile Karşılaştırma",
  excerpt:
    "Vice City'nin yeni nesil görünümünü serinin önceki oyunlarıyla grafik, ışık ve çevre detayları üzerinden karşılaştırıyoruz.",
  href: "/haber/gta-6-grafik-karsilastirmasi",
  ctaLabel: "Haberi oku",
  image: "/gta-6-graphic-comparison-hero.png",
  focus: "center",
  focusMobile: "62% center",
  overlay: "medium",
};

export const heroOverlayClass = (overlay: HeroOverlay = "medium") => `hero--overlay-${overlay}`;
