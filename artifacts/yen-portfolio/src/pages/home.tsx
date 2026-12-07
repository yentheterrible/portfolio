import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Code2, Github, Layers3, Mail, Menu, X, Shield, Terminal, Workflow } from 'lucide-react';
import './portfolio.css';

const github = 'https://github.com/yentheterrible';
const avatar = 'https://avatars.githubusercontent.com/u/174744863?v=4';
const docs = 'https://monolith.yentheterrible.workers.dev/docs/';
const havoc = 'https://havocbot.pages.dev';

const experience = [
  { name: 'H4xScripts', role: 'Bot development & management', size: '~253K members', description: 'Discord bot development, command systems, API integrations and server automation.' },
  { name: 'Ronix', role: 'Former administrator', size: '~800K members', description: 'Community operations, moderation infrastructure, automation tools and custom integrations.' },
  { name: 'Snowy Hub', role: 'Former developer', size: '~410K members', description: 'Custom moderation tools and community security features.' },
];

const archive = [
  { name: 'UwUMP', category: 'Discord automation', description: 'An earlier multipurpose bot with moderation, staff management and protection tools.' },
  { name: 'Luigi', category: 'Discord economy', description: 'Virtual currency, progression systems and community leaderboards.' },
  { name: 'castle.aic', category: 'Infrastructure', description: 'An earlier architecture and infrastructure project exploring deployment and scalable systems.' },
];

