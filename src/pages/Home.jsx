import { usePageTitle } from '../components/ui.jsx';
import Hero from '../sections/Hero.jsx';
import Intro from '../sections/Intro.jsx';
import Manifesto from '../sections/Manifesto.jsx';
import Projects from '../sections/Projects.jsx';
import StudioPanel from '../sections/StudioPanel.jsx';
import Services from '../sections/Services.jsx';
import Axo from '../sections/Axo.jsx';
import Process from '../sections/Process.jsx';
import Materials from '../sections/Materials.jsx';
import Voices from '../sections/Voices.jsx';
import Estimator from '../sections/Estimator.jsx';
import Team from '../sections/Team.jsx';
import Journal from '../sections/Journal.jsx';
import Book from '../sections/Book.jsx';

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Intro />
      <Manifesto />
      <Projects />
      <StudioPanel />
      <Services />
      <Axo />
      <Process />
      <Materials />
      <Voices />
      <Estimator />
      <Team />
      <Journal />
      <Book />
    </>
  );
}
