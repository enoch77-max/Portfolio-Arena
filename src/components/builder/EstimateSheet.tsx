import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronUp } from 'lucide-react';

export interface SheetLine {
  label: string;
  detail?: string;
  price: string;
  strong?: boolean;
}

export interface SheetGroup {
  title: string;
  lines: SheetLine[];
}

/**
 * The live price sheet, pinned to the bottom of the builder.
 *
 * Collapsed: total + primary action. Tap the handle or drag it up and the
 * itemised breakdown opens ABOVE the bar, so the total and the button never
 * move. The drag sets the panel height directly from the pointer (no
 * transforms), snaps open/closed on release, and swallows the click that a
 * drag would otherwise produce — the cause of the old "jumps back" bug.
 */
export default function EstimateSheet({
  groups,
  total,
  totalLabel,
  crossed,
  savings,
  note,
  compare,
  primaryLabel,
  onPrimary,
  onWhatsApp,
  onEmail,
}: {
  groups: SheetGroup[];
  total: string;
  totalLabel: string;
  crossed?: string;
  savings?: string;
  note?: string;
  compare?: { agency: string; yours: string; pct: number };
  primaryLabel: string;
  onPrimary: () => void;
  onWhatsApp?: () => void;
  onEmail?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [dragH, setDragH] = useState<number | null>(null);
  const [maxH, setMaxH] = useState(0);
  const innerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; startH: number; maxH: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const measure = useCallback(() => {
    const el = innerRef.current;
    if (!el) return 0;
    const h = Math.min(el.scrollHeight, Math.round(window.innerHeight * 0.58));
    setMaxH(h);
    return h;
  }, []);

  // Re-measure whenever the content or the viewport changes.
  useEffect(() => {
    measure();
  }, [groups, compare, open, measure]);
  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const m = measure();
    drag.current = { y: e.clientY, startH: open ? m : 0, maxH: m, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dy = d.y - e.clientY; // dragging up is positive
    if (!d.moved && Math.abs(dy) < 5) return;
    d.moved = true;
    setDragH(Math.max(0, Math.min(d.maxH, d.startH + dy)));
  };
  const endDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      const dy = d.y - e.clientY;
      const wasOpen = d.startH > 0;
      setOpen(dy > 28 ? true : dy < -28 ? false : wasOpen);
      // The browser fires a click after pointerup; it must not toggle again.
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 250);
    }
    setDragH(null);
  };
  const onHandleClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setOpen((v) => !v);
  };

  const height = dragH ?? (open ? maxH : 0);
  const expanded = open || dragH !== null;

  return (
    <>
      <div
        className={`bd-scrim ${open ? 'is-on' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div className={`bd-sheet ${open ? 'is-open' : ''} ${dragH !== null ? 'is-dragging' : ''}`} data-lenis-prevent>
        <button
          type="button"
          className="bd-sheet__handle"
          aria-expanded={open}
          aria-controls="bd-sheet-body"
          onClick={onHandleClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="bd-sheet__grip" aria-hidden />
          <span className="bd-sheet__hint">
            <ChevronUp size={13} aria-hidden />
            {open ? 'Hide price breakdown' : 'See price breakdown'}
          </span>
        </button>

        <div id="bd-sheet-body" className="bd-sheet__body" style={{ height }} aria-hidden={!expanded}>
          <div ref={innerRef} className="bd-sheet__inner">
            {groups.map((group) => (
              <section key={group.title} className="bd-sheet__group">
                <h3>{group.title}</h3>
                <ul>
                  {group.lines.map((line) => (
                    <li key={line.label} className={line.strong ? 'is-strong' : ''}>
                      <span>
                        <strong>{line.label}</strong>
                        {line.detail && <small>{line.detail}</small>}
                      </span>
                      <b>{line.price}</b>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {compare && (
              <div className="bd-sheet__compare">
                <div>
                  <span>Typical agency estimate</span>
                  <s>{compare.agency}</s>
                </div>
                <div className="is-yours">
                  <span>With Rymthos</span>
                  <strong>{compare.yours}</strong>
                </div>
                <em>about {compare.pct}% less — same scope, written quote, full code ownership</em>
              </div>
            )}

            {(onWhatsApp || onEmail) && (
              <div className="bd-sheet__alt">
                <span>Send this another way:</span>
                {onWhatsApp && (
                  <button type="button" tabIndex={expanded ? 0 : -1} onClick={onWhatsApp}>
                    WhatsApp <ArrowUpRight size={12} aria-hidden />
                  </button>
                )}
                {onEmail && (
                  <button type="button" tabIndex={expanded ? 0 : -1} onClick={onEmail}>
                    Email <ArrowUpRight size={12} aria-hidden />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bd-sheet__bar">
          <div className="bd-sheet__totals">
            <span className="bd-sheet__label">{totalLabel}</span>
            <span className="bd-sheet__price">
              <strong>{total}</strong>
              {crossed && <s>{crossed}</s>}
              {savings && <em>{savings}</em>}
            </span>
            {note && <span className="bd-sheet__note">{note}</span>}
          </div>
          <button type="button" className="bd-sheet__cta" onClick={onPrimary}>
            {primaryLabel} <ArrowUpRight size={15} aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}
