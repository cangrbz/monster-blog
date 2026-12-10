import { type ReactNode, useState } from "react";
import {
  Avatar,
  Breadcrumb,
  PostCard,
  RichText,
  TableOfContents,
  tocItems,
} from "../components/content";
import { Icon, SocialIcon } from "../components/Icon";
import { ScoreRing, SectionHead, Tag, scoreRatio } from "../components/ui";
import type { Game, GuideDetails, Post, ReviewDetails, VideoDetails } from "../content/types";
import {
  authorHref,
  formatDate,
  gameHref,
  getGameForPost,
  getLatestPosts,
  getPostsByCategory,
  getPostsByGame,
  getPostBySlug,
  getRelatedPosts,
  postHref,
  slugify,
} from "../lib/data";
import { Link, useDocumentTitle } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";

/**
 * Route: /:category/:slug  (Next.js: app/(frontend)/[category]/[slug]/page.tsx)
 *
 * One shell, three templates picked from the data:
 *   - post.review → review: score + verdict + fact table on top, pros/cons + sub-scores at the end
 *   - post.guide  → guide: difficulty/duration strip, numbered sections, table of contents
 *   - post.video  → video: player instead of the hero image, chapters, "up next" sidebar
 *   - otherwise   → standard news article
 */
export function ArticlePage({ category, slug }: { category: string; slug: string }) {
  const post = getPostBySlug(slug);
  if (!post || post.category.slug !== category) return <NotFoundPage />;
  if (post.review) return <ReviewArticle post={post} review={post.review} />;
  if (post.guide) return <GuideArticle post={post} guide={post.guide} />;
  if (post.video) return <VideoArticle post={post} video={post.video} />;
  return <ArticleShell post={post} />;
}

/* ------------------------------------------------------------------ templates */

function ReviewArticle({ post, review }: { post: Post; review: ReviewDetails }) {
  return (
    <ArticleShell
      post={post}
      variant="review"
      beforeBody={<ReviewSummary review={review} />}
      afterBody={<ReviewVerdict review={review} />}
    />
  );
}

