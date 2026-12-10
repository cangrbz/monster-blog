import { Link, useDocumentTitle } from "../lib/router";

/** Next.js: app/(frontend)/not-found.tsx */
export function NotFoundPage() {
  useDocumentTitle("Sayfa bulunamadı");
  return (
    <main className="not-found">
      <div className="wrap">
        <span className="not-found-code" aria-hidden="true">
          404
        </span>
        <h1>Sayfa bulunamadı</h1>
        <p>Aradığın sayfa taşınmış, silinmiş ya da hiç var olmamış olabilir.</p>
        <Link className="load" href="/">
          ANA SAYFAYA DÖN
        </Link>
      </div>
    </main>
  );
}
