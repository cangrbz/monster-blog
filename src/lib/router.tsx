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
 *
 * File mode: when the built site is opened straight from disk (file://, the shared zip), real
 * paths cannot work, so URLs move into the hash: #/haber/gta-6?sayfa=2. Not needed in Next.js.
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

/** True when the page was opened from disk (the shared zip): routes live in the URL hash. */
const FILE_MODE = typeof window !== "undefined" && window.location.protocol === "file:";

/** Splits "/haber/x?sayfa=2#bolum" into its parts. */
function parsePath(path: string): Location {
  const hashAt = path.indexOf("#");
  const beforeHash = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : path.slice(hashAt);
  const searchAt = beforeHash.indexOf("?");
  return {
    pathname: (searchAt === -1 ? beforeHash : beforeHash.slice(0, searchAt)) || "/",
    search: searchAt === -1 ? "" : beforeHash.slice(searchAt),
    hash,
  };
}

const readLocation = (): Location =>
  FILE_MODE
    ? parsePath(window.location.hash.startsWith("#/") ? window.location.hash.slice(1) : "/")
    : {
        pathname: window.location.pathname,
        search: window.location.search,
        hash: window.location.hash,
      };

/** The href to put in the DOM for an internal path. */
const toHref = (path: string) => (FILE_MODE ? `#${path}` : path);

const RouterContext = createContext<{ location: Location; navigate: (to: string) => void }>({
  location: { pathname: "/", search: "", hash: "" },
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const onPop = () => setLocation(readLocation());
    window.addEventListener("popstate", onPop);
    if (FILE_MODE) window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    window.history.pushState(null, "", toHref(to));
    setLocation(readLocation());
  }, []);

  // File mode: a plain in-page link (#bolum, #social) would replace the route held in the hash.
  // Keep the route and scroll to the target instead.
  useEffect(() => {
    if (!FILE_MODE) return;
    const onClick = (event: globalThis.MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!href || !href.startsWith("#") || href.startsWith("#/") || event.defaultPrevented) return;
      event.preventDefault();
      const id = decodeURIComponent(href.slice(1));
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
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

  return <a href={internal ? toHref(href) : href} onClick={handleClick} {...rest} />;
}

/** Sets the browser tab title (Next.js: export `generateMetadata` from the route instead). */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Monster Blog` : "Monster Blog";
  }, [title]);
}
