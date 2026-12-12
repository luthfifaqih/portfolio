"use client";

import { useEffect } from "react";

const STAGGER_MS = 70;

/** Memunculkan elemen `data-reveal` bertahap saat digulir ke dalam layar. */
export function RevealOnScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const belowViewport = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, index) => {
          const element = target as HTMLElement;
          element.style.setProperty("--reveal-delay", `${index * STAGGER_MS}ms`);
          element.dataset.revealState = "shown";
          observer.unobserve(element);
        });
    });

    belowViewport.forEach((element) => {
      element.dataset.revealState = "pending";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      belowViewport.forEach((element) => delete element.dataset.revealState);
    };
  }, []);

  return null;
}
