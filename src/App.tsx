import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { esports } from "./content/esports";
import { hero, heroOverlayClass } from "./content/hero";
import { nav } from "./content/navigation";
import { editors, guides, latest, reviews, topStories, trendingTopics } from "./content/stories";
import type { Story } from "./content/types";
import { videos } from "./content/videos";

const LATEST_PAGE_SIZE = 6;
const LATEST_HOME_LIMIT = 24;

/** Reviews follow the same "load more" logic as the latest news list. */
const REVIEW_PAGE_SIZE = 4;
const REVIEW_HOME_LIMIT = 12;

/**
 * Editors' picks shown beside the reviews. Kept low so the list + the 300×600 ad below it
 * end level with the first page of reviews (4 cards + load-more button).
 */
const EDITOR_PICKS_SHOWN = 3;

/** Right-hand list beside the featured video: 3 rows (4 gets too cramped at this width). */
const PLAYLIST_SIZE = 3;

function Icon({
  name,
}: {
  name: "arrow" | "arrowLeft" | "menu" | "moon" | "search" | "sun" | "x";
}) {
  const paths = {
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    arrowLeft: (
      <>
        <path d="M20 12H5" />
        <path d="m10 7-5 5 5 5" />
      </>
    ),
    menu: (
      <>
        <path d="M3 6h18M3 12h18M3 18h18" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </>
    ),
    x: <path d="m5 5 14 14M19 5 5 19" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" />,
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {paths[name]}
    </svg>
  );
}

