import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { business, services, pages, SITE_URL } from './data.js';

export function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const p = pages.find((x) => x.path === pathname) || pages[0];
    document.title = p.title;
    const set = (sel, attr, val) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', p.description);
    set('link[rel="canonical"]', 'href', SITE_URL + (p.path === '/' ? '/' : p.path));
    set('meta[property="og:title"]', 'content', p.title);
    set('meta[property="og:description"]', 'content', p.description);
    set('meta[property="og:url"]', 'content', SITE_URL + p.path);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Mark({ size = 34 }) {
  // Original monogram: a 3x3 tile grid with a C cut from it.
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="4" fill="var(--clay)" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const open = c === 2 && r === 1;
          return open ? null : (
            <rect key={`${r}${c}`} x={5 + c * 9.2} y={5 + r * 9.2} width="7.6" height="7.6" rx="1" fill="var(--sand)" />
          );
        })
      )}
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label="Casias Home Improvements home">
          <Mark />
          <span className="brand-text">
            <strong>Casias</strong>
            <span>Home Improvements</span>
          </span>
        </Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <div className="dropdown" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button className="nav-link drop-btn" aria-expanded={drop} onClick={() => setDrop((d) => !d)}>
              Services <span aria-hidden="true">▾</span>
            </button>
            <div className={`drop-menu ${drop ? 'show' : ''}`}>
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>
              ))}
              <Link to="/services" className="drop-all">All services →</Link>
            </div>
          </div>
          <NavLink className="nav-link" to="/about">About</NavLink>
          <NavLink className="nav-link" to="/service-areas">Service Areas</NavLink>
          <NavLink className="nav-link" to="/faq">FAQ</NavLink>
          <NavLink className="nav-link" to="/contact">Contact</NavLink>
        </nav>
        <a className="btn btn-clay header-call" href={business.phoneHref}>{business.phone}</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="brand brand-footer"><Mark /><span className="brand-text"><strong>Casias</strong><span>Home Improvements</span></span></div>
          <p className="muted">Bathroom remodels, tile, flooring and more in Amarillo and the Texas Panhandle.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/service-areas">Service Areas</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Call or text</h4>
          <p><a className="footer-phone" href={business.phoneHref}>{business.phone}</a></p>
          <p className="muted">{business.hours}<br />{business.city}, Texas</p>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Casias Home Improvements</span>
        <span>Amarillo, TX</span>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={business.phoneHref} className="mb-call">Call</a>
      <a href={business.smsHref} className="mb-text">Text</a>
    </div>
  );
}

export function LeavePopup() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onLeave = (e) => {
      if (e.clientY > 8) return;
      try { if (sessionStorage.getItem('casias-leave')) return; sessionStorage.setItem('casias-leave', '1'); } catch { /* storage unavailable */ }
      setShow(true);
    };
    const t = setTimeout(() => document.addEventListener('mouseout', onLeave), 6000);
    return () => { clearTimeout(t); document.removeEventListener('mouseout', onLeave); };
  }, []);
  if (!show) return null;
  return (
    <div className="popup-scrim" role="dialog" aria-modal="true" aria-labelledby="leave-title" onClick={() => setShow(false)}>
      <motion.div className="popup" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
        <button className="popup-x" aria-label="Close" onClick={() => setShow(false)}>×</button>
        <h3 id="leave-title">Before you go</h3>
        <p>Text a couple of photos of the room to Gabriel and get a free estimate. No forms, no waiting on hold.</p>
        <div className="btn-row">
          <a className="btn btn-clay" href={business.smsHref}>Text {business.phone}</a>
          <a className="btn btn-ghost" href={business.phoneHref}>Call instead</a>
        </div>
      </motion.div>
    </div>
  );
}

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay }}>
      {children}
    </motion.div>
  );
}

export function Cta({ title = 'Ready to start your project?', text = 'Call or text Gabriel for a free estimate. Monday–Friday, 8 AM–5 PM.' }) {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          <a className="btn btn-sand" href={business.phoneHref}>Call {business.phone}</a>
          <a className="btn btn-outline-light" href={business.smsHref}>Send a text</a>
        </div>
      </div>
    </section>
  );
}

/* Hero illustration: a finished tiled shower wall. */
export function ShowerArt() {
  const rows = 11;
  const cols = 8;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? -22 : 0;
    for (let c = 0; c < cols + 1; c++) {
      const x = 20 + c * 44 + off;
      const y = 20 + r * 24;
      if (x > 330 || x + 42 < 20) continue;
      tiles.push(<rect key={`${r}-${c}`} x={Math.max(x, 20)} y={y} width={Math.min(42, 372 - Math.max(x, 20), x + 42 - 20)} height="22" rx="2" className="tile" />);
    }
  }
  const pebbles = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 70; i++) {
    pebbles.push(<ellipse key={i} cx={24 + rnd() * 344} cy={300 + rnd() * 36} rx={5 + rnd() * 6} ry={3 + rnd() * 4} className={`pebble p${i % 3}`} />);
  }
  return (
    <svg className="shower-art" viewBox="0 0 392 360" role="img" aria-label="Illustration of a tiled shower with a niche and pebble-stone floor">
      <rect x="0" y="0" width="392" height="360" rx="10" className="art-bg" />
      <rect x="20" y="20" width="352" height="272" className="grout" />
      <g>{tiles}</g>
      <rect x="216" y="152" width="80" height="96" rx="3" className="niche" />
      <rect x="216" y="198" width="80" height="4" className="niche-shelf" />
      <rect x="226" y="222" width="14" height="26" rx="3" className="bottle" />
      <rect x="246" y="230" width="12" height="18" rx="3" className="bottle b2" />
      {/* brushed nickel fixtures */}
      <rect x="110" y="40" width="8" height="70" rx="3" className="nickel" />
      <path d="M114 44 h44 a6 6 0 0 1 6 6 v6" className="nickel-line" />
      <ellipse cx="164" cy="62" rx="18" ry="6" className="nickel" />
      <circle cx="114" cy="170" r="16" className="nickel" />
      <rect x="111" y="150" width="6" height="12" rx="2" className="nickel-dark" />
      <rect x="20" y="292" width="352" height="48" className="pebble-bed" />
      <g>{pebbles}</g>
      <rect x="20" y="340" width="352" height="6" className="curb" />
    </svg>
  );
}

