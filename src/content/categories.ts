import type { Category } from "./types";

/** Payload `categories` collection — order here is the order in the main navigation. */
export const categories: Category[] = [
  {
    slug: "haber",
    title: "Haberler",
    kicker: "Güncel kal",
    description: "Oyun dünyasından son dakika gelişmeleri, duyurular, sızıntılar ve çıkış tarihleri.",
  },
  {
    slug: "oyun",
    title: "Oyun",
    kicker: "Oyuncunun gündemi",
    description: "Listeler, dosya konuları ve oyun kültürüne dair derinlemesine yazılar.",
  },
  {
    slug: "inceleme",
    title: "İncelemeler",
    kicker: "Detaylı değerlendirmeler",
    description: "Oyunları, donanımları ve teknolojiyi test ediyor, puanlıyor ve karşılaştırıyoruz.",
  },
  {
    slug: "rehber",
    title: "Rehberler",
    kicker: "Daha iyi oyna",
    description: "Hileler, taktikler, karakter rehberleri ve adım adım çözümler.",
  },
  {
    slug: "e-spor",
    title: "E-Spor",
    kicker: "Rekabetin nabzı",
    description: "Turnuvalar, transferler, takımlar ve maç sonuçları.",
  },
  {
    slug: "teknoloji",
    title: "Teknoloji",
    kicker: "Donanım ve ötesi",
    description: "Gaming laptoplar, çevre birimleri, performans ipuçları ve yeni teknolojiler.",
  },
  {
    slug: "video",
    title: "Videolar",
    kicker: "İzle ve keşfet",
    description: "Ürün tanıtımları, kurulum rehberleri ve Monster Notebook videoları.",
  },
  {
    slug: "metaverse",
    title: "Metaverse",
    kicker: "Sanal dünyalar",
    description: "Sanal gerçeklik, sanal dünyalar ve oyunun geleceği.",
  },
];
