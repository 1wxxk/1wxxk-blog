"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeProvider, useTheme } from "next-themes";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navigation, site } from "@/config/site";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const isTransitioning = useRef(false);
  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    if (isTransitioning.current) return;
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--theme-transition-x", `${x}px`);
    root.style.setProperty("--theme-transition-y", `${y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);
    root.dataset.themeTransition = nextTheme;
    isTransitioning.current = true;
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
      root.classList.toggle("dark", nextTheme === "dark");
      root.classList.toggle("light", nextTheme === "light");
      root.style.colorScheme = nextTheme;
    });
    void transition.finished
      .finally(() => {
        isTransitioning.current = false;
        delete root.dataset.themeTransition;
        root.style.removeProperty("--theme-transition-x");
        root.style.removeProperty("--theme-transition-y");
        root.style.removeProperty("--theme-transition-radius");
      })
      .catch(() => {});
  }
  return (
    <button
      className="icon-button theme-toggle"
      aria-label="밝은 모드와 어두운 모드 전환"
      onClick={toggleTheme}
    >
      <Sun size={18} className="sun" />
      <Moon size={18} className="moon" />
    </button>
  );
}
export function Header() {
  const path = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === path;
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="1wxxk 홈">
          <span>1wxxk</span>
        </Link>
        <nav
          aria-label="주 메뉴"
          id="main-navigation"
          className={open ? "main-nav is-open" : "main-nav"}
        >
          {navigation.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path.startsWith(n.href) ? "page" : undefined}
              onClick={() => setOpenFor(null)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeSwitch />
          <button
            className="icon-button menu-toggle"
            aria-controls="main-navigation"
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpenFor(open ? null : path)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer wrap">
      <div>
        <Link href="/" className="footer-brand">
          1wxxk
        </Link>
        <p>이해하고, 실험하고, 검증합니다.</p>
      </div>
      <div className="footer-links">
        <Link href="/about">
          이력서 <ArrowUpRight size={13} />
        </Link>
        {site.profile.github && (
          <a href={site.profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
        )}
        <a href="/rss.xml">
          RSS <ArrowUpRight size={13} />
        </a>
        <span className="mono">© {new Date().getFullYear()} 1wxxk</span>
      </div>
    </footer>
  );
}
