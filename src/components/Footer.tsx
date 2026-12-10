import { nav } from "../content/navigation";
import { Link } from "../lib/router";
import { SocialIcon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
      <footer>
        <div className="wrap footer-main">
          <div>
            <Logo />
            <p>Gürültüden uzak, gerçek oyun kültürü.</p>
            <div className="social" id="social">
              <p>MONSTER BLOG'U TAKİP ET</p>
              <div>
                <Link href="#x" aria-label="X hesabımız">
                  <SocialIcon name="x" />
                </Link>
                <Link href="#youtube" aria-label="YouTube kanalımız">
                  <SocialIcon name="youtube" />
                </Link>
                <Link href="#instagram" aria-label="Instagram hesabımız">
                  <SocialIcon name="instagram" />
                </Link>
                <Link href="#tiktok" aria-label="TikTok hesabımız">
                  <SocialIcon name="tiktok" />
                </Link>
              </div>
            </div>
          </div>
          <nav>
            {nav.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="wrap footer-base">
          <span>© 2026 MONSTER BLOG</span>
          <div>
            <Link href="/hakkimizda">HAKKIMIZDA</Link>
            <Link href="/iletisim">İLETİŞİM</Link>
            <Link href="/medya-kiti">MEDYA KİTİ</Link>
            <Link href="/kvkk">KVKK</Link>
            <Link href="/cerez-politikasi">ÇEREZ POLİTİKASI</Link>
            <Link href="/kullanim-kosullari">KULLANIM KOŞULLARI</Link>
          </div>
        </div>
      </footer>
  );
}
