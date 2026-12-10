import { Component, type ErrorInfo, type ReactNode } from "react";
import { SocialIcon } from "../components/Icon";
import { Logo } from "../components/Logo";
import { Link, useDocumentTitle } from "../lib/router";

/**
 * 500 — something broke while rendering a page.
 * Next.js: app/(frontend)/error.tsx ("use client"; receives `reset`, pass it as onRetry).
 */
export function ServerErrorPage({ onRetry }: { onRetry?: () => void }) {
  useDocumentTitle("Bir şeyler ters gitti");
  return (
    <main className="not-found not-found--error">
      <div className="wrap">
        <span className="not-found-code" aria-hidden="true">
          500
        </span>
        <h1>Bir şeyler ters gitti</h1>
        <p>
          Sayfayı yüklerken beklenmedik bir sorunla karşılaştık. Ekibimiz haberdar edildi; birkaç
          saniye sonra tekrar deneyebilirsin.
        </p>
        <div className="not-found-actions">
          <button className="load" type="button" onClick={onRetry ?? (() => window.location.reload())}>
            TEKRAR DENE
          </button>
          <Link className="text-link" href="/">
            Ana sayfaya dön
          </Link>
        </div>
      </div>
    </main>
  );
}

/**
 * Catches render errors in the page area so the header and footer stay usable.
 * Reset by giving it a new `key` (the App uses the pathname), so navigating away clears it.
 * Next.js does this itself with error.tsx; delete this class when porting.
 */
export class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Production: report to the team's error tracker (e.g. Sentry) here.
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.failed) return <ServerErrorPage onRetry={() => this.setState({ failed: false })} />;
    return this.props.children;
  }
}

/** Throws on purpose, to preview the 500 page through the real error path (/onizleme/500). */
export function ThrowForPreview(): ReactNode {
  throw new Error("Önizleme: 500 sayfası için bilerek oluşturulan hata.");
}

/**
 * Maintenance — full screen, no header/footer (the site is down, its links would not work).
 * Next.js: usually a static page served by middleware (or the host) while a maintenance flag is on,
 * with HTTP 503 and a Retry-After header so search engines do not drop the pages.
 */
export function MaintenancePage() {
  useDocumentTitle("Bakımdayız");
  return (
    <main className="maintenance">
      <div className="maintenance-inner">
        <Logo />
        <span className="maintenance-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" />
          </svg>
        </span>
        <span className="page-head-kicker">Planlı bakım</span>
        <h1>Kısa bir moladayız</h1>
        <p>
          Monster Blog'u daha hızlı ve daha iyi hale getirmek için altyapıyı güncelliyoruz. Çok
          yakında yeniden yayındayız.
        </p>
        <dl className="maintenance-eta">
          <div>
            <dt>Tahmini dönüş</dt>
            <dd>[Saat, örn. 04:00]</dd>
          </div>
          <div>
            <dt>Durum</dt>
            <dd>
              <span className="status-chip status-chip--live">Çalışıyoruz</span>
            </dd>
          </div>
        </dl>
        <div className="maintenance-social">
          <p>Gelişmeleri buradan takip et</p>
          <div className="social">
            <div>
              <a href="#x" aria-label="X hesabımız">
                <SocialIcon name="x" />
              </a>
              <a href="#youtube" aria-label="YouTube kanalımız">
                <SocialIcon name="youtube" />
              </a>
              <a href="#instagram" aria-label="Instagram hesabımız">
                <SocialIcon name="instagram" />
              </a>
              <a href="#tiktok" aria-label="TikTok hesabımız">
                <SocialIcon name="tiktok" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
