"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const fallback = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const currentLocation = useRef("");

  useEffect(() => {
    currentLocation.current = window.location.pathname + window.location.search;
    const element = bar.current;
    if (!element || !element.classList.contains("is-loading")) return;
    window.clearTimeout(fallback.current);
    element.classList.remove("is-loading");
    element.classList.add("is-complete");
    const timer = window.setTimeout(
      () => element.classList.remove("is-complete"),
      300,
    );
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;

    function start() {
      if (!element) return;
      window.clearTimeout(fallback.current);
      element.classList.remove("is-complete");
      element.classList.add("is-loading");
      fallback.current = window.setTimeout(
        () => element.classList.remove("is-loading"),
        10000,
      );
    }

    function onClick(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      )
        return;
      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        !["http:", "https:"].includes(destination.protocol)
      )
        return;
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      )
        return;
      start();
    }

    function onPopState() {
      if (
        window.location.pathname + window.location.search !==
        currentLocation.current
      )
        start();
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      window.clearTimeout(fallback.current);
    };
  }, []);

  return <div ref={bar} className="navigation-progress" aria-hidden="true" />;
}
