import type { Author } from "./types";

/** Payload `authors` collection. Örnek içeriktir. */
export const authors: Author[] = [
  {
    slug: "deniz-aksoy",
    name: "Deniz Aksoy",
    role: "Kıdemli Editör",
    bio: "15 yıldır oyun yazıyor. Açık dünya oyunlarına ve uzun hikâyelere zaafı var; FPS'te ise hâlâ ilk ölen.",
    expertise: ["Açık dünya", "RPG", "Oyun kültürü"],
    social: { x: "#x", instagram: "#instagram" },
  },
  {
    slug: "ece-yilmaz",
    name: "Ece Yılmaz",
    role: "Donanım Editörü",
    bio: "Laptop, kumanda, klavye… Eline geçen her donanımı test ediyor, benchmark tablolarıyla uyuyor.",
    expertise: ["Gaming laptop", "Çevre birimleri", "Performans testleri"],
    social: { x: "#x", youtube: "#youtube" },
  },
  {
    slug: "mert-kaya",
    name: "Mert Kaya",
    role: "E-Spor Muhabiri",
    bio: "CS2 ve League of Legends sahnesini yakından takip ediyor, turnuvaları sahadan aktarıyor.",
    expertise: ["CS2", "League of Legends", "Türkiye e-spor sahnesi"],
    social: { x: "#x" },
  },
];