function External({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  return <a className={'yen-action' + (primary ? ' yen-action-primary' : '')} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

function SectionHeading({ number, title, note }: { number: string; title: string; note: string }) {
  return <div className="yen-section-heading"><div><span className="yen-kicker">{number} / {note}</span><h2>{title}</h2></div></div>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const links = [{ href: '#work', label: 'Work' }, { href: '#experience', label: 'Experience' }, { href: '#about', label: 'About' }, { href: '#contact', label: 'Contact' }];
  async function copyDiscord() {
    try { await navigator.clipboard.writeText('yentheterrible_'); setCopyStatus('Copied'); }
    catch { setCopyStatus('Discord: yentheterrible_'); }
  }

  return (
    <div className="yen-site" id="top">
      <a className="yen-skip" href="#work">Skip to projects</a>
      <header className="yen-header">
        <div className="yen-shell yen-header-inner">
          <a className="yen-brand" href="#top" aria-label="yen, home" onClick={() => setMenu(false)}>
            <span className="yen-brand-mark">y.</span><span>yen<span className="yen-brand-dot">.</span></span>
          </a>
          <nav className={'yen-nav' + (menu ? ' is-open' : '')} id="portfolio-nav" aria-label="Main navigation">
            {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenu(false)}>{link.label}</a>)}
          </nav>
          <a className="yen-header-github" href={github} aria-label="GitHub profile" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
          <button type="button" className="yen-menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="portfolio-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </header>

      <main className="yen-shell">
        <section className="yen-hero" aria-labelledby="hero-title">
          <div className="yen-hero-main">
            <div className="yen-kicker yen-hero-kicker"><span className="yen-status-dot" /> Independent developer <span className="yen-kicker-divider" /> Portfolio</div>
            <h1 id="hero-title">I build software<br />that <span>feels considered.</span></h1>
            <p>I'm yen, a developer working on interface libraries, Discord automation and the systems behind them. I care about clean architecture, thoughtful design and software that works as well as it looks.</p>
            <div className="yen-actions"><a className="yen-action yen-action-primary" href="#work">Explore my work <ArrowDown size={16} aria-hidden="true" /></a><External href={github}>GitHub</External></div>
          </div>
          <aside className="yen-identity">
            <div className="yen-identity-top"><span className="yen-kicker">Developer profile</span><Code2 size={19} aria-hidden="true" /></div>
            <div className="yen-avatar-wrap">{avatarFailed ? <span className="yen-avatar-fallback">y.</span> : <img src={avatar} alt="yen's GitHub profile avatar" width={88} height={88} onError={() => setAvatarFailed(true)} />}</div>
            <h2>yen.</h2><a href={github} target="_blank" rel="noopener noreferrer">@yentheterrible <ArrowUpRight size={13} aria-hidden="true" /></a>
            <div className="yen-identity-bottom"><span>Currently building</span><strong>Monolith &amp; Havoc</strong></div>
          </aside>
        </section>

        <section className="yen-section" id="work">
          <SectionHeading number="01" title="Selected work." note="Projects" />
          <div className="yen-projects">
            <article className="yen-project yen-monolith">
              <div className="yen-project-art">
                <div className="yen-art-label"><span>MONOLITH / INTERFACE LIBRARY</span><span>01</span></div>
                {!imageFailed ? <img src="https://monolith.yentheterrible.workers.dev/assets/foundation.webp" alt="Monolith's graphite interface and settings panel" loading="lazy" decoding="async" onError={() => setImageFailed(true)} /> : <div className="yen-monolith-fallback"><Layers3 size={46} aria-hidden="true" /><strong>Monolith</strong><span>Interface framework for Luau</span></div>}
              </div>
              <div className="yen-project-body">
                <div className="yen-project-meta"><span className="yen-kicker">Luau / Interface framework</span><span className="yen-state"><span /> In development</span></div>
                <h3>Monolith</h3>
                <p>A standalone UI framework combining responsive windows, reusable controls, configurable materials and application-level utilities. Inspired by desktop software rather than conventional game menus.</p>
                <div className="yen-project-facts"><div><strong>24</strong><span>Component constructors</span></div><div><strong>10.8K+</strong><span>Icon mappings</span></div><div><strong>5</strong><span>Theme presets</span></div></div>
                <div className="yen-actions"><External href={docs} primary>Documentation</External><External href={github + '/monolith'}>Source</External></div>
              </div>
            </article>
            <article className="yen-project yen-havoc">
              <div className="yen-havoc-art">
                <div className="yen-art-label"><span>HAVOC / DISCORD AUTOMATION</span><span>02</span></div>
                <div className="yen-havoc-symbol"><Shield size={42} strokeWidth={1.3} aria-hidden="true" /><span>havoc<span>.</span></span></div>
                <div className="yen-module-grid">{['Moderation', 'Automod', 'Server protection', 'Music', 'Logging', 'Support tickets'].map((module, i) => <div key={module}><span>{String(i + 1).padStart(2, '0')}</span>{module}</div>)}</div>
                <div className="yen-art-caption">Feature overview / documented modules</div>
              </div>
              <div className="yen-project-body">
                <div className="yen-project-meta"><span className="yen-kicker">Discord / Automation</span><span className="yen-state"><span /> Latest bot</span></div>
                <h3>Havoc</h3>
                <p>My current multipurpose Discord bot, bringing community management, moderation, automation and everyday utilities together. Its documentation covers setup, permissions, commands and individual modules.</p>
                <div className="yen-tags"><span>Moderation</span><span>Security</span><span>Community tools</span></div>
                <div className="yen-actions"><External href={havoc} primary>Visit website</External><External href={havoc + '/docs'}>Documentation</External></div>
              </div>
            </article>
          </div>
          <details className="yen-archive"><summary><span><strong>Project archive</strong><small>Earlier work and experiments</small></span><span className="yen-archive-count">03 <span className="yen-plus">+</span></span></summary><div className="yen-archive-grid">{archive.map(project => <article key={project.name}><span className="yen-kicker">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p></article>)}</div></details>
        </section>

        <section className="yen-section" id="experience">
          <SectionHeading number="02" title="Experience." note="Community & engineering" />
          <p className="yen-section-intro">Development and operations work across established Discord communities.</p>
          <div className="yen-experience">{experience.map(item => <article key={item.name}><div className="yen-experience-name"><span className="yen-experience-dot" /><div><h3>{item.name}</h3><span>{item.role}</span></div></div><p>{item.description}</p><span className="yen-members">{item.size}</span></article>)}</div>
          <p className="yen-footnote">Community sizes are approximate historical membership figures, not measured users of my software.</p>
        </section>

        <section className="yen-section" id="about">
          <SectionHeading number="03" title="How I work." note="About & capabilities" />
          <div className="yen-about-grid">
            <article className="yen-about-copy"><span className="yen-kicker">My approach</span><h3>Good software starts with a solid foundation.</h3><p>I enjoy building reusable systems, improving developer experience and refining interfaces until the details make sense. I value maintainability, performance and testing over unnecessary complexity.</p><External href={github}>Explore repositories</External></article>
            <div className="yen-capabilities">
              <article><Terminal size={21} aria-hidden="true" /><div><h3>Languages</h3><p>Python, TypeScript, JavaScript, Lua / Luau, C#, Rust, HTML &amp; CSS</p></div></article>
              <article><Workflow size={21} aria-hidden="true" /><div><h3>Systems &amp; automation</h3><p>APIs, backend services, Discord bots, command systems and integrations.</p></div></article>
              <article><Layers3 size={21} aria-hidden="true" /><div><h3>Interface engineering</h3><p>Component libraries, responsive layouts, design systems and documentation.</p></div></article>
            </div>
          </div>
        </section>

        <section className="yen-section yen-contact" id="contact">
          <div><span className="yen-kicker">04 / Contact</span><h2>Have something<br />worth building?</h2><p>For project ideas, collaboration or technical discussions, reach out through the links below.</p></div>
          <div className="yen-contact-actions"><External href={github} primary>GitHub profile</External><a className="yen-action" href="mailto:yenthet3rrible@gmail.com"><Mail size={16} aria-hidden="true" /> Email <ArrowUpRight size={15} aria-hidden="true" /></a><button type="button" className="yen-action" onClick={copyDiscord}>Copy Discord username <span aria-hidden="true">↗</span></button><span className="yen-copy-status" role="status">{copyStatus}</span></div>
        </section>
      </main>
      <footer className="yen-shell yen-footer"><span>yen. <span className="yen-footer-muted">/ Independent developer</span></span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
