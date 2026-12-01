import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Logo } from './Icons.jsx';
import { brand } from '../data/site.js';

/** Pill + circle call to action. Renders a router Link, or a <button> when `type` is given. */
export function Cta({ to, children, variant = '', type, onClick, className = '' }) {
  const cls = ['cta2', variant, className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className="lb">{children}</span>
      <span className="ar"><ArrowUpRight /></span>
    </>
  );
  if (type) return <button className={cls} type={type} onClick={onClick}>{inner}</button>;
  return <Link className={cls} to={to} onClick={onClick}>{inner}</Link>;
}

export function Brand({ onClick }) {
  return (
    <Link className="brand" to="/" aria-label={`${brand.name} home`} onClick={onClick}>
      <Logo />
      <b>{brand.name}<span>{brand.suffix}</span></b>
    </Link>
  );
}

export function Eyebrow({ children, className = '', style }) {
  return <p className={`mono eyebrow ${className}`.trim()} style={style}><i />{children}</p>;
}

/** Fires once when the element scrolls into view. */
export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setInView(true); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView];
}

/** Scroll-reveal wrapper that keeps its own `in` state, so React class updates never drop it. */
export function Reveal({ as: Tag = 'div', className = '', delay, style, children, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  const s = delay ? { ...style, '--d': delay } : style;
  return (
    <Tag ref={ref} className={`${className} reveal${inView ? ' in' : ''}`.trim()} style={s} {...rest}>
      {children}
    </Tag>
  );
}

/** Animated number that counts up when first visible. */
export function CountUp({ value, duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(value); return undefined; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return <span ref={ref} className="count">{n}</span>;
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${brand.name}` : `${brand.name} · Modern wine country homes, designed and built in Sonoma`;
  }, [title]);
}
