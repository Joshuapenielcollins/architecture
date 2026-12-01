import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { homes } from '../data/site.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Projects({ id = 'projects', showHead = true }) {
  const [active, setActive] = useState(0);
  const n = homes.length;
  const go = (d) => setActive((a) => (a + d + n) % n);

  return (
    <section className="proj" id={id}>
      <div className="wrap">
        {showHead && (
          <Reveal className="shead">
            <div>
              <Eyebrow>Selected homes · 2019 to 2026</Eyebrow>
              <h2 style={{ marginTop: 14 }}>Six sites. <span className="lt">Six answers.</span></h2>
            </div>
            <div className="ctr">
              <button className="circ" aria-label="Previous home" onClick={() => go(-1)}><ArrowLeft /></button>
              <span className="mono" aria-live="polite">{pad(active + 1)} / {pad(n)}</span>
              <button className="circ" aria-label="Next home" onClick={() => go(1)}><ArrowRight /></button>
            </div>
          </Reveal>
        )}
        <Reveal className="sliv">
          {homes.map((h, i) => {
            const on = i === active;
            return (
              <article
                key={h.slug}
                className={`sl${on ? ' on' : ''}`}
                tabIndex={0}
                aria-label={`${h.name}, ${h.place}`}
                aria-current={on ? 'true' : undefined}
                onClick={() => setActive(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); } }}
              >
                <img src={h.img} alt={h.alt} loading="lazy" />
                <span className="yr">{h.year}</span>
                <span className="vt"><em>{pad(i + 1)}</em>{h.short}</span>
                <div className="band">
                  <div>
                    <h3>{h.name}</h3>
                    <div className="meta"><span>{h.place}</span><span>{h.area}</span><span>{h.beds}</span><span>{h.note}</span></div>
                  </div>
                  <Link to={`/homes/${h.slug}`} aria-label={`View ${h.name}`} tabIndex={on ? 0 : -1} onClick={(e) => e.stopPropagation()}>
                    <ArrowUpRight />
                  </Link>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
