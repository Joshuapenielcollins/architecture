import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { Reveal, usePageTitle } from '../components/ui.jsx';
import { articles, team } from '../data/site.js';
import Journal from '../sections/Journal.jsx';
import NotFound from './NotFound.jsx';

export default function Article() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  usePageTitle(a ? a.title : 'Article not found');
  if (!a) return <NotFound />;
  const more = articles.filter((x) => x.slug !== slug).slice(0, 3);
  const author = team[a.tag === 'Permits' || a.tag === 'Process' ? 1 : 0];

  return (
    <>
      <PageHero crumbs={[{ label: 'Journal', to: '/journal' }, { label: a.tag }]} title={a.title} lead={a.dek} tags={[a.tag, a.read]} />
      <section className="art">
        <div className="wrap">
          <Reveal className="art-im"><img src={a.img} alt={a.alt} /></Reveal>
          <div className="art-g">
            <aside className="art-by">
              <img src={author.img} alt="" width="46" height="46" />
              <span><b>{author.name}</b><small>{author.role}</small></span>
            </aside>
            <Reveal as="article" className="art-body">
              {a.body.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            </Reveal>
          </div>
        </div>
      </section>
      <Journal list={more} title="Keep" light="reading." />
    </>
  );
}
