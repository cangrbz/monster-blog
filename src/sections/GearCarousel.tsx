import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/ui";
import { gamingGear } from "../content/products";

/**
 * "Oyuncu Ekipmanları" — store products, 3 per slide on desktop (1 per view on mobile).
 * Native scroll-snap track: arrows and dots move one slide (= one visible page) at a time.
 */
export function GearCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  /** Cards per slide (3 desktop, 2 tablet, 1 mobile) from the rendered widths. */
  const measure = () => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const perPage = Math.max(1, Math.round((track.clientWidth + gap) / step));
    return { track, step, perPage, count: Math.ceil(gamingGear.length / perPage) };
  };

  const sync = useCallback(() => {
    const m = measure();
    if (!m) return;
    const atEnd = m.track.scrollLeft + m.track.clientWidth >= m.track.scrollWidth - 2;
    setPageCount(m.count);
    setPage(atEnd ? m.count - 1 : Math.round(m.track.scrollLeft / (m.step * m.perPage)));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    sync();
    track?.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const goTo = (target: number) => {
    const m = measure();
    if (!m) return;
    const clamped = Math.min(Math.max(target, 0), m.count - 1);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.track.scrollTo({ left: clamped * m.perPage * m.step, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="gear-section" aria-roledescription="carousel" aria-labelledby="gear-title">
      <div className="wrap">
        <SectionHead
          kicker="Monster Notebook"
          title="Oyuncu Ekipmanları"
          titleId="gear-title"
          controls={
            <div className="carousel-controls">
              <button
                className="carousel-btn"
                aria-label="Önceki ürünler"
                disabled={page === 0}
                onClick={() => goTo(page - 1)}
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                className="carousel-btn"
                aria-label="Sonraki ürünler"
                disabled={page >= pageCount - 1}
                onClick={() => goTo(page + 1)}
              >
                <Icon name="arrow" />
              </button>
            </div>
          }
        />
        <ul className="gear-track" ref={trackRef}>
          {gamingGear.map((product, index) => (
            <li key={product.url} aria-roledescription="slide" aria-label={`${index + 1} / ${gamingGear.length}`}>
              <article className="gear-card">
                <span className="gear-media">
                  <img src={product.image.url} alt={product.image.alt} loading="lazy" />
                </span>
                <h3>{product.name}</h3>
                <a
                  className="gear-cta"
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${product.name} — ürüne git (yeni sekmede açılır)`}
                >
                  ÜRÜNE GİT
                </a>
              </article>
            </li>
          ))}
        </ul>
        {pageCount > 1 && (
          <div className="gear-dots">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                className={index === page ? "is-active" : undefined}
                aria-label={`${index + 1}. sayfa`}
                aria-current={index === page ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
