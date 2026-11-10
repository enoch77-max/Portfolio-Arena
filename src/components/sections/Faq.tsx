import { useState } from 'react';
import SectionHead from '../ui/SectionHead';
import { Tile } from '../ui/Doodle';
import { FAQ_ITEMS } from '../../data/faq';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="sec faq-section">
      <div className="shell">
        <SectionHead index="08" label="Questions" aside="The practical details." />
        <div className="faq-layout" data-reveal>
          <div className="faq-intro">
            <h2 className="t-h2">Quick answers.<br /><span className="text-red">Before you commit.</span></h2>
            <p>Something else on your mind? Send it over — a practical answer, not a pitch.</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, i) => {
              const expanded = open === i;
              return (
                <div className={`faq-item tone-${item.tone} ${expanded ? 'is-open' : ''}`} key={item.q}>
                  <button type="button" onClick={() => setOpen(expanded ? null : i)} aria-expanded={expanded} aria-controls={`faq-answer-${i}`}>
                    <Tile name={item.icon} tone={item.tone} size={36} />
                    <span>{item.q}</span>
                    <i aria-hidden>{expanded ? '−' : '+'}</i>
                  </button>
                  <div id={`faq-answer-${i}`} className="faq-answer" hidden={!expanded}><p>{item.a}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
