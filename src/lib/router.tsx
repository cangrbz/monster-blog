/**
 * Minimal client-side router — PROTOTYPE ONLY.
 *
 * The production frontend will be Next.js (Payload CMS runs inside a Next.js app), which has
 * its own file-based routing. When moving to Next.js, delete this file and:
 *   - replace `import { Link } from "../lib/router"` with `import Link from "next/link"`
 *     (same `href` prop),
 *   - turn each entry of `matchRoute` below into an app/ route file:
 *
 *       /                    → app/(frontend)/page.tsx                  → <HomePage />
 *       /arama?q=…           → app/(frontend)/arama/page.tsx             → <SearchPage />
 *       /etiket/:tag         → app/(frontend)/etiket/[tag]/page.tsx      → <TagPage />
 *       /yazarlar            → app/(frontend)/yazarlar/page.tsx          → <AuthorsPage />
 *       /yazar/:slug         → app/(frontend)/yazar/[slug]/page.tsx      → <AuthorPage />
 *       /bulten[/adım]       → app/(frontend)/bulten/…/page.tsx           → <NewsletterPage />
 *       /oyunlar             → app/(frontend)/oyunlar/page.tsx           → <GamesPage />
 *       /oyunlar/:slug       → app/(frontend)/oyunlar/[slug]/page.tsx    → <GamePage />
 *       /:category           → app/(frontend)/[category]/page.tsx        → <CategoryPage />
 *       /:slug (pages)       → same file: if no category has this slug, render <StaticPage />
 *       /:category/:slug     → app/(frontend)/[category]/[slug]/page.tsx → <ArticlePage />
 *       /medya-kiti          → app/(frontend)/medya-kiti/page.tsx        → <MediaKitPage />
 *       /onizleme/500        → (prototype only) previews app/(frontend)/error.tsx
 *       /onizleme/bakim      → (prototype only) previews the maintenance page (middleware, 503)
 *       anything else        → app/(frontend)/not-found.tsx              → <NotFoundPage />
 *
 * Page components receive plain props (slug, page number); no page reads the URL directly.
 */
import {
  createContext,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Route =
  | { name: "home" }
  | { name: "search" }
  | { name: "tag"; tag: string }
  | { name: "authors" }
  | { name: "author"; slug: string }
  | { name: "games" }
  | { name: "newsletter"; step: string }
  | { name: "game"; slug: string }
  | { name: "category"; category: string }
  | { name: "article"; category: string; slug: string }
  | { name: "mediaKit" }
  | { name: "preview"; page: string }
  | { name: "notFound" };

export function matchRoute(pathname: string): Route {
  const parts = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "arama" && parts.length === 1) return { name: "search" };
  if (parts[0] === "etiket" && parts.length === 2) return { name: "tag", tag: parts[1] };
  if (parts[0] === "yazarlar" && parts.length === 1) return { name: "authors" };
  if (parts[0] === "yazar" && parts.length === 2) return { name: "author", slug: parts[1] };
  if (parts[0] === "bulten" && parts.length <= 2) {
    return { name: "newsletter", step: parts[1] ?? "" };
  }
  if (parts[0] === "medya-kiti" && parts.length === 1) return { name: "mediaKit" };
  if (parts[0] === "onizleme" && parts.length === 2) return { name: "preview", page: parts[1] };
  if (parts[0] === "oyunlar" && parts.length === 1) return { name: "games" };
  if (parts[0] === "oyunlar" && parts.length === 2) return { name: "game", slug: parts[1] };
  if (parts.length === 1) return { name: "category", category: parts[0] };
  if (parts.length === 2) return { name: "article", category: parts[0], slug: parts[1] };
  return { name: "notFound" };
}

type Location = { pathname: string; search: string; hash: string };

const readLocation = (): Location => ({
  pathname: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
});

const RouterContext = createContext<{ location: Location; navigate: (to: string) => void }>({
  location: { pathname: "/", search: "", hash: "" },
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const onPop = () => setLocation(readLocation());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    window.history.pushState(null, "", to);
    setLocation(readLocation());
  }, []);

  // After every navigation: jump to the #hash target if there is one, otherwise to the top.
  useEffect(() => {
    const id = location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      const target = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (target) target.scrollIntoView();
      // "instant": html has scroll-behavior: smooth, which would animate from the old position.
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.search, location.hash]);

  const value = useMemo(() => ({ location, navigate }), [location, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useLocation() {
  return useContext(RouterContext).location;
}

/** Programmatic navigation (Next.js: useRouter().push). */
export function useNavigate() {
  return useContext(RouterContext).navigate;
}

/** Drop-in stand-in for next/link: internal paths navigate without a page reload. */
export function Link({
  href = "",
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }) {
  const { navigate } = useContext(RouterContext);
  const internal = href.startsWith("/") && !href.startsWith("//");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      !internal ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return <a href={href} onClick={handleClick} {...rest} />;
}

/** Sets the browser tab title (Next.js: export `generateMetadata` from the route instead). */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Monster Blog` : "Monster Blog";
  }, [title]);
}
