import { useState } from 'react';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { materials } from '../data/site.js';

const isTexture = (v) => v.startsWith('tx-');
const pad = (n) => String(n).padStart(2, '0');

export default function Materials({ id = 'materials' }) {
  const [active, setActive] = useState(0);
  const cur = materials[active];
  const big = isTexture(cur.big)
    ? { className: `tex ${cur.big}` }
    : { className: 'tex', style: { backgroundImage: `url(${cur.big})` } };

  return (
    <section className="mat" id={id}>
      <div className="wrap">
        <div className="mgrid">
          <Reveal className="mprev">
            <div {...big} />
            <span className="idx">{pad(active + 1)} / {pad(materials.length)} · {cur.cat}</span>
            <div className="info">
              <div className="card pfade" key={active} aria-live="polite">
                <p className="mono">{cur.origin}</p>
                <h3>{cur.name}</h3>
                <p>{cur.desc}</p>
                <div className="specs">{cur.specs.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
              <div className="seen"><img src={cur.seen} alt="" /><span>Seen in</span></div>
            </div>
          </Reveal>
          <div className="mside">
            <Reveal className="top">
              <Eyebrow>Materials palette</Eyebrow>
              <h2 style={{ marginTop: 14 }}>Local, honest, <span className="lt">built to weather.</span></h2>
              <p className="lead">Eight materials we come back to. Most are sourced within 200 miles of Sonoma.</p>
            </Reveal>
            <Reveal className="sws">
              {materials.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  className={`sw${i === active ? ' on' : ''}`}
                  aria-label={m.name}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {isTexture(m.sw)
                    ? <span className={`t ${m.sw}`} />
                    : <span className="t" style={{ backgroundImage: `url(${m.sw})` }} />}
                  <span className="l"><b>{m.name}</b><small>{m.cat}</small></span>
                </button>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
