/**
 * Data access layer.
 *
 * Every page reads content ONLY through the functions in this file. Today they read the
 * static files in src/content/; when the Payload CMS backend is ready, replace the bodies of
 * these functions with Payload queries (Local API in a Next.js server component, or REST /
 * GraphQL) and keep the return types. Pages and components do not need to change.
 *
 *   getPostBySlug(slug)        → payload.find({ collection: "posts", where: { slug: { equals: slug } }, depth: 1 })
 *   getPostsByCategory(slug)   → payload.find({ collection: "posts", where: { "category.slug": { equals: slug } }, sort: "-publishedAt" })
 *   getPostsByTag(tag)         → payload.find({ collection: "posts", where: { tags: { contains: tag } } })
 */
import { articleBodies } from "../content/articles";
import { authors } from "../content/authors";
import { categories } from "../content/categories";
import { esports } from "../content/esports";
import { games } from "../content/games";
import { hero } from "../content/hero";
import { pages } from "../content/pages";
import { editors, guides, latest, reviews, topStories, trendingTopics } from "../content/stories";
import type {
  Author,
  Category,
  ContentBlock,
  Game,
  GuideDetails,
  Page,
  Post,
  PostSummary,
  ReviewDetails,
  Story,
} from "../content/types";
import { videos } from "../content/videos";

/* ---------------------------------------------------------------- helpers */

const TR_MONTHS = [
  "ocak",
  "şubat",
  "mart",
  "nisan",
  "mayıs",
  "haziran",
  "temmuz",
  "ağustos",
  "eylül",
  "ekim",
  "kasım",
  "aralık",
];

