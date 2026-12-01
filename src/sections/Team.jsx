import { Eyebrow, Reveal } from '../components/ui.jsx';
import { team } from '../data/site.js';

export default function Team({ id = 'team' }) {
  return (
    <section className="team" id={id}>
      <div className="wrap">
        <Reveal className="shead">
          <div>
            <Eyebrow>Team</Eyebrow>
            <h2 style={{ marginTop: 14 }}>The people <span className="lt">on your site.</span></h2>
          </div>
          <p className="lead">24 architects, builders and makers. The four below are the ones you will text most.</p>
        </Reveal>
        <div className="tgrid">
          {team.map((t, i) => (
            <Reveal className="tm" key={t.name} delay={i ? `${(i * 0.08).toFixed(2)}s` : undefined}>
              <img src={t.img} alt={t.name.replace(', AIA', '')} loading="lazy" />
              <span className="yrs">Since {t.since}</span>
              <div className="nm"><b>{t.name}</b><small>{t.role}</small></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
