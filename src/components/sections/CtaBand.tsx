import { ArrowUpRight } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';
import { Doodle } from '../ui/Doodle';

export default function CtaBand() {
  return (
    <section id="contact-cta" className="closing-cta" aria-label="Start a conversation">
      <div className="shell closing-cta__inner" data-reveal>
        <div>
          <span className="t-label">09 / Next step</span>
          <h2>Got an idea?<br /><span>Send it over.</span></h2>
        </div>
        <div className="closing-cta__action">
          <p>Rough is fine. Quote in 24h.</p>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="btn-ink">
            <Doodle name="chat" tone="mint" size={18} />Chat on WhatsApp <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
