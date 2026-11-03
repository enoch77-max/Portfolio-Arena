import { Fragment } from 'react';
import { Sparkle } from 'lucide-react';
import BrandIcon from './BrandIcon';

// Core product-building stack only — no AI tooling here.
const items = [
  'React',
  'Next.js',
  'TypeScript',
  'Flutter',
  'Node.js',
  'PostgreSQL',
  'Tailwind',
  'Firebase',
  'Stripe',
  'Docker',
  'AWS',
  'GraphQL',
  'Figma',
  'Python',
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <Fragment key={name}>
          <div className="flex items-center gap-3.5 opacity-60 transition-opacity hover:opacity-100">
            <BrandIcon name={name} size={26} color={name === 'Next.js' ? '#f4f4f0' : undefined} />
            <span className="t-display text-xl tracking-tight whitespace-nowrap text-paper lg:text-2xl">
              {name}
            </span>
          </div>
          <Sparkle
            className="mx-9 h-3.5 w-3.5 shrink-0 text-verm/70"
            fill="currentColor"
            strokeWidth={0}
            aria-hidden
          />
        </Fragment>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative w-full max-w-full overflow-hidden border-y border-ink/80 bg-ink py-6 text-paper contain-paint">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row hidden />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
