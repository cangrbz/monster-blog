/** Shared content shapes. Editors only touch the data files; components read these types. */

export type Story = {
  title: string;
  category: string;
  image: string;
  date?: string;
  readTime?: string;
  href?: string;
  excerpt?: string;
  /** Review score shown as a ring on the image: "8.9" (out of 10) or "72%". */
  score?: string;
};

export type NavItem = { label: string; href: string };
