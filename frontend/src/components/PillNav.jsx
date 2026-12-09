'use client';

import { useEffect, useRef, useState } from 'react';
import './PillNav.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const SIZES = {
  sm: { '--pn-h': '44px', '--pn-inner': '36px', '--pn-x': '12px', '--pn-font': '13px' },
  md: { '--pn-h': '48px', '--pn-inner': '40px', '--pn-x': '16px', '--pn-font': '14px' },
  lg: { '--pn-h': '52px', '--pn-inner': '44px', '--pn-x': '20px', '--pn-font': '15px' }
};

const THEMES = {
  dark: {
    '--pn-surface': '#26232e', '--pn-text': '#eeeae2', '--pn-strong': '#fffefa',
    '--pn-tile': '#35313d', '--pn-pill': '#fffefa', '--pn-pill-ink': '#171717',
    '--pn-dot': '#fffefa', '--pn-edge': '#ffffff14', '--pn-ring': '#ffdd27'
  },
  light: {
    '--pn-surface': '#f5f0e7', '--pn-text': '#615b50', '--pn-strong': '#171717',
    '--pn-tile': '#fffefa', '--pn-pill': '#171717', '--pn-pill-ink': '#fffefa',
    '--pn-dot': '#171717', '--pn-edge': '#1717170c', '--pn-ring': '#a58a00'
  }
};

