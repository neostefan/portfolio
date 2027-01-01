"use client";

import gsap from "gsap";
import { useRef } from "react";
import { button } from "@/components/styles";
import { site } from "@/lib/content";

const links = [
  ["Products", "#products"],
  ["Client work", "#clients"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["About", "#about"],
];

export function Nav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <header className="wrap relative z-5 grid min-h-17 grid-cols-[1fr_auto] items-center lg:min-h-20 lg:grid-cols-[1fr_auto_1fr]">
      <a className="font-display text-[20px] leading-[1.2] font-medium tracking-[-0.02em] whitespace-nowrap" href="#top">{site.name}</a>
      <nav className="hidden gap-8 lg:flex" aria-label="Main">
        {links.map(([label, href]) => (
          <a key={href} className="py-2.5 underline-offset-[6px] hover:underline" href={href}>{label}</a>
        ))}
      </nav>
      <div className="hidden justify-self-end lg:block">
        <a className={button} href={`mailto:${site.email}`}>Email me</a>
      </div>
      <details
        ref={menu}
        className="lg:hidden"
        data-menu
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
        <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-[30px] border border-primary px-4.5 text-[14px] font-medium [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <nav className="absolute inset-x-0 top-16 grid divide-y divide-hairline rounded-media border border-hairline bg-white px-6 py-2 text-[18px]" aria-label="Mobile">
          {links.map(([label, href]) => <a key={href} className="py-3.5" href={href} onClick={close}>{label}</a>)}
          <a className="py-3.5" href={`mailto:${site.email}`} onClick={close}>Email me</a>
        </nav>
      </details>
    </header>
  );
}
