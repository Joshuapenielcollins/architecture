import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import Estimator from '../sections/Estimator.jsx';
import Projects from '../sections/Projects.jsx';
import Book from '../sections/Book.jsx';

export default function EstimatePage() {
  usePageTitle('Cost estimate');
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Estimate' }]}
        title="Price your home"
        light="in a minute."
        lead="Real numbers from our last six years of homes. Move the slider, pick a finish and a lot, and see where your house lands."
      />
      <Estimator />
      <Projects />
      <Book />
    </>
  );
}
