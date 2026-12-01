import { useLayoutEffect, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, HouseIcon } from '../components/Icons.jsx';
import { brand, homes, media } from '../data/site.js';

const HOUSE_RATIO = 541 / 1800;
const lead = homes[0];

export default function Hero() {
  const hero = useRef(null);
  const sky = useRef(null);
  const giant = useRef(null);
  const word = useRef(null);
  const stage = useRef(null);
  const els = { hdim: useRef(null), pin: useRef(null), c1: useRef(null), c2: useRef(null), note: useRef(null) };

  // Size the giant word and the house to the hero, then place the callouts on the house.
  useLayoutEffect(() => {
    const layout = () => {
      const h = hero.current;
      if (!h || !word.current) return;
      const W = h.clientWidth;
      const mobile = window.matchMedia('(max-width: 640px)').matches;

      h.style.setProperty('--fs', '100px');
      const w100 = word.current.getBoundingClientRect().width;
      const fs = w100 > 0 ? Math.min(((W - (mobile ? 28 : 72)) / w100) * 100, 420) : 300;
      h.style.setProperty('--fs', `${fs.toFixed(1)}px`);

      const hw = Math.round(mobile ? W * 1.08 : Math.min(W * 0.86, 1440));
      const hh = Math.round(hw * HOUSE_RATIO);
      h.style.setProperty('--housew', `${hw}px`);
      h.style.setProperty('--househ', `${hh}px`);
      const left = (W - hw) / 2;

      const set = (ref, s) => { if (ref.current) Object.assign(ref.current.style, s); };
      set(els.hdim, { left: `${left + hw * 0.12}px`, width: `${hw * 0.8}px`, top: '5px' });
      set(els.pin, { left: `${left + hw * 0.547}px`, top: `${hh * 0.383}px`, transform: 'translate(0%, -50%)' });
      // Keep the whole label on screen on narrow viewports.
      if (els.pin.current) {
        const pw = els.pin.current.offsetWidth;
        const maxLeft = W - pw - 10;
        if (left + hw * 0.547 > maxLeft) els.pin.current.style.left = `${Math.max(10, maxLeft)}px`;
      }
      const chipLeft = `${Math.max(16, left - 24)}px`;
      set(els.c2, { left: chipLeft, top: `${hh * 0.633}px` });
      set(els.c1, { left: chipLeft, top: `${hh * 0.822}px` });

      const st = stage.current;
      if (st) {
        const stageTop = st.offsetTop;
        if (sky.current) Object.assign(sky.current.style, { bottom: 'auto', height: `${stageTop + hh + 30}px` });
        set(els.note, { right: '44px', left: 'auto', top: `${stageTop + hh * 0.5}px` });
      }
    };
    layout();
    document.fonts?.ready.then(layout);
    window.addEventListener('resize', layout);
    return () => window.removeEventListener('resize', layout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gentle parallax: the word sinks behind the house as you scroll.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (giant.current) giant.current.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
        hero.current?.style.setProperty('--hy', `${(-y * 0.04).toFixed(1)}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero" id="top" ref={hero}>
      <div className="skybg" ref={sky} />
      <div className="htop">
        <p className="mono">Architecture + custom homes<br />Sonoma, California · Est. {brand.founded}</p>
        <p className="mono r">38.4021° N, 122.8236° W<br />{brand.homesBuilt} homes on the land</p>
      </div>
      <h1 className="giant" ref={giant} aria-label="Strata: modern wine country homes, designed and built in Sonoma">
        <span ref={word}>STRATA</span>
      </h1>
      <div className="stage" ref={stage}>
        <img className="house" src={media('house.webp')} alt="Cedar and stone modern home designed and built by Strata" width="1800" height="541" fetchpriority="high" />
        <div className="hdim" ref={els.hdim} aria-hidden="true"><i /><b>82'-4"</b><i /></div>
        <div className="pin" ref={els.pin}>
          <span className="dot" /><span className="ln" />
          <Link className="lab" to={`/homes/${lead.slug}`}>
            <b>{lead.name}</b><small>{lead.place} · {lead.area}</small>
          </Link>
        </div>
        <div className="chip c1" ref={els.c1}>
          <span className="ic live"><HouseIcon /></span>
          <span>Now booking site walks<small>Spring 2027 starts, 3 slots left</small></span>
        </div>
        <div className="chip c2" ref={els.c2}>
          <span className="av">
            <img src={media('a1.jpg')} alt="" width="34" height="34" />
            <img src={media('a2.jpg')} alt="" width="34" height="34" />
            <img src={media('a3.jpg')} alt="" width="34" height="34" />
          </span>
          <span>4.9 from 104 owners<small>Google + Houzz reviews</small></span>
        </div>
      </div>
      <div className="note" ref={els.note}>
        <p>We design for the land, the fog and the way you actually live. Then we build it ourselves.</p>
        <div className="row">
          <span className="mono">Design + build · one contract</span>
          <Link to="/homes" aria-label="See our homes"><ArrowUpRight /></Link>
        </div>
      </div>
    </section>
  );
}
