"use client";

import React, { useRef, useEffect } from "react";

export default function RevealOnScroll({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("visible");
      return;
    }

    // If IntersectionObserver isn't supported or fails to fire (some Safari
    // desktop edge-cases with layout and Next/Image), fall back to revealing
    // the element after a short timeout so content isn't left hidden.
    if (typeof window.IntersectionObserver === "undefined") {
      el.classList.add("visible");
      return;
    }

    const onIntersect: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const node = entry.target as HTMLElement;
          node.style.transitionDelay = `${delay}ms`;
          node.classList.add("visible");
          observer.unobserve(node);
        }
      });
    };

    const observer = new IntersectionObserver(onIntersect, { threshold: 0.12 });
    observer.observe(el);

    const fallback = window.setTimeout(() => {
      if (!el.classList.contains("visible")) {
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add("visible");
      }
    }, 700);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