const LAYERS = [
  ['Framing', 'Studs set plumb and square.'],
  ['Drywall', 'Sheets hung and fastened.'],
  ['Tape & texture', 'Seams mudded, texture matched.'],
  ['Paint', 'Primed and painted.'],
  ['Tile', 'Set on a planned layout.'],
];

/* Signature animation: a wall built layer by layer as you scroll. */
export function WallBuild() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const studs = useTransform(scrollYProgress, [0.02, 0.16], [0, 1]);
  const dry = useTransform(scrollYProgress, [0.18, 0.36], [0, 1]);
  const tex = useTransform(scrollYProgress, [0.38, 0.52], [0, 1]);
  const paint = useTransform(scrollYProgress, [0.54, 0.68], [0, 1]);
  const tile = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);
  const [step, setStep] = useState(reduce ? 4 : 0);
  useEffect(() => {
    if (reduce) return;
    return scrollYProgress.on('change', (v) => {
      setStep(v < 0.17 ? 0 : v < 0.37 ? 1 : v < 0.53 ? 2 : v < 0.69 ? 3 : 4);
    });
  }, [scrollYProgress, reduce]);

  const full = reduce ? 1 : undefined;
  const studXs = [40, 110, 180, 250, 320, 390];
  const texDots = [];
  let s = 3;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 140; i++) texDots.push(<circle key={i} cx={34 + r() * 368} cy={34 + r() * 272} r={0.8 + r() * 1.8} />);
  const tileRows = [];
  for (let row = 0; row < 5; row++) {
    for (let c = 0; c < 9; c++) {
      const x = 34 + c * 41 - (row % 2 ? 20 : 0);
      if (x < 14 || x > 400) continue;
      tileRows.push({ row, x, y: 306 - (row + 1) * 26 });
    }
  }

  return (
    <section className="wallbuild" ref={ref}>
      <div className="wallbuild-sticky">
        <div className="wrap wb-grid">
          <div className="wb-copy">
            <p className="eyebrow">How a wall comes together</p>
            <h2>One crew, every layer.</h2>
            <p className="lead">Most remodels need four or five trades. On a Casias job, the same hands frame it, hang it, texture it, paint it and tile it, so nothing gets lost between steps.</p>
            <ol className="wb-steps">
              {LAYERS.map(([t, d], i) => (
                <li key={t} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <span className="wb-num">{i + 1}</span>
                  <span><strong>{t}</strong><em>{d}</em></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="wb-art">
            <svg viewBox="0 0 436 340" role="img" aria-label="Illustration: a wall being framed, drywalled, textured, painted and tiled">
              <rect x="0" y="0" width="436" height="340" rx="10" className="wb-bg" />
              <rect x="20" y="20" width="396" height="300" className="wb-cavity" />
              <motion.g style={{ opacity: full ?? studs }}>
                <rect x="20" y="20" width="396" height="10" className="wb-stud" />
                <rect x="20" y="306" width="396" height="14" className="wb-stud" />
                {studXs.map((x) => <rect key={x} x={x - 7} y="30" width="14" height="276" className="wb-stud" />)}
              </motion.g>
              <motion.g style={{ opacity: full ?? dry }}>
                <rect x="20" y="20" width="198" height="300" className="wb-dry" />
                <rect x="218" y="20" width="198" height="300" className="wb-dry" />
                <line x1="218" y1="20" x2="218" y2="320" className="wb-seam" />
                <line x1="20" y1="170" x2="416" y2="170" className="wb-seam" />
              </motion.g>
              <motion.g style={{ opacity: full ?? tex }}>
                <rect x="212" y="20" width="12" height="300" className="wb-mud" />
                <rect x="20" y="164" width="396" height="12" className="wb-mud" />
                <g className="wb-tex">{texDots}</g>
              </motion.g>
              <motion.rect x="20" y="20" width="396" height="300" className="wb-paint" style={{ opacity: full ?? paint }} />
              <g>
                {tileRows.map((t, i) => (
                  <TileRect key={i} t={t} progress={tile} reduce={reduce} />
                ))}
              </g>
              <rect x="20" y="20" width="396" height="300" className="wb-frame" />
            </svg>
            <p className="wb-cap">Illustration of the work sequence.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TileRect({ t, progress, reduce }) {
  const start = t.row / 5;
  const end = start + 0.2;
  const o = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [-14, 0]);
  const x0 = Math.max(t.x, 20);
  const w = Math.min(39, 416 - x0, t.x + 39 - 20);
  return <motion.rect x={x0} y={t.y} width={w} height="24" rx="2" className="wb-tile" style={reduce ? undefined : { opacity: o, y }} />;
}
