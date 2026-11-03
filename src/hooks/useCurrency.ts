import { useEffect, useState } from 'react';
import { checkRemoteIsBangladesh, detectIsBangladesh } from '../lib/geo';
import type { Currency } from '../types';

export function useCurrency() {
  // Render USD on the server and during hydration so the markup is deterministic.
  // The visitor's saved/locale preference is applied after mount.
  const [currency, setCurrencyState] = useState<Currency>('USD');

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem('rymthos_currency', c);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    let active = true;

    try {
      const saved = localStorage.getItem('rymthos_currency');
      if (saved === 'USD' || saved === 'BDT') {
        setCurrencyState(saved);
        return;
      }
    } catch {
      // ignore
    }

    if (detectIsBangladesh()) {
      setCurrencyState('BDT');
      return;
    }

    checkRemoteIsBangladesh().then((isBD) => {
      if (active && isBD) {
        setCurrencyState('BDT');
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return { currency, setCurrency };
}
