import { useMemo, useState } from 'react';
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
  type ServiceAddon,
  type ServiceCategory,
} from '../../data/servicesData';
import HostingBlock from '../estimator/HostingBlock';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';

interface Props {
  currency: Currency;
  onBackHome: () => void;
  onOpenCalc?: () => void;
  onContact: (inquiryContext?: FormBriefPayload | string) => void;
}

export default function ServicesPage({ currency, onBackHome, onOpenCalc, onContact }: Props) {
  const [category, setCategory] = useState<ServiceCategory>('All');
  const [query, setQuery] = useState('');
  const [openAddons, setOpenAddons] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<string, ServiceAddon>>({});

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
    const names = Object.values(picked).map((a) => `${a.name} (${a.code})`).join(', ');
    onContact(
      `Hello — please include these add-ons in my project brief:\n\n${names}\n\nHere are some details on my project: `
    );
  };

  const M = (usd: number, bdt: number) =>
    currency === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`;

  return (
    <div className="svc-page">
      {/* page top bar */}
      <div className="shell svc-top">
        <button type="button" onClick={onBackHome} className="btn-small btn-small--dark">
          <ArrowLeft size={14} aria-hidden /> Back to home
        </button>
        <div className="svc-top__meta">
          <span className="t-label text-mut-2">Full services &amp; add-ons</span>
          {onOpenCalc && (
            <button type="button" onClick={onOpenCalc} className="btn-small btn-small--red">
              Open estimator <ArrowUpRight size={14} aria-hidden />
            </button>
          )}
        </div>
      </div>

      {/* intro */}
      <div className="shell svc-intro">
        <span className="pill pill-red">Clear scope · 50/50 milestone protection</span>
        <h1 className="t-display svc-intro__title">
          Services, add-ons
          <br />
          <span className="text-red">&amp; hosting options.</span>
        </h1>
        <p className="t-body svc-intro__lede">
          Browse packages, open a service to see relevant add-ons, or configure a starting estimate. Final scope and price are confirmed before work begins.
        </p>
      </div>

      {/* filters */}
      <div className="svc-filters">
        <div className="shell svc-filters__inner">
          <div className="svc-cats" role="tablist" aria-label="Service categories">
            {serviceCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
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
              placeholder="Search services, stack, add-ons…"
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

      {/* services list */}
      <div className="shell svc-list">
        {filtered.length === 0 ? (
          <div className="svc-empty">
            <h2 className="t-h2">No matching services found.</h2>
            <p className="t-body">Try adjusting your search terms or reset the category filter.</p>
            <button
              type="button"
              className="btn-small btn-small--dark"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          filtered.map((svc) => {
            const open = !!openAddons[svc.id];
            const price = M(svc.startingPrice.usd, svc.startingPrice.bdt);
            return (
              <article key={svc.id} id={`svc-${svc.id}`} className="svc-card">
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
                    <p className="t-body svc-card__desc">{svc.shortDesc}</p>
                    <ul className="svc-deliverables">
                      {svc.deliverables.map((d) => (
                        <li key={d}>
                          <Check size={13} aria-hidden />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="svc-stack">
                      {svc.stack.map((s) => (
                        <span key={s}>{s}</span>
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
                      <span>{open ? 'Hide optional add-ons' : `Optional add-ons (${svc.addons.length})`}</span>
                      <ChevronDown size={14} aria-hidden className={open ? 'is-open' : ''} />
                    </button>
                    <button
                      type="button"
                      className="btn-small btn-small--dark"
                      onClick={() =>
                        onContact(
                          `Hello — I would like to discuss "${svc.title}" (${svc.code}, from ${price}). Here is what I am planning to build: `
                        )
                      }
                    >
                      Discuss this <ArrowUpRight size={14} aria-hidden />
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
                      <p className="text-xs text-mut mt-1">
                        Select any add-ons you would like to include in your project brief:
                      </p>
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
                            <p>{a.desc}</p>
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
          })
        )}
      </div>

      {/* Hosting & VPS section */}
      <div className="shell svc-hosting">
        <HostingBlock currency={currency} onEstimate={onOpenCalc} />
      </div>

      {/* sticky summary when add-ons are picked */}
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
              <button
                type="button"
                className="text-link text-link--light"
                onClick={() => setPicked({})}
              >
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
