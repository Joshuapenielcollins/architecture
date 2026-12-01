import { Link } from 'react-router-dom';
import { Reveal } from './ui.jsx';

/**
 * Opening band for inner pages: the hero's dawn gradient, a breadcrumb,
 * a display heading in the `h2 + .lt` pattern, and an optional lead and tags.
 */
export default function PageHero({ crumbs = [], title, light, lead, tags, children }) {
  return (
    <section className="phero">
      <div className="wrap">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="crumb">
              <span aria-hidden="true">/</span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className="g">
          <Reveal as="h1">{title}{light && <> <span className="lt">{light}</span></>}</Reveal>
          {lead && <Reveal as="p" className="lead" delay=".1s">{lead}</Reveal>}
        </div>
        {tags && (
          <Reveal className="tags" delay=".15s">
            {tags.map((t) => <span className="tag" key={t}><i />{t}</span>)}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
