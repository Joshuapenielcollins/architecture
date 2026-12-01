import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brand, nav, mobileNav } from '../data/site.js';
import { Brand, Cta } from './ui.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the sheet whenever the route changes.
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`hd${scrolled ? ' s' : ''}`}>
        <div className="hd-in">
          <Brand />
          <nav className="nav" aria-label="Main">
            {nav.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
          </nav>
          <div className="hd-r">
            <Cta to="/contact" variant="sm">Book a site walk</Cta>
            <button className="menu" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div className={`sheet${open ? ' on' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
        <div className="top">
          <span className="mono" style={{ color: 'rgba(255,255,255,.6)' }}>{brand.name} · {brand.city}</span>
          <button className="x" aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button>
        </div>
        <nav aria-label="Mobile">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          {mobileNav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
              {n.label}{n.light && <> <span>{n.light}</span></>}
            </Link>
          ))}
        </nav>
        <Cta to="/contact" variant="light" onClick={() => setOpen(false)}>Book a site walk</Cta>
      </div>
    </>
  );
}
