import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { Eyebrow, Reveal, usePageTitle } from '../components/ui.jsx';
import { homes } from '../data/site.js';
import Projects from '../sections/Projects.jsx';
import Voices from '../sections/Voices.jsx';
import Book from '../sections/Book.jsx';

export default function Homes() {
  usePageTitle('Selected homes');
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Homes' }]}
        title="Six sites."
        light="Six answers."
        lead="Every home starts from its land: the slope, the oaks, the fog line and where the afternoon sun lands. These are six we finished between 2021 and 2025."
        tags={['Sonoma County', 'Design + build', '2,600 to 5,100 sq ft']}
      />
      <Projects showHead={false} id="slider" />
      <section className="hlist">
        <div className="wrap">
          <Reveal className="shead">
            <div>
              <Eyebrow>All homes</Eyebrow>
              <h2 style={{ marginTop: 14 }}>Read each <span className="lt">house in full.</span></h2>
            </div>
            <p className="lead">The brief, the site, the numbers and the owners' own words.</p>
          </Reveal>
          <div className="hgrid">
            {homes.map((h, i) => (
              <Reveal as={Link} to={`/homes/${h.slug}`} className="jc hc" key={h.slug} delay={`${(i % 3) * 0.08}s`}>
                <div className="im">
                  <img src={h.img} alt={h.alt} loading="lazy" />
                  <span className="yr">{h.year}</span>
                </div>
                <div className="tx">
                  <p className="mono"><span>{h.place}</span><span>{h.area}</span></p>
                  <h3>{h.name}</h3>
                  <p>{h.summary}</p>
                  <span className="rd">View the home <ArrowRight /></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Voices />
      <Book />
    </>
  );
}
