import { Link, useParams } from 'react-router-dom';
import BrushButton from '../../components/BrushButton/BrushButton.jsx';
import LocationLine from '../../components/LocationLine/LocationLine.jsx';
import { findServicePage, servicePageFor } from '../../data/servicePages';
import Home from '../Home/Home.jsx';
import './ServicePage.css';

/** Small grey label + section title. `tone="accent"` makes the title orange. */
function SectionHead({ eyebrow, title, tone, center, id }) {
  return (
    <header className={`svc-head${center ? ' svc-head--center' : ''}`}>
      <p className="svc-head__eyebrow">{eyebrow}</p>
      <h2 className={`svc-head__title${tone === 'accent' ? ' svc-head__title--accent' : ''}`} id={id}>
        {title}
      </h2>
    </header>
  );
}

/** A photo inside a section (falls back to nothing when the page has none). */
function SectionPhoto({ image, className = '' }) {
  if (!image) return null;
  return (
    <figure className={`svc-photo ${className}`.trim()}>
      <img src={image.src} alt={image.alt} width="1400" height="700" loading="lazy" decoding="async" />
    </figure>
  );
}

/** A related service links to its own page once one exists; until then it's plain text. */
function Related({ name }) {
  const page = servicePageFor(name);
  return page ? <Link to={`/services/${page.slug}`}>{name}</Link> : <span>{name}</span>;
}

/**
 * /services/<slug>: one service in depth (scrolls, unlike the one-screen pages).
 * Content lives in src/data/servicePages.js; an unknown slug shows the home page (the server still says 404).
 */
export default function ServicePage({ slug: slugProp }) {
  const params = useParams();
  const page = findServicePage(slugProp || params.slug);
  if (!page) return <Home />;
  const { identity, services, process, applications, local, faq, cta } = page;

  return (
    <article className="svc">
      <section className="svc-hero" aria-labelledby="svc-title">
        <div className="svc-hero__text">
          <nav className="svc-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li aria-current="page">{page.breadcrumb}</li>
            </ol>
          </nav>
          <h1 className="svc-hero__title" id="svc-title">
            <span>{page.title}</span> <span className="svc-hero__accent">{page.accent}</span>
          </h1>
          <div className="svc-hero__intro">
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <LocationLine className="svc-hero__location" />
          </div>
        </div>
        <figure className="svc-hero__media">
          <img src={page.image.src} alt={page.image.alt} width="1400" height="700" decoding="async" />
        </figure>
      </section>

      <div className="svc-row">
        <section className="svc-block" aria-labelledby="svc-identity">
          <SectionHead eyebrow={identity.eyebrow} title={identity.title} tone="accent" id="svc-identity" />
          {identity.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
        <section className="svc-block" aria-labelledby="svc-services">
          <SectionHead eyebrow={services.eyebrow} title={services.title} tone="accent" id="svc-services" />
          <dl className="svc-offers">
            {services.items.map((s) => (
              <div key={s.name} className={`svc-offers__item${s.wide ? ' svc-offers__item--wide' : ''}`}>
                <dt>{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="svc-process" aria-labelledby="svc-process">
        <SectionHead eyebrow={process.eyebrow} title={process.title} center id="svc-process" />
        <ol className="svc-steps">
          {process.steps.map((s, i) => (
            <li key={s.name}>
              <h3 className="svc-steps__name">
                {i + 1}. {s.name}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="svc-row">
        <section className="svc-block" aria-labelledby="svc-apps">
          <SectionPhoto image={applications.image} />
          <SectionHead eyebrow={applications.eyebrow} title={applications.title} id="svc-apps" />
          {applications.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="svc-list">
            {applications.list.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>{applications.after}</p>
        </section>
        <section className="svc-block" aria-labelledby="svc-local">
          <SectionHead eyebrow={local.eyebrow} title={local.title} id="svc-local" />
          {local.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <SectionPhoto image={local.image} />
        </section>
      </div>

      <section className="svc-faq" aria-labelledby="svc-faq">
        <SectionHead eyebrow={faq.eyebrow} title={faq.title} tone="accent" center id="svc-faq" />
        {/* Native <details>: opens without JavaScript, and every answer stays in the page for search engines */}
        <div className="svc-faq__list">
          {faq.items.map((f) => (
            <details key={f.q} className="svc-faq__item">
              <summary>
                <span>{f.q}</span>
                <svg className="svc-faq__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="svc-cta" aria-labelledby="svc-cta">
        <SectionHead eyebrow={cta.eyebrow} title={cta.title} tone="accent" center id="svc-cta" />
        <p>{cta.text}</p>
        <p className="svc-head__eyebrow svc-cta__related-label">Take your brand further</p>
        <h2 className="svc-head__title svc-head__title--accent svc-cta__related-title">Related services.</h2>
        <ul className="svc-related">
          {page.related.map((name) => (
            <li key={name}>
              <Related name={name} />
            </li>
          ))}
        </ul>
        <BrushButton to="/contact">Get a quote</BrushButton>
      </section>
    </article>
  );
}
