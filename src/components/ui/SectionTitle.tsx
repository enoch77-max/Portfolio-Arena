/**
 * Two-line section title in the reference's voice: line one in ink, line two
 * with the key phrase in the accent red. Sits beside a short lede paragraph in
 * a two-column split.
 */
export default function SectionTitle({
  lead,
  accent,
  lede,
  className = '',
}: {
  lead: React.ReactNode;
  accent?: React.ReactNode;
  lede?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid items-start gap-8 md:grid-cols-12 md:gap-12 ${className}`}>
      <h2 className="t-h2 md:col-span-6">
        <span className="block">{lead}</span>
        {accent ? <span className="block text-red">{accent}</span> : null}
      </h2>
      {lede ? (
        <p className="t-body max-w-[34ch] text-[0.9375rem] md:col-span-5 md:col-start-8 md:pt-1">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
