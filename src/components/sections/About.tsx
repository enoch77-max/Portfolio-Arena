import { ArrowUpRight } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';
import SectionHead from '../ui/SectionHead';
import { Tile } from '../ui/Doodle';

export default function About() {
  return (
    <section id="about" className="sec about-section">
      <div className="shell">
        <SectionHead index="05" label="The studio" aside="Independent. Accountable." />
      </div>
      <div className="shell about-grid" data-reveal>
        <div className="founder-photo">
          <img src="/photo.jpg" alt="Portrait of the studio founder" width={640} height={800} loading="lazy" decoding="async" />
          <div><strong>Md. Billal Hossain</strong><span>Founder &amp; Lead Engineer</span></div>
        </div>

        <div className="founder-copy">
          <h2 className="t-h2">A small studio.<br /><span className="text-red">Full accountability.</span></h2>
          <p className="founder-lede">Web development, app development and AI workflows from <b className="hl hl--yellow">one accountable team</b> in Bangladesh, working with clients worldwide.</p>

          <dl className="founder-proof">
            <div className="tone-blue"><Tile name="rocket" tone="blue" size={32} /><dd>2 live</dd><dt>Public products</dt></div>
            <div className="tone-mint"><Tile name="phone" tone="mint" size={32} /><dd>Google Play</dd><dt>Published app</dt></div>
            <div className="tone-coral"><Tile name="clock" tone="coral" size={32} /><dd>1 day</dd><dt>Typical reply</dt></div>
          </dl>

          <div className="founder-links">
            <a href="https://github.com/enoch77-max" target="_blank" rel="noopener noreferrer" className="text-link">Public code <ArrowUpRight size={14} /></a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-link">Message us <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