/** "28 Mart 2026" → "2026-03-28". Falls back to a fixed date for undated items. */
function parseTrDate(value?: string): string {
  const match = value?.trim().match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  const month = match ? TR_MONTHS.indexOf(match[2].toLocaleLowerCase("tr")) : -1;
  if (!match || month < 0) return "2026-01-01";
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

/** "2026-03-28" → "28 Mart 2026" */
export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function slugify(value: string): string {
  return value
    .toLocaleLowerCase("tr")
    .replace(/['’]/g, "")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const postHref = (post: { category: Category; slug: string }) =>
  `/${post.category.slug}/${post.slug}`;

const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));
const category = (slug: string) => categoryBySlug.get(slug) ?? categories[0];

/** Badge label on the old static cards → category slug. */
const LABEL_TO_CATEGORY: Record<string, string> = {
  Haber: "haber",
  Oyun: "oyun",
  Dosya: "oyun",
  Liste: "oyun",
  İnceleme: "inceleme",
  Rehber: "rehber",
  "E-Spor": "e-spor",
  Teknoloji: "teknoloji",
  Donanım: "teknoloji",
  Video: "video",
};

/* ---------------------------------------------------------------- build the "posts collection" */

function placeholderBody(story: Story): ContentBlock[] {
  return [
    {
      blockType: "paragraph",
      text:
        story.excerpt ??
        `${story.title} hakkında bilmeniz gereken her şeyi bu yazıda bir araya getirdik.`,
    },
    {
      blockType: "paragraph",
      text: "Oyun dünyası her hafta yeni bir gelişmeyle çalkalanıyor. Duyurular, güncellemeler ve topluluğun tepkileri arasında asıl önemli olanı ayıklamak her zaman kolay değil. Bu yazıda konuyu en baştan ele alıyor, öne çıkan detayları sizin için özetliyoruz.",
    },
    { blockType: "heading", text: "Neler biliyoruz?" },
    {
      blockType: "paragraph",
      text: "Şu ana kadar paylaşılan bilgiler, geliştirici ekibin topluluk geri bildirimlerini dikkate aldığını gösteriyor. Performans iyileştirmeleri, yeni içerikler ve arayüz düzenlemeleri ilk sırada yer alıyor.",
    },
    {
      blockType: "list",
      items: [
        "Resmî duyurular ve sızıntılar arasındaki farkı her zaman belirtiyoruz.",
        "Donanım gereksinimleri netleştikçe yazıyı güncelliyoruz.",
        "Topluluktan gelen önemli soruları ayrıca yanıtlıyoruz.",
      ],
    },
    { blockType: "heading", text: "Bizim yorumumuz" },
    {
      blockType: "paragraph",
      text: "Gelişmeleri yakından takip etmeye devam edeceğiz. Yeni bilgiler geldikçe bu yazı güncellenecek; bültene abone olarak hiçbir detayı kaçırmayabilirsiniz.",
    },
  ];
}

/** Placeholder review box for scored reviews that have no full review data yet. */
function placeholderReview(story: Story): ReviewDetails {
  const product = story.category === "Ürün" || story.category === "Teknoloji";
  return {
    score: story.score ?? "",
    verdict: product
      ? "Fiyatına göre güçlü bir performans sunuyor; birkaç küçük eksiğe rağmen kolayca önerilebilir."
      : "Türünü sevenleri uzun süre ekrana bağlayacak, sağlam ve keyifli bir deneyim.",
    pros: product
      ? ["Sınıfına göre yüksek performans", "Kaliteli yapı ve malzeme", "Uzun süreli kullanımda kararlı"]
      : ["Etkileyici atmosfer ve dünya tasarımı", "Akıcı oynanış", "Tekrar oynanabilirlik"],
    cons: product
      ? ["Yük altında fan sesi duyulabiliyor", "Fiyatı rakiplerine göre biraz yüksek"]
      : ["Orta bölümde tempo düşüyor", "Bazı teknik hatalar mevcut"],
    specs: product
      ? [
          { label: "Kategori", value: story.category },
          { label: "Test süresi", value: "2 hafta" },
          { label: "Test edilen", value: "Monster Notebook" },
        ]
      : [
          { label: "Tür", value: "Aksiyon" },
          { label: "Platformlar", value: "PC, PS5, Xbox Series X|S" },
          { label: "Test edilen", value: "PC" },
        ],
  };
}

const placeholderGuide = (story: Story): GuideDetails => ({
  difficulty: "Orta",
  duration: story.readTime?.replace(" okuma", "") ?? "10 dk",
  platforms: ["PC", "PS5", "Xbox"],
});

type Source = { story: Story; categorySlug?: string };

const sources: Source[] = [
  {
    story: {
      category: "Haber",
      title: hero.title,
      excerpt: hero.excerpt,
      image: hero.image ?? "",
      date: "14 Haziran 2025",
      readTime: "8 dk okuma",
      href: hero.href,
    },
    categorySlug: "haber",
  },
  ...topStories.map((story) => ({ story })),
  ...latest.map((story) => ({ story })),
  ...editors.map((story) => ({ story })),
  ...guides.map((story) => ({ story, categorySlug: "rehber" })),
  ...reviews.map((story) => ({ story, categorySlug: "inceleme" })),
  ...esports.map((story) => ({ story, categorySlug: "e-spor" })),
  ...videos.map((story) => ({ story, categorySlug: "video" })),
  ...trendingTopics.map((title, index) => ({
    story: {
      category: "Rehber",
      title,
      image: guides[index % guides.length].image,
      date: `${20 - index} Mart 2026`,
      readTime: `${index + 3} dk okuma`,
    },
    categorySlug: "rehber",
  })),
];

/** Slug = last segment of the old static href, otherwise derived from the title. */
function slugFor(story: Story) {
  const fromHref = story.href?.startsWith("/") ? story.href.split("/").filter(Boolean).pop() : "";
  return fromHref || slugify(story.title);
}

const posts: Post[] = [];
const postBySlug = new Map<string, Post>();
const slugByTitle = new Map<string, string>();

sources.forEach(({ story, categorySlug }, index) => {
  const slug = slugFor(story);
  if (!slugByTitle.has(story.title)) slugByTitle.set(story.title, slug);
  if (postBySlug.has(slug)) return;
  const body = articleBodies[slug];
  const post: Post = {
    id: String(index + 1),
    slug,
    title: story.title,
    excerpt: story.excerpt ?? "",
    category: category(categorySlug ?? LABEL_TO_CATEGORY[story.category] ?? "haber"),
    label: story.category,
    tags: body?.tags ?? [story.category],
    author: authors[index % authors.length],
    publishedAt: parseTrDate(story.date),
    readTime: parseInt(story.readTime ?? "", 10) || 5,
    heroImage: { url: story.image, alt: story.title },
    score: story.score,
    content: body?.content ?? placeholderBody(story),
  };
  if (post.category.slug === "inceleme" && (body?.review || story.score)) {
    post.review = body?.review ?? placeholderReview(story);
    post.score = post.review.score;
  }
  if (post.category.slug === "rehber") post.guide = body?.guide ?? placeholderGuide(story);
  if (post.category.slug === "video") {
    post.video = body?.video ?? { duration: `${4 + (index % 6)}:${String((index * 17) % 60).padStart(2, "0")}` };
  }
  posts.push(post);
  postBySlug.set(slug, post);
});

posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const toSummary = (post: Post): PostSummary => ({
  id: post.id,
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  label: post.label,
  publishedAt: post.publishedAt,
  readTime: post.readTime,
  heroImage: post.heroImage,
  score: post.score,
  href: postHref(post),
});

/* ---------------------------------------------------------------- queries */

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}

export function getPostBySlug(slug: string): Post | undefined {
  return postBySlug.get(slug);
}

export function getPostsByCategory(slug: string): PostSummary[] {
  return posts.filter((post) => post.category.slug === slug).map(toSummary);
}

export function getPostsByTag(tag: string): PostSummary[] {
  return posts
    .filter((post) => post.tags.some((value) => slugify(value) === tag))
    .map(toSummary);
}

/** Original tag label for a tag slug ("gta-6" → "GTA 6"). */
export function getTagLabel(tag: string): string | undefined {
  for (const post of posts) {
    const label = post.tags.find((value) => slugify(value) === tag);
    if (label) return label;
  }
  return undefined;
}

/** Same category first, newest first, excluding the current post. */
export function getRelatedPosts(post: Post, limit = 3): PostSummary[] {
  const others = posts.filter((item) => item.slug !== post.slug);
  const sameCategory = others.filter((item) => item.category.slug === post.category.slug);
  const rest = others.filter((item) => item.category.slug !== post.category.slug);
  return [...sameCategory, ...rest].slice(0, limit).map(toSummary);
}

export function getLatestPosts(limit = 5): PostSummary[] {
  return posts.slice(0, limit).map(toSummary);
}

/** URL for a card on the home page, which still renders the static Story arrays. */
export function hrefForStory(story: Story): string {
  const post = postBySlug.get(slugByTitle.get(story.title) ?? "");
  return post ? postHref(post) : "/";
}

/** URL for a trending topic (plain string list on the home page). */
export function hrefForTitle(title: string): string {
  return hrefForStory({ title } as Story);
}

/* ---------------------------------------------------------------- pages */

export function getPageBySlug(slug: string): Page | undefined {
  return pages.find((page) => page.slug === slug);
}

/* ---------------------------------------------------------------- search
 * Prototype search over the static posts. With Payload, use the official search plugin
 * (@payloadcms/plugin-search) or a `like` query on title/excerpt — keep the same signature.
 */

/** Lower-case + strip Turkish/diacritic marks, one character in → one character out
 *  (so match positions can be reused to highlight the original text). */
function foldChar(char: string) {
  const lower = char.toLocaleLowerCase("tr");
  const map: Record<string, string> = { ı: "i", ğ: "g", ü: "u", ş: "s", ö: "o", ç: "c", â: "a", î: "i", û: "u" };
  return map[lower] ?? (lower.normalize("NFD")[0] || lower);
}
export const foldText = (value: string) => Array.from(value, foldChar).join("");

export function searchTerms(query: string): string[] {
  return foldText(query)
    .split(/[^a-z0-9]+/)
    .filter((term) => term.length > 1);
}

export type SearchResult = PostSummary & { tags: string[] };

/** Every term must appear somewhere; title hits rank above tag hits, above body hits. */
export function searchPosts(query: string): SearchResult[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  return posts
    .map((post) => {
      const title = foldText(post.title);
      const tags = foldText(post.tags.join(" "));
      const rest = foldText(`${post.excerpt} ${post.label} ${post.category.title}`);
      let score = 0;
      for (const term of terms) {
        const hit = (title.includes(term) ? 3 : 0) + (tags.includes(term) ? 2 : 0) + (rest.includes(term) ? 1 : 0);
        if (hit === 0) return null;
        score += hit;
      }
      return { post, score };
    })
    .filter((item): item is { post: Post; score: number } => item !== null)
    .sort((a, b) => b.score - a.score || b.post.publishedAt.localeCompare(a.post.publishedAt))
    .map(({ post }) => ({ ...toSummary(post), tags: post.tags }));
}

/* ---------------------------------------------------------------- authors
 * Payload: posts.author is a relationship → query posts where author.slug equals slug.
 */

export function getAuthors(): Author[] {
  return authors;
}

export function getAuthor(slug: string): Author | undefined {
  return authors.find((author) => author.slug === slug);
}

export function getPostsByAuthor(slug: string): PostSummary[] {
  return posts.filter((post) => post.author.slug === slug).map(toSummary);
}

export const authorHref = (author: Author) => `/yazar/${author.slug}`;

/* ---------------------------------------------------------------- games
 * Prototype matching by keyword. With Payload, add a `game` relationship to posts and
 * query posts where game.slug equals slug instead.
 */

const postMatchesGame = (post: Post, game: Game) => {
  const haystack = foldText(`${post.title} ${post.tags.join(" ")}`);
  return game.keywords.some((keyword) => haystack.includes(foldText(keyword)));
};

export function getGames(): Game[] {
  return games;
}

export function getGame(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export function getPostsByGame(slug: string): PostSummary[] {
  const game = getGame(slug);
  return game ? posts.filter((post) => postMatchesGame(post, game)).map(toSummary) : [];
}

export function getGameForPost(post: Post): Game | undefined {
  return games.find((game) => postMatchesGame(post, game));
}

/** Our review score for a game, if we reviewed it. */
export function getGameReview(slug: string): { score: string; href: string } | undefined {
  const game = getGame(slug);
  const review = game && posts.find((post) => post.review && postMatchesGame(post, game));
  return review?.review ? { score: review.review.score, href: postHref(review) } : undefined;
}

export const gameHref = (game: Game) => `/oyunlar/${game.slug}`;
