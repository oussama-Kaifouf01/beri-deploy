"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";

type FaqItem = { question: string; answer: string };

function AnimatedFaq({ question, answer }: FaqItem) {
  const details = useRef<HTMLDetailsElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const targetOpen = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (!reduce.matches) return;
      animation.current?.cancel();
      animation.current = null;
      if (details.current) details.current.open = targetOpen.current;
    };
    reduce.addEventListener("change", settle);
    return () => {
      animation.current?.cancel();
      reduce.removeEventListener("change", settle);
    };
  }, []);

  function toggle(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    const panel = content.current;
    const element = details.current;
    if (!panel || !element) return;
    const startHeight = element.open ? panel.getBoundingClientRect().height : 0;
    targetOpen.current = !targetOpen.current;
    const open = targetOpen.current;
    setExpanded(open);
    animation.current?.cancel();
    animation.current = null;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.open = open;
      return;
    }
    element.open = true;
    const endHeight = open ? panel.scrollHeight : 0;
    const running = panel.animate([
      { height: startHeight + "px", opacity: startHeight === 0 ? 0 : 1 },
      { height: endHeight + "px", opacity: open ? 1 : 0 },
    ], { duration: open ? 380 : 280, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
    animation.current = running;
    running.onfinish = () => {
      if (animation.current !== running) return;
      element.open = open;
      running.cancel();
      animation.current = null;
    };
  }

  return <details className="faq-item" ref={details}>
    <summary onClick={toggle} aria-expanded={expanded} aria-controls={id}>
      {question}
      <svg className="faq-toggle-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 10h12" />
        <path className="faq-icon-vertical" d="M10 4v12" />
      </svg>
    </summary>
    <div className="faq-answer" ref={content} id={id}><p>{answer}</p></div>
  </details>;
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return <div className="faq-list">
    {items.map((item) => <AnimatedFaq key={item.question} {...item} />)}
  </div>;
}
