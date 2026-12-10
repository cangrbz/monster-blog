import { useCallback, useEffect, useRef, useState } from "react";
import { esports } from "../content/esports";
import { Icon } from "../components/Icon";
import { SectionHead, Tag } from "../components/ui";
import { hrefForStory } from "../lib/data";
import { Link } from "../lib/router";

/**
 * Full-bleed, scroll-snap carousel. Native horizontal scroll handles touch/trackpad swipes;
 * the arrow buttons step one card at a time and disable themselves at either end.
 */
export function EsportsCarousel() {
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
            <Link className="esports-card" href={hrefForStory(story)}>
              <img src={story.image} alt="" loading={index > 3 ? "lazy" : undefined} />
              <span className="esports-shade" />
              <span className="esports-copy">
                <Tag>{story.category}</Tag>
                <strong>{story.title}</strong>
                <small>
                  {story.date} · {story.readTime}
                </small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
