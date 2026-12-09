"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const revealTargets = [
  "main .page-intro",
  "main .service-card",
  "main .service-detail-card",
  "main .compare-card",
  "main .case-card",
  "main .price-card",
  "main .values-grid article",
  "main .article-card",
  "main .process-step",
  "main .about-portrait",
  "main .about-copy",
  "main .approach-photo",
  "main .tagline-band",
  "main .testimonial-inner",
  "main .faq-item",
  "main .closing-inner",
].join(", ");

export function ScrollReveal() {
  const anchor = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    const elements = Array.from(root.querySelectorAll<HTMLElement>(revealTargets));
    let observer: IntersectionObserver | null = null;

    function show(element: HTMLElement, animate = false) {
      observer?.unobserve(element);
      element.removeAttribute("data-reveal");
      if (!animate || reduce.matches) {
        animations.get(element)?.cancel();
        animations.delete(element);
        return;
      }
      const siblings = Array.from(element.parentElement?.children ?? []);
      const stagger = Math.min(siblings.filter((sibling) => sibling.matches(revealTargets)).indexOf(element), 3);
      const animation = element.animate([
        { opacity: 0, translate: "0 22px" },
        { opacity: 1, translate: "0 0" },
      ], {
        duration: 650,
        delay: Math.max(0, stagger) * 65,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards",
      });
      animations.set(element, animation);
      animation.onfinish = () => animations.delete(element);
    }

    function configure() {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      elements.forEach((element) => element.removeAttribute("data-reveal"));
      if (reduce.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement, true);
        });
      }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
      elements.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top >= window.innerHeight && bounds.width && bounds.height) {
          element.setAttribute("data-reveal", "pending");
          observer?.observe(element);
        }
      });
    }

    function focus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const hidden = event.target.closest<HTMLElement>('[data-reveal="pending"]');
      if (hidden) show(hidden);
    }

    configure();
    root.addEventListener("focusin", focus);
    reduce.addEventListener("change", configure);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      elements.forEach((element) => element.removeAttribute("data-reveal"));
      root.removeEventListener("focusin", focus);
      reduce.removeEventListener("change", configure);
    };
  }, [pathname]);

  return <span hidden ref={anchor} />;
}
