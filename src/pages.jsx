import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { business, services, areas, faqs } from './data.js';
import { Cta, Reveal, ShowerArt, WallBuild } from './components.jsx';

const ICONS = {
  'bathroom-remodeling': 'M6 20h28v6a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6zM10 20V9a4 4 0 0 1 8 0',
  'shower-remodels': 'M8 34V10a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3M15 13h14M17 18v2M22 18v2M27 18v2M19 24v2M25 24v2M22 30v2',
  'tile-backsplash': 'M6 6h12v12H6zM22 6h12v12H22zM6 22h12v12H6zM22 22h12v12H22z',
  'flooring-installation': 'M4 32h32M4 32L10 12h20l6 20M15 12l-3 20M20 12v20M25 12l3 20M7 22h26',
  'epoxy-floors-countertops': 'M8 30c4-4 8 4 12 0s8 4 12 0M20 6c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z',
  'drywall-painting': 'M8 6h20v8H8zM28 10h4v8H18v4M16 22h4v12h-4z',
  'kitchen-remodeling': 'M6 14h28v18H6zM6 22h28M14 18h2M24 18h2M10 6h6v8M24 6h6v8',
  'doors-windows-trim': 'M10 4h20v32H10zM26 20v2M4 36h32',
};

export function Icon({ slug }) {
  return (
    <svg className="svc-icon" viewBox="0 0 40 40" aria-hidden="true">
      <path d={ICONS[slug]} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map(([label, to]) => (
        <span key={label}> / {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</span>
      ))}
    </nav>
  );
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Bathrooms, tile and floors, <span>done right</span> in Amarillo.</h1>
            <p className="lead">Gabriel Casias handles your whole project himself, from drywall and paint to the last row of tile. Call or text for a free estimate.</p>
            <div className="btn-row">
              <a className="btn btn-clay" href={business.phoneHref}>Call {business.phone}</a>
              <a className="btn btn-ghost" href={business.smsHref}>Text photos of your project</a>
            </div>
          </div>
          <div className="hero-art">
            <ShowerArt />
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="wrap strip-row">
          <div><strong>{business.rating.value}</strong><span>on Google ({business.rating.count} reviews)</span></div>
          <div><strong>Free</strong><span>estimates</span></div>
          <div><strong>Call or text</strong><span>{business.phone}</span></div>
          <div><strong>Mon–Fri</strong><span>8 AM – 5 PM</span></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>Specialists in bathrooms, tile and flooring. Ready for the rest of the house too.</h2>
          </div>
          <div className="svc-grid">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 0.05}>
                <Link className="svc-card" to={`/services/${s.slug}`}>
                  <Icon slug={s.slug} />
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <span className="more">Learn more →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WallBuild />

      <section className="section section-tint">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Recent work</p>
            <h2>From pebble-stone showers to metallic epoxy.</h2>
            <p className="lead">A sample of jobs Casias Home Improvements has finished around Amarillo:</p>
          </Reveal>
          <ul className="work-list">
            {[
              ['Complete bathroom remodel', 'Drywall, texture, paint, shower, vanity, lighting and mirror.'],
              ['Shower remodel', 'Pebble-stone floor, glossy tile and brushed-nickel trim and hardware.'],
              ['Whole-home flooring', 'Luxury vinyl flooring and new base trim through the entire house.'],
              ['Barndominium interior', 'Framing and drywall for a barndominium home.'],
              ['Epoxy coatings', 'Flake epoxy floors, metallic epoxy in a bathroom, and hall and office coatings.'],
              ['Kitchen upgrades', 'Backsplash and counter upgrades, plus epoxy countertops.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.04}>
                <li><strong>{t}</strong><span>{d}</span></li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap quote-wrap">
          <Reveal>
            <blockquote className="quote">
              <p>“Call Gabriel Casias … he does great work.”</p>
              <cite>A neighbor’s recommendation on Nextdoor</cite>
            </blockquote>
            <p className="center muted">Rated {business.rating.value} on Google from {business.rating.count} reviews.</p>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}

export function ServicesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['Services']]} />
          <h1>Home improvement services in Amarillo</h1>
          <p className="lead">Bathrooms, tile and flooring are the specialty. If your project is something else around the house, call or text and ask.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap svc-grid">
          {services.map((s) => (
            <Link key={s.slug} className="svc-card" to={`/services/${s.slug}`}>
              <Icon slug={s.slug} />
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="more">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}

export function ServicePage() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  const others = services.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['Services', '/services'], [s.name]]} />
          <h1>{s.title}</h1>
          <p className="lead">{s.intro}</p>
          <div className="btn-row">
            <a className="btn btn-clay" href={business.phoneHref}>Call {business.phone}</a>
            <a className="btn btn-ghost" href={business.smsHref}>Text for a free estimate</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>What’s included</h2>
            <ul className="check-list">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h2>How it works</h2>
            <ol className="steps">
              {s.steps.map(([t, d], i) => (
                <li key={t}><span className="step-n">{i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <h2>Other services</h2>
          <div className="svc-grid three">
            {others.map((o) => (
              <Link key={o.slug} className="svc-card" to={`/services/${o.slug}`}>
                <Icon slug={o.slug} /><h3>{o.name}</h3><p>{o.short}</p><span className="more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta title={`Get a free ${s.name.toLowerCase()} estimate`} />
    </>
  );
}

export function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['About']]} />
          <h1>Meet Gabriel Casias</h1>
          <p className="lead">Casias Home Improvements is a hands-on Amarillo remodeling business. When you call, you talk to Gabriel, and Gabriel is the one doing the work.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2>Built around bathrooms, tile and floors</h2>
            <p>Bathroom remodels, tile, backsplash and flooring are the core of the business. Those jobs touch a lot of trades: framing, drywall, texture, paint, plumbing fixtures, tile and trim. Doing them all in-house means fewer schedules to juggle and one person accountable for how it turns out.</p>
            <p>Beyond the specialty, Casias Home Improvements takes on doors, windows, painting, drywall repairs, trim, epoxy floors and countertops, and kitchen updates for homes and commercial spaces around Amarillo.</p>
            <h2>How to get started</h2>
            <p>The easiest way is to text a few photos of the space to {business.phone}. Gabriel will get back to you to talk it through and set a time to look at the project in person.</p>
          </div>
          <aside className="facts">
            <h3>At a glance</h3>
            <dl>
              <dt>Owner</dt><dd>{business.owner}</dd>
              <dt>Based in</dt><dd>Amarillo, Texas</dd>
              <dt>Hours</dt><dd>{business.hours}</dd>
              <dt>Phone</dt><dd><a href={business.phoneHref}>{business.phone}</a></dd>
              <dt>Estimates</dt><dd>Free</dd>
              <dt>Google rating</dt><dd>{business.rating.value} ({business.rating.count} reviews)</dd>
            </dl>
          </aside>
        </div>
      </section>
      <Cta />
    </>
  );
}

export function Areas() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['Service Areas']]} />
          <h1>Serving Amarillo and the Texas Panhandle</h1>
          <p className="lead">Based in Amarillo and working in the surrounding towns. Not sure if you’re in range? Call or text and ask.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap area-grid">
          {areas.map((a) => (
            <div key={a.name} className="area-card">
              <h3>{a.name}, TX</h3>
              <p>{a.note}</p>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}

export function Faq() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['FAQ']]} />
          <h1>Frequently asked questions</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-list">
          {faqs.map(([q, a]) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['Contact']]} />
          <h1>Get a free estimate</h1>
          <p className="lead">The fastest way is to call or text. You can also leave your details below.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="contact-card">
            <h2>Call or text</h2>
            <a className="big-phone" href={business.phoneHref}>{business.phone}</a>
            <div className="btn-row">
              <a className="btn btn-clay" href={business.phoneHref}>Call now</a>
              <a className="btn btn-ghost" href={business.smsHref}>Send a text</a>
            </div>
            <dl>
              <dt>Hours</dt><dd>{business.hours}</dd>
              <dt>Area</dt><dd>Amarillo and the surrounding Texas Panhandle</dd>
            </dl>
          </div>
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <p className="demo-note">Demo form: nothing is sent yet. Please call or text for now.</p>
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
            <label>Project
              <select name="service" defaultValue="">
                <option value="" disabled>Choose one</option>
                {services.map((s) => <option key={s.slug}>{s.name}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label>Tell us about it<textarea name="message" rows="4" /></label>
            <button className="btn btn-clay" type="submit">Request estimate</button>
            {sent && <p className="form-msg" role="status">Thanks! This form is in demo mode, so nothing was sent. Please call or text {business.phone}.</p>}
          </form>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lead"><Link to="/">Back to the home page</Link></p>
      </div>
    </section>
  );
}
