import { useEffect } from 'react';

/**
 * Overlays used to write `document.body.style.overflow` independently and
 * clear it on close. Opening the calculator from the mobile menu then raced:
 * the menu's cleanup unlocked the page while the dialog was still open.
 *
 * A shared count means the page unlocks only when the last overlay closes.
 * MotionLayer still reads `body.style.overflow === 'hidden'` to pause Lenis.
 */
let locks = 0;

export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) document.body.style.overflow = '';
    };
  }, [active]);
}
