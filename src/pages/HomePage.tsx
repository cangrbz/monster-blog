import { useMemo, useState } from "react";
import { editors, guides, latest, reviews, topStories, trendingTopics } from "../content/stories";
import { Icon } from "../components/Icon";
import { Newsletter } from "../components/Newsletter";
import { StoryRow } from "../components/StoryRow";
import { ScoreRing, SectionHead, Tag } from "../components/ui";
import { hrefForStory, hrefForTitle } from "../lib/data";
import { Link, useDocumentTitle } from "../lib/router";
import { EsportsCarousel } from "../sections/EsportsCarousel";
import { GearCarousel } from "../sections/GearCarousel";
import { Hero } from "../sections/Hero";
import { VideoCarousel } from "../sections/VideoCarousel";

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

export function HomePage() {
  useDocumentTitle("");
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
    <main>
        <Hero />

        <section className="top-stories wrap">
          {topStories.map((story) => (
            <article key={story.title}>
              <Link href={hrefForStory(story)}>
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
              </Link>
            </article>
          ))}
        </section>

        <div className="wrap">
          <Link
            href="/kampanyalar/kasim-canavarlari"
            className="promo"
            aria-label="Kasım Canavarları kampanyasını hemen incele"
          >
            <img
              src="/kasim-canavarlari-banner.png"
              alt="Kasım Canavarlarını kaçırma. 10.000 TL puan fırsatı, 20.000 TL ekstra indirim fırsatı ve 12 taksit."
            />
          </Link>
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
              <Link className="load latest-load" href="/haber">
                TÜM HABERLER
              </Link>
            )}
          </section>

          <section className="trending-section">
            <SectionHead kicker="Oyuncuların gündeminde" title="Trend konular" />
            <div className="trending-list">
              {trendingTopics.map((topic, index) => (
                <Link href={hrefForTitle(topic)} key={topic}>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                  <span>
                    {topic}
                    <small>Oyun rehberi · {index + 3} dk okuma</small>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <VideoCarousel />

        <EsportsCarousel />

        <section className="guides-section wrap" id="guides">
          <SectionHead kicker="Daha iyi oyna" title="Rehberler" action="TÜM REHBERLER" actionHref="/rehber" />
          <div className="guides-grid">
            <article className="guide-card guide-card--lead">
              <Link href={hrefForStory(guides[0])}>
                <div className="guide-media">
                  <img src={guides[0].image} alt="" />
                </div>
                <Tag>{guides[0].category}</Tag>
                <h3>{guides[0].title}</h3>
                <time>{guides[0].date}</time>
                {guides[0].excerpt && <p>{guides[0].excerpt}</p>}
              </Link>
            </article>
            <div className="guides-small">
              {guides.slice(1, 5).map((story) => (
                <article className="guide-card" key={story.title}>
                  <Link href={hrefForStory(story)}>
                    <div className="guide-media">
                      <img src={story.image} alt="" loading="lazy" />
                    </div>
                    <h3>{story.title}</h3>
                  </Link>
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
                    <Link href={hrefForStory(story)}>
                      <div className="review-card-image">
                        <img src={story.image} alt="" loading="lazy" />
                        {story.score && <ScoreRing score={story.score} />}
                      </div>
                      <h3>{story.title}</h3>
                      <time>{story.date}</time>
                      {story.excerpt && <p>{story.excerpt}</p>}
                    </Link>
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
                <Link className="load" href="/inceleme">
                  TÜM İNCELEMELER
                </Link>
              )}
            </section>

            <section className="editors-section">
              <SectionHead kicker="Ekibimizin seçtikleri" title="Editörün seçtikleri" />
              <div className="editors-list">
                {editors.slice(0, EDITOR_PICKS_SHOWN).map((story) => (
                  <article className="pick" key={story.title}>
                    <Link href={hrefForStory(story)}>
                      <img src={story.image} alt="" />
                      <h3>{story.title}</h3>
                    </Link>
                  </article>
                ))}
              </div>
              <Link className="aside-link" href="#all">
                TÜM SEÇİMLER <Icon name="arrow" />
              </Link>
              <aside className="ad-slot" aria-label="Reklam">
                <span className="ad-label">Reklam</span>
                <Link href="/kampanyalar/aksesuar-firsatlari">
                  <img
                    src="/ads/aksesuar-firsatlari-300x600.webp"
                    srcSet="/ads/aksesuar-firsatlari-300x600.webp 1x, /ads/aksesuar-firsatlari-300x600@2x.webp 2x"
                    width={300}
                    height={600}
                    loading="lazy"
                    alt="Aksesuar fırsatlarını kaçırma! %35'e varan indirim. Hemen incele."
                  />
                </Link>
              </aside>
            </section>
          </div>
        </section>

        <GearCarousel />
    </main>
  );
}
