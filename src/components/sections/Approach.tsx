import { FileCheck2, WalletCards, MonitorCheck, PackageCheck } from 'lucide-react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';

const steps = [
  { n: '01', icon: FileCheck2, title: 'Scope in plain words', text: 'Share the idea in simple words. You get a clear list of deliverables, timing, and the price in writing.', tag: 'Scope & quote in 24h' },
  { n: '02', icon: WalletCards, title: '50% starts the sprint', text: 'A 50% deposit reserves your build time. Zero hidden fees or surprise hourly invoices.', tag: '50% to begin' },
  { n: '03', icon: MonitorCheck, title: 'Review the live build', text: 'Test your working website or app on a live staging link. You give feedback on the real experience.', tag: 'Test before final payment' },
  { n: '04', icon: PackageCheck, title: '100% handover & launch', text: 'Receive your complete code repository, accounts, and guide — backed by 30 days of free bug support.', tag: 'You own everything' },
];

export default function Approach({ onContact }: { onContact?: () => void }) {
  return (
    <section id="approach" className="sec process-section">
      <div className="shell">
        <SectionHead index="04" label="The process" aside="Clear steps. Buyer protection." />
        <SectionTitle
          className="section-intro"
          lead="No black box."
          accent="No surprise invoice."
          lede="You see the scope before work starts and the product before the final payment."
        />

        <ol className="process-grid" data-reveal>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.n}>
                <div className="process-card__top"><span>{step.n}</span><Icon size={20} strokeWidth={1.7} aria-hidden /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <small>{step.tag}</small>
              </li>
            );
          })}
        </ol>

        <div className="payment-panel" data-reveal>
          <div className="payment-panel__copy">
            <span className="pill pill-paper">Milestone protection</span>
            <h3>See it working before you pay the balance.</h3>
          </div>
          <div className="payment-split" aria-label="Payment schedule">
            <div><strong>50%</strong><span>Start the build</span></div>
            <div><strong>50%</strong><span>After preview approval</span></div>
          </div>
          <button type="button" onClick={onContact} className="text-link text-link--light">Discuss your project <span aria-hidden>↗</span></button>
        </div>
      </div>
    </section>
  );
}
