"use client";

import { useEffect, useRef } from "react";

const cards = ".service-card, .service-detail-card, .compare-card, .case-card, .price-card, .values-grid article, .article-card, .process-step";

export function CardMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root) return;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let current: HTMLElement | null = null;
    let bounds: DOMRect | null = null;
    let frame = 0;

    function reset() {
      cancelAnimationFrame(frame);
      current?.style.removeProperty("--card-rotate-x");
      current?.style.removeProperty("--card-rotate-y");
      current?.removeAttribute("data-tilting");
      current = null;
      bounds = null;
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(cards) : null;
      if (target !== current) {
        reset();
        if (!target || !root?.contains(target)) return;
        current = target;
        bounds = target.getBoundingClientRect();
        target.setAttribute("data-tilting", "");
      }
      if (!current || !bounds) return;
      const horizontal = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const vertical = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        current?.style.setProperty("--card-rotate-x", `${-vertical * 3}deg`);
        current?.style.setProperty("--card-rotate-y", `${horizontal * 3}deg`);
      });
    }

    function leave(event: PointerEvent) {
      if (current && (!(event.relatedTarget instanceof Node) || !current.contains(event.relatedTarget))) reset();
    }

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerout", leave);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("blur", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("blur", reset);
      enabled.removeEventListener("change", reset);
    };
  }, []);

  return <span hidden ref={anchor} />;
}
