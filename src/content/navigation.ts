import type { NavItem } from "./types";

/** Main navigation. Category links use the category slug as the URL (see content/categories.ts). */
export const nav: NavItem[] = [
  { label: "Genel", href: "/" },
  { label: "Oyun", href: "/oyun" },
  { label: "İncelemeler", href: "/inceleme" },
  { label: "E-Spor", href: "/e-spor" },
  { label: "Haberler", href: "/haber" },
  { label: "Teknoloji", href: "/teknoloji" },
  { label: "VLOG", href: "/video" },
  { label: "Metaverse", href: "/metaverse" },
];
