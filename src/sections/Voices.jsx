import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { reviews } from '../data/site.js';

// Card placement by distance from the active review (-2 … 2), as measured on the reference.
const POS = {
  0: { transform: 'translateX(-50%) scale(1)', filter: 'none', opacity: 1, zIndex: 10, pointerEvents: 'auto' },
  1: { transform: 'translateX(18%) scale(0.84)', filter: 'blur(7px) saturate(0.85)', opacity: 0.75, zIndex: 9, pointerEvents: 'auto' },
  '-1': { transform: 'translateX(-118%) scale(0.84)', filter: 'blur(7px) saturate(0.85)', opacity: 0.75, zIndex: 9, pointerEvents: 'auto' },
  2: { transform: 'translateX(86%) scale(0.7)', filter: 'blur(14px) saturate(0.85)', opacity: 0, zIndex: 8, pointerEvents: 'none' },
  '-2': { transform: 'translateX(-186%) scale(0.7)', filter: 'blur(14px) saturate(0.85)', opacity: 0, zIndex: 8, pointerEvents: 'none' },
};

export default function Voices({ id = 'reviews' }) {
  const n = reviews.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => go(1), 6500);
    return () => clearInterval(t);
  }, [paused, go, active]);

  const offset = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return Math.max(-2, Math.min(2, d));
  };

  return (
    <section className="voices" id={id}>
      <div className="wrap">
        <Reveal className="shead">
          <div>
            <Eyebrow>Owners</Eyebrow>
            <h2 style={{ marginTop: 14 }}>Lived in, <span className="lt">then reviewed.</span></h2>
          </div>
          <p className="lead">4.9 average from 104 owners. We ask a year after move-in, once the house has seen a summer and a winter.</p>
        </Reveal>
      </div>
      <Reveal
        className="car"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Owner reviews"
      >
        <button className="nav2 pv" aria-label="Previous review" onClick={() => go(-1)}><ArrowLeft /></button>
        <button className="nav2 nx" aria-label="Next review" onClick={() => go(1)}><ArrowRight /></button>
        {reviews.map((r, i) => {
          const d = offset(i);
          return (
            <figure
              key={r.who}
              className={`cs${d === 0 ? '' : ' side'}`}
              style={POS[d]}
              aria-hidden={d !== 0}
              onClick={d !== 0 ? () => setActive(i) : undefined}
            >
              <img src={r.img} alt={r.house} loading="lazy" />
              <span className="stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</span>
              <figcaption className="q">
                <p>"{r.quote}"</p>
                <div className="who">
                  <img src={r.av} alt="" width="44" height="44" />
                  <span><b>{r.who}</b><small>{r.house}</small></span>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </Reveal>
      <div className="dots">
        {reviews.map((r, i) => (
          <button key={r.who} aria-label={`Review ${i + 1}`} aria-current={i === active ? 'true' : undefined} className={i === active ? 'on' : undefined} onClick={() => setActive(i)} />
        ))}
      </div>
    </section>
  );
}
