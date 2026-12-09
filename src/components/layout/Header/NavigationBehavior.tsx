"use client";

import { useEffect } from "react";
import { navigation } from "@/lib/constants";

export function NavigationBehavior() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    const menu = header?.querySelector<HTMLDetailsElement>("[data-mobile-menu]");
    if (!header || !menu) return;

    const sections = navigation.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const links = header.querySelectorAll<HTMLAnchorElement>("[data-section-link]");
    let current: string | undefined;
    let pendingFocus = 0;

    function update() {
      if (!header) return;
      const offset = header.offsetHeight + 36;
      header.toggleAttribute("data-scrolled", window.scrollY > 8);
      const root = document.documentElement;
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight - 2;
      const active = (atEnd ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= offset))?.id;
      if (current === active) return;
      current = active;
      links.forEach((link) => {
        if (link.dataset.sectionLink === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }

    function closeOnLink(event: MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element) || !menu) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-section-link]");
      if (!link) return;
      menu.open = false;
      const heading = document.getElementById(`${link.dataset.sectionLink}-title`);
      if (!heading) return;
      window.cancelAnimationFrame(pendingFocus);
      pendingFocus = window.requestAnimationFrame(() => {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      });
    }

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) menu.open = false; };
    const closeOutside = (event: Event) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    menu.addEventListener("keydown", closeOnEscape);
    menu.addEventListener("click", closeOnLink);
    update();
    return () => {
      window.cancelAnimationFrame(pendingFocus);
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      menu.removeEventListener("keydown", closeOnEscape);
      menu.removeEventListener("click", closeOnLink);
    };
  }, []);

  return null;
}
