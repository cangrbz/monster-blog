import { type FormEvent, type ReactNode, useState } from "react";
import { Breadcrumb } from "../components/content";
import { Icon } from "../components/Icon";
import { getLatestPosts } from "../lib/data";
import { Link, useDocumentTitle, useNavigate } from "../lib/router";
import { NotFoundPage } from "./NotFoundPage";

export type NewsletterStep = "subscribe" | "confirm" | "confirmed" | "unsubscribe";

/**
 * Newsletter flow (double opt-in):
 *   /bulten                  → subscribe form
 *   /bulten/onay             → "check your inbox" (after submitting)
 *   /bulten/onaylandi        → landing page of the confirmation link in the e-mail
 *   /bulten/abonelik-iptali  → unsubscribe (link in every e-mail footer)
 * Prototype only: nothing is sent. Hook the forms to the e-mail provider (or a Payload
 * endpoint) and keep these screens.
 */
export function NewsletterPage({ step }: { step: NewsletterStep }) {
  switch (step) {
    case "subscribe":
      return <Subscribe />;
    case "confirm":
      return <CheckInbox />;
    case "confirmed":
      return <Confirmed />;
    case "unsubscribe":
      return <Unsubscribe />;
    default:
      return <NotFoundPage />;
  }
}

const TOPICS = [
  { id: "haber", label: "Haberler", hint: "Haftanın en önemli gelişmeleri" },
  { id: "inceleme", label: "İncelemeler", hint: "Yeni oyun ve donanım puanları" },
  { id: "e-spor", label: "E-Spor", hint: "Turnuvalar ve sonuçlar" },
  { id: "firsat", label: "Monster fırsatları", hint: "Kampanya ve indirimler" },
];

const BENEFITS = [
  "Her cuma tek e-posta, spam yok",
  "Haftanın en çok okunan haberleri ve incelemeleri",
  "Abonelere özel Monster kampanyaları",
  "Tek tıkla abonelikten çıkma",
];

