import { type FormEvent, useState } from "react";
import { Breadcrumb, RichText, TableOfContents, tocItems } from "../components/content";
import { SocialIcon } from "../components/Icon";
import type { Page } from "../content/types";
import { formatDate, getPageBySlug } from "../lib/data";
import { Link, useDocumentTitle, useLocation } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";

/**
 * Route: /:slug for Payload `pages` (KVKK, çerez politikası, kullanım koşulları, hakkımızda, iletişim).
 * Next.js: resolved inside app/(frontend)/[category]/page.tsx when no category matches the slug.
 */
export function StaticPage({ slug }: { slug: string }) {
  const page = getPageBySlug(slug);
  if (!page) return <NotFoundPage />;
  return <StaticPageView page={page} />;
}

function StaticPageView({ page }: { page: Page }) {
  useDocumentTitle(page.title);
  const toc = tocItems(page.content);

  return (
    <main className={`static-page static-page--${page.template}`}>
      <Breadcrumb items={[{ label: page.title }]} />
      <div className="wrap static-wrap">
        <header className="page-head">
          <span className="page-head-kicker">{page.kicker}</span>
          <h1>{page.title}</h1>
          {page.intro && <p>{page.intro}</p>}
          {page.template === "legal" && (
            <small>
              Son güncelleme: <time dateTime={page.updatedAt}>{formatDate(page.updatedAt)}</time>
            </small>
          )}
        </header>

        {page.template === "legal" && (
          <div className="legal-layout">
            <aside className="legal-aside">{toc.length > 1 && <TableOfContents items={toc} />}</aside>
            <div>
              {toc.length > 1 && <TableOfContents items={toc} collapsible />}
              <RichText blocks={page.content} />
            </div>
          </div>
        )}

        {page.template === "about" && <RichText blocks={page.content} />}

        {page.template === "contact" && <ContactSection />}
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ contact */

const TOPICS = ["Genel soru", "Haber ipucu", "Reklam ve iş birliği", "Teknik sorun", "Diğer"];

/** ?konu=… preselects a topic (the media kit links here with ?konu=reklam). */
const TOPIC_PARAM: Record<string, string> = { reklam: "Reklam ve iş birliği", ipucu: "Haber ipucu" };

function ContactSection() {
  const [sent, setSent] = useState(false);
  const { search } = useLocation();
  const initialTopic = TOPIC_PARAM[new URLSearchParams(search).get("konu") ?? ""] ?? TOPICS[0];

  // Prototype only: nothing is sent. With Payload, post to the form-builder plugin
  // (@payloadcms/plugin-form-builder) or a custom endpoint.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="contact-layout">
      {sent ? (
        <div className="contact-success" role="status">
          <h2>Mesajın bize ulaştı</h2>
          <p>Teşekkürler! Ekibimiz en geç 2 iş günü içinde e-posta ile dönüş yapacak.</p>
          <button className="load" onClick={() => setSent(false)}>
            YENİ MESAJ GÖNDER
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submit}>
          <div className="field-row">
            <label className="field">
              <span>Ad soyad</span>
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label className="field">
              <span>E-posta</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
          </div>
          <label className="field">
            <span>Konu</span>
            <select name="topic" defaultValue={initialTopic}>
              {TOPICS.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Mesajın</span>
            <textarea name="message" rows={6} required minLength={10} />
          </label>
          <label className="check">
            <input type="checkbox" name="consent" required />
            <span>
              <Link href="/kvkk">KVKK Aydınlatma Metni</Link>'ni okudum, kişisel verilerimin bu talep
              için işlenmesini kabul ediyorum.
            </span>
          </label>
          <button className="btn-primary" type="submit">
            GÖNDER
          </button>
        </form>
      )}

      <aside className="contact-info">
        <section>
          <h2 className="aside-title">E-posta</h2>
          <dl>
            <div>
              <dt>Genel</dt>
              <dd>[iletisim@alanadi.com]</dd>
            </div>
            <div>
              <dt>Reklam ve iş birliği</dt>
              <dd>[reklam@alanadi.com]</dd>
            </div>
            <div>
              <dt>KVKK başvuruları</dt>
              <dd>[kvkk@alanadi.com]</dd>
            </div>
          </dl>
        </section>
        <section>
          <h2 className="aside-title">Sosyal medya</h2>
          <div className="social social-buttons">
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
        </section>
      </aside>
    </div>
  );
}
