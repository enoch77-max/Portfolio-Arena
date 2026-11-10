import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  allServices,
  serviceCategories,
  type ServiceItem,
  type ServiceAddon,
  type ServiceCategory,
} from '../../data/servicesData';
import HostingBlock from '../estimator/HostingBlock';
import { LANDING_PAGES } from '../../content/landingPages';
import type { Currency } from '../../types';
import { Tile, type Tone } from '../ui/Doodle';
import { SERVICE_KIND_BY_CATEGORY } from '../../data/builder';

interface Props {
  currency: Currency;
  onBackHome: () => void;
  onOpenCalc?: (kind?: import('../../data/builder').BuildKind) => void;
  onContact: (inquiryContext?: string) => void;
}

const CAT_TONES: Tone[] = ['blue', 'lilac', 'yellow', 'mint', 'coral', 'red'];
const catSlug = (c: string) => `cat-${c.toLowerCase().replace(/[^a-z]+/g, '-')}`;

/** Why a client should pick this studio over a typical agency — in numbers. */
const VS_ROWS: [string, string, string][] = [
  ['Full build price', '$1,200+ typical', 'from $180'],
  ['First working version', '3–6 weeks', '5–14 days'],
  ['Mid-project surprises', 'Scope creep + hourly bills', 'Fixed quote in writing'],
  ['Handover', 'Vendor lock-in', '100% code & accounts'],
];

