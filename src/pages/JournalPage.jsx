import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import { articles } from '../data/site.js';
import { ArticleCard } from '../sections/Journal.jsx';
import Book from '../sections/Book.jsx';

export default function JournalPage() {
  usePageTitle('Journal');
  const [first, second, third, ...rest] = articles;
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Journal' }]}
        title="Notes"
        light="from the site."
        lead="What we learn on every build: heat, permits, wood, slopes and money, written down with the numbers."
        tags={['Design', 'Permits', 'Materials', 'Site', 'Process']}
      />
      <section className="jr">
        <div className="wrap">
          <div className="jgrid">
            <ArticleCard a={first} variant="big" />
            <ArticleCard a={second} delay=".08s" />
            <ArticleCard a={third} delay=".16s" />
          </div>
          <div className="hgrid jmore">
            {rest.map((a, i) => <ArticleCard key={a.slug} a={a} variant="col" delay={`${i * 0.08}s`} />)}
          </div>
        </div>
      </section>
      <Book />
    </>
  );
}
