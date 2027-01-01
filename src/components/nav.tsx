"use client";

import gsap from "gsap";
import { useRef } from "react";
import { site } from "@/lib/content";

const links = [
  ["Products", "#products"],
  ["Client work", "#clients"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
];

export function Nav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <header className="nav wrap">
      <a className="brand" href="#top">{site.name}</a>
      <nav className="nav-links" aria-label="Main">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="button nav-cta" href={`mailto:${site.email}`}>Email me</a>
      <details
        ref={menu}
        className="menu"
        onToggle={(e) => {
          if (!e.currentTarget.open || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          gsap.from(e.currentTarget.querySelector("nav"), { y: -10, opacity: 0, duration: 0.25, ease: "power2.out" });
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          close();
          menu.current?.querySelector("summary")?.focus();
        }}
      >
        <summary>Menu</summary>
        <nav aria-label="Mobile">
          {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          <a href={`mailto:${site.email}`} onClick={close}>Email me</a>
        </nav>
      </details>
    </header>
  );
}
