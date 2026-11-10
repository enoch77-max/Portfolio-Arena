import { BRANDS } from '../../assets/brands';

/**
 * Real brand logos, self-hosted. Every icon renders the official glyph path in
 * its official colour — credibility comes from clients recognising the tools.
 * OpenAI's mark was removed from public icon sets, so it gets a custom mono mark.
 */
export default function BrandLogo({ name, size = 18 }: { name: string; size?: number }) {
  if (name === 'OpenAI') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden className="brand-logo is-mono">
        <path d="M12 3.2a8.8 8.8 0 1 0 8.8 8.8" strokeLinecap="round" />
        <path d="M12 3.2c4.87 0 8.8 3.93 8.8 8.8 0 2.2-.8 4.2-2.2 5.7M12 7.8a4.2 4.2 0 1 1-4.2 4.2" strokeLinecap="round" />
      </svg>
    );
  }
  const brand = BRANDS[name];
  if (!brand) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={name} className="brand-logo">
      <path fill={brand.hex} d={brand.path} />
    </svg>
  );
}
