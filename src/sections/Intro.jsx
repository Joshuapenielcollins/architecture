import { Link } from 'react-router-dom';
import { Cta, Reveal } from '../components/ui.jsx';
import { homes, places } from '../data/site.js';

function Marquee() {
  // The list is rendered twice so the -50% loop in the `mq` keyframes is seamless.
  const row = (k) => places.map(([b, rest], i) => (
    <span key={`${k}${i}`}><b>{b}</b>{rest && ` ${rest}`}</span>
  ));
  return (
    <div className="marq" aria-hidden="true">
      <div className="tr">{row('a')}{row('b')}</div>
    </div>
  );
}

export default function Intro() {
  return (
    <section className="intro">
      <div className="wrap">
        <div className="g">
          <Reveal as="h2">Modern wine country homes, <span className="lt">designed and built by one studio.</span></Reveal>
          <Reveal className="r" delay=".1s">
            <div className="tags">
              <span className="tag"><i />Architecture</span>
              <span className="tag"><i />General contracting</span>
              <span className="tag"><i />Interiors</span>
            </div>
            <div className="ctas">
              <Cta to="/estimate">Estimate my home</Cta>
              <Link className="ghost" to="/homes">See {homes.length} homes</Link>
            </div>
          </Reveal>
        </div>
      </div>
      <Marquee />
    </section>
  );
}