function SocialIcon({ name }: { name: "instagram" | "tiktok" | "x" | "youtube" }) {
  const paths = {
    x: <path d="M5 4l14 16M19 4 5 20" />,
    youtube: (
      <>
        <path d="M21 12c0 3.2-.4 5.1-1.1 5.8-.8.8-3.2 1.2-7.9 1.2s-7.1-.4-7.9-1.2C3.4 17.1 3 15.2 3 12s.4-5.1 1.1-5.8C4.9 5.4 7.3 5 12 5s7.1.4 7.9 1.2c.7.7 1.1 2.6 1.1 5.8Z" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
      </>
    ),
    tiktok: (
      <>
        <path d="M14 4v11.2a4 4 0 1 1-3.5-4" />
        <path d="M14 4c.6 3 2.2 4.7 5 5" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      {paths[name]}
    </svg>
  );
}

function Logo() {
  return (
    <a href="#" className="logo" aria-label="Monster Blog ana sayfa">
      {/* Two variants; CSS shows the one matching the theme (light: black wordmark) */}
      <img
        className="logo-mark logo-mark--dark"
        src="/brand/monster-logo.svg"
        alt=""
        width={800}
        height={212}
      />
      <img
        className="logo-mark logo-mark--light"
        src="/brand/monster-logo-light.svg"
        alt=""
        width={800}
        height={212}
      />
      <span className="logo-blog" aria-hidden="true">
        BLOG
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // index.html sets data-theme before first paint; React only mirrors and persists it.
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("mb-theme", theme);
    } catch {
      /* storage may be blocked — the theme still applies for this visit */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = "tr";
  }, []);

  const closeSearch = useCallback((returnFocus: boolean) => {
    setSearching(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // While open: focus the field, close on Esc or on a click outside the search box / toggle.
  useEffect(() => {
    if (!searching) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch(true);
    };
    const onPointer = (event: PointerEvent) => {
      if (searchRef.current?.contains(event.target as Node)) return;
      closeSearch(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [searching, closeSearch]);

  const toggleSearch = () => {
    if (searching) {
      closeSearch(true);
    } else {
      setOpen(false);
      setSearching(true);
    }
  };

  return (
    <header className="header">
      <div className="topline">
        <div className="wrap topline-inner">
          <span>Oyun kültürünün merkezi</span>
          <div>
            <a href="#newsletter">BÜLTEN</a>
            <a href="#social">SOSYAL</a>
          </div>
        </div>
      </div>
      <div className={`wrap head-main${searching ? " is-searching" : ""}`}>
        <Logo />
        <nav className={open ? "open" : ""} inert={searching}>
          {nav.map((item) => (
            <a href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
        {/* The search button's own square grows to the left into the field (no separate popup) */}
        <div ref={searchRef} className="head-search">
          <form role="search" inert={!searching} onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="site-search">
              Sitede ara
            </label>
            <input
              ref={inputRef}
              id="site-search"
              name="q"
              type="search"
              autoComplete="off"
              placeholder="Oyun, inceleme, haber ara…"
            />
          </form>
          <button
            ref={toggleRef}
            className="head-search-toggle"
            aria-label={searching ? "Aramayı kapat" : "Ara"}
            aria-expanded={searching}
            aria-controls="site-search"
            onClick={toggleSearch}
          >
            <Icon name={searching ? "x" : "search"} />
          </button>
        </div>
        <div className="head-actions">
          <button
            className="theme-toggle"
            aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
            title={theme === "dark" ? "Açık tema" : "Koyu tema"}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <span className="head-search-slot" aria-hidden="true" />
          <button
            className="menu"
            aria-label="Menü"
            aria-expanded={open}
            onClick={() => {
              setSearching(false);
              setOpen(!open);
            }}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

/** Full-bleed hero; all content and image tuning comes from src/content/hero.ts. */
function Hero() {
  const hasImage = Boolean(hero.image);
  const style = {
    "--hero-focus": hero.focus ?? "center",
    "--hero-focus-mobile": hero.focusMobile ?? hero.focus ?? "center",
  } as React.CSSProperties;

  return (
    <section
      className={`hero ${hasImage ? heroOverlayClass(hero.overlay) : "hero--no-image"}`}
      style={style}
    >
      <a
        className="hero-hit"
        href={hero.href}
        aria-label={`${hero.title} — ${hero.ctaLabel ?? "Haberi oku"}`}
      >
        {hasImage && (
          <picture className="hero-media">
            {hero.imageMobile && <source media="(max-width: 720px)" srcSet={hero.imageMobile} />}
            <img src={hero.image} alt="" />
          </picture>
        )}
        <div className="wrap hero-copy">
          <Tag>{hero.tag}</Tag>
          {hero.kicker && <p className="hero-kicker">{hero.kicker}</p>}
          <h1>{hero.title}</h1>
          {hero.excerpt && <p className="hero-lead">{hero.excerpt}</p>}
          <span className="text-link">
            {hero.ctaLabel ?? "Haberi oku"} <Icon name="arrow" />
          </span>
        </div>
      </a>
    </section>
  );
}

/** Review score ring: "8.9" is read out of 10, "72%" as a percentage. */
function ScoreRing({ score }: { score: string }) {
  const isPercent = score.trim().endsWith("%");
  const value = parseFloat(score);
  const ratio = Math.min(Math.max(isPercent ? value / 100 : value / 10, 0), 1);
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  return (
    <span className="score-ring" aria-label={`Puan: ${score}`}>
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle className="score-ring-track" cx="28" cy="28" r={radius} />
        <circle
          className="score-ring-value"
          cx="28"
          cy="28"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
        />
      </svg>
      <span>
        {isPercent ? (
          <>
            {value}
            <small>%</small>
          </>
        ) : (
          score
        )}
      </span>
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}

function SectionHead({
  kicker,
  title,
  action,
  titleId,
  controls,
}: {
  kicker: string;
  title: string;
  action?: string;
  titleId?: string;
  /** Right-aligned extra UI, e.g. carousel arrows. */
  controls?: React.ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <span>{kicker}</span>
        <h2 id={titleId}>{title}</h2>
      </div>
      {action && (
        <a href="#all">
          {action} <Icon name="arrow" />
        </a>
      )}
      {controls}
    </div>
  );
}

/**
 * Full-bleed, scroll-snap carousel. Native horizontal scroll handles touch/trackpad swipes;
 * the arrow buttons step one card at a time and disable themselves at either end.
 */
function EsportsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    syncEdges();
    track?.addEventListener("scroll", syncEdges, { passive: true });
    window.addEventListener("resize", syncEdges);
    return () => {
      track?.removeEventListener("scroll", syncEdges);
      window.removeEventListener("resize", syncEdges);
    };
  }, [syncEdges]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      className="esports-section"
      id="esports"
      aria-roledescription="carousel"
      aria-labelledby="esports-title"
    >
      <div className="wrap">
        <SectionHead
          kicker="Rekabetin nabzı"
          title="E-Spor Gündemi"
          titleId="esports-title"
          controls={
            <div className="carousel-controls">
              <button
                className="carousel-btn"
                aria-label="Önceki haberler"
                disabled={atStart}
                onClick={() => step(-1)}
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                className="carousel-btn"
                aria-label="Sonraki haberler"
                disabled={atEnd}
                onClick={() => step(1)}
              >
                <Icon name="arrow" />
              </button>
            </div>
          }
        />
      </div>
      <ul className="esports-track" ref={trackRef}>
        {esports.map((story, index) => (
          <li
            key={story.title}
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${esports.length}`}
          >
            <a className="esports-card" href={story.href}>
              <img src={story.image} alt="" loading={index > 3 ? "lazy" : undefined} />
              <span className="esports-shade" />
              <span className="esports-copy">
                <Tag>{story.category}</Tag>
                <strong>{story.title}</strong>
                <small>
                  {story.date} · {story.readTime}
                </small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StoryRow({ story }: { story: Story }) {
  return (
    <article className="story-row">
      <a href="#story" className="story-image">
        <img src={story.image} alt="" />
      </a>
      <div>
        <Tag>{story.category}</Tag>
        <h3>
          <a href="#story">{story.title}</a>
        </h3>
        <p className="meta">
          {story.date} · {story.readTime ?? "5 dk okuma"}
        </p>
        {story.excerpt && <p className="excerpt">{story.excerpt}</p>}
      </div>
    </article>
  );
}

function VideoCarousel() {
  const featuredVideo = videos[0];
  const playlistVideos = videos.slice(1, 1 + PLAYLIST_SIZE);

  return (
    <section className="videos-section">
      <div className="wrap">
        <SectionHead kicker="İzle ve keşfet" title="Videolar" action="TÜM VİDEOLAR" />
        <div className="video-feature-layout">
          <a
            className="featured-video"
            href={featuredVideo.href}
            key={featuredVideo.title}
            aria-label={`${featuredVideo.title} videosunu izle`}
          >
            <img src={featuredVideo.image} alt="" />
            <span className="video-shade" />
            <span className="play-button">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="m7.5 5.5 11 6.5-11 6.5v-13Z" />
              </svg>
            </span>
            <span className="video-copy">
              <Tag>{featuredVideo.category}</Tag>
              <strong>{featuredVideo.title}</strong>
              <small>Monster Notebook · {featuredVideo.date}</small>
            </span>
          </a>

          <div className="video-playlist">
            {playlistVideos.map((video) => (
              <a href={video.href} key={video.title} aria-label={`${video.title} videosunu izle`}>
                <span className="playlist-thumb">
                  <img src={video.image} alt="" />
                  <span className="playlist-play">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                      <path d="m8 6 10 6-10 6V6Z" />
                    </svg>
                  </span>
                </span>
                <span className="playlist-copy">
                  <Tag>{video.category}</Tag>
                  <strong>{video.title}</strong>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <section className="newsletter" id="newsletter">
      <div className="newsletter-copy">
        <h2>Oyun gündemini kaçırma</h2>
        <p>
          En yeni oyun haberleri, incelemeler, e-spor gelişmeleri ve Monster fırsatları her hafta
          e-posta kutunda.
        </p>
      </div>
      <form onSubmit={submit}>
        {sent ? (
          <p>LİSTEYE EKLENDİN. GELEN KUTUNU KONTROL ET.</p>
        ) : (
          <>
            <label>
              <span className="sr-only">E-posta adresi</span>
              <input type="email" required placeholder="E-POSTA ADRESİNİZ" />
            </label>
            <button>ABONE OL</button>
          </>
        )}
      </form>
    </section>
  );
}

function App() {
  const [latestCount, setLatestCount] = useState(LATEST_PAGE_SIZE);
  const [reviewCount, setReviewCount] = useState(REVIEW_PAGE_SIZE);
  const [reviewFilter, setReviewFilter] = useState("Tümü");
  const filteredReviews = useMemo(
    () =>
      reviewFilter === "Tümü"
        ? reviews
        : reviews.filter((story) => story.category === reviewFilter),
    [reviewFilter],
  );

  return (
    <div className="site">
      <Header />
      <main>
        <Hero />

        <section className="top-stories wrap">
          {topStories.map((story) => (
            <article key={story.title}>
              <a href={story.href}>
                <div className="card-media">
                  <img src={story.image} alt="" />
                </div>
                <div className="card-body">
                  <Tag>{story.category}</Tag>
                  <h3>{story.title}</h3>
                  <p className="top-story-meta">
                    <time>{story.date}</time>
                    <span>{story.readTime}</span>
                  </p>
                </div>
              </a>
            </article>
          ))}
        </section>

        <div className="wrap">
          <a
            href="/kampanyalar/kasim-canavarlari"
            className="promo"
            aria-label="Kasım Canavarları kampanyasını hemen incele"
          >
            <img
              src="/kasim-canavarlari-banner.png"
              alt="Kasım Canavarlarını kaçırma. 10.000 TL puan fırsatı, 20.000 TL ekstra indirim fırsatı ve 12 taksit."
            />
          </a>
        </div>

        <div className="editorial-pair wrap">
          <section className="latest-section" id="latest">
            <SectionHead kicker="Güncel kal" title="En canavar konular" />
            <div className="latest-list">
              {latest.slice(0, latestCount).map((story) => (
                <StoryRow story={story} key={story.title} />
              ))}
            </div>
            {latestCount < Math.min(latest.length, LATEST_HOME_LIMIT) && (
              <button
                className="load latest-load"
                onClick={() =>
                  setLatestCount((count) =>
                    Math.min(count + LATEST_PAGE_SIZE, latest.length, LATEST_HOME_LIMIT),
                  )
                }
              >
                DAHA FAZLA GÖSTER
              </button>
            )}
            {latestCount >= LATEST_HOME_LIMIT && latest.length > LATEST_HOME_LIMIT && (
              <a className="load latest-load" href="/haberler">
                TÜM HABERLER
              </a>
            )}
          </section>

          <section className="trending-section">
            <SectionHead kicker="Oyuncuların gündeminde" title="Trend konular" />
            <div className="trending-list">
              {trendingTopics.map((topic, index) => (
                <a href="#story" key={topic}>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                  <span>
                    {topic}
                    <small>Oyun rehberi · {index + 3} dk okuma</small>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <VideoCarousel />

        <EsportsCarousel />

        <section className="guides-section wrap" id="guides">
          <SectionHead kicker="Daha iyi oyna" title="Rehberler" action="TÜM REHBERLER" />
          <div className="guides-grid">
            <article className="guide-card guide-card--lead">
              <a href={guides[0].href}>
                <div className="guide-media">
                  <img src={guides[0].image} alt="" />
                </div>
                <Tag>{guides[0].category}</Tag>
                <h3>{guides[0].title}</h3>
                <time>{guides[0].date}</time>
                {guides[0].excerpt && <p>{guides[0].excerpt}</p>}
              </a>
            </article>
            <div className="guides-small">
              {guides.slice(1, 5).map((story) => (
                <article className="guide-card" key={story.title}>
                  <a href={story.href}>
                    <div className="guide-media">
                      <img src={story.image} alt="" loading="lazy" />
                    </div>
                    <h3>{story.title}</h3>
                  </a>
                </article>
              ))}
            </div>
          </div>
          <Newsletter />
        </section>

        <section className="reviews-section" id="reviews">
          <div className="review-pair wrap">
            <section className="reviews-column">
              <SectionHead kicker="Detaylı değerlendirmeler" title="İnceleme yazıları" />
              <div className="filters">
                {["Tümü", "Oyun", "Ürün", "Teknoloji"].map((filter) => (
                  <button
                    key={filter}
                    className={reviewFilter === filter ? "active" : ""}
                    onClick={() => {
                      setReviewFilter(filter);
                      setReviewCount(REVIEW_PAGE_SIZE);
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="review-grid">
                {filteredReviews.slice(0, reviewCount).map((story) => (
                  <article className="review-card" key={story.title}>
                    <a href={story.href}>
                      <div className="review-card-image">
                        <img src={story.image} alt="" loading="lazy" />
                        {story.score && <ScoreRing score={story.score} />}
                      </div>
                      <h3>{story.title}</h3>
                      <time>{story.date}</time>
                      {story.excerpt && <p>{story.excerpt}</p>}
                    </a>
                  </article>
                ))}
              </div>
              {reviewCount < Math.min(filteredReviews.length, REVIEW_HOME_LIMIT) && (
                <button
                  className="load"
                  onClick={() =>
                    setReviewCount((count) =>
                      Math.min(count + REVIEW_PAGE_SIZE, filteredReviews.length, REVIEW_HOME_LIMIT),
                    )
                  }
                >
                  DAHA FAZLA GÖSTER
                </button>
              )}
              {reviewCount >= REVIEW_HOME_LIMIT && filteredReviews.length > REVIEW_HOME_LIMIT && (
                <a className="load" href="/incelemeler">
                  TÜM İNCELEMELER
                </a>
              )}
            </section>

            <section className="editors-section">
              <SectionHead kicker="Ekibimizin seçtikleri" title="Editörün seçtikleri" />
              <div className="editors-list">
                {editors.slice(0, EDITOR_PICKS_SHOWN).map((story) => (
                  <article className="pick" key={story.title}>
                    <a href={story.href}>
                      <img src={story.image} alt="" />
                      <h3>{story.title}</h3>
                    </a>
                  </article>
                ))}
              </div>
              <a className="aside-link" href="#all">
                TÜM SEÇİMLER <Icon name="arrow" />
              </a>
              <aside className="ad-slot" aria-label="Reklam">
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
              </aside>
            </section>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-main">
          <div>
            <Logo />
            <p>Gürültüden uzak, gerçek oyun kültürü.</p>
            <div className="social" id="social">
              <p>MONSTER BLOG'U TAKİP ET</p>
              <div>
                <a href="#x" aria-label="X hesabımız">
                  <SocialIcon name="x" />
                </a>
                <a href="#youtube" aria-label="YouTube kanalımız">
                  <SocialIcon name="youtube" />
                </a>
                <a href="#instagram" aria-label="Instagram hesabımız">
                  <SocialIcon name="instagram" />
                </a>
                <a href="#tiktok" aria-label="TikTok hesabımız">
                  <SocialIcon name="tiktok" />
                </a>
              </div>
            </div>
          </div>
          <nav>
            {nav.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="wrap footer-base">
          <span>© 2026 MONSTER BLOG</span>
          <div>
            <a href="#privacy">GİZLİLİK</a>
            <a href="#terms">KOŞULLAR</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
