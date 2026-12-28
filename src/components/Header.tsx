import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE } from "../data/portfolio";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Stack" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme") return;
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      if (!meta) return;
      meta.content =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : "light dark";
    };
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleColorScheme = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) return;
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }
    const rendered =
      stored === "light" || stored === "dark"
        ? stored
        : systemPrefersDark
          ? "dark"
          : "light";
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
    const systemScheme = systemPrefersDark ? "dark" : "light";

    if (target === systemScheme) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // ignore storage restrictions
      }
      meta.content = "light dark";
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // ignore storage restrictions
      }
      meta.content = target;
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--rule)]/90 bg-[var(--surface)]/92 backdrop-blur-md">
      <div className="editorial-container flex h-[60px] items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-[var(--ink)] no-underline"
        >
          <img
            src={SITE.logoUrl}
            alt=""
            width={24}
            height={24}
            className="brand-mark h-6 w-6 object-contain"
          />
          <span className="font-serif-display text-[19px] font-medium tracking-[-0.015em]">
            {SITE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-1.5 text-[14px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleColorScheme}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--surface-subtle)] md:h-9 md:w-9"
          >
            <span className="theme-icon-light">
              <Moon className="h-[16px] w-[16px]" aria-hidden="true" />
            </span>
            <span className="theme-icon-dark">
              <Sun className="h-[16px] w-[16px]" aria-hidden="true" />
            </span>
            <span className="theme-label-light visually-hidden">Switch to dark theme</span>
            <span className="theme-label-dark visually-hidden">Switch to light theme</span>
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] md:hidden"
          >
            {menuOpen ? (
              <X className="h-[16px] w-[16px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[16px] w-[16px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--rule)] bg-[var(--surface-elevated)] px-4 py-2 md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-[14.5px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
