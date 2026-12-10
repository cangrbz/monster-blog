import type { Game } from "./types";

/** Payload `games` collection. Örnek içeriktir. */
export const games: Game[] = [
  {
    slug: "gta-6",
    title: "Grand Theft Auto VI",
    keywords: ["gta 6", "gta vi"],
    image: { url: "/gta-6-graphic-comparison-hero.png", alt: "GTA 6 kapak görseli" },
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    release: "2026",
    platforms: ["PS5", "Xbox Series X|S"],
    genres: ["Aksiyon", "Açık dünya"],
    description:
      "Serinin Vice City'ye dönüşü. Lucia ve Jason'ın hikâyesini anlatan GTA 6, Rockstar'ın bugüne kadarki en büyük ve en detaylı açık dünyasını vaat ediyor.",
  },
  {
    slug: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt",
    keywords: ["witcher 3", "witcher"],
    image: { url: "/reviews/witcher-3-karakterleri.webp", alt: "The Witcher 3 karakterleri" },
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    release: "19 Mayıs 2015",
    platforms: ["PC", "PS5", "Xbox Series X|S", "Switch"],
    genres: ["Aksiyon RYO", "Açık dünya"],
    description:
      "Geralt of Rivia'nın evlatlığı Ciri'yi aradığı, seçimlerin dünyayı şekillendirdiği, türünün en çok övülen rol yapma oyunlarından biri.",
  },
  {
    slug: "mount-and-blade-2-bannerlord",
    title: "Mount & Blade II: Bannerlord",
    keywords: ["bannerlord"],
    image: { url: "/bannerlord-cheats.png", alt: "Mount & Blade II: Bannerlord" },
    developer: "TaleWorlds Entertainment",
    publisher: "TaleWorlds Entertainment",
    release: "25 Ekim 2022",
    platforms: ["PC", "PS5", "Xbox Series X|S"],
    genres: ["Strateji", "Aksiyon RYO"],
    description:
      "Türk stüdyosu TaleWorlds'ün geliştirdiği, devasa ordu savaşlarını krallık yönetimiyle birleştiren orta çağ sandbox oyunu.",
  },
  {
    slug: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    keywords: ["cyberpunk"],
    image: { url: "https://images.unsplash.com/photo-1607983014687-c75af0417134?auto=format&fit=crop&w=1400&q=84", alt: "Neon ışıklı şehir" },
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    release: "10 Aralık 2020",
    platforms: ["PC", "PS5", "Xbox Series X|S"],
    genres: ["Aksiyon RYO", "Açık dünya"],
    description:
      "Night City'de geçen, Phantom Liberty genişlemesi ve 2.0 güncellemesiyle yeniden doğan bilim kurgu rol yapma oyunu.",
  },
  {
    slug: "fortnite",
    title: "Fortnite",
    keywords: ["fortnite"],
    image: { url: "https://images.unsplash.com/photo-1793632301091-cfa3a92a68d8?auto=format&fit=crop&w=1400&q=84", alt: "Renkli soyut görsel" },
    developer: "Epic Games",
    publisher: "Epic Games",
    release: "21 Temmuz 2017",
    platforms: ["PC", "PS5", "Xbox Series X|S", "Switch", "Mobil"],
    genres: ["Battle royale"],
    description:
      "Her sezon değişen haritası, iş birlikleri ve kostümleriyle dünyanın en popüler battle royale oyunlarından biri.",
  },
];
