import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { brand } from '../data/site.js';
import { Brand } from './ui.jsx';

function Newsletter() {
  const [done, setDone] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    if (e.currentTarget.checkValidity()) setDone(true);
  };
  if (done) return <p className="news-ok" role="status">Thanks. Site notes arrive on the first Friday of each month.</p>;
  return (
    <form className="news" onSubmit={onSubmit}>
      <input type="email" placeholder="Monthly site notes" aria-label="Email for newsletter" required autoComplete="email" />
      <button type="submit">Subscribe</button>
    </form>
  );
}

/** Wordmark sized so it always spans the footer width. */
function Wordmark() {
  const wrap = useRef(null);
  const mark = useRef(null);
  useLayoutEffect(() => {
    // Measure at 100px, then scale. Written straight to the DOM so a re-fit
    // that lands on the same size can never leave the 100px probe in place.
    const fit = () => {
      const el = mark.current;
      if (!wrap.current || !el) return;
      el.style.setProperty('--wfs', '100px');
      const w = el.getBoundingClientRect().width;
      const target = wrap.current.clientWidth;
      if (w > 0) el.style.setProperty('--wfs', `${Math.floor((target / w) * 1000) / 10}px`);
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="wmw" ref={wrap}>
      <div className="wm" ref={mark} aria-hidden="true">
        <b>{brand.name}</b><span>studio</span>
      </div>
    </div>
  );
}

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="g">
          <div className="about">
            <Brand />
            <p>Architecture and custom homes for Sonoma wine country. Design, build and interiors under one roof since {brand.founded}.</p>
            <Newsletter />
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><Link to="/homes">Selected homes</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/process">Process</Link></li>
              <li><Link to="/studio">Team</Link></li>
              <li><Link to="/journal">Journal</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li><span>{brand.address[0]}</span></li>
              <li><span>{brand.address[1]}</span></li>
              <li><span>{brand.hours}</span></li>
              <li><Link to="/contact">Book a site walk</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={brand.phoneHref}>{brand.phone}</a></li>
              <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
              <li><Link to="/estimate">Cost estimate</Link></li>
              <li><Link to="/contact">Visit the studio</Link></li>
            </ul>
          </div>
        </div>
        <Wordmark />
        <div className="fbase">
          <span>© {new Date().getFullYear()} {brand.legal} · California licensed architects + contractors</span>
          <div>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <button type="button" className="totop" onClick={toTop}>Back to top ↑</button>
          </div>
        </div>
        <p className="credit">Built by <a href="https://elvtera.com" target="_blank" rel="noopener noreferrer">Elvtera</a></p>
      </div>
    </footer>
  );
}
