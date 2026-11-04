import { ArrowUpRight } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';
import SectionHead from '../ui/SectionHead';

export default function About() {
  return (
    <section id="about" className="sec about-section">
      <div className="shell">
        <SectionHead index="05" label="The studio" aside="Independent. Accountable. Clear." />
      </div>
      <div className="shell about-grid" data-reveal>
        <div className="founder-photo">
          <img src="/photo.jpg" alt="Md. Billal Hossain, founder of Rymthos Dev" width={640} height={800} loading="lazy" decoding="async" />
          <div><strong>Md. Billal Hossain</strong><span>Founder · Rymthos Dev</span></div>
        </div>

        <div className="founder-copy">
          <h2 className="t-h2">A product studio.<br /><span className="text-red">Built around ownership.</span></h2>
          <p className="founder-lede">An independent product studio, founded by Md. Billal Hossain, built to deliver clear scope, careful design, and complete ownership.</p>
          <p className="t-body">We combine product design, modern development and AI-assisted workflows, and stay accountable for the plan, quality checks, and handover. When an agreed scope calls for specialist skills, additional collaborators can contribute within the same delivery process.</p>

          <dl className="founder-proof">
            <div><dt>Public products</dt><dd>2 live</dd></div>
            <div><dt>Mobile release</dt><dd>Google Play</dd></div>
            <div><dt>Typical reply</dt><dd>Within 1 day</dd></div>
          </dl>

          <div className="founder-links">
            <a href="https://github.com/enoch77-max" target="_blank" rel="noopener noreferrer" className="text-link">Inspect public code <ArrowUpRight size={14} /></a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-link">Contact the studio <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
