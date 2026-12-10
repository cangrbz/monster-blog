import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { getCategory, getPageBySlug } from "./lib/data";
import { matchRoute, RouterProvider, useLocation } from "./lib/router";
import { ArticlePage } from "./pages/ArticlePage";
import { AuthorPage, AuthorsPage } from "./pages/AuthorPage";
import { GamePage, GamesPage } from "./pages/GamePage";
import { HomePage } from "./pages/HomePage";
import { CategoryPage, TagPage } from "./pages/ListingPage";
import { MaintenancePage, PageErrorBoundary, ThrowForPreview } from "./pages/ErrorPages";
import { MediaKitPage } from "./pages/MediaKitPage";
import { NewsletterPage, type NewsletterStep } from "./pages/NewsletterPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SearchPage } from "./pages/SearchPage";
import { StaticPage } from "./pages/StaticPage";

/** Picks the page for the current URL. In Next.js this file is replaced by app/ route files. */
function CurrentPage() {
  const { pathname, search } = useLocation();
  const route = matchRoute(pathname);
  const params = new URLSearchParams(search);
  const page = parseInt(params.get("sayfa") ?? "1", 10) || 1;

  switch (route.name) {
    case "home":
      return <HomePage />;
    case "search":
      return (
        <SearchPage
          query={params.get("q") ?? ""}
          type={params.get("tur") ?? ""}
          page={page}
        />
      );
    case "category":
      // One URL segment: a category listing, otherwise a standalone page (KVKK, iletişim…)
      if (!getCategory(route.category) && getPageBySlug(route.category)) {
        return <StaticPage key={route.category} slug={route.category} />;
      }
      return <CategoryPage key={route.category} category={route.category} page={page} />;
    case "authors":
      return <AuthorsPage />;
    case "author":
      return <AuthorPage key={route.slug} slug={route.slug} page={page} />;
    case "newsletter": {
      const steps: Record<string, NewsletterStep> = {
        "": "subscribe",
        onay: "confirm",
        onaylandi: "confirmed",
        "abonelik-iptali": "unsubscribe",
      };
      const step = steps[route.step];
      return step ? <NewsletterPage key={step} step={step} /> : <NotFoundPage />;
    }
    case "games":
      return <GamesPage />;
    case "mediaKit":
      return <MediaKitPage />;
    case "preview":
      // Goes through the real error boundary, so this also tests that the boundary works.
      return route.page === "500" ? <ThrowForPreview /> : <NotFoundPage />;
    case "game":
      return <GamePage key={route.slug} slug={route.slug} />;
    case "tag":
      return <TagPage key={route.tag} tag={route.tag} page={page} />;
    case "article":
      return <ArticlePage key={route.slug} category={route.category} slug={route.slug} />;
    default:
      return <NotFoundPage />;
  }
}

/** Shared layout (Next.js: app/(frontend)/layout.tsx). */
function App() {
  return (
    <RouterProvider>
      <Layout />
    </RouterProvider>
  );
}

function Layout() {
  const { pathname } = useLocation();
  // Maintenance replaces the whole site, header and footer included.
  if (pathname === "/onizleme/bakim") return <MaintenancePage />;
  return (
    <div className="site">
      <Header />
      {/* key: a new page starts with a fresh boundary, so leaving a broken page clears the error */}
      <PageErrorBoundary key={pathname}>
        <CurrentPage />
      </PageErrorBoundary>
      <Footer />
    </div>
  );
}

export default App;
