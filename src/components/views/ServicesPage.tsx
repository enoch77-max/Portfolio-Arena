import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Plus,
  Minus,
  Sparkles,
  Printer,
  Wifi,
  Smartphone,
  CheckCircle2,
  Clock,
  Calculator,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import {
  allServices,
  serviceCategories,
  type ServiceCategory,
  type ServiceAddon,
  type ServiceItem,
} from '../../data/servicesData';
import BrandIcon from '../ui/BrandIcon';
import type { Currency } from '../../types';

interface ServicesPageProps {
  currency: Currency;
  onBackHome: () => void;
  onOpenCalc: () => void;
  onContact: (inquiryContext?: string) => void;
}

const getServiceFullDesc = (svc: ServiceItem, curr: Currency) => {
  if (svc.id === 'ecommerce') {
    return curr === 'USD'
      ? 'High-velocity commerce engines combining Next.js with PostgreSQL, Stripe, and PayPal. Supports credit cards, Apple Pay, Google Pay, and international checkout with zero third-party platform percentage cuts.'
      : 'High-velocity commerce engines combining Next.js with PostgreSQL and local Bangladeshi payment rails. Supports bKash, Nagad, Rocket, Cards (Visa/Mastercard), and Cash on Delivery with automated courier dispatch and zero platform cuts.';
  }
  return svc.fullDesc;
};

const getServiceStack = (svc: ServiceItem, curr: Currency) => {
  if (svc.id === 'ecommerce') {
    return curr === 'BDT'
      ? ['Next.js', 'bKash', 'PostgreSQL', 'Tailwind', 'Redis']
      : ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind', 'Redis'];
  }
  return svc.stack;
};

