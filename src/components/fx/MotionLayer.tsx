import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/**
 * Quiet, purpose-led motion: section entrances, progress, hero parallax,
 * and a small amount of card tilt. Native cursors stay native for clarity.
 */
export default function MotionLayer() {
  const { pathname } = useLocation();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const items = Array.from(main.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    const arm = () => {
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96 && r.bottom > 0) el.classList.add('is-in');
        else io.observe(el);
      });
      root.classList.add('reveal-ready');
    };
    const frame = requestAnimationFrame(arm);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [pathname]);

  /* Inertial smooth scrolling. Touch keeps native momentum (already smooth). */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
      gestureOrientation: 'vertical',
      prevent: (node) => !!node.closest?.('[role="dialog"], [data-lenis-prevent]'),
    });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Route every existing scrollIntoView() call through Lenis, offset for the fixed header.
    const native = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (this: Element, arg?: boolean | ScrollIntoViewOptions) {
      if (this.closest('[role="dialog"]')) return native.call(this, arg as ScrollIntoViewOptions);
      const nav = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 72;
      // Lenis already honours CSS scroll-margin/padding; subtract them so the
      // target lands exactly 12px under the fixed header.
      const extra =
        (parseFloat(getComputedStyle(this).scrollMarginTop) || 0) +
        (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
      lenis.scrollTo(this as HTMLElement, { offset: extra - (nav + 12), duration: 1.1, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
    };

    // Pause page scrolling under full-screen overlays (menu, calculator, legal).
    const watch = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    watch.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect();
      Element.prototype.scrollIntoView = native;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    let raf = 0;
    let scrollDirty = true;
    let pointerDirty = false;
    let mx = 0;
    let my = 0;
    let spot: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const draw = () => {
      raf = 0;
      if (scrollDirty) {
        scrollDirty = false;
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
        root.style.setProperty('--hero-p', String(Math.min(1, scrollY / innerHeight).toFixed(3)));
      }
      if (pointerDirty && !reduce) {
        pointerDirty = false;
        root.style.setProperty('--mx', ((mx / innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty('--my', ((my / innerHeight) * 2 - 1).toFixed(3));
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty('--gx', `${(((mx - r.left) / Math.max(1, r.width)) * 100).toFixed(1)}%`);
          spot.style.setProperty('--gy', `${(((my - r.top) / Math.max(1, r.height)) * 100).toFixed(1)}%`);
        }
        if (tilt && fine) {
          const r = tilt.getBoundingClientRect();
          tilt.style.setProperty('--ry', `${(((mx - r.left) / r.width - 0.5) * 5).toFixed(2)}deg`);
          tilt.style.setProperty('--rx', `${(-((my - r.top) / r.height - 0.5) * 4).toFixed(2)}deg`);
        }
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const onScroll = () => { scrollDirty = true; schedule(); };
    const release = () => {
      if (tilt) {
        tilt.style.setProperty('--rx', '0deg');
        tilt.style.setProperty('--ry', '0deg');
      }
      tilt = null;
      spot = null;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      pointerDirty = true;
      const target = e.target as Element | null;
      spot = target?.closest('.offer-card.is-active, [data-spot]') as HTMLElement | null;
      const nextTilt = target?.closest('[data-tilt]') as HTMLElement | null;
      if (nextTilt !== tilt) {
        if (tilt) {
          tilt.style.setProperty('--rx', '0deg');
          tilt.style.setProperty('--ry', '0deg');
        }
        tilt = nextTilt;
      }
      schedule();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('mouseleave', release);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('mouseleave', release);
    };
  }, []);

  return <div className="scroll-bar" aria-hidden><div ref={barRef} className="scroll-bar__fill" /></div>;
}
