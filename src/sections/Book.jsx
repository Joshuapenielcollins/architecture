import { useMemo, useState } from 'react';
import { Cta, Reveal } from '../components/ui.jsx';
import { media, team } from '../data/site.js';

/** The next four Tuesday, Thursday and Saturday mornings, starting tomorrow. */
function nextMornings(count = 4) {
  const out = [];
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if ([2, 4, 6].includes(d.getDay())) {
      out.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    }
  }
  return out;
}

export default function Book({ id = 'book' }) {
  const days = useMemo(() => nextMornings(), []);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setName(new FormData(form).get('name').toString().trim().split(' ')[0]);
    setSent(true);
  };

  return (
    <section className="book" id={id}>
      <div className="wrap">
        <Reveal className="bk">
          <img src={media('p5.jpg')} alt="Stone ranch home with a flowering garden" loading="lazy" />
          <div>
            <p className="mono" style={{ color: 'var(--dawn3)' }}>Free · 90 minutes · on your land</p>
            <h2 style={{ marginTop: 14 }}>Walk your land <span className="lt">with us.</span></h2>
            <p className="lead">An architect and a builder meet you on site, read the slope, the trees and the sun, and leave you with a first budget range.</p>
          </div>
          <form className="bform" onSubmit={onSubmit} noValidate>
            <p className="mono">Site walk request</p>
            <h3>Pick a morning that works</h3>
            <fieldset disabled={sent}>
              <div className="inp"><label htmlFor="f-n">Your name</label><input id="f-n" name="name" required placeholder="Jordan Avery" autoComplete="name" /></div>
              <div className="two">
                <div className="inp"><label htmlFor="f-l">Lot location</label><input id="f-l" name="lot" required placeholder="Healdsburg" /></div>
                <div className="inp">
                  <label htmlFor="f-d">Preferred day</label>
                  <select id="f-d" name="day">{days.map((d) => <option key={d}>{d}</option>)}</select>
                </div>
              </div>
              <div className="inp"><label htmlFor="f-e">Email</label><input id="f-e" name="email" type="email" required placeholder="you@email.com" autoComplete="email" /></div>
              <Cta type="submit">{sent ? 'Request sent' : 'Request my site walk'}</Cta>
            </fieldset>
            <p className={`ok${sent ? ' on' : ''}`} role="status">
              {sent && `Thanks${name ? `, ${name}` : ''}. ${team[0].name.split(',')[0].split(' ')[0]} or ${team[1].name.split(' ')[0]} will confirm your site walk within one business day.`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