export default function ServicesPage({
  currency,
  onBackHome,
  onOpenCalc,
  onContact,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openAddonServices, setOpenAddonServices] = useState<Record<string, boolean>>({});
  const [selectedAddons, setSelectedAddons] = useState<Record<string, ServiceAddon>>({});
  const [activeGuideService, setActiveGuideService] = useState<string | null>(null);

  // Filter services by category and search
  const filteredServices = useMemo(() => {
    return allServices.filter((svc) => {
      const matchCat = selectedCategory === 'All' || svc.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCat;

      const matchText =
        svc.title.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.stack.some((s) => s.toLowerCase().includes(q)) ||
        svc.addons.some(
          (a) => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
        );

      return matchCat && matchText;
    });
  }, [selectedCategory, searchQuery]);

  const toggleServiceAddons = (serviceId: string) => {
    setOpenAddonServices((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const expandAllAddons = () => {
    const allOpen: Record<string, boolean> = {};
    filteredServices.forEach((s) => {
      allOpen[s.id] = true;
    });
    setOpenAddonServices(allOpen);
  };

  const collapseAllAddons = () => {
    setOpenAddonServices({});
  };

  const toggleAddonSelection = (addon: ServiceAddon) => {
    setSelectedAddons((prev) => {
      const next = { ...prev };
      if (next[addon.id]) {
        delete next[addon.id];
      } else {
        next[addon.id] = addon;
      }
      return next;
    });
  };

  // Calculate selected total
  const selectedCount = Object.keys(selectedAddons).length;
  const selectedTotalUsd = Object.values(selectedAddons).reduce((acc, a) => acc + a.price.usd, 0);
  const selectedTotalBdt = Object.values(selectedAddons).reduce((acc, a) => acc + a.price.bdt, 0);

  const handleInquireWithSelection = () => {
    const names = Object.values(selectedAddons)
      .map((a) => `${a.name} (${a.code})`)
      .join(', ');
    const note = `I'm interested in building with Rymthos. Configured Add-ons: ${names}`;
    onContact(note);
  };

  return (
    <div className="min-h-screen bg-paper pt-4 pb-32 text-ink lg:pt-6">
      {/* Top Header Bar */}
      <div className="mx-auto mb-8 max-w-[1440px] px-5 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackHome}
              className="group inline-flex items-center gap-2 border border-ink bg-card px-3.5 py-2 text-xs font-bold transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </button>
            <div className="t-mono hidden text-xs text-mut sm:block">
              / <span className="font-semibold text-ink">SERVICES &amp; ADD-ONS DIRECTORY</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCalc}
              className="inline-flex items-center gap-2 border border-ink bg-red px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white/70"
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>Open Calculator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto mb-12 max-w-[1440px] px-5 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="t-label mb-3 text-red">ENGINEERING DIRECTORY · ALL DISCIPLINES</div>
            <h1 className="t-display mb-6 text-5xl tracking-tight text-ink lg:text-7xl xl:text-8xl">
              Services &amp;
              <br />
              <span className="text-red">Modular Add-Ons.</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-mut sm:text-lg">
              Every system is hand-crafted with modern architectural rigor. Browse all 10 core
              disciplines below. Click <strong className="text-ink">Show Add-Ons</strong> on any
              service to reveal its strictly tailored modular upgrades and instant pricing.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <div className="shadow-[3px_3px_0_0_var(--color-ink)] flex-1 border border-ink bg-card p-4">
              <div className="t-mono mb-1 text-[11px] text-mut uppercase">
                Architecture Standard
              </div>
              <div className="text-sm font-bold text-ink">
                Zero Template Bloat · 100% Code Sovereignty
              </div>
              <div className="mt-1 text-xs text-mut">
                Sub-second page speeds, RLS security guarantees, and full Git repository handover.
              </div>
            </div>
            <div className="shadow-[3px_3px_0_0_var(--color-ink)] flex-1 border border-ink bg-card p-4">
              <div className="t-mono mb-1 text-[11px] text-mut uppercase">Modular Delivery</div>
              <div className="text-sm font-bold text-ink">Every Add-On Is Strictly Coupled</div>
              <div className="mt-1 text-xs text-mut">
                Only relevant upgrades are suggested for each specific service stack.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practical Engineering & Zero Debt Policy */}
      <div className="mx-auto mb-10 max-w-[1440px] px-5 lg:px-10">
        <div className="shadow-[3px_3px_0_0_var(--color-ink)] grid gap-px border border-ink bg-line sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-card p-5">
            <div className="t-mono mb-1 text-[11px] font-bold text-red uppercase">
              50/50 MILESTONES
            </div>
            <div className="mb-1 text-sm font-bold text-ink">Zero Speculative Work</div>
            <div className="text-xs leading-relaxed text-mut">
              50% initial deposit locks the architecture sprint. Remaining 50% only upon verified
              staging delivery.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono mb-1 text-[11px] font-bold text-red uppercase">
              ZERO CARRIER DEBT
            </div>
            <div className="mb-1 text-sm font-bold text-ink">Direct Provider Accounts</div>
            <div className="text-xs leading-relaxed text-mut">
              Domains, hosting, Twilio, OpenAI, and Apple/Google accounts run on client credentials
              at pure cost. Never marked up.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono mb-1 text-[11px] font-bold text-red uppercase">
              HARDWARE SOVEREIGNTY
            </div>
            <div className="mb-1 text-sm font-bold text-ink">Off-the-Shelf Standard Gear</div>
            <div className="text-xs leading-relaxed text-mut">
              For POS systems, clients purchase standard $45 ESC/POS printers directly via tested
              links. Zero inventory liabilities.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono mb-1 text-[11px] font-bold text-red uppercase">
              100% ASSET OWNERSHIP
            </div>
            <div className="mb-1 text-sm font-bold text-ink">Total Code Sovereignty</div>
            <div className="text-xs leading-relaxed text-mut">
              You own 100% of your private GitHub repo, backend schemas, and production builds from
              the moment final invoice clears.
            </div>
          </div>
        </div>
      </div>

      {/* TURNKEY SHOWCASE BANNER: Restaurant & Retail POS with Auto-Token Printing */}
      <div className="mx-auto mb-14 max-w-[1440px] px-5 lg:px-10">
        <div className="shadow-[3px_3px_0_0_var(--color-red)] relative overflow-hidden border border-ink bg-ink p-6 text-white lg:p-8">
          <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-none bg-red/10 blur-[100px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="t-mono border border-ink bg-red px-2.5 py-0.5 text-[11px] font-bold text-ink">
                  PLUG &amp; PLAY SOLUTION
                </span>
                <span className="t-label text-white/60 uppercase">
                  Remote Handover · Zero On-Site Wiring
                </span>
              </div>
              <h2 className="t-display mb-3 text-2xl text-white sm:text-4xl">
                Cloud Restaurant &amp; Retail POS + Auto-Token Kit
              </h2>
              <p className="mb-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Waiters take orders on their own phones or tablets. The kitchen terminal updates in
                &lt;50ms, and tokens automatically cut on standard ESC/POS thermal printers.
                <strong> No physical wiring team or expensive local installers needed</strong> — we
                provide pre-configured cloud software and a foolproof 5-minute self-setup guide.
              </p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-white/70">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="h-3.5 w-3.5 text-white/70" /> Phone/Tablet Waiter App
                </span>
                <span className="flex items-center gap-1.5">
                  <Printer className="h-3.5 w-3.5 text-white/70" /> Auto Thermal Printing
                </span>
                <span className="flex items-center gap-1.5">
                  <Wifi className="h-3.5 w-3.5 text-white/70" /> WiFi / Bluetooth Sync
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <div className="text-left lg:text-right">
                <div className="t-mono text-xs text-white/60 uppercase">
                  Turnkey Package Pricing
                </div>
                <div className="t-display text-2xl text-white/70 sm:text-4xl">
                  {currency === 'USD' ? 'Starts with $499' : 'Starts with ৳54,990'}
                </div>
                <div className="text-xs text-white/50">Base architecture · 7–12 days delivery</div>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    const posEl = document.getElementById('svc-restaurant-pos');
                    if (posEl) {
                      posEl.scrollIntoView({ behavior: 'smooth' });
                      setOpenAddonServices((prev) => ({ ...prev, 'restaurant-pos': true }));
                    }
                  }}
                  className="flex items-center gap-2 bg-red px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-paper"
                >
                  View POS &amp; Add-ons
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() =>
                    setActiveGuideService(
                      activeGuideService === 'restaurant-pos' ? null : 'restaurant-pos'
                    )
                  }
                  className="flex items-center gap-1.5 border border-white/40 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-paper/10"
                >
                  <Info className="h-3.5 w-3.5 text-white/70" />
                  {activeGuideService === 'restaurant-pos' ? 'Hide Setup Guide' : 'How Setup Works'}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Guide Dropdown */}
          <AnimatePresence>
            {activeGuideService === 'restaurant-pos' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 overflow-hidden border-t border-white/20 pt-6"
              >
                <div className="rounded-none border border-white/20 bg-paper/10 p-5">
                  <div className="t-mono mb-2 text-xs font-semibold text-white/70 uppercase">
                    5-MINUTE CLIENT SETUP WORKFLOW
                  </div>
                  <h4 className="mb-4 text-base font-bold text-white">
                    How restaurant owners deploy this without touching a screwdriver:
                  </h4>
                  <div className="mb-4 grid gap-4 sm:grid-cols-3">
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono mb-1 text-xs text-white/70">STEP 01</div>
                      <div className="mb-1 text-sm font-semibold text-white">
                        Buy Any ESC/POS Printer
                      </div>
                      <p className="text-xs leading-relaxed text-white/70">
                        Client orders an affordable standard printer ($40–$75 e.g. Xprinter or
                        Sunmi). Plugs into wall power and router WiFi.
                      </p>
                    </div>
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono mb-1 text-xs text-white/70">STEP 02</div>
                      <div className="mb-1 text-sm font-semibold text-white">
                        Open POS Dashboard
                      </div>
                      <p className="text-xs leading-relaxed text-white/70">
                        Open their private cloud POS link on any browser. The system auto-detects
                        local printers via Bluetooth or local IP.
                      </p>
                    </div>
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono mb-1 text-xs text-white/70">STEP 03</div>
                      <div className="mb-1 text-sm font-semibold text-white">
                        Waiters Tap → Kitchen Prints
                      </div>
                      <p className="text-xs leading-relaxed text-white/70">
                        Staff logs in on their phone. When an order is taken, tokens instantly print
                        with table number, items, and kitchen timestamp.
                      </p>
                    </div>
                  </div>
                  <div className="border border-white/10 bg-ink/40 p-2.5 font-mono text-xs text-white/60">
                    💡 <strong>Rymthos Ships:</strong> Complete cloud dashboard, waiter PWA,
                    automated print driver bridge, and a step-by-step video guide branded for your
                    client.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Category Pills & Search Controls */}
      <div className="sticky top-10 z-30 mx-auto mb-8 max-w-[1440px] border-y-2 border-ink bg-paper/95 px-5 py-3 backdrop-blur-md lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Category Tabs */}
          <div className="scrollbar-none flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {serviceCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`t-label shrink-0 border-2 px-3.5 py-2 text-xs font-bold transition-all active:scale-95 ${
                    active
                      ? 'shadow-[3px_3px_0_0_var(--color-ink)] border-ink bg-ink text-white'
                      : 'border-line bg-card text-mut hover:border-ink hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search + Mass Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-mut" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services or stack..."
                className="w-full border border-ink bg-card py-1.5 pr-3 pl-8 text-xs text-ink placeholder:text-mut focus:border-red focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 font-mono text-[10px] text-mut hover:text-ink"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="hidden items-center gap-1 border border-ink bg-card p-0.5 sm:flex">
              <button
                onClick={expandAllAddons}
                title="Expand All Add-ons"
                className="px-2 py-1 text-[11px] font-bold text-mut transition-colors hover:bg-paper hover:text-ink"
              >
                Expand All
              </button>
              <span className="text-line-2">|</span>
              <button
                onClick={collapseAllAddons}
                title="Collapse All Add-ons"
                className="px-2 py-1 text-[11px] font-bold text-mut transition-colors hover:bg-paper hover:text-ink"
              >
                Collapse
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {filteredServices.length === 0 ? (
          <div className="shadow-[3px_3px_0_0_var(--color-ink)] border border-ink bg-card p-12 text-center">
            <div className="t-display mb-2 text-2xl text-ink">No matching capabilities found</div>
            <p className="mb-5 text-sm text-mut">
              Try adjusting your search query or reset the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="bg-ink px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredServices.map((service) => {
              const isAddonsOpen = !!openAddonServices[service.id];
              const parentPrice =
                currency === 'USD'
                  ? `Starts with $${service.startingPrice.usd}`
                  : `Starts with ৳${service.startingPrice.bdt.toLocaleString()}`;

              return (
                <div
                  key={service.id}
                  id={`svc-${service.id}`}
                  className="shadow-[3px_3px_0_0_var(--color-ink)] border border-ink bg-card transition-all duration-200"
                >
                  {/* Service Header Row */}
                  <div className="p-6 lg:p-8">
                    <div className="flex flex-col justify-between gap-6 border-b-2 border-ink pb-6 lg:flex-row lg:items-start">
                      <div className="flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <span className="t-mono text-xs font-bold text-red">{service.code}</span>
                          <span className="t-label border border-line px-2 py-0.5 text-[10px] text-mut-2">
                            {service.category.toUpperCase()}
                          </span>
                          <span className="t-mono flex items-center gap-1 text-xs text-mut">
                            <Clock className="h-3 w-3 text-red" /> {service.timeline}
                          </span>
                        </div>

                        <h3 className="t-display mb-3 text-2xl text-ink sm:text-3xl lg:text-4xl">
                          {service.title}
                        </h3>

                        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-mut">
                          {getServiceFullDesc(service, currency)}
                        </p>

                        {/* Deliverables checklist */}
                        <div className="mb-5 grid gap-2 sm:grid-cols-2">
                          {service.deliverables.map((del) => (
                            <div key={del} className="flex items-start gap-2 text-xs text-ink">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech stack badges */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="t-label mr-1 text-[10px] text-mut-2">STACK:</span>
                          {getServiceStack(service, currency).map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 border border-line bg-paper-2 px-2.5 py-1 text-[11px] font-semibold text-ink"
                            >
                              <BrandIcon name={item} size={14} />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Action Box: Base Price & Toggle Addons */}
                      <div className="shadow-[3px_3px_0_0_var(--color-ink)] flex shrink-0 flex-col justify-between border border-ink bg-paper p-5 lg:w-72">
                        <div>
                          <div className="t-mono mb-1 text-[11px] text-mut uppercase">
                            Estimated Investment
                          </div>
                          <div className="mb-1 flex items-baseline gap-1.5">
                            <span className="t-display text-2xl font-bold text-ink">
                              {parentPrice}
                            </span>
                          </div>
                          <div className="mb-5 text-[11px] leading-snug text-mut">
                            Scales with project scope · Milestone-based billing
                          </div>
                        </div>

                        <div className="space-y-2">
                          {/* SHOW ADD-ONS TOGGLE BUTTON */}
                          <button
                            onClick={() => toggleServiceAddons(service.id)}
                            className={`flex w-full items-center justify-between border-2 px-4 py-2.5 text-xs font-bold transition-all active:scale-[0.98] ${
                              isAddonsOpen
                                ? 'border-red bg-red text-white'
                                : 'border-ink bg-ink text-white hover:border-red hover:bg-red'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="h-3.5 w-3.5 text-white/70" />
                              {isAddonsOpen
                                ? 'Hide Add-Ons'
                                : `Show Add-Ons (${service.addons.length})`}
                            </span>
                            {isAddonsOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </button>

                          <button
                            onClick={() =>
                              onContact(`Inquiry regarding ${service.title} (${service.code})`)
                            }
                            className="flex w-full items-center justify-center gap-1.5 border border-ink bg-card px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-paper-2"
                          >
                            Inquire for Build
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Strictly Related Add-Ons Accordion */}
                  <AnimatePresence>
                    {isAddonsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t-2 border-ink bg-paper-2"
                      >
                        <div className="p-6 lg:p-8">
                          <div className="mb-6 flex flex-col justify-between gap-3 border-b border-ink/15 pb-3 sm:flex-row sm:items-center">
                            <div>
                              <div className="t-label mb-1 text-red">
                                MODULAR ADD-ONS STRICTLY FOR {service.code}
                              </div>
                              <h4 className="t-display text-xl text-ink sm:text-2xl">
                                Specialized Upgrades for {service.title}
                              </h4>
                            </div>
                            <span className="t-mono self-start border border-ink/20 bg-card px-3 py-1 text-xs font-semibold text-mut sm:self-auto">
                              {service.addons.length} Available Add-ons
                            </span>
                          </div>

                          {/* Related Addon Cards Grid */}
                          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {service.addons.map((addon) => {
                              const isSelected = !!selectedAddons[addon.id];
                              const addonPrice =
                                currency === 'USD'
                                  ? `+$${addon.price.usd}`
                                  : `+৳${addon.price.bdt.toLocaleString()}`;

                              return (
                                <div
                                  key={addon.id}
                                  className={`relative flex flex-col justify-between border-2 p-5 transition-all ${
                                    isSelected
                                      ? 'shadow-[3px_3px_0_0_var(--color-red)] border-red bg-card'
                                      : 'border-ink bg-card hover:-translate-y-0.5 hover:border-ink/80'
                                  }`}
                                >
                                  <div>
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                      <span className="t-mono text-[11px] font-bold text-mut">
                                        {addon.code}
                                      </span>
                                      <span className="t-label border border-red/30 bg-red/5 px-2 py-0.5 text-[10px] font-bold text-red">
                                        {addon.tag}
                                      </span>
                                    </div>

                                    <h5 className="mb-2 text-base leading-snug font-bold text-ink">
                                      {addon.name}
                                    </h5>

                                    <p className="mb-4 text-xs leading-relaxed text-mut">
                                      {addon.desc}
                                    </p>
                                  </div>

                                  <div className="space-y-3 border-t border-line pt-3">
                                    <div className="flex items-center justify-between">
                                      <span className="t-display text-xl font-bold text-ink">
                                        {addonPrice}
                                      </span>
                                      <span className="t-mono text-[11px] text-mut">
                                        {addon.deliveryTime}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-1.5 border border-lime/40 bg-red/20 px-2 py-1 text-[11px] font-semibold text-ink">
                                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-ink" />
                                      <span className="truncate">{addon.impactMetric}</span>
                                    </div>

                                    <button
                                      onClick={() => toggleAddonSelection(addon)}
                                      className={`flex w-full items-center justify-center gap-1.5 border-2 py-2 text-xs font-bold transition-all ${
                                        isSelected
                                          ? 'border-red bg-red text-white'
                                          : 'border-ink bg-paper text-ink hover:bg-ink hover:text-white'
                                      }`}
                                    >
                                      {isSelected ? (
                                        <>
                                          <Check className="h-3.5 w-3.5" />
                                          Selected for Quote
                                        </>
                                      ) : (
                                        <>
                                          <Plus className="h-3.5 w-3.5" />
                                          Add to Project Quote
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Inquiry Bar when add-ons are selected */}
      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed right-5 bottom-6 left-5 z-40 mx-auto max-w-3xl"
          >
            <div className="shadow-[3px_3px_0_0_var(--color-red)] flex flex-col items-center justify-between gap-4 border border-ink bg-ink p-4 text-white sm:flex-row sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-red text-sm font-bold text-ink">
                  {selectedCount}
                </div>
                <div>
                  <div className="t-mono text-xs text-white/60 uppercase">Configured Add-Ons</div>
                  <div className="text-lg font-bold text-white/70">
                    {currency === 'USD'
                      ? `+$${selectedTotalUsd} USD`
                      : `+৳${selectedTotalBdt.toLocaleString()} BDT`}
                  </div>
                </div>
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto">
                <button
                  onClick={() => setSelectedAddons({})}
                  className="px-3 py-2 font-mono text-xs text-white/60 transition-colors hover:text-white"
                >
                  Reset
                </button>
                <button
                  onClick={handleInquireWithSelection}
                  className="flex flex-1 items-center justify-center gap-2 bg-red px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-paper hover:text-ink sm:flex-none"
                >
                  Inquire With Selection
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
