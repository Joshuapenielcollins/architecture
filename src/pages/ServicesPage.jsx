import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import Services from '../sections/Services.jsx';
import Axo from '../sections/Axo.jsx';
import Materials from '../sections/Materials.jsx';
import Book from '../sections/Book.jsx';

export default function ServicesPage() {
  usePageTitle('Services');
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services' }]}
        title="Design, build,"
        light="interiors. One contract."
        lead="Hire us for one part or the whole house. When one team draws, prices and builds it, the number you sign is the number you pay."
        tags={['Fixed design fee', 'Fixed build price', '10 yr warranty']}
      />
      <Services />
      <Axo />
      <Materials />
      <Book />
    </>
  );
}
