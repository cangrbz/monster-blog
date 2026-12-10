import { Link } from "../lib/router";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Monster Blog ana sayfa">
      {/* Two variants; CSS shows the one matching the theme (light: black wordmark) */}
      <img
        className="logo-mark logo-mark--dark"
        src="/brand/monster-logo.svg"
        alt=""
        width={800}
        height={212}
      />
      <img
        className="logo-mark logo-mark--light"
        src="/brand/monster-logo-light.svg"
        alt=""
        width={800}
        height={212}
      />
      <span className="logo-blog" aria-hidden="true">
        BLOG
      </span>
    </Link>
  );
}
