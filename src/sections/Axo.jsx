import { useState } from 'react';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { hotspots } from '../data/site.js';
import AxoShapes, { hotspotPositions } from './axoShapes.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Axo({ id = 'drawing' }) {
  const [active, setActive] = useState(1);
  const [hover, setHover] = useState(null);
  const cur = hotspots[active];
  const hi = hotspots[hover ?? active]?.group;
  const showHi = hover !== null;

  const keyAct = (i) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); }
  };

  return (
    <section className="axo" id={id}>
      <div className="wrap">
        <Reveal className="box">
          <div className="side">
            <Eyebrow>Read the drawing</Eyebrow>
            <h2>Every line <span className="lt">earns its place.</span></h2>
            <p className="lead">Tap a point on the Vine Ridge axonometric to see why it is there and what it does in a Sonoma August.</p>
            <ul className="hsl">
              {hotspots.map((h, i) => (
                <li key={h.key}>
                  <button
                    type="button"
                    className={i === active ? 'on' : undefined}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <i>{pad(i + 1)}</i>{h.key}
                  </button>
                </li>
              ))}
            </ul>
            <div className="hinfo pfade" key={active} aria-live="polite">
              <p className="mono">Point {pad(active + 1)} · {cur.key}</p>
              <b>{cur.title}</b>
              <p>{cur.text}</p>
            </div>
          </div>
          <div className="draw">
            <div className="na" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="20" cy="20" r="17" /><path d="M20 6l5 16h-10z" fill="currentColor" /></svg>
              N · AXON 30°
            </div>
            <svg viewBox="0 0 1120 820" role="img" aria-label="Axonometric drawing of the Vine Ridge Residence with dimensions">
              <AxoShapes hi={showHi ? hi : null} />
              {hotspots.map((h, i) => {
                const [x, y] = hotspotPositions[i];
                return (
                  <g
                    key={h.key}
                    className={`hs${i === active ? ' on' : ''}`}
                    tabIndex={0}
                    role="button"
                    aria-label={h.key}
                    aria-pressed={i === active}
                    transform={`translate(${x},${y})`}
                    onClick={() => setActive(i)}
                    onKeyDown={keyAct(i)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <circle className="halo" r="16" />
                    <circle className="c" r="13" />
                    <text>{i + 1}</text>
                  </g>
                );
              })}
            </svg>
            <div className="tb" aria-hidden="true">
              <span>Project</span><span>Vine Ridge</span>
              <span>Sheet</span><span>A-301</span>
              <span>Scale</span><span>1/8" = 1'-0"</span>
              <span>Area</span><span>4,640 sq ft</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
