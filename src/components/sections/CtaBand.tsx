import { ArrowUpRight } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';

export default function CtaBand() {
  return (
    <section id="contact-cta" className="closing-cta" aria-label="Start a conversation">
      <div className="shell closing-cta__inner" data-reveal>
        <div><span className="t-label">09 / Next step</span><h2>A useful idea deserves<br />a clear first step.</h2></div>
        <div className="closing-cta__action">
          <p>Send the rough version. You’ll get a practical scope and starting price — without a sales pitch.</p>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="btn-ink">Chat on WhatsApp <ArrowUpRight size={15} aria-hidden /></a>
          <small>No obligation · Reply within one business day</small>
        </div>
      </div>
    </section>
  );
}