function Subscribe() {
  useDocumentTitle("Bülten");
  const navigate = useNavigate();
  const issue = getLatestPosts(3);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/bulten/onay");
  };

  return (
    <main className="newsletter-page">
      <Breadcrumb items={[{ label: "Bülten" }]} />
      <div className="wrap nl-layout">
        <div className="nl-pitch">
          <header className="page-head">
            <span className="page-head-kicker">Haftalık bülten</span>
            <h1>Oyun gündemini kaçırma</h1>
            <p>
              En yeni oyun haberleri, incelemeler, e-spor gelişmeleri ve Monster fırsatları her
              hafta e-posta kutunda.
            </p>
          </header>
          <ul className="nl-benefits">
            {BENEFITS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {/* Preview of an issue, built from the latest posts */}
          <figure className="nl-issue" aria-label="Örnek bülten sayısı">
            <figcaption>
              <span>Monster Blog Bülteni · Sayı #48</span>
              <small>Bu hafta</small>
            </figcaption>
            <ol>
              {issue.map((post) => (
                <li key={post.slug}>
                  <img src={post.heroImage.url} alt="" loading="lazy" />
                  <span>
                    <small>{post.label}</small>
                    <strong>{post.title}</strong>
                  </span>
                </li>
              ))}
            </ol>
          </figure>
        </div>

        <form className="nl-form" onSubmit={submit}>
          <h2>Abone ol</h2>
          <label className="field">
            <span>E-posta adresin</span>
            <input type="email" name="email" required autoComplete="email" placeholder="ornek@eposta.com" />
          </label>
          <fieldset className="nl-topics">
            <legend>İlgi alanların</legend>
            {TOPICS.map((topic) => (
              <label className="check" key={topic.id}>
                <input type="checkbox" name="topics" value={topic.id} defaultChecked={topic.id !== "firsat"} />
                <span>
                  {topic.label}
                  <small>{topic.hint}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <label className="check">
            <input type="checkbox" name="consent" required />
            <span>
              <Link href="/kvkk">KVKK Aydınlatma Metni</Link>'ni okudum, bülten gönderimi için
              e-posta adresimin işlenmesini kabul ediyorum.
            </span>
          </label>
          <button className="btn-primary" type="submit">
            ABONE OL
          </button>
        </form>
      </div>
    </main>
  );
}

function StatusLayout({
  icon,
  kicker,
  title,
  children,
}: {
  icon: "mail" | "check";
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="newsletter-page">
      <Breadcrumb items={[{ label: "Bülten", href: "/bulten" }, { label: title }]} />
      <div className="wrap nl-status">
        <span className="nl-status-icon" aria-hidden="true">
          {icon === "mail" ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" />
              <path d="m3 6 9 7 9-7" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          )}
        </span>
        <span className="page-head-kicker">{kicker}</span>
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  );
}

function CheckInbox() {
  useDocumentTitle("E-postanı kontrol et");
  const [resent, setResent] = useState(false);
  return (
    <StatusLayout icon="mail" kicker="Son bir adım" title="E-postanı kontrol et">
      <p>
        Sana bir onay bağlantısı gönderdik. Aboneliğini tamamlamak için e-postadaki
        <b> “Aboneliğimi onayla”</b> butonuna tıkla.
      </p>
      <p className="nl-status-hint">
        Birkaç dakika içinde gelmezse gereksiz (spam) klasörüne de bakmayı unutma.
      </p>
      <div className="nl-status-actions">
        <button className="load" type="button" onClick={() => setResent(true)} disabled={resent}>
          {resent ? "TEKRAR GÖNDERİLDİ" : "E-POSTAYI TEKRAR GÖNDER"}
        </button>
        <Link className="text-link" href="/bulten">
          E-posta adresini değiştir <Icon name="arrow" />
        </Link>
      </div>
      <p className="sr-only" role="status">
        {resent ? "Onay e-postası tekrar gönderildi." : ""}
      </p>
    </StatusLayout>
  );
}

function Confirmed() {
  useDocumentTitle("Aboneliğin onaylandı");
  return (
    <StatusLayout icon="check" kicker="Hoş geldin" title="Aboneliğin onaylandı">
      <p>İlk bültenin cuma sabahı e-posta kutunda olacak. O zamana kadar gündeme göz atabilirsin.</p>
      <div className="nl-status-actions">
        <Link className="load" href="/haber">
          SON HABERLER
        </Link>
        <Link className="text-link" href="/inceleme">
          İncelemelere göz at <Icon name="arrow" />
        </Link>
      </div>
    </StatusLayout>
  );
}

const REASONS = [
  "Çok sık e-posta alıyorum",
  "İçerikler ilgimi çekmiyor",
  "Bu listeye hiç abone olmadım",
  "Diğer",
];

function Unsubscribe() {
  useDocumentTitle("Abonelikten çık");
  const [done, setDone] = useState<"" | "unsubscribed" | "less">("");

  if (done) {
    return (
      <StatusLayout
        icon="check"
        kicker="Tamamlandı"
        title={done === "less" ? "Artık ayda bir yazacağız" : "Abonelikten çıktın"}
      >
        <p>
          {done === "less"
            ? "Bülten sıklığını ayda bire düşürdük. Fikrini değiştirirsen ayarları her e-postanın altından güncelleyebilirsin."
            : "Bundan sonra bülten almayacaksın. Değişikliğin tüm sistemlere yansıması 48 saati bulabilir."}
        </p>
        <div className="nl-status-actions">
          {done === "unsubscribed" && (
            <Link className="load" href="/bulten">
              TEKRAR ABONE OL
            </Link>
          )}
          <Link className="text-link" href="/">
            Ana sayfaya dön <Icon name="arrow" />
          </Link>
        </div>
      </StatusLayout>
    );
  }

  return (
    <StatusLayout icon="mail" kicker="Bülten ayarları" title="Abonelikten çık">
      <p>Gitmene üzüldük. İstersen tamamen ayrılmak yerine daha az e-posta alabilirsin.</p>
      <form
        className="nl-unsubscribe"
        onSubmit={(event) => {
          event.preventDefault();
          setDone("unsubscribed");
        }}
      >
        <fieldset>
          <legend>Neden ayrılıyorsun? (isteğe bağlı)</legend>
          {REASONS.map((reason) => (
            <label className="check" key={reason}>
              <input type="radio" name="reason" value={reason} />
              <span>{reason}</span>
            </label>
          ))}
        </fieldset>
        <div className="nl-status-actions">
          <button className="btn-primary" type="submit">
            ABONELİĞİMİ İPTAL ET
          </button>
          <button className="load" type="button" onClick={() => setDone("less")}>
            AYDA BİR GÖNDER
          </button>
        </div>
      </form>
    </StatusLayout>
  );
}
