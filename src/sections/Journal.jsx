import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons.jsx';
import { Eyebrow, Reveal } from '../components/ui.jsx';
import { articles } from '../data/site.js';

export function ArticleCard({ a, variant = 'row', delay }) {
  const to = `/journal/${a.slug}`;
  if (variant === 'big') {
    return (
      <Reveal as={Link} className="jc big" to={to} delay={delay}>
        <div className="im"><img src={a.img} alt={a.alt} loading="lazy" /></div>
        <div className="tx">
          <p className="mono"><span>{a.tag}</span><span>{a.read}</span></p>
          <h3>{a.title}</h3>
          <p>{a.dek}</p>
          <span className="rd">Read the article <ArrowRight /></span>
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal as={Link} className={`jc ${variant}`} to={to} delay={delay}>
      <div className="im"><img src={a.img} alt={a.alt} loading="lazy" /></div>
      <div className="tx">
        <div>
          <p className="mono"><span>{a.tag}</span><span>{a.read}</span></p>
          <h3>{a.title}</h3>
        </div>
        <span className="rd">Read <ArrowRight /></span>
      </div>
    </Reveal>
  );
}

export default function Journal({ id = 'journal', list = articles.slice(0, 3), title = 'Notes', light = 'from the site.', showAll = true }) {
  const [first, ...rest] = list;
  return (
    <section className="jr" id={id}>
      <div className="wrap">
        <Reveal className="shead">
          <div>
            <Eyebrow>Journal</Eyebrow>
            <h2 style={{ marginTop: 14 }}>{title} <span className="lt">{light}</span></h2>
          </div>
          {showAll && <Link className="ghost" to="/journal">All {articles.length} articles</Link>}
        </Reveal>
        <div className="jgrid">
          <ArticleCard a={first} variant="big" />
          {rest.slice(0, 2).map((a, i) => <ArticleCard key={a.slug} a={a} delay={`${(i + 1) * 0.08}s`} />)}
        </div>
      </div>
    </section>
  );
}
