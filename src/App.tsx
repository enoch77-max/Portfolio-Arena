import { lazy, Suspense, useEffect, useState } from 'react';
import { Navbar, Footer } from './components/layout';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Offers from './components/sections/Offers';
import AiStudio from './components/sections/AiStudio';
import Approach from './components/sections/Approach';
import About from './components/sections/About';
import Estimator from './components/sections/Estimator';
import Faq from './components/sections/Faq';
import Pricing from './components/sections/Pricing';
import CtaBand from './components/sections/CtaBand';
import Contact from './components/sections/Contact';
import ServicesPage from './components/views/ServicesPage';
import Seo from './components/seo/Seo';
import MotionLayer from './components/fx/MotionLayer';
import { useCurrency, useRoute } from './hooks';
import type { LegalDoc } from './types';
import type { FormBriefPayload } from './utils/calculatorBrief';

const Calculator = lazy(() => import('./components/modals/Calculator'));
const Legal = lazy(() => import('./components/modals/Legal'));

export default function App() {
  const { currency, setCurrency } = useCurrency();
  const { view, navigateToServices, navigateToHome } = useRoute();
  const [calc, setCalc] = useState(false);
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [briefPayload, setBriefPayload] = useState<FormBriefPayload | null>(null);

  useEffect(() => {
    document.body.style.overflow = calc || legal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [calc, legal]);

  const toContact = (payload?: FormBriefPayload | string) => {
    setCalc(false);
    setLegal(null);
    if (typeof payload === 'string') setBriefPayload({ type: 'Website', budget: '$200–$500', message: payload });
    else if (payload) setBriefPayload(payload);
    navigateToHome('#contact');
    window.setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  const goSection = (anchor: string) => {
    if (view === 'services') navigateToHome(anchor);
    else document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <MotionLayer />
      <Seo view={view} />
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-paper text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper">Skip to content</a>
        <Navbar
          currency={currency}
          onToggleCurrency={setCurrency}
          onOpenCalc={() => setCalc(true)}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          isServicesPage={view === 'services'}
        />

        <main id="main" className="pt-16 lg:pt-[72px]">
          {view === 'services' ? (
            <ServicesPage currency={currency} onBackHome={() => navigateToHome('#home')} onOpenCalc={() => setCalc(true)} onContact={toContact} />
          ) : (
            <>
              <Hero currency={currency} onNavigate={goSection} onOpenCalc={() => setCalc(true)} />
              <Work />
              <Offers currency={currency} onContact={toContact} />
              <AiStudio currency={currency} onContact={toContact} onNavigateServices={navigateToServices} />
              <Approach onContact={() => toContact()} />
              <About />
              <Pricing currency={currency} onCurrencyChange={setCurrency} onEstimate={() => setCalc(true)} onContact={toContact} />
              <Estimator currency={currency} onContact={toContact} onOpenServices={navigateToServices} />
              <Faq />
              <CtaBand />
              <Contact onOpenLegal={setLegal} initialBrief={briefPayload} onClearBrief={() => setBriefPayload(null)} onOpenCalculator={() => setCalc(true)} />
            </>
          )}
        </main>

        <Footer onOpenLegal={setLegal} onNavigateServices={navigateToServices} onNavigateHome={navigateToHome} />

        <Suspense fallback={null}>
          {calc && <Calculator currency={currency} onClose={() => setCalc(false)} onContact={toContact} />}
          {legal && <Legal doc={legal} onClose={() => setLegal(null)} />}
        </Suspense>
      </div>
    </>
  );
}
