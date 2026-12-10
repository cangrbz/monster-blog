import { Avatar, Breadcrumb, PageHead, Pagination, PostCard } from "../components/content";
import { SocialIcon } from "../components/Icon";
import type { Author } from "../content/types";
import { authorHref, getAuthor, getAuthors, getPostsByAuthor } from "../lib/data";
import { Link, useDocumentTitle } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";

const PAGE_SIZE = 9;

/** Route: /yazar/:slug?sayfa=2  (Next.js: app/(frontend)/yazar/[slug]/page.tsx) */
export function AuthorPage({ slug, page }: { slug: string; page: number }) {
  const author = getAuthor(slug);
  if (!author) return <NotFoundPage />;
  return <AuthorProfile author={author} page={page} />;
}

function AuthorProfile({ author, page }: { author: Author; page: number }) {
  useDocumentTitle(author.name);
  const posts = getPostsByAuthor(author.slug);
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), pageCount);
  const visible = posts.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Content mix shown as stats: total + the three biggest categories.
  const byCategory = new Map<string, number>();
  for (const post of posts) {
    byCategory.set(post.category.title, (byCategory.get(post.category.title) ?? 0) + 1);
  }
  const topCategories = [...byCategory.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);

  const socials = (["x", "instagram", "youtube"] as const).filter((key) => author.social?.[key]);
  const socialLabels = { x: "X", instagram: "Instagram", youtube: "YouTube" };

  return (
    <main className="author-page">
      <Breadcrumb items={[{ label: "Yazarlar", href: "/yazarlar" }, { label: author.name }]} />

      <section className="author-hero">
        <div className="wrap author-hero-inner">
          <Avatar name={author.name} size="xl" />
          <div className="author-hero-copy">
            <span className="page-head-kicker">{author.role}</span>
            <h1>{author.name}</h1>
            <p>{author.bio}</p>
            {author.expertise && (
              <ul className="chip-list chip-list--static">
                {author.expertise.map((topic) => (
                  <li key={topic}>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            )}
            {socials.length > 0 && (
              <div className="social social-buttons author-social">
                {socials.map((key) => (
                  <a
                    key={key}
                    href={author.social?.[key]}
                    aria-label={`${author.name} ${socialLabels[key]} hesabı`}
                  >
                    <SocialIcon name={key} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <dl className="author-stats">
            <div>
              <dt>İçerik</dt>
              <dd>{posts.length}</dd>
            </div>
            {topCategories.map(([title, count]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{count}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap listing">
        <h2 className="aside-title author-posts-title">Tüm yazıları</h2>
        {posts.length === 0 ? (
          <p className="search-count">Henüz yayınlanmış bir yazı yok.</p>
        ) : (
          <>
            <div className="post-grid">
              {visible.map((post) => (
                <PostCard post={post} key={post.slug} />
              ))}
            </div>
            <Pagination
              page={current}
              pageCount={pageCount}
              hrefFor={(value) =>
                value === 1 ? authorHref(author) : `${authorHref(author)}?sayfa=${value}`
              }
            />
          </>
        )}
      </div>
    </main>
  );
}

/** Route: /yazarlar  (Next.js: app/(frontend)/yazarlar/page.tsx) */
export function AuthorsPage() {
  useDocumentTitle("Yazarlar");
  const authors = getAuthors();
  return (
    <main className="authors-page">
      <Breadcrumb items={[{ label: "Yazarlar" }]} />
      <div className="wrap listing">
        <PageHead
          kicker="Ekibimiz"
          title="Yazarlar"
          description="Monster Blog'da oyunları oynayan, donanımları test eden ve turnuvaları takip eden ekip."
        />
        <ul className="author-grid">
          {authors.map((author) => (
            <li key={author.slug}>
              <Link href={authorHref(author)} className="author-card">
                <Avatar name={author.name} size="lg" />
                <strong>{author.name}</strong>
                <span>{author.role}</span>
                <p>{author.bio}</p>
                <small>{getPostsByAuthor(author.slug).length} içerik</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
