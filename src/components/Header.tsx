import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "../content/navigation";
import { Link, useLocation, useNavigate } from "../lib/router";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // index.html sets data-theme before first paint; React only mirrors and persists it.
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("mb-theme", theme);
    } catch {
      /* storage may be blocked — the theme still applies for this visit */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = "tr";
  }, []);

  // Close the mobile menu and the search field when the page changes.
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const section = `/${pathname.split("/")[1] ?? ""}`;
  useEffect(() => {
    setOpen(false);
    setSearching(false);
  }, [pathname]);

  const closeSearch = useCallback((returnFocus: boolean) => {
    setSearching(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // While open: focus the field, close on Esc or on a click outside the search box / toggle.
  useEffect(() => {
    if (!searching) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch(true);
    };
    const onPointer = (event: PointerEvent) => {
      if (searchRef.current?.contains(event.target as Node)) return;
      closeSearch(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [searching, closeSearch]);

  const toggleSearch = () => {
    if (searching) {
      closeSearch(true);
    } else {
      setOpen(false);
      setSearching(true);
    }
  };

  return (
    <header className="header">
      <div className="topline">
        <div className="wrap topline-inner">
          <span>Oyun kültürünün merkezi</span>
          <div>
            <Link href="/bulten">BÜLTEN</Link>
            <Link href="#social">SOSYAL</Link>
          </div>
        </div>
      </div>
      <div className={`wrap head-main${searching ? " is-searching" : ""}`}>
        <Logo />
        <nav className={open ? "open" : ""} inert={searching}>
          {nav.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              aria-current={item.href === section ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {/* The search button's own square grows to the left into the field (no separate popup) */}
        <div ref={searchRef} className="head-search">
          <form
            role="search"
            action="/arama"
            inert={!searching}
            onSubmit={(event) => {
              event.preventDefault();
              const query = inputRef.current?.value.trim() ?? "";
              if (!query) return;
              navigate(`/arama?q=${encodeURIComponent(query)}`);
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            <label className="sr-only" htmlFor="site-search">
              Sitede ara
            </label>
            <input
              ref={inputRef}
              id="site-search"
              name="q"
              type="search"
              autoComplete="off"
              placeholder="Oyun, inceleme, haber ara…"
            />
          </form>
          <button
            ref={toggleRef}
            className="head-search-toggle"
            aria-label={searching ? "Aramayı kapat" : "Ara"}
            aria-expanded={searching}
            aria-controls="site-search"
            onClick={toggleSearch}
          >
            <Icon name={searching ? "x" : "search"} />
          </button>
        </div>
        <div className="head-actions">
          <button
            className="theme-toggle"
            aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
            title={theme === "dark" ? "Açık tema" : "Koyu tema"}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <span className="head-search-slot" aria-hidden="true" />
          <button
            className="menu"
            aria-label="Menü"
            aria-expanded={open}
            onClick={() => {
              setSearching(false);
              setOpen(!open);
            }}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
