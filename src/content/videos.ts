import { images } from "./images";
import type { Story } from "./types";

/** Newest first. The first item is the featured video; the next ones fill the list beside it. */
export const videos: Story[] = [
  {
    category: "Video",
    image: "/video-thumb-pusat-klavye.jpg",
    title: "Pusat Business Pro Klavye",
    date: "25 Mayıs 2024",
    href: "/video/pusat-business-pro-klavye",
  },
  {
    category: "Video",
    image: images.green,
    title: "Semruk – Oyunun Kurallarını Değiştirenler İçin",
    date: "24 Mayıs 2024",
    href: "/video/semruk-oyunun-kurallarini-degistirenler-icin",
  },
  {
    category: "Video",
    image: images.portal,
    title: "Aryond A24 Akıcı Oyun Deneyimi",
    date: "23 Mayıs 2024",
    href: "/video/aryond-a24-akici-oyun-deneyimi",
  },
  {
    category: "Video",
    image: images.mouse,
    title: "Semruk RGB Işık Barı Nasıl Özelleştirilir?",
    date: "22 Mayıs 2024",
    href: "/video/semruk-rgb-isik-bari-nasil-ozellestirilir",
  },
  {
    category: "Video",
    image: "/video-thumb-aryond-ekran.jpg",
    title: "Aryond A24 ile Rekabetçi FPS: Tepki Süresi Testi",
    date: "21 Mayıs 2024",
    href: "/video/aryond-a24-rekabetci-fps-tepki-suresi-testi",
  },
];
