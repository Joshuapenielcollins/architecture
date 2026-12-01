import { Eyebrow, Reveal } from '../components/ui.jsx';
import { media, team } from '../data/site.js';

export default function Manifesto({ id = 'why' }) {
  const founder = team[0];
  return (
    <section className="mani" id={id}>
      <div className="wrap">
        <Reveal as="div">
          <Eyebrow style={{ justifyContent: 'center', display: 'flex', marginBottom: 30 }}>Why one studio</Eyebrow>
        </Reveal>
        <Reveal as="p" className="big">
          We believe a house should <b>belong to its land</b>{' '}
          <span className="ipill" style={{ backgroundImage: `url(${media('sw-cedar.jpg')})` }} />{' '}
          So we draw it, <b>price it</b>{' '}
          <span className="ipill" style={{ backgroundImage: `url(${media('p11.jpg')})` }} />{' '}
          and build it ourselves, with <b>one team</b>{' '}
          <span className="ipill" style={{ backgroundImage: `url(${media('t3.jpg')})`, backgroundPosition: 'center 20%' }} />{' '}
          from the first site walk to the day you get the keys.
        </Reveal>
        <Reveal className="sign">
          <img src={founder.img} alt="" width="46" height="46" />
          <span><b>{founder.name}</b><small>Founding principal</small></span>
        </Reveal>
      </div>
    </section>
  );
}