function GuideArticle({ post, guide }: { post: Post; guide: GuideDetails }) {
  const toc = tocItems(post.content);
  return (
    <ArticleShell
      post={post}
      variant="guide"
      beforeBody={
        <>
          <GuideFacts guide={guide} />
          {toc.length > 1 && <TableOfContents items={toc} collapsible />}
          {guide.requirements && guide.requirements.length > 0 && (
            <aside className="guide-requirements">
              <strong>Başlamadan önce</strong>
              <ul>
                {guide.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          )}
        </>
      }
      aside={toc.length > 1 ? <TableOfContents items={toc} /> : undefined}
    />
  );
}

function VideoArticle({ post, video }: { post: Post; video: VideoDetails }) {
  return (
    <ArticleShell
      post={post}
      variant="video"
      hero={<VideoPlayer post={post} video={video} />}
      beforeBody={video.chapters && video.chapters.length > 0 && <VideoChapters video={video} />}
      aside={<UpNext post={post} />}
    />
  );
}

/* ------------------------------------------------------------------ shell */

function ArticleShell({
  post,
  variant = "news",
  beforeBody,
  afterBody,
  aside,
  hero,
}: {
  post: Post;
  variant?: "news" | "review" | "guide" | "video";
  /** Replaces the hero image (e.g. a video player). */
  hero?: ReactNode;
  /** Rendered between the hero image and the body text. */
  beforeBody?: ReactNode;
  /** Rendered after the body text, before the tags. */
  afterBody?: ReactNode;
  /** Replaces the default sidebar (latest posts + ad). */
  aside?: ReactNode;
}) {
  useDocumentTitle(post.title);
  const game = getGameForPost(post);
  const related = getRelatedPosts(post, 3);

  return (
    <main className={`article-page article-page--${variant}`}>
      <Breadcrumb
        items={[
          { label: post.category.title, href: `/${post.category.slug}` },
          { label: post.title },
        ]}
      />

      <div className="wrap article-layout">
        <article className="article">
          <header className="article-head">
            <Tag>{post.label}</Tag>
            <h1>{post.title}</h1>
            {post.excerpt && <p className="article-lead">{post.excerpt}</p>}
            <div className="article-meta">
              <Avatar name={post.author.name} />
              <span className="article-meta-text">
                <Link href={authorHref(post.author)}>
                  <strong>{post.author.name}</strong>
                </Link>
                <span>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span>{post.readTime} dk okuma</span>
                </span>
              </span>
              <ShareButtons post={post} />
            </div>
          </header>

          {hero ?? (
            <figure className="article-hero">
              <img src={post.heroImage.url} alt={post.heroImage.alt} />
              {post.heroImage.caption && <figcaption>{post.heroImage.caption}</figcaption>}
            </figure>
          )}

          {beforeBody}

          <RichText blocks={post.content} />

          {afterBody}

          {game && <GameStrip game={game} />}

          {post.tags.length > 0 && (
            <div className="article-tags">
              <span>Etiketler</span>
              <ul>
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Link href={`/etiket/${slugify(tag)}`}>{tag}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <section className="author-box" aria-label="Yazar hakkında">
            <Avatar name={post.author.name} size="lg" />
            <div>
              <strong>{post.author.name}</strong>
              <span>{post.author.role}</span>
              <p>{post.author.bio}</p>
              <Link className="text-link author-box-link" href={authorHref(post.author)}>
                Tüm yazıları <Icon name="arrow" />
              </Link>
            </div>
          </section>
        </article>

        <aside className="article-aside">{aside ?? <DefaultAside post={post} />}</aside>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <div className="wrap">
            <SectionHead kicker="Okumaya devam et" title="Benzer içerikler" />
            <div className="post-grid">
              {related.map((item) => (
                <PostCard post={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function DefaultAside({ post }: { post: Post }) {
  const latest = getLatestPosts(6)
    .filter((item) => item.slug !== post.slug)
    .slice(0, 5);
  return (
    <>
      <section>
        <h2 className="aside-title">Son yazılar</h2>
        <ol className="aside-list">
          {latest.map((item) => (
            <li key={item.slug}>
              <Link href={item.href}>
                <img src={item.heroImage.url} alt="" loading="lazy" />
                <span>
                  <strong>{item.title}</strong>
                  <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      {/* Only the ad sticks while scrolling, so the list above is never cut off. */}
      <div className="ad-slot ad-slot--sticky" aria-label="Reklam">
        <span className="ad-label">Reklam</span>
        <a href="/kampanyalar/aksesuar-firsatlari">
          <img
            src="/ads/aksesuar-firsatlari-300x600.webp"
            srcSet="/ads/aksesuar-firsatlari-300x600.webp 1x, /ads/aksesuar-firsatlari-300x600@2x.webp 2x"
            width={300}
            height={600}
            loading="lazy"
            alt="Aksesuar fırsatlarını kaçırma! %35'e varan indirim. Hemen incele."
          />
        </a>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ review parts */

/** "9.5" → "Efsane" … used next to the score. */
function scoreLabel(score: string) {
  const value = scoreRatio(score) * 10;
  if (value >= 9) return "Efsane";
  if (value >= 8) return "Harika";
  if (value >= 7) return "İyi";
  if (value >= 5) return "Ortalama";
  return "Zayıf";
}

function ReviewSummary({ review }: { review: ReviewDetails }) {
  return (
    <section className="review-summary" aria-label="İnceleme özeti">
      <div className="review-score">
        <ScoreRing score={review.score} variant="dial" />
        <div>
          <span className="review-score-label">{scoreLabel(review.score)}</span>
          <p>{review.verdict}</p>
        </div>
      </div>
      <dl className="review-specs">
        {review.specs.map((spec) => (
          <div key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ReviewVerdict({ review }: { review: ReviewDetails }) {
  return (
    <section className="review-verdict" aria-labelledby="verdict-title">
      <h2 id="verdict-title" className="aside-title">
        Son karar
      </h2>
      {review.breakdown && review.breakdown.length > 0 && (
        <ul className="review-breakdown">
          {review.breakdown.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <span className="review-bar" aria-hidden="true">
                <span style={{ width: `${Math.min(item.score, 10) * 10}%` }} />
              </span>
              <strong>{item.score}</strong>
            </li>
          ))}
        </ul>
      )}
      <div className="review-proscons">
        <div>
          <h3>Artılar</h3>
          <ul className="review-pros">
            {review.pros.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Eksiler</h3>
          <ul className="review-cons">
            {review.cons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ guide parts */

const DIFFICULTY_LEVEL = { Kolay: 1, Orta: 2, Zor: 3 } as const;

function GuideFacts({ guide }: { guide: GuideDetails }) {
  const level = DIFFICULTY_LEVEL[guide.difficulty];
  return (
    <dl className="guide-facts">
      <div>
        <dt>Zorluk</dt>
        <dd>
          <span className="difficulty" aria-hidden="true">
            {[1, 2, 3].map((step) => (
              <span key={step} className={step <= level ? "is-on" : undefined} />
            ))}
          </span>
          {guide.difficulty}
        </dd>
      </div>
      <div>
        <dt>Süre</dt>
        <dd>{guide.duration}</dd>
      </div>
      <div>
        <dt>Platform</dt>
        <dd>{guide.platforms.join(", ")}</dd>
      </div>
    </dl>
  );
}

/* ------------------------------------------------------------------ video parts */

/**
 * Poster first, the YouTube iframe only after a click (faster page, no third-party cookies
 * before the reader opts in). Uses youtube-nocookie.com.
 */
function VideoPlayer({ post, video }: { post: Post; video: VideoDetails }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video-player">
      {playing && video.youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={post.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <img src={post.heroImage.url} alt="" />
          <span className="video-player-shade" />
          {playing ? (
            <p className="video-player-note" role="status">
              Önizleme: video bağlandığında (YouTube kimliği girildiğinde) burada oynatılacak.
            </p>
          ) : (
            <button
              className="video-player-play"
              onClick={() => setPlaying(true)}
              aria-label={`${post.title} videosunu oynat`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="m7.5 5.5 11 6.5-11 6.5v-13Z" />
              </svg>
            </button>
          )}
          <span className="video-player-duration">{video.duration}</span>
        </>
      )}
    </div>
  );
}

function VideoChapters({ video }: { video: VideoDetails }) {
  return (
    <section className="video-chapters" aria-label="Video bölümleri">
      <h2 className="aside-title">Bölümler</h2>
      {/* Column-first order so timestamps read top-to-bottom, then the second column */}
      <ol style={{ gridTemplateRows: `repeat(${Math.ceil((video.chapters?.length ?? 0) / 2)}, auto)` }}>
        {video.chapters?.map((chapter) => (
          <li key={chapter.time}>
            <time>{chapter.time}</time>
            <span>{chapter.label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function UpNext({ post }: { post: Post }) {
  const next = getPostsByCategory("video")
    .filter((item) => item.slug !== post.slug)
    .slice(0, 6);
  return (
    <section>
      <h2 className="aside-title">Sıradaki videolar</h2>
      <ol className="aside-list aside-list--video">
        {next.map((item) => (
          <li key={item.slug}>
            <Link href={item.href}>
              <span className="aside-video-thumb">
                <img src={item.heroImage.url} alt="" loading="lazy" />
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="m8 6 10 6-10 6V6Z" />
                </svg>
              </span>
              <span>
                <strong>{item.title}</strong>
                <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ game link */

/** "Bu yazı hakkında" — links the article to its game hub page. */
function GameStrip({ game }: { game: Game }) {
  const count = getPostsByGame(game.slug).length;
  return (
    <Link className="game-strip" href={gameHref(game)}>
      <span className="game-strip-media">
        <img src={game.image.url} alt="" loading="lazy" />
      </span>
      <span className="game-strip-copy">
        <small>Bu yazının oyunu</small>
        <strong>{game.title}</strong>
        <span>
          {game.developer} · {game.platforms.join(", ")}
        </span>
      </span>
      <span className="text-link">
        {count} içerik <Icon name="arrow" />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ share */

function ShareButtons({ post }: { post: Post }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}${postHref(post)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };

  return (
    <div className="share">
      <a
        className="share-btn"
        href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X'te paylaş"
      >
        <SocialIcon name="x" />
      </a>
      <button className="share-btn" onClick={copy} aria-label="Bağlantıyı kopyala">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      </button>
      <span className="share-status" role="status">
        {copied ? "Kopyalandı" : ""}
      </span>
    </div>
  );
}
