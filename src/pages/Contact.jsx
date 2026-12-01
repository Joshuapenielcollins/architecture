import PageHero from '../components/PageHero.jsx';
import { Reveal, usePageTitle } from '../components/ui.jsx';
import { brand } from '../data/site.js';
import Book from '../sections/Book.jsx';
import Faq from '../sections/Faq.jsx';

export default function Contact() {
  usePageTitle('Book a site walk');
  const cards = [
    { k: 'Visit the studio', v: brand.address.join(', '), s: brand.hours },
    { k: 'Call', v: brand.phone, s: 'A person answers, not a menu', href: brand.phoneHref },
    { k: 'Email', v: brand.email, s: 'Replies within one business day', href: `mailto:${brand.email}` },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        title="Walk your land"
        light="with us."
        lead="A free 90 minute site walk with an architect and a builder. You leave with a first budget range and a one page read of your land."
      />
      <Book id="form" />
      <section className="cinfo">
        <div className="wrap">
          <div className="cgrid">
            {cards.map((c, i) => (
              <Reveal className="cc" key={c.k} delay={`${i * 0.08}s`}>
                <p className="mono">{c.k}</p>
                {c.href ? <a href={c.href}>{c.v}</a> : <b>{c.v}</b>}
                <small>{c.s}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
