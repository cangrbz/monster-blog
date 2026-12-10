import { Breadcrumb } from "../components/content";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/ui";
import { mediaKit } from "../content/mediaKit";
import { Link, useDocumentTitle } from "../lib/router";

const CONTACT = "/iletisim?konu=reklam";

/** Route: /medya-kiti  (Next.js: app/(frontend)/medya-kiti/page.tsx) */
export function MediaKitPage() {
  useDocumentTitle("Medya kiti");
  const kit = mediaKit;

  return (
    <main className="media-kit">
      <Breadcrumb items={[{ label: "Medya kiti" }]} />

      <div className="wrap">
        <header className="mk-hero">
          <div>
            <span className="page-head-kicker">Reklam ve iş birliği</span>
            <h1>Medya kiti</h1>
            <p>
              Monster Blog; oyun, donanım ve e-spor ile her gün ilgilenen genç bir kitleye ulaşır.
              Markanı bu kitleyle buluşturmak için reklam alanlarımızı ve iş birliği modellerimizi
              aşağıda bulabilirsin.
            </p>
            <div className="mk-actions">
              <Link className="btn-primary" href={CONTACT}>
                TEKLİF İSTE
              </Link>
              <span className="mk-updated">Son güncelleme: {kit.updated}</span>
            </div>
          </div>
        </header>

        <section aria-label="Temel rakamlar">
          <ul className="mk-stats">
            {kit.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <p className="mk-note">Köşeli parantez içindeki rakamlar örnektir; analitik verileriyle güncellenecek.</p>
        </section>

        <section className="mk-section" aria-labelledby="audience-title">
          <SectionHead kicker="Kitle" title="Okurlarımız" titleId="audience-title" />
          <div className="mk-audience">
            <div className="mk-panel">
              <h3 className="aside-title">Yaş dağılımı</h3>
              <Bars items={kit.age} />
            </div>
            <div className="mk-panel">
              <h3 className="aside-title">Cihaz</h3>
              <Bars items={kit.devices} />
            </div>
            <div className="mk-panel">
              <h3 className="aside-title">İlgi alanları</h3>
              <ul className="mk-chips">
                {kit.interests.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mk-section" aria-labelledby="formats-title">
          <SectionHead kicker="Görüntülü reklam" title="Reklam alanları" titleId="formats-title" />
          <ul className="mk-formats">
            {kit.formats.map((format) => (
              <li key={format.name}>
                <span className="mk-format-frame">
                  {/* All formats drawn at the same scale (30%) so their sizes compare */}
                  <span
                    className="mk-format-box"
                    style={{ width: format.w * 0.3, aspectRatio: `${format.w} / ${format.h}` }}
                  >
                    {format.size}
                  </span>
                </span>
                <span className="mk-format-text">
                  <strong>{format.name}</strong>
                  <small>{format.size} px</small>
                  <span>{format.where}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mk-section" aria-labelledby="packages-title">
          <SectionHead kicker="İş birlikleri" title="İçerik ve sponsorluk" titleId="packages-title" />
          <ul className="mk-packages">
            {kit.packages.map((item, index) => (
              <li key={item.name}>
                <span className="mk-package-no">{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.name}</strong>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mk-section mk-principles" aria-labelledby="principles-title">
          <SectionHead kicker="Şeffaflık" title="Yayın ilkelerimiz" titleId="principles-title" />
          <ul>
            {kit.principles.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mk-cta">
        <div className="wrap">
          <div>
            <h2>Birlikte çalışalım</h2>
            <p>Kampanyanı, bütçeni ve hedeflerini anlat; sana özel bir teklif hazırlayalım.</p>
          </div>
          <Link className="btn-primary" href={CONTACT}>
            İLETİŞİME GEÇ <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Bars({ items }: { items: { label: string; value: number }[] }) {
  return (
    <ul className="mk-bars">
      {items.map((item) => (
        <li key={item.label}>
          <span className="mk-bar-label">{item.label}</span>
          <span className="mk-bar-track" aria-hidden="true">
            <span style={{ width: `${item.value}%` }} />
          </span>
          <span className="mk-bar-value">%{item.value}</span>
        </li>
      ))}
    </ul>
  );
}
