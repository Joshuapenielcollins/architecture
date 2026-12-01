import { useEffect, useRef } from 'react';
import { CountUp, Reveal } from '../components/ui.jsx';
import { awards, media, stats } from '../data/site.js';

/** Plays a muted background video only while it is on screen. */
export function useAutoplay(ref, enabled = true) {
  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, [ref, enabled]);
}

export default function StudioPanel({ id = 'studio' }) {
  const video = useRef(null);
  useAutoplay(video);
  return (
    <section className="studio" id={id}>
      <div className="wrap">
        <Reveal className="vpanel">
          <img className="po" src={media('drone.jpg')} alt="" />
          <video ref={video} muted loop playsInline preload="metadata" poster={media('drone.jpg')} aria-hidden="true">
            <source src={media('drone.mp4')} type="video/mp4" />
          </video>
          <div className="vtop">
            <div>
              <span className="rec"><i />Site 37 · aerial survey</span>
              <h2 style={{ marginTop: 18 }}>One team. <span className="lt">Fifteen years of land.</span></h2>
            </div>
            <p className="mono" style={{ maxWidth: '30ch', textAlign: 'right' }}>
              Every home starts with a drone survey, a soil report and a sun study before a single line is drawn.
            </p>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="st" key={s.label}>
                <b><CountUp value={s.n} />{s.unit && <small>{s.unit}</small>}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="awards">
          {awards.map((a) => <span className="tag" key={a}><i />{a}</span>)}
        </Reveal>
      </div>
    </section>
  );
}
