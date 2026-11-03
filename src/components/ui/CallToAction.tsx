import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';

// Prefilled so the client answers three prompts instead of staring at a blank chat.
const WA = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  `Hi Rymthos Dev,

Here's my vision. I'd love your help making it real:

WHAT I WANT TO BUILD:
…

WHO IT'S FOR:
…

WHAT SUCCESS LOOKS LIKE:
…

Whenever you're ready to talk.`
)}`;

export default function CallToAction() {
  const goContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative w-full max-w-full overflow-hidden bg-ink text-paper">
      {/* diagonal accent stripes */}
      <div
        className="absolute -top-24 -right-24 h-[420px] w-[420px] rotate-12 opacity-[0.07]"
        style={{
          background: 'repeating-linear-gradient(-45deg, #ff4d1c 0 18px, transparent 18px 44px)',
        }}
      />
      <div className="absolute -bottom-32 -left-20 h-[360px] w-[360px] rounded-full bg-lime/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 py-24 lg:px-10 lg:py-32">
        <div className="t-label mb-8 flex items-center gap-2.5 text-lime">
          <Sparkles className="h-4 w-4" />
          No package is the final answer
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <h2 className="t-display text-4xl leading-[0.92] sm:text-6xl md:text-7xl lg:col-span-8 lg:text-[7rem]">
            Tell us your vision.
            <br />
            <span className="text-lime">Watch it get real.</span>
          </h2>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-paper/60">
              Packages are starting points, not cages. Describe what you're imagining, even roughly,
              and we'll shape the scope, timeline, and price around it.
            </p>
            <button
              onClick={goContact}
              className="group flex w-full items-center justify-center gap-3 bg-paper py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-lime"
            >
              Tell us your vision
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 border-2 border-paper/30 py-3.5 text-sm font-semibold tracking-wide transition-colors hover:border-lime hover:text-lime"
            >
              <MessageCircle className="h-4 w-4" />
              Or just message us now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FloatingTalk() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discuss your project on WhatsApp"
          className="group hard-shadow-sm fixed bottom-6 left-6 z-[60] hidden items-center gap-0 overflow-hidden border-2 border-ink bg-[#25D366] text-paper transition-colors hover:bg-ink md:flex"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">
            <MessageCircle className="h-5 w-5 text-paper transition-colors group-hover:text-[#25D366]" />
          </span>
          <span className="max-w-0 overflow-hidden text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-300 group-hover:max-w-[160px]">
            Discuss your vision
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// Mobile-only sticky conversion bar — the two actions that matter, always in thumb reach.
export function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[55] grid grid-cols-2 border-t-2 border-ink bg-paper md:hidden">
      <button
        onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="bg-ink py-4 text-sm font-bold tracking-wide text-paper transition-colors active:bg-verm"
      >
        Get a free quote
      </button>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] py-4 text-center text-sm font-bold text-paper active:opacity-80"
      >
        WhatsApp us
      </a>
    </div>
  );
}
