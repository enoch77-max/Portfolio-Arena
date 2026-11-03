import { useEffect, useState } from 'react';
import { Navbar, Footer } from './components/layout';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Capabilities from './components/sections/Capabilities';
import Approach from './components/sections/Approach';
import About from './components/sections/About';
import Faq from './components/sections/Faq';
import Pricing from './components/sections/Pricing';
import CtaBand from './components/sections/CtaBand';
import Contact from './components/sections/Contact';
import ServicesPage from './components/views/ServicesPage';
import Seo from './components/seo/Seo';
import { Calculator, Legal } from './components/modals';
import { BrandIconSprite } from './components/ui/BrandIconSprite';
import { useCurrency, useRoute } from './hooks';
import type { LegalDoc } from './types';
import type { FormBriefPayload } from './utils/calculatorBrief';

/**
 * Page composition, in the order of the reference design:
 *   01 hero → 01 selected work → 02 capabilities (ink) → 03 approach →
 *   04 about → 05 good questions → 07 pricing → 06 next chapter (red) → contact
 */
export default function App() {
  const { currency, setCurrency } = useCurrency();
  const { view, navigateToServices, navigateToHome } = useRoute();
  const [calc, setCalc] = useState(false);
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [briefPayload, setBriefPayload] = useState<FormBriefPayload | null>(null);

  useEffect(() => {
    document.body.style.overflow = calc || legal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [calc, legal]);

  const toContact = (payload?: FormBriefPayload | string) => {
    setCalc(false);
    setLegal(null);
    if (typeof payload === 'string') {
      setBriefPayload({
        type: 'Website',
        budget: '$200–$500',
        message: payload,
      });
    } else if (payload) {
      setBriefPayload(payload);
    }
    navigateToHome('#contact');
    setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const goSection = (anchor: string) => {
    if (view === 'services') {
      navigateToHome(anchor);
      return;
    }
    document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <BrandIconSprite />
      <Seo view={view} />
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>

        <Navbar
          currency={currency}
          onToggleCurrency={setCurrency}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          isServicesPage={view === 'services'}
        />

        <main id="main">
          {view === 'services' ? (
            <div className="pt-12">
              <ServicesPage
                currency={currency}
                onBackHome={() => navigateToHome('#home')}
                onOpenCalc={() => setCalc(true)}
                onContact={toContact}
              />
            </div>
          ) : (
            <>
          <Hero currency={currency} onNavigate={goSection} />

          <Work />

          <Capabilities currency={currency} onContact={toContact} />

          <Approach onContact={toContact} />

          <About />

          <Faq />

          <Pricing
            currency={currency}
            onCurrencyChange={setCurrency}
            onEstimate={() => setCalc(true)}
          />

          <CtaBand />

          <Contact
            onOpenLegal={setLegal}
            initialBrief={briefPayload}
            onClearBrief={() => setBriefPayload(null)}
            onOpenCalculator={() => setCalc(true)}
          />
            </>
          )}
        </main>

        <Footer
          onOpenLegal={setLegal}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
        />

        {calc && (
          <Calculator
            currency={currency}
            onCurrencyChange={setCurrency}
            onClose={() => setCalc(false)}
            onContact={toContact}
          />
        )}
        {legal && <Legal doc={legal} onClose={() => setLegal(null)} />}
      </div>
    </>
  );
}
