import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cta, Eyebrow, Reveal } from '../components/ui.jsx';
import { brand, homes } from '../data/site.js';

const TIERS = [
  { name: 'Essential', rate: 395 },
  { name: 'Signature', rate: 475 },
  { name: 'Bespoke', rate: 600 },
];
const LOTS = [
  { name: 'Flat', add: 0 },
  { name: 'Sloped', add: 26 },
  { name: 'Hillside', add: 55 },
];
const EXTRAS = [
  { id: 'pool', name: 'Lap pool', note: '+$145k', cost: 145000 },
  { id: 'solar', name: 'Solar + battery', note: '+$64k', cost: 64000 },
  { id: 'casita', name: 'Guest casita', note: '+600 sq ft', area: 600 },
  { id: 'cistern', name: 'Rain cistern', note: '+$38k', cost: 38000 },
];
const COLORS = ['#EEB98E', '#6E9E83', '#B8714C', '#F4EFE9'];
const MIN = 1800;
const MAX = 7000;

const money = (v) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1000)}k`);
const num = (v) => v.toLocaleString('en-US');

export function estimate({ sqft, tier, lot, extras }) {
  const area = sqft + (extras.casita ? 600 : 0);
  const rate = TIERS[tier].rate;
  const site = area * (rate * 0.13 + LOTS[lot].add);
  const structure = area * rate * 0.42;
  const interiors = area * rate * 0.45;
  const extra = EXTRAS.reduce((s, x) => s + (extras[x.id] && x.cost ? x.cost : 0), 0);
  const total = site + structure + interiors + extra;
  const psf = Math.round(total / area);
  return {
    area, total, psf,
    low: total * 0.95,
    high: total * 1.083,
    design: total * 0.08,
    months: Math.round(10 + area / 1000 + tier + lot * 0.5),
    parts: [
      ['Site + foundation', site],
      ['Structure + envelope', structure],
      ['Interiors + finishes', interiors],
      ['Pool, solar, water', extra],
    ],
  };
}

export default function Estimator({ id = 'estimate' }) {
  const [sqft, setSqft] = useState(3800);
  const [tier, setTier] = useState(0);
  const [lot, setLot] = useState(1);
  const [extras, setExtras] = useState({ pool: true, solar: false, casita: false, cistern: false });

  const e = useMemo(() => estimate({ sqft, tier, lot, extras }), [sqft, tier, lot, extras]);
  const comps = useMemo(
    () => [...homes].sort((a, b) => Math.abs(a.psf - e.psf) - Math.abs(b.psf - e.psf)).slice(0, 3).sort((a, b) => a.psf - b.psf),
    [e.psf],
  );
  const p = ((sqft - MIN) / (MAX - MIN)) * 100;

  return (
    <section className="est" id={id}>
      <div className="wrap">
        <div className="ebox">
          <Reveal className="ein">
            <Eyebrow>Cost per sq ft</Eyebrow>
            <h2 style={{ marginTop: 14 }}>Price your home <span className="lt">in a minute.</span></h2>

            <div className="fld">
              <p className="mono"><label htmlFor="rsq">Conditioned area</label> <b>{num(sqft)} sq ft</b></p>
              <input
                id="rsq" type="range" min={MIN} max={MAX} step="100" value={sqft}
                style={{ '--p': `${p}%` }}
                aria-valuetext={`${num(sqft)} square feet`}
                onChange={(ev) => setSqft(Number(ev.target.value))}
              />
              <div className="ticks" aria-hidden="true"><span>1,800</span><span>3,000</span><span>4,500</span><span>7,000</span></div>
            </div>

            <div className="fld">
              <p className="mono" id="tier-l">Finish level</p>
              <div className="seg" role="group" aria-labelledby="tier-l">
                {TIERS.map((t, i) => (
                  <button key={t.name} type="button" className={i === tier ? 'on' : undefined} aria-pressed={i === tier} onClick={() => setTier(i)}>
                    <b>{t.name}</b><small>${t.rate} / sq ft</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="fld">
              <p className="mono" id="lot-l">Lot</p>
              <div className="seg" role="group" aria-labelledby="lot-l">
                {LOTS.map((l, i) => (
                  <button key={l.name} type="button" className={i === lot ? 'on' : undefined} aria-pressed={i === lot} onClick={() => setLot(i)}>
                    <b>{l.name}</b><small>{l.add ? `+$${l.add} / sq ft` : '+$0'}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="fld">
              <p className="mono" id="x-l">Extras</p>
              <div className="tgl" role="group" aria-labelledby="x-l">
                {EXTRAS.map((x) => (
                  <button
                    key={x.id} type="button"
                    className={`tg${extras[x.id] ? ' on' : ''}`}
                    aria-pressed={extras[x.id]}
                    onClick={() => setExtras((s) => ({ ...s, [x.id]: !s[x.id] }))}
                  >
                    <span><b>{x.name}</b><small>{x.note}</small></span>
                    <i className="sw2" />
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="eout" delay=".1s" aria-live="polite">
            <p className="mono">Estimated build cost</p>
            <div className="tot">{money(e.low)} <span>to</span> {money(e.high)}</div>
            <div className="sub">
              <span>${e.psf} <em>per sq ft, all in</em></span>
              <span>{money(e.design)} <em>design fee</em></span>
              <span>{e.months} <em>months to keys</em></span>
            </div>
            <div className="stack" aria-hidden="true">
              {e.parts.map(([, v], i) => (v > 0 ? <i key={i} style={{ flexGrow: v, background: COLORS[i] }} /> : null))}
            </div>
            <div className="legend">
              {e.parts.map(([label, v], i) => (
                <div key={label}><i style={{ background: COLORS[i] }} />{label}<b>{money(v)}</b></div>
              ))}
            </div>
            <p className="mono" style={{ marginTop: 30 }}>Closest {brand.name} homes</p>
            <div className="comps">
              {comps.map((h) => (
                <Link key={h.slug} to={`/homes/${h.slug}`} className={`cmp${Math.abs(h.psf - e.psf) <= 30 ? ' hit' : ''}`}>
                  <img src={h.img} alt="" />
                  <span><b>{h.short}</b>${h.psf} <em>/ sq ft · {num(h.sqft)}</em></span>
                </Link>
              ))}
            </div>
            <div className="ft">
              <small>Based on {brand.homesBuilt} {brand.name} homes, 2019 to 2026. Land, permit fees and furniture not included.</small>
              <Cta to="/contact" variant="light sm">Get a fixed quote</Cta>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
