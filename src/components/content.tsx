/** Building blocks shared by the listing and article pages. */
import { useEffect, useState } from "react";
import type { ContentBlock, PostSummary } from "../content/types";
import { formatDate, slugify } from "../lib/data";
import { Link } from "../lib/router";
import { Icon } from "./Icon";
import { ScoreRing, Tag } from "./ui";

/** Initials circle until authors get photos (Payload: author.avatar). */
export function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" | "xl" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  return (
    <span className={`avatar${size === "md" ? "" : ` avatar--${size}`}`} aria-hidden="true">
      {initials}
    </span>
  );
}

export type Crumb = { label: string; href?: string };

/** §7.11 — the last crumb is the current page and is not a link. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumb" aria-label="Sayfa konumu">
      <ol className="wrap">
        <li>
          <Link href="/" aria-label="Ana sayfa">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4v-8.5Z" />
            </svg>
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page title in the section-head style (§7.1), as the page's h1. */
export function PageHead({
  kicker,
  title,
  description,
  meta,
}: {
  kicker: string;
  title: string;
  description?: string;
  meta?: string;
}) {
  return (
    <header className="page-head">
      <span className="page-head-kicker">{kicker}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {meta && <small>{meta}</small>}
    </header>
  );
}

/** §7.6 news card. `lead` = wide first card on listing pages. */
export function PostCard({ post, lead = false }: { post: PostSummary; lead?: boolean }) {
  return (
    <article className={`post-card${lead ? " post-card--lead" : ""}`}>
      <Link href={post.href}>
        <div className="post-card-media">
          <img src={post.heroImage.url} alt="" loading={lead ? undefined : "lazy"} />
          {post.score && <ScoreRing score={post.score} />}
        </div>
        <div className="post-card-body">
          <Tag>{post.label}</Tag>
          <h2>{post.title}</h2>
          {lead && post.excerpt && <p>{post.excerpt}</p>}
          <p className="post-card-meta">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>{post.readTime} dk okuma</span>
          </p>
        </div>
      </Link>
    </article>
  );
}

/** §7.10 — numbered pages with prev/next arrows and "…" gaps. */
export function Pagination({
  page,
  pageCount,
  hrefFor,
}: {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
}) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1).filter(
    (value) => value === 1 || value === pageCount || Math.abs(value - page) <= 1,
  );
  return (
    <nav className="pagination" aria-label="Sayfalar">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} aria-label="Önceki sayfa">
          <Icon name="arrowLeft" />
        </Link>
      ) : (
        <span className="is-disabled" aria-hidden="true">
          <Icon name="arrowLeft" />
        </span>
      )}
      {pages.map((value, index) => (
        <span className="pagination-group" key={value}>
          {index > 0 && value - pages[index - 1] > 1 && <span className="pagination-gap">…</span>}
          <Link
            href={hrefFor(value)}
            aria-current={value === page ? "page" : undefined}
            aria-label={`Sayfa ${value}`}
          >
            {value}
          </Link>
        </span>
      ))}
      {page < pageCount ? (
        <Link href={hrefFor(page + 1)} aria-label="Sonraki sayfa">
          <Icon name="arrow" />
        </Link>
      ) : (
        <span className="is-disabled" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      )}
    </nav>
  );
}

/**
 * Renders the article body. With Payload + Lexical, swap this for
 * `<RichText data={post.content} />` from @payloadcms/richtext-lexical/react inside `.prose`.
 */
export function RichText({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        switch (block.blockType) {
          case "paragraph":
            return <p key={index}>{block.text}</p>;
          case "heading":
            return (
              <h2 key={index} id={slugify(block.text)}>
                {block.text}
              </h2>
            );
          case "image":
            return (
              <figure key={index}>
                <img src={block.image.url} alt={block.image.alt} loading="lazy" />
                {block.image.caption && <figcaption>{block.image.caption}</figcaption>}
              </figure>
            );
          case "quote":
            return (
              <blockquote key={index}>
                <p>{block.text}</p>
                {block.cite && <cite>{block.cite}</cite>}
              </blockquote>
            );
          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ListTag>
            );
          }
          case "callout":
            return (
              <aside className="callout" key={index}>
                {block.title && <strong>{block.title}</strong>}
                <p>{block.text}</p>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export type TocItem = { id: string; label: string };

/** Section list for the table of contents — one entry per heading block. */
export function tocItems(blocks: ContentBlock[]): TocItem[] {
  return blocks.flatMap((block) =>
    block.blockType === "heading" ? [{ id: slugify(block.text), label: block.text }] : [],
  );
}

/** Tracks which heading the reader is currently in (last heading above the top 30%). */
function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

/**
 * Table of contents. In the sidebar it sticks while scrolling and highlights the current
 * section; `collapsible` is the in-flow version shown on narrow screens (no sidebar there).
 */
export function TableOfContents({
  items,
  collapsible = false,
}: {
  items: TocItem[];
  collapsible?: boolean;
}) {
  const active = useActiveHeading(items.map((item) => item.id));
  const list = (
    <ol className="toc-list">
      {items.map((item, index) => (
        <li key={item.id}>
          <a href={`#${item.id}`} aria-current={item.id === active ? "location" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  if (collapsible) {
    return (
      <details className="toc toc--inline">
        <summary>
          İçindekiler <small>{items.length} bölüm</small>
        </summary>
        {list}
      </details>
    );
  }
  return (
    <nav className="toc toc--aside" aria-label="İçindekiler">
      <h2 className="aside-title">İçindekiler</h2>
      {list}
    </nav>
  );
}
