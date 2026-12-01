import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/ui.jsx';
import { brand } from '../data/site.js';
import Manifesto from '../sections/Manifesto.jsx';
import StudioPanel from '../sections/StudioPanel.jsx';
import Team from '../sections/Team.jsx';
import Voices from '../sections/Voices.jsx';
import Book from '../sections/Book.jsx';

export default function Studio() {
  usePageTitle('The studio');
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Studio' }]}
        title="One team."
        light="Fifteen years of land."
        lead={`Architects, builders and makers under one roof in Sebastopol since ${brand.founded}. The people who draw your house are the people who build it.`}
        tags={['Architecture', 'General contracting', 'Interiors + millwork']}
      />
      <StudioPanel id="numbers" />
      <Manifesto />
      <Team />
      <Voices />
      <Book />
    </>
  );
}
