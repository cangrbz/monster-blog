import { Breadcrumb, PageHead, Pagination, PostCard } from "../components/content";
import { getCategory, getPostsByCategory, getPostsByTag, getTagLabel } from "../lib/data";
import { Link, useDocumentTitle } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";
import type { PostSummary } from "../content/types";
import type { ReactNode } from "react";
import { EsportsHub } from "../sections/EsportsHub";

/** 1 lead card + 9 cards (3 rows of 3) per page. */
const PAGE_SIZE = 10;

/** Route: /:category?sayfa=2  (Next.js: app/(frontend)/[category]/page.tsx) */
export function CategoryPage({ category, page }: { category: string; page: number }) {
  const data = getCategory(category);
  if (!data) return <NotFoundPage />;
  return (
    <Listing
      title={data.title}
      kicker={data.kicker}
      description={data.description}
      crumbs={[{ label: data.title }]}
      posts={getPostsByCategory(category)}
      page={page}
      basePath={`/${category}`}
      intro={category === "e-spor" && page <= 1 ? <EsportsHub /> : undefined}
    />
  );
}

/** Route: /etiket/:tag  (Next.js: app/(frontend)/etiket/[tag]/page.tsx) */
export function TagPage({ tag, page }: { tag: string; page: number }) {
  const label = getTagLabel(tag);
  if (!label) return <NotFoundPage />;
  return (
    <Listing
      title={label}
      kicker="Etiket"
      crumbs={[{ label: "Etiketler" }, { label: label }]}
      posts={getPostsByTag(tag)}
      page={page}
      basePath={`/etiket/${tag}`}
    />
  );
}

function Listing({
  title,
  kicker,
  description,
  crumbs,
  posts,
  page,
  basePath,
  intro,
}: {
  title: string;
  kicker: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
  posts: PostSummary[];
  page: number;
  basePath: string;
  /** Extra block between the page title and the list (e.g. the e-sports hub). */
  intro?: ReactNode;
}) {
  useDocumentTitle(page > 1 ? `${title} — Sayfa ${page}` : title);
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), pageCount);
  const visible = posts.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const [lead, ...rest] = visible;

  return (
    <main className="listing-page">
      <Breadcrumb items={crumbs} />
      <div className="wrap listing">
        <PageHead
          kicker={kicker}
          title={title}
          description={description}
          meta={posts.length > 0 ? `${posts.length} içerik` : undefined}
        />

        {intro}

        {posts.length === 0 ? (
          <div className="empty-state">
            <h2>Bu kategoride henüz içerik yok</h2>
            <p>Yakında burada yeni yazılar olacak. O zamana kadar son haberlere göz atabilirsin.</p>
            <Link className="load" href="/haber">
              SON HABERLER
            </Link>
          </div>
        ) : (
          <>
            {current === 1 && lead ? (
              <>
                <PostCard post={lead} lead />
                <div className="post-grid">
                  {rest.map((post) => (
                    <PostCard post={post} key={post.slug} />
                  ))}
                </div>
              </>
            ) : (
              <div className="post-grid">
                {visible.map((post) => (
                  <PostCard post={post} key={post.slug} />
                ))}
              </div>
            )}
            <Pagination
              page={current}
              pageCount={pageCount}
              hrefFor={(value) => (value === 1 ? basePath : `${basePath}?sayfa=${value}`)}
            />
          </>
        )}
      </div>
    </main>
  );
}
