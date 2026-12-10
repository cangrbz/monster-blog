import { Breadcrumb, PageHead, PostCard } from "../components/content";
import { Icon } from "../components/Icon";
import { ScoreRing, SectionHead } from "../components/ui";
import type { Game, PostSummary } from "../content/types";
import { gameHref, getGame, getGameReview, getGames, getPostsByGame } from "../lib/data";
import { Link, useDocumentTitle } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";

/** Section order on the game page; anything else falls into "Diğer yazılar". */
const SECTIONS: { slug: string; kicker: string; title: string }[] = [
  { slug: "inceleme", kicker: "Bizim görüşümüz", title: "İnceleme" },
  { slug: "haber", kicker: "Son gelişmeler", title: "Haberler" },
  { slug: "rehber", kicker: "Daha iyi oyna", title: "Rehberler" },
  { slug: "video", kicker: "İzle", title: "Videolar" },
];

/** Route: /oyunlar/:slug  (Next.js: app/(frontend)/oyunlar/[slug]/page.tsx) */
export function GamePage({ slug }: { slug: string }) {
  const game = getGame(slug);
  if (!game) return <NotFoundPage />;
  return <GameHub game={game} />;
}

function GameHub({ game }: { game: Game }) {
  useDocumentTitle(game.title);
  const posts = getPostsByGame(game.slug);
  const review = getGameReview(game.slug);

  const groups = SECTIONS.map((section) => ({
    ...section,
    posts: posts.filter((post) => post.category.slug === section.slug),
  }));
  const known = new Set(SECTIONS.map((section) => section.slug));
  const other = posts.filter((post) => !known.has(post.category.slug));
  if (other.length > 0) {
    groups.push({ slug: "diger", kicker: "Okumaya devam et", title: "Diğer yazılar", posts: other });
  }

  return (
    <main className="game-page">
      <Breadcrumb items={[{ label: "Oyunlar", href: "/oyunlar" }, { label: game.title }]} />

      <section className="game-hero">
        <img className="game-hero-bg" src={game.image.url} alt="" />
        <div className="wrap game-hero-inner">
          <div className="game-hero-media">
            <img src={game.image.url} alt={game.image.alt} />
          </div>
          <div className="game-hero-copy">
            <span className="page-head-kicker">Oyun</span>
            <h1>{game.title}</h1>
            <p>{game.description}</p>
            <dl className="game-facts">
              <div>
                <dt>Geliştirici</dt>
                <dd>{game.developer}</dd>
              </div>
              <div>
                <dt>Yayıncı</dt>
                <dd>{game.publisher}</dd>
              </div>
              <div>
                <dt>Çıkış</dt>
                <dd>{game.release}</dd>
              </div>
              <div>
                <dt>Tür</dt>
                <dd>{game.genres.join(", ")}</dd>
              </div>
              <div className="game-facts-wide">
                <dt>Platformlar</dt>
                <dd>{game.platforms.join(", ")}</dd>
              </div>
            </dl>
          </div>
          {review && (
            <Link className="game-score" href={review.href}>
              <ScoreRing score={review.score} variant="dial" />
              <span className="game-score-label">
                Monster Blog puanı
                <span className="text-link">
                  İncelemeyi oku <Icon name="arrow" />
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      <div className="wrap game-sections">
        {posts.length === 0 && (
          <p className="search-count">Bu oyunla ilgili henüz içerik yok.</p>
        )}
        {groups
          .filter((group) => group.posts.length > 0)
          .map((group) => (
            <GameSection key={group.slug} kicker={group.kicker} title={group.title} posts={group.posts} />
          ))}
      </div>
    </main>
  );
}

function GameSection({ kicker, title, posts }: { kicker: string; title: string; posts: PostSummary[] }) {
  return (
    <section className="game-section">
      <SectionHead kicker={kicker} title={title} />
      <div className="post-grid">
        {posts.map((post) => (
          <PostCard post={post} key={post.slug} />
        ))}
      </div>
    </section>
  );
}

/** Route: /oyunlar  (Next.js: app/(frontend)/oyunlar/page.tsx) */
export function GamesPage() {
  useDocumentTitle("Oyunlar");
  return (
    <main className="games-page">
      <Breadcrumb items={[{ label: "Oyunlar" }]} />
      <div className="wrap listing">
        <PageHead
          kicker="Oyun rehberi"
          title="Oyunlar"
          description="Takip ettiğimiz oyunların haberleri, incelemeleri ve rehberleri tek sayfada."
        />
        <ul className="game-grid">
          {getGames().map((game) => {
            const review = getGameReview(game.slug);
            return (
              <li key={game.slug}>
                <Link className="game-card" href={gameHref(game)}>
                  <span className="game-card-media">
                    <img src={game.image.url} alt="" loading="lazy" />
                    {review && <ScoreRing score={review.score} />}
                  </span>
                  <span className="game-card-body">
                    <strong>{game.title}</strong>
                    <span>{game.platforms.join(", ")}</span>
                    <small>{getPostsByGame(game.slug).length} içerik</small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
