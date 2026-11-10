import { Link } from 'react-router-dom';
import { useState } from 'react';
import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import salahPreview from '../../assets/salah-companion-preview.webp';
import { Tile, type DoodleName, type Tone } from '../ui/Doodle';

const Arrow = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 12L12 4M12 4H5.5M12 4v6.5" /></svg>;

type Fact = [string, DoodleName, Tone];

const PROJECTS: {
  n: string; title: string; type: string; status: string; summary: string; facts: Fact[]; stack: string;
  href: string; action: string; secondary?: string; caseStudy: string; visual: 'toolcrate' | 'salah';
}[] = [
  {
    n: '01',
    title: '100ToolCrate',
    type: 'Web platform',
    status: 'Live',
    summary: '100+ free browser tools. No signup, nothing uploaded.',
    facts: [['100+ tools', 'layers', 'blue'], ['In-browser', 'bolt', 'yellow'], ['Private', 'lock', 'mint']],
    stack: 'React · TypeScript · Tailwind',
    href: 'https://100toolcrate.com',
    action: 'Open live site',
    caseStudy: '/work/100toolcrate',
    visual: 'toolcrate',
  },
  {
    n: '02',
    title: 'Salah Companion',
    type: 'Flutter app',
    status: 'Published',
    summary: 'Prayer times that work offline. No ads, no trackers.',
    facts: [['Offline', 'phone', 'coral'], ['Play Store', 'flag', 'mint'], ['Public source', 'code', 'lilac']],
    stack: 'Flutter · Dart · SQLite',
    href: 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion',
    action: 'Google Play',
    secondary: 'https://github.com/enoch77-max/Salah_Companion',
    caseStudy: '/work/salah-companion',
    visual: 'salah',
  },
];

export default function Work() {
  return (
    <section id="work" className="sec">
      <div className="shell">
        <SectionHead index="01" label="Selected work" aside="Live. Inspectable." />
        <SectionTitle
          className="section-intro"
          lead="Real products."
          accent="Open and inspect."
          lede="Two live products — a web platform and a published Android app — you can open and judge yourself."
        />

        <div className="project-list">
          {PROJECTS.map((project) => (
            <article className="project-row" key={project.title} data-reveal>
              <div className="project-visual">
                <div className="project-visual__meta"><span>{project.type}</span><span className="live-label"><i />{project.status}</span></div>
                {project.visual === 'toolcrate' ? <ToolCratePreview /> : (
                  <div className="salah-shot"><img src={salahPreview} alt="Salah Companion listing on Google Play" width={800} height={823} loading="lazy" decoding="async" /></div>
                )}
              </div>

              <div className="project-copy">
                <span className="project-number">PROJECT {project.n}</span>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="fact-chips" aria-label="Project facts">
                  {project.facts.map(([fact, icon, tone]) => <li className="dchip" key={fact}><Tile name={icon} tone={tone} size={22} /><span>{fact}</span></li>)}
                </ul>
                <p className="project-stack">{project.stack}</p>
                <div className="project-actions">
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-small btn-small--dark">{project.action}<Arrow /></a>
                  <Link to={project.caseStudy} className="text-link">Case study <Arrow /></Link>
                  {project.secondary && <a href={project.secondary} target="_blank" rel="noopener noreferrer" className="text-link">Source <Arrow /></a>}
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const TOOL_TABS = [
  { name: 'JSON', title: 'JSON Formatter', input: '{"tools":100,"signup":false}', output: '{\n  "tools": 100,\n  "signup": false\n}' },
  { name: 'Color', title: 'Color Converter', input: '#e33225', output: 'rgb(227, 50, 37)\nhsl(5, 76%, 49%)' },
  { name: 'Meta', title: 'Meta Tag Builder', input: 'A faster way to work', output: 'title: 24 characters\ndescription: Ready\nstatus: Valid' },
];

function ToolCratePreview() {
  const [active, setActive] = useState(0);
  const tool = TOOL_TABS[active];
  return (
    <div className="tool-window">
      <div className="window-chrome"><span /><span /><span /><p>100toolcrate.com</p></div>
      <div className="tool-window__body">
        <div className="tool-window__heading"><strong>100ToolCrate</strong><span>100+ free utilities</span></div>
        <div className="tool-tabs" role="tablist" aria-label="Preview tools">
          {TOOL_TABS.map((item, i) => <button type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)} key={item.name}>{item.name}</button>)}
        </div>
        <div className="tool-demo" aria-live="polite">
          <div><span>INPUT</span><code>{tool.input}</code></div>
          <div className="tool-demo__output"><span>OUTPUT · {tool.title}</span><pre>{tool.output}</pre></div>
        </div>
        <p className="preview-note">Interface preview</p>
      </div>
    </div>
  );
}
