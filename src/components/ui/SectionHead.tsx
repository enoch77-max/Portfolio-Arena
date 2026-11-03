/**
 * The signature section header from the reference design:
 *
 *   01 / SELECTED WORK                    REAL PRODUCTS. OPEN TO INSPECTION.
 *   ────────────────────────────────────────────────────────────────────────
 *
 * A mono index + label on the left in the accent colour, a mono qualifier on
 * the right, and a full hairline underneath. Replaces the previous eyebrow.
 */
export default function SectionHead({
  index,
  label,
  aside,
  className = '',
}: {
  index: string;
  label: string;
  aside?: string;
  className?: string;
}) {
  return (
    <div className={`sec-head ${className}`}>
      <span className="sec-head__left">
        {index} / {label}
      </span>
      {aside ? <span className="sec-head__right">{aside}</span> : null}
    </div>
  );
}
