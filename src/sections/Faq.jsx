import { useId, useState } from 'react';
import { Plus } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { faqs } from '../data/site.js';

export default function Faq({ id = 'faq' }) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <section className="faqs" id={id}>
      <div className="wrap">
        <div className="fq-g">
          <Reveal className="fq-h">
            <Eyebrow>Questions</Eyebrow>
            <h2 style={{ marginTop: 14 }}>Before you <span className="lt">call us.</span></h2>
            <p className="lead" style={{ marginTop: 16 }}>The five things owners ask on almost every first call.</p>
          </Reveal>
          <Reveal as="ul" className="faq">
            {faqs.map(([q, a], i) => {
              const on = open === i;
              return (
                <li key={q} className={on ? 'on' : undefined}>
                  <button type="button" aria-expanded={on} aria-controls={`${uid}-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span>{q}</span><i><Plus /></i>
                  </button>
                  <div className="fa" id={`${uid}-${i}`} role="region"><div><p>{a}</p></div></div>
                </li>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
