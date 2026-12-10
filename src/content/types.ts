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

/* ------------------------------------------------------------------------------------------
 * CMS shapes — modelled on the Payload CMS collections the backend will expose
 * (Posts, Categories, Authors, Media). Field names follow Payload conventions so the
 * FE team can map API responses onto these types with little or no renaming.
 * ---------------------------------------------------------------------------------------- */

/** Payload `media` upload. */
export type Media = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
};

/** Payload `categories` collection. The slug is also the first URL segment: /haber, /haber/:slug */
export type Category = {
  slug: string;
  title: string;
  /** Small label above the page title, e.g. "Güncel kal". */
  kicker: string;
  description: string;
};

/** Payload `authors` (or `users`) collection. */
export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatar?: Media;
  /** Profile links, shown on the author page. */
  social?: { x?: string; instagram?: string; youtube?: string };
  /** Topics the author covers, shown as chips on the author page. */
  expertise?: string[];
};

/**
 * Article body as Payload "blocks". In Payload this is usually a Lexical rich-text field;
 * the FE team can render it with `@payloadcms/richtext-lexical/react` and keep these
 * block styles (.prose) — the visual design only depends on the CSS classes.
 */
export type ContentBlock =
  | { blockType: "paragraph"; text: string }
  | { blockType: "heading"; text: string }
  | { blockType: "image"; image: Media }
  | { blockType: "quote"; text: string; cite?: string }
  | { blockType: "list"; items: string[]; ordered?: boolean }
  | { blockType: "callout"; title?: string; text: string };

/** Review-only fields (Payload: a "review" group field on posts, shown when filled in). */
export type ReviewDetails = {
  /** "8.9" (out of 10) or "72%". */
  score: string;
  /** One-sentence verdict shown next to the score. */
  verdict: string;
  pros: string[];
  cons: string[];
  /** Fact table: platform, developer, price, specs… */
  specs: { label: string; value: string }[];
  /** Sub-scores out of 10. */
  breakdown?: { label: string; score: number }[];
};

/** Guide-only fields (Payload: a "guide" group field on posts). */
export type GuideDetails = {
  difficulty: "Kolay" | "Orta" | "Zor";
  /** e.g. "15 dk" */
  duration: string;
  platforms: string[];
  /** "Başlamadan önce" checklist. */
  requirements?: string[];
};

/** Video-only fields (Payload: a "video" group field on posts). */
export type VideoDetails = {
  /** YouTube video id. Empty = poster only (prototype). */
  youtubeId?: string;
  /** "12:48" */
  duration: string;
  chapters?: { time: string; label: string }[];
};

/** Payload `posts` collection with relations populated (depth ≥ 1). */
export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** Display label on the card badge, e.g. "Donanım" inside the Teknoloji category. */
  label: string;
  tags: string[];
  author: Author;
  /** ISO 8601 date; format for display with formatDate(). */
  publishedAt: string;
  /** Minutes. */
  readTime: number;
  heroImage: Media;
  /** Review score: "8.9" (out of 10) or "72%". */
  score?: string;
  content: ContentBlock[];
  review?: ReviewDetails;
  guide?: GuideDetails;
  video?: VideoDetails;
};

/** Lightweight shape for cards and lists (what a Payload query with `select` would return). */
export type PostSummary = Pick<
  Post,
  "id" | "slug" | "title" | "excerpt" | "category" | "label" | "publishedAt" | "readTime" | "heroImage" | "score"
> & { href: string };

/**
 * Payload `pages` collection — standalone pages (KVKK, çerez politikası, hakkımızda, iletişim).
 * URL is /:slug; a category with the same slug would win, so keep the slugs distinct.
 */
export type Page = {
  slug: string;
  title: string;
  kicker: string;
  /** "legal" = long text with table of contents, "about" = plain text, "contact" = form. */
  template: "legal" | "about" | "contact";
  intro?: string;
  /** ISO date shown as "Son güncelleme". */
  updatedAt: string;
  content: ContentBlock[];
};

/**
 * Payload `games` collection — one hub page per game (/oyunlar/:slug).
 * In Payload, posts should get a `game` relationship field; until then posts are matched
 * by `keywords` (in the title or tags), see lib/data.ts.
 */
export type Game = {
  slug: string;
  title: string;
  /** Lower-case match words, e.g. ["gta 6", "gta vi"]. */
  keywords: string[];
  image: Media;
  developer: string;
  publisher: string;
  /** Free text: "19 Mayıs 2015", "2026", "Belirsiz". */
  release: string;
  platforms: string[];
  genres: string[];
  description: string;
};

/** E-sports hub data (Payload: `tournaments` and `matches` collections, or an external API). */
export type Tournament = {
  slug: string;
  name: string;
  game: string;
  status: "live" | "upcoming" | "finished";
  /** Display text: "12–20 Aralık 2026" */
  dates: string;
  prizePool?: string;
  location: string;
  image: Media;
  href?: string;
};

export type Match = {
  id: string;
  tournament: string;
  game: string;
  /** ISO date */
  date: string;
  teamA: { name: string; short: string; score?: number };
  teamB: { name: string; short: string; score?: number };
  /** "BO3", "BO5" */
  format: string;
  status: "live" | "upcoming" | "finished";
};

/** Store product promoted on the blog (Payload: `products` collection, or the store's feed). */
export type Product = {
  name: string;
  image: Media;
  /** Product page on the Monster Notebook store; opens in a new tab. */
  url: string;
};
