import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowLeft, ArrowRight, Check } from '../components/Icons.jsx';
import { Eyebrow, Reveal, usePageTitle } from '../components/ui.jsx';
import { homes, reviews } from '../data/site.js';
import Book from '../sections/Book.jsx';
import NotFound from './NotFound.jsx';

export default function HomeDetail() {
  const { slug } = useParams();
  const i = homes.findIndex((h) => h.slug === slug);
  const h = homes[i];
  usePageTitle(h ? h.name : 'Home not found');
  if (!h) return <NotFound />;

  const prev = homes[(i - 1 + homes.length) % homes.length];
  const next = homes[(i + 1) % homes.length];
  const review = reviews.find((r) => r.house.startsWith(h.name));
  const facts = [
    ['Location', h.place], ['Completed', String(h.year)], ['Area', h.area],
    ['Program', h.beds], ['Build', `${h.months} months`], ['Cost', `$${h.psf} / sq ft`],
  ];

  return (
    <>
      <PageHero crumbs={[{ label: 'Homes', to: '/homes' }, { label: h.short }]} title={h.name} light={h.place} lead={h.summary} />

      <section className="studio">
        <div className="wrap">
          <Reveal className="vpanel dpanel">
            <img className="po" src={h.img} alt={h.alt} />
            <div className="vtop">
              <div><span className="rec"><i />Completed {h.year}</span></div>
              <p className="mono" style={{ maxWidth: '30ch', textAlign: 'right' }}>{h.note} · {h.beds}</p>
            </div>
            <div className="stats">
              <div className="st"><b>{h.sqft.toLocaleString('en-US')}<small>sq ft</small></b><span>Conditioned area</span></div>
              <div className="st"><b>{h.months}<small>mo</small></b><span>Slab to keys</span></div>
              <div className="st"><b>${h.psf}</b><span>Per sq ft, all in</span></div>
              <div className="st"><b>{h.year}</b><span>Year completed</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dstory">
        <div className="wrap">
          <div className="dg">
            <Reveal>
              <Eyebrow>The brief</Eyebrow>
              <h2 style={{ marginTop: 14 }}>What the land <span className="lt">asked for.</span></h2>
              {h.story.map((p) => <p className="dp" key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
            <Reveal className="dfacts" delay=".1s">
              <p className="mono">Project facts</p>
              <dl>
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <ul>
                <li><Check />Designed and built by one team</li>
                <li><Check />Fixed price signed before ground broke</li>
                <li><Check />10 year structural warranty</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dgal-s">
        <div className="wrap">
          <div className="dgal">
            {h.gallery.map((src, k) => (
              <Reveal className={`dgi${k === 0 ? ' big' : ''}`} key={src} delay={`${k * 0.08}s`}>
                <img src={src} alt={`${h.name}, view ${k + 1}`} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {review && (
        <section className="dquote">
          <div className="wrap">
            <Reveal as="figure" className="dq">
              <blockquote>"{review.quote}"</blockquote>
              <figcaption className="who">
                <img src={review.av} alt="" width="46" height="46" />
                <span><b>{review.who}</b><small>{review.house}</small></span>
              </figcaption>
            </Reveal>
          </div>
        </section>
      )}

      <section className="dnav">
        <div className="wrap">
          <div className="dn">
            <Link to={`/homes/${prev.slug}`} className="dlink">
              <span className="circ"><ArrowLeft /></span>
              <span><small className="mono">Previous home</small><b>{prev.name}</b></span>
            </Link>
            <Link to={`/homes/${next.slug}`} className="dlink r">
              <span><small className="mono">Next home</small><b>{next.name}</b></span>
              <span className="circ"><ArrowRight /></span>
            </Link>
          </div>
        </div>
      </section>

      <Book />
    </>
  );
}
