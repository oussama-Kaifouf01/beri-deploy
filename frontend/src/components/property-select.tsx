"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export function PropertySelect({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const search = useRef("");
  const lastKey = useRef(0);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function toggle() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(!open);
  }

  function select(index: number) {
    onChange(options[index]);
    setOpen(false);
  }

  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
      if (event.key === "Home") setActive(0);
      else if (event.key === "End") setActive(options.length - 1);
      else {
        const start = open ? active : Math.max(0, options.indexOf(value));
        setActive((start + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
      }
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) select(active);
      else toggle();
      return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      const now = performance.now();
      search.current = now - lastKey.current < 600 ? search.current + event.key : event.key;
      lastKey.current = now;
      const found = options.findIndex((option) => option.toLocaleLowerCase("fr").startsWith(search.current.toLocaleLowerCase("fr")));
      if (found >= 0) {
        setActive(found);
        setOpen(true);
      }
    }
  }

  return <div className="property-select" ref={root}>
    <span className="property-select-label" id={id + "-label"}>{label}</span>
    <button type="button" className="property-select-trigger" role="combobox"
      aria-labelledby={id + "-label"} aria-expanded={open} aria-haspopup="listbox"
      aria-controls={id + "-list"} aria-required="true"
      aria-activedescendant={open ? id + "-option-" + active : undefined}
      onKeyDown={keyDown} onClick={toggle}
      onBlur={(event) => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setOpen(false); }}>
      <span className={value ? "" : "select-placeholder"}>{value || "Choisir"}</span>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    {open && <div className="property-select-options" role="listbox" id={id + "-list"} aria-labelledby={id + "-label"}>
      {options.map((option, index) => <div className="property-select-option" key={option}
        role="option" id={id + "-option-" + index} aria-selected={value === option}
        data-active={active === index} onPointerMove={() => setActive(index)}
        onPointerDown={(event) => event.preventDefault()} onClick={() => select(index)}>
        <span>{option}</span><span aria-hidden="true">{value === option ? "✓" : ""}</span>
      </div>)}
    </div>}
  </div>;
}
