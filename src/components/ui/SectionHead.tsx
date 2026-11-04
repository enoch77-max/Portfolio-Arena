/**
 * The signature section header:
 *
 *   [ 01 / SELECTED WORK ]                REAL PRODUCTS. OPEN TO INSPECTION.
 *   ────────────────────────────────────────────────────────────────────────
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
