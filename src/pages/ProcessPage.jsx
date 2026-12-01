import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import Process from '../sections/Process.jsx';
import Faq from '../sections/Faq.jsx';
import Book from '../sections/Book.jsx';

export default function ProcessPage() {
  usePageTitle('Process');
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Process' }]}
        title="Site walk to keys"
        light="in about 20 months."
        lead="Five steps on one fixed calendar. You always know the next date, the next decision and what it costs."
        tags={['Free site walk', 'Weekly photo log', 'Friday cost report']}
      />
      <Process />
      <Faq />
      <Book />
    </>
  );
}