export default function ServicesPage({ currency, onBackHome, onOpenCalc, onContact }: Props) {
  const [category, setCategory] = useState<ServiceCategory>('All');
  const [query, setQuery] = useState('');
  const [openAddons, setOpenAddons] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<string, ServiceAddon>>({});
  const browsing = category === 'All' && !query.trim();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allServices.filter((svc) => {
      if (category !== 'All' && svc.category !== category) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.stack.some((s) => s.toLowerCase().includes(q)) ||
        svc.deliverables.some((d) => d.toLowerCase().includes(q)) ||
        svc.addons.some((a) => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const groups = useMemo(
    () =>
      (serviceCategories.filter((c) => c !== 'All') as ServiceCategory[])
        .map((cat) => ({ cat, items: allServices.filter((svc) => svc.category === cat) }))
        .filter((g) => g.items.length),
    []
  );

  const toggleAddons = (id: string) => setOpenAddons((p) => ({ ...p, [id]: !p[id] }));
  const togglePick = (a: ServiceAddon) =>
    setPicked((p) => {
      const next = { ...p };
      if (next[a.id]) delete next[a.id];
      else next[a.id] = a;
      return next;
    });

  const count = Object.keys(picked).length;
  const totalUsd = Object.values(picked).reduce((s, a) => s + a.price.usd, 0);
  const totalBdt = Object.values(picked).reduce((s, a) => s + a.price.bdt, 0);

  const inquire = () => {
    const names = Object.values(picked)
      .map((a) => `${a.name} (${a.code})`)
      .join(', ');
    onContact(`Hello — please include these add-ons in my project brief:\n\n${names}\n\nHere are some details on my project: `);
  };

  const pickCategory = (cat: ServiceCategory) => {
    if (cat === 'All') {
      setCategory('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCategory('All');
    setQuery('');
    document.getElementById(catSlug(cat))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const M = (usd: number, bdt: number) =>
    currency === 'USD' ? `$${usd.toLocaleString('en-US')}` : `৳${bdt.toLocaleString('en-US')}`;

  const renderCard = (svc: ServiceItem) => {
    const open = !!openAddons[svc.id];
    const price = M(svc.startingPrice.usd, svc.startingPrice.bdt);
    const tone = CAT_TONES[Math.max(0, groups.findIndex((g) => g.cat === svc.category)) % CAT_TONES.length];
    return (
      <article key={svc.id} id={`svc-${svc.id}`} className={`svc-card tone-${tone}`}>
        <div className="svc-card__main">
          <div className="svc-card__copy">
            <div className="svc-card__meta">
              <span className="svc-card__code">{svc.code}</span>
              <span className="svc-card__cat">{svc.category}</span>
              <span className="svc-card__time">
                <Clock size={12} aria-hidden />
                {svc.timeline}
              </span>
            </div>
            <h2 className="t-display svc-card__title">{svc.title}</h2>
            <ul className="svc-deliverables">
              {svc.deliverables.map((d) => (
                <li key={d}>
                  <Check size={13} aria-hidden />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="svc-stack">
              {svc.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <aside className="svc-card__price">
            <span className="t-label text-mut-2">Starting at</span>
            <strong>{price}</strong>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`addons-${svc.id}`}
              onClick={() => toggleAddons(svc.id)}
              className={`svc-add-toggle ${open ? 'is-on' : ''}`}
            >
              <Sparkles size={14} aria-hidden />
              <span>{open ? 'Hide add-ons' : `Add-ons (${svc.addons.length})`}</span>
              <ChevronDown size={14} aria-hidden className={open ? 'is-open' : ''} />
            </button>
            <button
              type="button"
              className="btn-small btn-small--dark"
              onClick={() => onOpenCalc?.(SERVICE_KIND_BY_CATEGORY[svc.category] ?? 'website')}
            >
              Price in builder <ArrowUpRight size={14} aria-hidden />
            </button>
          </aside>
        </div>

        {open && (
          <div className="svc-addons" id={`addons-${svc.id}`}>
            <div className="svc-addons__header">
              <span className="pill pill-red">Optional Upgrades · {svc.code}</span>
              <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink">
                Add-ons for {svc.title}
              </h3>
              <p className="text-xs text-mut mt-1">Pick extras to add to your brief — priced once, no subscription:</p>
            </div>

            <div className="svc-addons__grid">
              {svc.addons.map((a) => {
                const on = !!picked[a.id];
                return (
                  <div key={a.id} className={`svc-addon ${on ? 'is-on' : ''}`}>
                    <div className="svc-addon__top">
                      <span className="svc-card__code">{a.code}</span>
                      <span className="svc-addon__tag">{a.tag}</span>
                    </div>
                    <h4>{a.name}</h4>
                    <p className="svc-addon__desc">{a.desc}</p>
                    <div className="svc-addon__foot">
                      <span className="svc-addon__price">+{M(a.price.usd, a.price.bdt)}</span>
                      <span className="svc-addon__time">{a.deliveryTime}</span>
                    </div>
                    <p className="svc-addon__metric">
                      <Check size={12} aria-hidden />
                      <span>{a.impactMetric}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => togglePick(a)}
                      className={`svc-addon__btn ${on ? 'is-on' : ''}`}
                    >
                      {on ? (
                        <>
                          <Check size={13} aria-hidden /> Added to brief
                        </>
                      ) : (
                        '+ Add to brief'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="svc-page">
      {/* top bar */}
      <div className="shell svc-top">
        <button type="button" onClick={onBackHome} className="btn-small btn-small--dark">
          <ArrowLeft size={14} aria-hidden /> Back to home
        </button>
        <div className="svc-top__meta">
          <span className="t-label text-mut-2 svc-top__label">All services</span>
          {onOpenCalc && (
            <button type="button" onClick={() => onOpenCalc()} className="btn-small btn-small--red">
              Open builder <ArrowUpRight size={14} aria-hidden />
            </button>
          )}
        </div>
      </div>

      {/* intro */}
      <div className="shell svc-intro">
        <span className="pill pill-red">Fixed scope · 50/50 milestones</span>
        <h1 className="t-display svc-intro__title">
          Services
          <br />
          <span className="text-red">&amp; add-ons.</span>
        </h1>
        <p className="t-body svc-intro__lede">
          <b className="tx-1">Everything priced, everything written down.</b> Browse by type, open a
          service for its extras, or price your exact build in the project builder.
        </p>

        {/* why clients pick this studio over a typical agency */}
        <div className="svc-vs" data-reveal>
          <div className="svc-vs__head">
            <Tile name="shield" tone="mint" size={30} />
            <span>Typical agency vs Rymthos</span>
          </div>
          <div className="svc-vs__rows">
            {VS_ROWS.map(([label, agency, us]) => (
              <div key={label} className="svc-vs__row">
                <strong>{label}</strong>
                <span className="svc-vs__agency">{agency}</span>
                <span className="svc-vs__us">→ {us}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* category navigator + search */}
      <div className="svc-filters">
        <div className="shell svc-filters__inner">
          <div className="svc-cats" role="tablist" aria-label="Service categories">
            {(['All', ...groups.map((g) => g.cat)] as ServiceCategory[]).map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => pickCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="svc-search">
            <Search size={14} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services…"
              aria-label="Search services"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* services — grouped while browsing, flat while searching */}
      <div className="shell">
        {filtered.length === 0 ? (
          <div className="svc-empty">
            <h2 className="t-h2">No matching services found.</h2>
            <p className="t-body">Try different terms or reset the filter.</p>
            <button
              type="button"
              className="btn-small btn-small--dark"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
            >
              Reset
            </button>
          </div>
        ) : browsing ? (
          groups.map((g, gi) => (
            <section key={g.cat} className="svc-group">
              <span id={catSlug(g.cat)} className="svc-group__anchor" aria-hidden />
              <header className="svc-group__head">
                <span className="svc-group__idx">{String(gi + 1).padStart(2, '0')}</span>
                <h2>{g.cat}</h2>
                <span>{g.items.length} {g.items.length === 1 ? 'service' : 'services'}</span>
              </header>
              <div className="svc-list">{g.items.map(renderCard)}</div>
            </section>
          ))
        ) : (
          <div className="svc-list">{filtered.map(renderCard)}</div>
        )}
      </div>

      {/* hosting & VPS */}
      <div className="shell svc-hosting">
        <HostingBlock currency={currency} onEstimate={() => onOpenCalc?.()} />
      </div>

      {/* read-more guides (SEO pages) */}
      {LANDING_PAGES.length > 0 && (
        <div className="shell svc-guides">
          <span className="t-label text-mut-2">Deep-dives &amp; guides</span>
          <div className="svc-guides__links">
            {LANDING_PAGES.map((lp) => (
              <Link key={lp.path} to={lp.path} className="text-link">
                {lp.eyebrow}: {lp.title}
                <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* sticky add-ons bar */}
      {count > 0 && (
        <div className="svc-bar">
          <div className="shell svc-bar__inner">
            <div>
              <span>
                {count} add-on{count > 1 ? 's' : ''} selected
              </span>
              <strong>+{M(totalUsd, totalBdt)}</strong>
            </div>
            <div className="svc-bar__actions">
              <button type="button" className="text-link text-link--light" onClick={() => setPicked({})}>
                Clear
              </button>
              <button type="button" className="btn-small btn-small--red" onClick={inquire}>
                Send add-ons <ArrowUpRight size={14} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
