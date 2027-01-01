"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Blocks that rise in, in small groups, as they reach the screen.
const REVEAL = ".strip p, .strip li, .band h2, .product > div, .section-head, .clients article, .section > h2, .rows li, .skills > div, .training, footer h2, .mail";

/** All of the page's animation. With reduced motion on, nothing here runs and the page is simply still. */
export function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Opening: headline word by word, then the text, buttons and pictures. CSS holds these hidden until now.
      const title = SplitText.create(".hero h1", { type: "words" });
      gsap.set(".hero h1, .hero .lead, .hero .actions, .hero-media > div", { visibility: "visible" });
      gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .from(title.words, { y: 40, opacity: 0, stagger: 0.06 })
        .from(".hero .lead, .hero .actions", { y: 20, opacity: 0, stagger: 0.1 }, 0.35)
        .from(".hero-media > div", { y: 70, opacity: 0, stagger: 0.12, duration: 1 }, 0.45);

      // The phone drifts up inside its card while the hero scrolls away.
      gsap.to(".media-tall img", {
        yPercent: -7, ease: "none",
        scrollTrigger: { trigger: ".hero-media", start: "top 60%", end: "bottom top", scrub: true },
      });

      // Product screenshots settle into their frames.
      gsap.utils.toArray<HTMLElement>(".product .shot").forEach((shot) => {
        gsap.from(shot.querySelector("img"), {
          scale: 1.14, ease: "none",
          scrollTrigger: { trigger: shot, start: "top bottom", end: "center center", scrub: true },
        });
      });

      gsap.set(REVEAL, { y: 32, opacity: 0 });
      ScrollTrigger.batch(REVEAL, {
        start: "top 90%",
        once: true,
        onEnter: (items) => gsap.to(items, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
      // The last items can't always reach the line above, so the end of the page shows whatever is left.
      ScrollTrigger.create({
        start: "max-=40",
        once: true,
        onEnter: () => gsap.to("footer h2, .mail", { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", overwrite: true }),
      });

      return () => title.revert();
    });
  });

  return null;
}
