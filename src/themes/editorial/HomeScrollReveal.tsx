"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HomeScrollReveal({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!main.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!motion.matches) entry.target.classList.add("home-reveal-in");
      }
    });

    for (const block of main.current.querySelectorAll("[data-reveal]")) {
      if (block.getBoundingClientRect().top >= window.innerHeight) observer.observe(block);
    }
    return () => observer.disconnect();
  }, []);

  return <main ref={main} className="flex-1">{children}</main>;
}
