import { lazy, Suspense, useCallback, useState } from 'react';
import { Navbar, Footer } from './components/layout';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Offers from './components/sections/Offers';
import AiStudio from './components/sections/AiStudio';
import Approach from './components/sections/Approach';
import About from './components/sections/About';
import Faq from './components/sections/Faq';
import Pricing from './components/sections/Pricing';
import Stack from './components/sections/Stack';
import CtaBand from './components/sections/CtaBand';
import Contact from './components/sections/Contact';
import ServicesPage from './components/views/ServicesPage';
import LandingPageView from './components/views/LandingPageView';
import Seo from './components/seo/Seo';
import MotionLayer from './components/fx/MotionLayer';
import { useBodyScrollLock, useCurrency, useRoute } from './hooks';
import { OFFER_TO_BUILD } from './data/builder';
import type { LegalDoc } from './types';
import type { FormBriefPayload } from './utils/calculatorBrief';

const BuilderPage = lazy(() => import('./components/views/BuilderPage'));
const Legal = lazy(() => import('./components/modals/Legal'));

export default function App() {
  const { currency, setCurrency } = useCurrency();
  const { view, landingPage, navigateToServices, navigateToHome, navigateToBuilder } = useRoute();
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [briefPayload, setBriefPayload] = useState<FormBriefPayload | null>(null);

  useBodyScrollLock(legal !== null);

  // Stable close handlers: the dialogs register their Escape listener and
  // focus restore against these, so a new identity every render would tear
  // that down and re-run it (and re-steal focus) on each App re-render.
  const closeLegal = useCallback(() => setLegal(null), []);

  // Every "start" action lands in the guided project builder with the right
  // package pre-selected — the brief itself is sent from the builder or the
  // contact form at the end.
  const startProject = useCallback(
    (kind?: import('./data/builder').BuildKind, tier?: string) => navigateToBuilder(kind, tier),
    [navigateToBuilder]
  );

  const toContact = (payload?: FormBriefPayload | string) => {
    setLegal(null);
    if (typeof payload === 'string') setBriefPayload({ type: 'Website', budget: '$200–$500', message: payload });
    else if (payload) setBriefPayload(payload);
    navigateToHome('#contact');
  };

  const goSection = (anchor: string) => {
    if (view !== 'home') navigateToHome(anchor);
    else document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <MotionLayer />
      <Seo view={view} page={landingPage} />
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-paper text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper">Skip to content</a>
        <Navbar
          currency={currency}
          onToggleCurrency={setCurrency}
          onOpenCalc={startProject}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          isServicesPage={view !== 'home'}
        />

        <main id="main" className="pt-16 lg:pt-[72px]">
          {view === 'services' ? (
            <ServicesPage currency={currency} onBackHome={() => navigateToHome('#home')} onOpenCalc={startProject} onContact={toContact} />
          ) : view === 'landing' && landingPage ? (
            <LandingPageView page={landingPage} currency={currency} onBackHome={() => navigateToHome('#home')} onOpenCalc={startProject} onContact={toContact} />
          ) : view === 'builder' ? (
            <Suspense fallback={<div className="sec"><div className="shell"><p className="t-body">Preparing your builder…</p></div></div>}>
              <BuilderPage currency={currency} onBackHome={() => navigateToHome('#home')} onOpenLegal={setLegal} />
            </Suspense>
          ) : view === 'not-found' ? (
            <section className="sec"><div className="shell"><span className="pill pill-red">404</span><h1 className="t-h2" style={{ marginTop: 20 }}>That page doesn’t exist.</h1><p className="t-body" style={{ marginTop: 16 }}>The link may be outdated. Browse the services or return to the homepage.</p><div style={{ display: 'flex', gap: 16, marginTop: 24 }}><button type="button" className="btn-small btn-small--dark" onClick={() => navigateToHome('#home')}>Go home</button><button type="button" className="btn-small btn-small--red" onClick={navigateToServices}>View services</button></div></div></section>
          ) : (
            <>
              <Hero currency={currency} onNavigate={goSection} />
              <Work />
              <Offers currency={currency} onStart={(offer) => { const map = OFFER_TO_BUILD[offer.id]; startProject(map?.[0] ?? 'website', map?.[1]); }} />
              <AiStudio currency={currency} onStart={(tier) => startProject('ai', tier)} onNavigateServices={navigateToServices} />
              <Approach onContact={() => toContact()} />
              <About />
              <Stack />
              <Pricing currency={currency} onCurrencyChange={setCurrency} onEstimate={() => startProject()} onStart={startProject} />
              <Faq />
              <CtaBand />
              <Contact onOpenLegal={setLegal} initialBrief={briefPayload} onClearBrief={() => setBriefPayload(null)} onOpenCalculator={() => startProject()} />
            </>
          )}
        </main>

        <Footer onOpenLegal={setLegal} onNavigateServices={navigateToServices} onNavigateHome={navigateToHome} onNavigateBuilder={() => navigateToBuilder()} />

        <Suspense fallback={null}>
          {legal && <Legal doc={legal} onClose={closeLegal} />}
        </Suspense>
      </div>
    </>
  );
}
