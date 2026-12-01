import { Link } from 'react-router-dom';
import { Cta, usePageTitle } from '../components/ui.jsx';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="phero nf">
      <div className="wrap">
        <p className="mono crumbs">Error 404</p>
        <h1>This lot <span className="lt">is empty.</span></h1>
        <p className="lead" style={{ marginTop: 20 }}>The page you are looking for has moved or never existed.</p>
        <div className="ctas">
          <Cta to="/">Back to the homepage</Cta>
          <Link className="ghost" to="/homes">See our homes</Link>
        </div>
      </div>
    </section>
  );
}
