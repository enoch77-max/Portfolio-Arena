import { useEffect } from 'react';
import { SIMPLE_ICONS_SVG } from '../../assets/brands/simpleIcons';

const SPRITE_ID = 'rymthos-brand-sprite';

/**
 * Brand-logo sprite, rendered once into the prerendered HTML.
 *
 * BrandIcon renders `<svg><use href="#b-react" /></svg>`. Inlining the symbol
 * definitions once here (instead of repeating full path data in every icon
 * instance) cuts the prerendered page weight substantially, and because it is
 * part of the SSR output the logos are visible before any JavaScript runs.
 *
 * The markup is injected via dangerouslySetInnerHTML from a build-generated
 * constant — no user input ever reaches it.
 */
export function BrandIconSprite() {
  return (
    <div
      id={SPRITE_ID}
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      dangerouslySetInnerHTML={{ __html: SIMPLE_ICONS_SVG }}
    />
  );
}

/**
 * @deprecated kept for backwards compatibility — the sprite is now rendered by
 * <BrandIconSprite /> so it is included in the prerendered HTML.
 */
export function useBrandIconSprite() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.getElementById(SPRITE_ID)) return;
    const host = document.createElement('div');
    host.id = SPRITE_ID;
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText =
      'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    host.innerHTML = SIMPLE_ICONS_SVG;
    document.body.appendChild(host);
  }, []);
}
