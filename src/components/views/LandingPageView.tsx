import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calculator, Check, Clock, ExternalLink } from 'lucide-react';
import type { Currency } from '../../types';

const FORM_TO_KIND: Record<string, import('../../data/builder').BuildKind> = {
  Website: 'website',
  'AI System': 'ai',
  'E-Commerce': 'store',
  'Mobile App': 'mobile',
  'Web App': 'webapp',
  Other: 'other',
};
import type { LandingPage } from '../../content/landingPages';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { Doodle, Tile } from '../ui/Doodle';

/**
 * Shared renderer for the hand-written service, guide and case-study entries.
 * All copy, tables, FAQs and links are present in the SSG HTML; no client fetch
 * or interaction is required to read the page.
 */
export default function LandingPageView({
  page,
  currency,
  onBackHome,
  onContact,
  onOpenCalc,
}: {
  page: LandingPage;
  currency: Currency;
  onBackHome: () => void;
  onContact: (payload: FormBriefPayload) => void;
  onOpenCalc: (kind?: import('../../data/builder').BuildKind) => void;
}) {
  const money = (usd: number, bdt: number) => (currency === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`);
  const isCase = page.kind === 'case-study';
  const isGuide = page.kind === 'guide';

  const enquire = () => {
    const price = page.price;
    onContact({
      type: page.formType || 'Website',
      budget: !price ? 'Not sure yet' : price.usd < 200 ? 'Under $200' : price.usd <= 500 ? '$200–$500' : '$500–$1,000',
      message: `Hello Rymthos team — I read “${page.metaTitle}” and would like to discuss a similar project${price ? ` (starting scope ${price.label})` : ''}. My goal is: `,
    });
  };

  return (
    <article className="landing">
      <div className="shell landing__top">
        <button type="button" onClick={onBackHome} className="text-link">
          <ArrowLeft size={14} aria-hidden /> Home
        </button>
        <nav aria-label="Breadcrumb" className="landing__crumb">
          <Link to="/services">Services</Link>
          <span aria-hidden>/</span>
          <span>{page.eyebrow}</span>
        </nav>
      </div>

      <header className="shell landing__hero">
        <div className="landing__hero-copy">
          <span className="pill pill-red">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p className="landing__intro">{page.intro}</p>
          <div className="landing__actions">
            {page.external?.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-small btn-small--dark">
                {link.label} <ExternalLink size={14} aria-hidden />
              </a>
            ))}
            {!isCase && (
              <button type="button" className="btn-small btn-small--red" onClick={enquire}>
                Discuss your project <ArrowUpRight size={14} aria-hidden />
              </button>
            )}
            {isGuide && (
              <button type="button" className="text-link" onClick={() => onOpenCalc(FORM_TO_KIND[page.formType || 'Website'])}>
                <Calculator size={15} aria-hidden /> Price it in the builder
              </button>
            )}
          </div>
        </div>

        <dl className="landing__facts">
          {page.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="shell landing__layout">
        <div className="landing__content">
          {page.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`landing-section-${index}`}>
              <h2 id={`landing-section-${index}`}>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul className="landing__bullets">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}><Doodle name="check" tone="mint" size={17} /> <span>{bullet}</span></li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="landing__table-wrap" tabIndex={0} role="region" aria-label={`${section.title} table`}>
                  <table>
                    <thead><tr>{section.table.head.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>{row.map((cell, i) => <td key={`${cell}-${i}`}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <section className="landing__faq" aria-labelledby="landing-faq">
            <h2 id="landing-faq">Frequently asked questions</h2>
            <div>
              {page.faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<span aria-hidden>+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="landing__aside" aria-label="Project information">
          {page.price && (
            <div className="landing__price">
              <span className="t-label">Starting scope</span>
              <strong>{money(page.price.usd, page.price.bdt)}</strong>
              <h2>{page.price.label}</h2>
              <p>{page.price.note}</p>
              <button type="button" className="btn-small btn-small--red" onClick={enquire}>
                Request a fixed quote <ArrowUpRight size={14} aria-hidden />
              </button>
            </div>
          )}

          <div className="landing__promise">
            <Tile name="doc" tone="blue" size={36} />
            <h2>Written scope. Clear handover.</h2>
            <ul>
              <li><Check size={14} aria-hidden /> Fixed quote before work</li>
              <li><Check size={14} aria-hidden /> 50% start, 50% after preview</li>
              <li><Check size={14} aria-hidden /> Code and accounts handed over</li>
              <li><Clock size={14} aria-hidden /> Reply within one business day</li>
            </ul>
          </div>

          <nav className="landing__related" aria-label="Related pages">
            <span className="t-label">Continue reading</span>
            {page.related.map((link) => (
              <Link key={link.path} to={link.path}>{link.label}<ArrowUpRight size={13} aria-hidden /></Link>
            ))}
          </nav>
        </aside>
      </div>

      <footer className="shell landing__end">
        <div>
          <span className="t-label">Reviewed by the builder</span>
          <p>Md. Billal Hossain · Founder &amp; Lead Engineer, Rymthos Dev</p>
        </div>
        <button type="button" className="btn-small btn-small--dark" onClick={enquire}>
          Tell us what you’re building <ArrowUpRight size={14} aria-hidden />
        </button>
      </footer>
    </article>
  );
}
