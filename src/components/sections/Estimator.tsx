import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../ui/SectionHead';
import EstimatorPanel from '../estimator/EstimatorPanel';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

/**
 * ESTIMATOR — the full pricing tool, inline on the homepage so a visitor can
 * configure a build, add-ons, hosting/VPS and care without opening anything.
 */
export default function Estimator({
  currency,
  onContact,
  onOpenServices,
}: {
  currency: Currency;
  onContact: (payload: FormBriefPayload) => void;
  onOpenServices?: () => void;
}) {
  return (
    <section id="calculator" className="sec estimator-section">
      <div className="shell">
        <SectionHead index="07" label="Cost estimator" aside="Configure your project. No sales call." />

        <div className="estimator-intro" data-reveal>
          <div>
            <h2 className="t-h2">
              Build a project estimate.
              <br />
              <span className="text-red">See the costs before you decide.</span>
            </h2>
            <p className="t-body">
              Choose a package, add only what you need, and compare hosting options. Service fees and annual provider costs are shown separately.
            </p>
          </div>
          {onOpenServices && (
            <button type="button" className="text-link" onClick={onOpenServices}>
              Browse every service &amp; add-on <ArrowUpRight size={14} />
            </button>
          )}
        </div>

        <div data-reveal>
          <EstimatorPanel currency={currency} onContact={onContact} />
        </div>
      </div>
    </section>
  );
}
