import { Check } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { services } from '../data/site.js';

export default function Services({ id = 'services' }) {
  return (
    <section className="svc" id={id}>
      <div className="wrap">
        <Reveal className="shead">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 style={{ marginTop: 14 }}>Three studios. <span className="lt">One contract.</span></h2>
          </div>
          <p className="lead">Hire us for one part or the whole house. Most owners do all three, and save about 9% on change orders.</p>
        </Reveal>
        {services.map((s) => (
          <Reveal className="srow" key={s.n}>
            <span className="num" aria-hidden="true">{s.n}</span>
            <div>
              <h3>{s.title} <span>{s.light}</span></h3>
              <p>{s.text}</p>
            </div>
            <ul>
              {s.items.map((it) => <li key={it}><Check />{it}</li>)}
            </ul>
            <div className="pic">
              <img src={s.img} alt={s.alt} loading="lazy" />
              <span className="price">{s.price} <span>{s.priceNote}</span></span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
