import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { media, steps } from '../data/site.js';

export default function Process({ id = 'process' }) {
  const [active, setActive] = useState(0);
  const [bar, setBar] = useState({ left: 28, width: 0 });
  const stepRefs = useRef([]);
  const video = useRef(null);
  const cur = steps[active];

  // Stretch the progress bar from the first dot to the active one.
  useLayoutEffect(() => {
    const measure = () => {
      const first = stepRefs.current[0];
      const el = stepRefs.current[active];
      if (!first || !el) return;
      const k0 = first.querySelector('.k');
      const k = el.querySelector('.k');
      const c0 = first.offsetLeft + k0.offsetWidth / 2;
      const c = el.offsetLeft + k.offsetWidth / 2;
      setBar({ left: c0, width: c - c0 });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  // The site-walk film only runs while its step is showing and on screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    if (active !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [active]);

  return (
    <section className="proc" id={id}>
      <div className="wrap">
        <Reveal className="shead">
          <div>
            <Eyebrow>Process</Eyebrow>
            <h2 style={{ marginTop: 14 }}>Site walk to keys <span className="lt">in about 20 months.</span></h2>
          </div>
          <p className="lead">Five steps, one fixed calendar. You always know the next date and the next decision.</p>
        </Reveal>

        <Reveal className="tl" role="tablist" aria-label="Process steps">
          <span className="bar" style={{ left: bar.left, width: bar.width }} />
          {steps.map((s, i) => (
            <button
              key={s.k}
              type="button"
              role="tab"
              aria-selected={i === active}
              ref={(el) => { stepRefs.current[i] = el; }}
              className={`stp${i === active ? ' on' : ''}${i < active ? ' done' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="k">{s.k}</span>
              <b>{s.label}</b>
              <small>{s.when}</small>
            </button>
          ))}
        </Reveal>

        <Reveal className="pcard">
          <div className="pmedia">
            <video ref={video} className={active === 0 ? 'on' : undefined} muted loop playsInline preload="metadata" poster={media('site.jpg')} aria-hidden="true">
              <source src={media('site.mp4')} type="video/mp4" />
            </video>
            {steps.slice(1).map((s, i) => (
              <img key={s.k} className={active === i + 1 ? 'on' : undefined} src={s.media} alt={s.alt} loading="lazy" />
            ))}
            <span className="wk">{cur.when}</span>
          </div>
          <div className="pbody pfade" key={active} role="tabpanel">
            <p className="mono">Step {cur.k} of 0{steps.length} · {cur.when}</p>
            <h3>{cur.title} <span>{cur.light}</span></h3>
            <p>{cur.text}</p>
            <ul>{cur.items.map((it) => <li key={it}><Check />{it}</li>)}</ul>
            <div className="meta">
              {cur.meta.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
