import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import { Tile } from '../ui/Doodle';
import BrandLogo from '../ui/BrandLogo';
import { STACK_GROUPS } from '../../data/stack';

/**
 * STACK — what we work with, grouped the way clients think.
 * Real brand glyphs earn instant recognition; group labels carry the promise.
 */
export default function Stack() {
  return (
    <section id="stack" className="sec stack-section">
      <div className="shell">
        <SectionHead index="06" label="The stack" aside="Battle-tested. Never experimental." />
        <SectionTitle
          className="section-intro"
          lead="The right tool for your project."
          accent="Not the trendy one."
          lede="Every product is built on proven, production-grade technology — chosen for your use case, owned by you."
        />

        <div className="stack-grid" data-reveal>
          {STACK_GROUPS.map((group) => (
            <article key={group.id} className={`stack-card tone-${group.tone}`}>
              <header>
                <Tile name={group.icon} tone={group.tone} size={40} />
                <div>
                  <h3>{group.label}</h3>
                  <p>{group.line}</p>
                </div>
              </header>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <BrandLogo name={item} size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
