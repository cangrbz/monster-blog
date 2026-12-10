/**
 * Medya kiti içeriği. TÜM RAKAMLAR ÖRNEKTİR: yayına almadan önce analitik verileriyle değiştirin.
 * Payload: a `media-kit` global (single document) with these groups.
 */
export const mediaKit = {
  updated: "Aralık 2026",
  stats: [
    { value: "[1,2 Mn]", label: "Aylık tekil ziyaretçi" },
    { value: "[4,8 Mn]", label: "Aylık sayfa görüntüleme" },
    { value: "[85 B]", label: "Bülten abonesi" },
    { value: "[640 B]", label: "Sosyal medya takipçisi" },
  ],
  age: [
    { label: "13–17", value: 14 },
    { label: "18–24", value: 38 },
    { label: "25–34", value: 31 },
    { label: "35–44", value: 12 },
    { label: "45+", value: 5 },
  ],
  devices: [
    { label: "Mobil", value: 68 },
    { label: "Masaüstü", value: 29 },
    { label: "Tablet", value: 3 },
  ],
  interests: ["PC oyunları", "Konsol", "E-spor", "Gaming donanım", "Yayıncılık", "Mobil oyunlar"],
  formats: [
    { name: "Masthead", size: "970×250", w: 970, h: 250, where: "Ana sayfa ve kategori üstü" },
    { name: "Leaderboard", size: "728×90", w: 728, h: 90, where: "Yazı içi, bölüm araları" },
    { name: "Half page", size: "300×600", w: 300, h: 600, where: "Yazı detayı yan sütun (sabit)" },
    { name: "MPU", size: "300×250", w: 300, h: 250, where: "Yan sütun ve liste araları" },
    { name: "Mobil banner", size: "320×100", w: 320, h: 100, where: "Mobil yazı içi" },
  ],
  packages: [
    {
      name: "Sponsorlu içerik",
      text: "Editör ekibimizle birlikte hazırlanan, \"Sponsorlu\" etiketiyle yayınlanan haber, inceleme veya rehber.",
    },
    {
      name: "Video entegrasyonu",
      text: "VLOG kanalımızda ürün tanıtımı ya da videolara yerleştirilen sponsor bölümleri.",
    },
    {
      name: "Bülten sponsorluğu",
      text: "Haftalık bültende tek sponsor alanı: logo, kısa metin ve bağlantı.",
    },
    {
      name: "E-spor iş birlikleri",
      text: "Monster Cup turnuvalarında isim sponsorluğu, yayın içi görünürlük ve ödül ortaklığı.",
    },
  ],
  principles: [
    "Sponsorlu her içerik başlığın üstünde \"Sponsorlu\" etiketiyle açıkça işaretlenir.",
    "İnceleme puanları satın alınamaz; sponsorlu içeriklerde puan verilmez.",
    "Metinler editör ekibimizin üslubuyla yazılır, yayından önce markanın onayına sunulur.",
    "Reklam alanları içeriği kesmeyecek, sayfa düzenini kaydırmayacak şekilde yerleştirilir.",
  ],
};
