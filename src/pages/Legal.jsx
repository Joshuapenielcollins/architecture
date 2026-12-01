import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import { brand } from '../data/site.js';

const COPY = {
  privacy: {
    title: 'Privacy',
    body: [
      `${brand.legal} only collects what you send us: your name, email, lot location and preferred day when you request a site walk, and your email if you subscribe to site notes.`,
      'We use it to reply to you and to plan the visit. We never sell it or share it with anyone outside the studio, apart from the email service that sends our monthly notes.',
      `To see, correct or delete what we hold about you, write to ${brand.email} and we will do it within 30 days.`,
    ],
  },
  terms: {
    title: 'Terms',
    body: [
      'Everything on this site, including the cost estimator, is general information. Estimates are ranges based on past homes, not quotes or offers.',
      `A fixed price is only binding once it is written into a signed contract with ${brand.legal}.`,
      'Photographs, drawings and text on this site belong to the studio. Please ask before you reuse them.',
    ],
  },
};

export default function Legal({ kind }) {
  const c = COPY[kind];
  usePageTitle(c.title);
  return (
    <>
      <PageHero crumbs={[{ label: c.title }]} title={c.title} light="in plain words." />
      <section className="art">
        <div className="wrap">
          <div className="art-g solo">
            <article className="art-body">{c.body.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</article>
          </div>
        </div>
      </section>
    </>
  );
}