export default function PillNav({
  items = [],
  activeHref,
  defaultActiveIndex = 0,
  onItemClick,
  linkComponent: LinkComponent = 'a',
  theme = 'dark',
  size = 'md',
  surface = 'solid',
  itemStyle = 'pill',
  hoverEffect = 'fill',
  indicator = 'dot',
  highlightColor,
  highlightTextColor,
  barColor,
  textColor,
  bounce = 0.3,
  stretch = 0.5,
  intro = true,
  ariaLabel = 'Navigation principale',
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const slotRefs = useRef([]);
  const dotRef = useRef(null);
  const glideRef = useRef(null);
  const engineRef = useRef(null);
  const introRef = useRef(intro);
  const [selected, setSelected] = useState(defaultActiveIndex);
  const activeIndex = activeHref === undefined
    ? selected : items.findIndex(item => item.href === activeHref);
  const settingsRef = useRef({});
  useEffect(() => {
    settingsRef.current = {
      activeIndex, hoverEffect, indicator,
      bounce: clamp(bounce, 0, 1), stretch: clamp(stretch, 0, 1)
    };
    engineRef.current?.refresh();
  }, [activeIndex, hoverEffect, indicator, bounce, stretch]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = {
      hover: -1, focus: false, dotX: 0, dotVelocity: 0, dotReady: false,
      left: 0, right: 0, leftVelocity: 0, rightVelocity: 0, glideReady: false
    };
    let rects = [];
    let frame = 0;
    let previous = 0;
    let disposed = false;
    const animations = [];

    const measure = () => {
      rects = slotRefs.current.slice(0, items.length).map(slot => {
        if (!slot) return null;
        const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
        slot.style.setProperty('--pn-fill', reach + 'px');
        return { left: slot.offsetLeft, width: slot.offsetWidth };
      });
    };

    const sync = () => {
      const settings = settingsRef.current;
      slotRefs.current.forEach((slot, index) => {
        if (!slot) return;
        slot.toggleAttribute('data-hover', state.hover === index && settings.hoverEffect === 'fill');
      });
      root.toggleAttribute('data-dot-lit',
        settings.hoverEffect === 'fill' && state.hover === settings.activeIndex);
    };

    const tick = now => {
      frame = 0;
      if (disposed) return;
      const settings = settingsRef.current;
      const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 1 / 60;
      previous = now;
      const reduce = reducedMotion.matches;
      let busy = false;
      const dotTarget = settings.indicator === 'dot' ? rects[settings.activeIndex] : null;
      if (dotRef.current) {
        dotRef.current.style.opacity = dotTarget ? '1' : '0';
        if (dotTarget) {
          const center = dotTarget.left + dotTarget.width / 2;
          if (!state.dotReady || reduce) {
            state.dotX = center;
            state.dotVelocity = 0;
            state.dotReady = true;
          } else {
            const steps = Math.ceil(dt / (1 / 240));
            const interval = dt / steps;
            for (let step = 0; step < steps; step++) {
              state.dotVelocity += (-360 * (state.dotX - center) -
                2 * (1 - 0.5 * settings.bounce) * Math.sqrt(360) * state.dotVelocity) * interval;
              state.dotX += state.dotVelocity * interval;
            }
          }
          const pull = reduce ? 0 : clamp(Math.abs(state.dotVelocity) / 700, 0, 2.2);
          dotRef.current.style.transform = `translate3d(${state.dotX}px,0,0) scaleX(${1 + pull})`;
          busy = Math.abs(state.dotX - center) > 0.05 || Math.abs(state.dotVelocity) > 0.5;
        }
      }
      const glideIndex = settings.hoverEffect === 'glide' && state.hover >= 0
        ? state.hover : settings.indicator === 'pill' ? settings.activeIndex : -1;
      const target = rects[glideIndex];
      if (glideRef.current) {
        glideRef.current.style.opacity = target ? '1' : '0';
        if (target) {
          const left = target.left;
          const right = target.left + target.width;
          if (!state.glideReady || reduce) {
            state.left = left;
            state.right = right;
            state.leftVelocity = 0;
            state.rightVelocity = 0;
            state.glideReady = true;
          } else {
            const direction = Math.sign((left + right) - (state.left + state.right));
            const lead = 520 * (1 + 0.9 * settings.stretch);
            const trail = 520 * (1 - 0.5 * settings.stretch);
            const leftSpring = direction < 0 ? lead : trail;
            const rightSpring = direction > 0 ? lead : trail;
            const damping = 1 - 0.55 * settings.bounce;
            const steps = Math.ceil(dt / (1 / 240));
            const interval = dt / steps;
            for (let step = 0; step < steps; step++) {
              state.leftVelocity += (-leftSpring * (state.left - left) -
                2 * damping * Math.sqrt(leftSpring) * state.leftVelocity) * interval;
              state.rightVelocity += (-rightSpring * (state.right - right) -
                2 * damping * Math.sqrt(rightSpring) * state.rightVelocity) * interval;
              state.left += state.leftVelocity * interval;
              state.right += state.rightVelocity * interval;
            }
          }
          glideRef.current.style.width = Math.max(0, state.right - state.left) + 'px';
          glideRef.current.style.transform = `translate3d(${state.left}px,0,0)`;
          busy ||= Math.abs(state.left - left) > 0.05 || Math.abs(state.right - right) > 0.05 ||
            Math.abs(state.leftVelocity) > 0.5 || Math.abs(state.rightVelocity) > 0.5;
        }
      }
      if (busy) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (disposed || frame) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    };
    const engine = {
      enter: (index, event) => {
        if (event?.pointerType === 'touch') return;
        state.hover = index;
        sync();
        wake();
      },
      leave: () => {
        if (state.focus) return;
        state.hover = -1;
        sync();
        wake();
      },
      focus: (index, event) => {
        state.focus = event.target.matches(':focus-visible');
        if (state.focus) state.hover = index;
        sync();
        wake();
      },
      blur: () => {
        state.focus = false;
        state.hover = -1;
        sync();
        wake();
      },
      refresh: () => {
        measure();
        sync();
        wake();
      }
    };
    engineRef.current = engine;
    engine.refresh();
    const observer = new ResizeObserver(engine.refresh);
    observer.observe(track);
    document.fonts.ready.then(() => { if (!disposed) engine.refresh(); });
    reducedMotion.addEventListener('change', engine.refresh);

    if (introRef.current && !reducedMotion.matches) {
      introRef.current = false;
      animations.push(root.animate([
        { opacity: 0, transform: 'translateY(-6px) scale(.97)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' }));
    }
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener('change', engine.refresh);
      animations.forEach(animation => animation.cancel());
      engineRef.current = null;
    };
  }, [items.length]);

  const palette = THEMES[theme] || THEMES.dark;
  const variables = { ...palette, ...(SIZES[size] || SIZES.md) };
  if (highlightColor) {
    variables['--pn-pill'] = highlightColor;
    variables['--pn-dot'] = highlightColor;
  }
  if (highlightTextColor) variables['--pn-pill-ink'] = highlightTextColor;
  if (barColor) variables['--pn-surface'] = barColor;
  if (textColor) {
    variables['--pn-text'] = textColor;
    variables['--pn-strong'] = textColor;
  }

  return <nav ref={rootRef} className={['pill-nav', className].filter(Boolean).join(' ')}
    data-items={itemStyle} data-surface={surface} style={{ ...variables, ...style }} aria-label={ariaLabel}>
    <div className="pill-nav__bar">
      <div ref={trackRef} className="pill-nav__track" onPointerLeave={() => engineRef.current?.leave()}>
        <ul className="pill-nav__list">
          {items.map((item, index) => {
            const current = index === activeIndex;
            const shared = {
              className: 'pill-nav__item',
              'aria-current': current && item.href ? 'page' : undefined,
              'aria-label': item.ariaLabel,
              onClick: event => {
                onItemClick?.(item, index, event);
                if (!event.defaultPrevented && activeHref === undefined) setSelected(index);
              }
            };
            const content = <>
              {hoverEffect === 'fill' && <span className="pill-nav__fill" aria-hidden="true" />}
              <span className="pill-nav__face">{item.icon}{item.label}</span>
              {hoverEffect === 'fill' && <span className="pill-nav__face-alt" aria-hidden="true">{item.icon}{item.label}</span>}
            </>;
            return <li key={item.href || item.label} ref={element => { slotRefs.current[index] = element; }}
              className="pill-nav__slot" data-on={hoverEffect === 'fill' && indicator === 'pill' && current ? '' : undefined}
              onPointerEnter={event => engineRef.current?.enter(index, event)}
              onFocus={event => engineRef.current?.focus(index, event)}
              onBlur={() => engineRef.current?.blur()}>
              {item.href ? <LinkComponent href={item.href} {...shared}>{content}</LinkComponent>
                : <button type="button" {...shared}>{content}</button>}
            </li>;
          })}
        </ul>
        {(hoverEffect === 'glide' || (indicator === 'pill' && hoverEffect !== 'fill')) &&
          <span ref={glideRef} className="pill-nav__glide" aria-hidden="true" />}
        {indicator === 'dot' && <span ref={dotRef} className="pill-nav__dot" aria-hidden="true" />}
      </div>
    </div>
  </nav>;
}
