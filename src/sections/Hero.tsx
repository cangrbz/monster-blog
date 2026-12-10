import { hero, heroOverlayClass } from "../content/hero";
import { Icon } from "../components/Icon";
import { Tag } from "../components/ui";
import { Link } from "../lib/router";

/** Full-bleed hero; all content and image tuning comes from src/content/hero.ts. */
export function Hero() {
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
      <Link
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
      </Link>
    </section>
  );
}
