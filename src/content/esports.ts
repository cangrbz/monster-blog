import type { Story } from "./types";

/**
 * E-Spor Gündemi carousel'i — en yeni en başta.
 * Görseller kartı tam kaplar ve metin görselin altında gradyanın üstünde durur;
 * ana obje görselin üst/orta kısmında olsun. En az 700px genişlik önerilir.
 * Görseller: public/esports/
 * Not: Aşağıdaki başlıklar örnek içeriktir.
 */
export const esports: Story[] = [
  {
    category: "E-Spor",
    image: "/esports/lol-t1-oyuncu.webp",
    title: "T1, Yeni Sezon Öncesi Şampiyon Kadrosunu Korudu",
    date: "10 Kasım 2026",
    readTime: "4 dk okuma",
    href: "/e-spor/t1-yeni-sezon-kadrosu",
  },
  {
    category: "E-Spor",
    image: "/esports/cs2-logo.webp",
    title: "CS2 Major Kadroları Açıklandı: Sürpriz Transferler Masada",
    date: "9 Kasım 2026",
    readTime: "5 dk okuma",
    href: "/e-spor/cs2-major-kadrolari",
  },
  {
    category: "E-Spor",
    image: "/esports/lol-arena.webp",
    title: "LoL Dünya Şampiyonası Finali Rekor İzlenme Sayısına Ulaştı",
    date: "8 Kasım 2026",
    readTime: "3 dk okuma",
    href: "/e-spor/lol-dunya-sampiyonasi-final-izlenme",
  },
  {
    category: "E-Spor",
    image: "/esports/lol-logo.webp",
    title: "Monster Cup Kış Sezonu: League of Legends Başvuruları Başladı",
    date: "7 Kasım 2026",
    readTime: "2 dk okuma",
    href: "/e-spor/monster-cup-kis-sezonu-basvurular",
  },
  {
    category: "E-Spor",
    image: "/esports/dota2-aurora.webp",
    title: "The International Elemeleri: Avrupa'da Dengeler Değişiyor",
    date: "6 Kasım 2026",
    readTime: "6 dk okuma",
    href: "/e-spor/the-international-avrupa-elemeleri",
  },
  {
    category: "E-Spor",
    image: "/esports/pubg-mobile.webp",
    title: "PUBG Mobile Türkiye Ligi'nde Haftanın Öne Çıkanları",
    date: "5 Kasım 2026",
    readTime: "4 dk okuma",
    href: "/e-spor/pubg-mobile-turkiye-ligi-haftanin-one-cikanlari",
  },
];
