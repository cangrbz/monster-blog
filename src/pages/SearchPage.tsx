import { type FormEvent, Fragment, type ReactNode, useEffect, useRef } from "react";
import { Breadcrumb, Pagination, PostCard } from "../components/content";
import { Icon } from "../components/Icon";
import { Tag } from "../components/ui";
import {
  foldText,
  formatDate,
  getCategories,
  getLatestPosts,
  searchPosts,
  searchTerms,
  type SearchResult,
} from "../lib/data";
import { Link, useDocumentTitle, useNavigate } from "../lib/router";

const PAGE_SIZE = 10;

/** Shown when the field is empty or nothing matched. */
const POPULAR_SEARCHES = ["GTA 6", "Bannerlord", "Gaming laptop", "The Witcher 3", "CS2", "Fortnite"];

function searchHref(query: string, type = "", page = 1) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (type) params.set("tur", type);
  if (page > 1) params.set("sayfa", String(page));
  const search = params.toString();
  return search ? `/arama?${search}` : "/arama";
}

/** Route: /arama?q=…&tur=…&sayfa=…  (Next.js: app/(frontend)/arama/page.tsx, read searchParams) */
export function SearchPage({ query, type, page }: { query: string; type: string; page: number }) {
  const trimmed = query.trim();
  useDocumentTitle(trimmed ? `"${trimmed}" araması` : "Arama");

  const all = trimmed ? searchPosts(trimmed) : [];
  const terms = searchTerms(trimmed);
  const counts = new Map<string, number>();
  for (const result of all) counts.set(result.category.slug, (counts.get(result.category.slug) ?? 0) + 1);
  const filters = getCategories().filter((category) => counts.has(category.slug));
  const activeType = counts.has(type) ? type : "";
  const results = activeType ? all.filter((result) => result.category.slug === activeType) : all;

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), pageCount);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <main className="search-page">
      <Breadcrumb items={[{ label: "Arama" }]} />
      <div className="wrap listing">
        <header className="page-head">
          <span className="page-head-kicker">Sitede ara</span>
          <h1>Arama</h1>
        </header>

        <SearchForm key={trimmed} initial={trimmed} />

        {!trimmed ? (
          <div className="search-empty">
            <h2>Ne aramak istersin?</h2>
            <p>Oyun adı, ürün, rehber ya da e-spor takımı yazabilirsin.</p>
            <PopularSearches />
          </div>
        ) : all.length === 0 ? (
          <>
            <div className="search-empty">
              <h2>“{trimmed}” için sonuç bulunamadı</h2>
              <p>Yazımı kontrol et, daha kısa ya da farklı kelimeler dene. Popüler aramalar:</p>
              <PopularSearches />
            </div>
            <section className="search-suggestions">
              <h2 className="aside-title">Son yazılar</h2>
              <div className="post-grid">
                {getLatestPosts(3).map((post) => (
                  <PostCard post={post} key={post.slug} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <p className="search-count" role="status">
              <strong>“{trimmed}”</strong> için {all.length} sonuç bulundu
            </p>
            {filters.length > 1 && (
              <nav className="filters search-filters" aria-label="İçerik türü">
                <Link
                  href={searchHref(trimmed)}
                  className={activeType === "" ? "active" : undefined}
                  aria-current={activeType === "" ? "page" : undefined}
                >
                  Tümü <small>{all.length}</small>
                </Link>
                {filters.map((category) => (
                  <Link
                    key={category.slug}
                    href={searchHref(trimmed, category.slug)}
                    className={activeType === category.slug ? "active" : undefined}
                    aria-current={activeType === category.slug ? "page" : undefined}
                  >
                    {category.title} <small>{counts.get(category.slug)}</small>
                  </Link>
                ))}
              </nav>
            )}
            <ol className="search-results">
              {visible.map((result) => (
                <SearchRow result={result} terms={terms} key={result.slug} />
              ))}
            </ol>
            <Pagination
              page={current}
              pageCount={pageCount}
              hrefFor={(value) => searchHref(trimmed, activeType, value)}
            />
          </>
        )}
      </div>
    </main>
  );
}

function SearchForm({ initial }: { initial: string }) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // Empty search page: put the cursor straight in the field.
  useEffect(() => {
    if (!initial) inputRef.current?.focus();
  }, [initial]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(searchHref(inputRef.current?.value.trim() ?? ""));
  };

  return (
    <form className="search-form" role="search" action="/arama" onSubmit={submit}>
      <label className="sr-only" htmlFor="search-page-input">
        Aranacak kelime
      </label>
      <span className="search-form-icon" aria-hidden="true">
        <Icon name="search" />
      </span>
      <input
        ref={inputRef}
        id="search-page-input"
        name="q"
        type="search"
        defaultValue={initial}
        autoComplete="off"
        placeholder="Oyun, inceleme, haber ara…"
      />
      <button type="submit">ARA</button>
    </form>
  );
}

function PopularSearches() {
  return (
    <ul className="chip-list">
      {POPULAR_SEARCHES.map((term) => (
        <li key={term}>
          <Link href={searchHref(term)}>{term}</Link>
        </li>
      ))}
    </ul>
  );
}

function SearchRow({ result, terms }: { result: SearchResult; terms: string[] }) {
  return (
    <li className="search-row">
      <Link href={result.href}>
        <span className="search-row-media">
          <img src={result.heroImage.url} alt="" loading="lazy" />
        </span>
        <span className="search-row-body">
          <Tag>{result.label}</Tag>
          <strong>
            <Highlight text={result.title} terms={terms} />
          </strong>
          {result.excerpt && (
            <span className="search-row-excerpt">
              <Highlight text={result.excerpt} terms={terms} />
            </span>
          )}
          <span className="search-row-meta">
            {result.category.title} · <time dateTime={result.publishedAt}>{formatDate(result.publishedAt)}</time>
          </span>
        </span>
      </Link>
    </li>
  );
}

/** Wraps every occurrence of the search terms in <mark> (Turkish-insensitive). */
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const folded = foldText(text);
  const marked = new Array<boolean>(text.length).fill(false);
  for (const term of terms) {
    let index = folded.indexOf(term);
    while (index !== -1) {
      marked.fill(true, index, index + term.length);
      index = folded.indexOf(term, index + term.length);
    }
  }
  const parts: ReactNode[] = [];
  let start = 0;
  for (let index = 1; index <= text.length; index += 1) {
    if (index === text.length || marked[index] !== marked[start]) {
      const chunk = text.slice(start, index);
      parts.push(marked[start] ? <mark key={start}>{chunk}</mark> : <Fragment key={start}>{chunk}</Fragment>);
      start = index;
    }
  }
  return <>{parts}</>;
}
