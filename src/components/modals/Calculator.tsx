import { useEffect } from 'react';
import { X } from 'lucide-react';
import EstimatorPanel from '../estimator/EstimatorPanel';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

/**
 * Full-screen estimator dialog. Same tool as the homepage section, opened from
 * the navigation and the services page.
 */
export default function Calculator({
  onClose,
  onContact,
  currency = 'USD',
  defaultType,
}: {
  onClose: () => void;
  onContact: (payload?: FormBriefPayload) => void;
  currency?: Currency;
  defaultType?: 'website' | 'ai' | 'ecommerce' | 'mobile' | 'webapp';
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Project cost estimator" className="est-dialog" data-lenis-prevent>
      <header className="est-dialog__bar">
        <div className="shell est-dialog__bar-inner">
          <div>
            <span className="t-label text-red">Cost estimator</span>
            <strong>Configure &amp; price it yourself</strong>
          </div>
          <button type="button" onClick={onClose} className="est-dialog__close" aria-label="Close estimator">
            <X size={18} /> Close
          </button>
        </div>
      </header>

      <div className="est-dialog__body">
        <div className="shell">
          <EstimatorPanel currency={currency} onContact={(p) => { onContact(p); onClose(); }} defaultType={defaultType} />
        </div>
      </div>
    </div>
  );
}
