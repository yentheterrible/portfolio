import { useState, useEffect, useRef, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Github, Mail, Menu, X, Check, Copy, FolderGit2, Layers3, Terminal, Globe, Code2, Boxes } from 'lucide-react';
import './portfolio.css';

const gh = 'https://github.com/yentheterrible';
const docs = 'https://monolith.yentheterrible.workers.dev/docs/';
const havoc = 'https://havocbot.pages.dev';
const avatar = 'https://avatars.githubusercontent.com/u/174744863?v=4';

const repos = [
  { name: 'Havoc Library', slug: 'havoc-lib', type: 'Libraries', language: 'Luau', description: 'An earlier interface and utility framework with themes, window management, search and responsive scaling.', icon: Layers3 },
  { name: 'Havoc Visual Engine', slug: 'havoc-visual-engine', type: 'Systems', language: 'Python / Luau', description: 'A Windows visualization experiment combining a local WebSocket data bridge, configurable rendering and a desktop settings interface.', icon: Boxes },
  { name: 'RL Bot', slug: 'RL-bot', type: 'Systems', language: 'Python', description: 'A Rocket League bot experiment using RLBot, ball prediction, steering controllers and state-based decision logic.', icon: Terminal },
  { name: 'Winds', slug: 'winds', type: 'Web', language: 'TypeScript', description: 'A React product website with feature showcases, community sections, pricing and FAQ pages.', icon: Globe },
  { name: 'Arsenal', slug: 'arsenal', type: 'Experiments', language: 'Luau', description: 'An earlier game-specific scripting project exploring interface integration, state management and resource cleanup.', icon: Code2 },
  { name: 'Blade Ball', slug: 'blade-ball', type: 'Experiments', language: 'Luau', description: 'A game scripting experiment involving trajectory prediction, configuration and diagnostic logging.', icon: Code2 },
  { name: 'Steal an Egg', slug: 'steal-an-egg', type: 'Experiments', language: 'Luau', description: 'A standalone game-specific scripting experiment with runtime state and launch validation.', icon: Code2 },
  { name: 'Portfolio', slug: 'portfolio', type: 'Web', language: 'TypeScript / CSS', description: 'The source of this site, built with React, Vite and a custom responsive visual system.', icon: Globe },
];

const experience = [
  { name: 'H4xScripts', role: 'Bot development & management', members: '253K', description: 'Discord bots, command systems, API integrations and community automation.' },
  { name: 'Ronix', role: 'Former administrator', members: '800K', description: 'Community operations, moderation systems and automation integrations.' },
  { name: 'Snowy Hub', role: 'Former developer', members: '410K', description: 'Moderation tools and community protection features.' },
];
const archive = [
  { name: 'UwUMP', description: 'Multipurpose Discord bot with moderation and staff management.' },
  { name: 'Luigi', description: 'Discord economy bot with virtual currency, progression and leaderboards.' },
  { name: 'castle.aic', description: 'Earlier infrastructure and deployment project.' },
];
const filters = ['All', 'Libraries', 'Systems', 'Web', 'Experiments'];

function LinkOut({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenu(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenu(false); menuRef.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 651px)');
    const resize = () => { if (desktop.matches) setMenu(false); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      desktop.removeEventListener('change', resize);
    };
  }, [menu]);
  const [filter, setFilter] = useState('All');
  const [copy, setCopy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const items = filter === 'All' ? repos : repos.filter(item => item.type === filter);
  const links = [['#work', 'Work'], ['#repositories', 'Code'], ['#experience', 'Experience'], ['#contact', 'Contact']];
  async function copyDiscord() { try { await navigator.clipboard.writeText('yentheterrible_'); setCopy(true); } catch { setCopy(false); } }

  return <div className="yp" id="top">
    <a className="yp-skip" href="#work">Skip to work</a>
    <header className="yp-header" ref={headerRef}><div className="yp-shell yp-nav-wrap">
      <a className="yp-wordmark" href="#top" onClick={() => setMenu(false)}>yen<span>.</span></a>
      <nav id="yp-nav" aria-label="Main navigation" className={menu ? 'yp-nav open' : 'yp-nav'}>{links.map(([href,label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>
      <a href={gh} className="yp-nav-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
      <button ref={menuRef} className="yp-menu" type="button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="yp-nav"><span className="yp-menu-glyph" aria-hidden="true"><Menu size={22} className="yp-menu-open" /><X size={22} className="yp-menu-close" /></span></button>
    </div></header>

    <main className="yp-shell">
      <section className="yp-hero">
        <div className="yp-profile">
          <div className="yp-avatar">{avatarFailed ? <span>y.</span> : <img src={avatar} alt="yen's GitHub avatar" width={66} height={66} onError={() => setAvatarFailed(true)} />}</div>
          <div><h2>yen.</h2><LinkOut href={gh} className="yp-handle">@yentheterrible</LinkOut></div>
          <span className="yp-availability"><i /> Independent developer</span>
        </div>
        <div className="yp-hero-content">
          <div><h1>Software with<br className="yp-desktop-break" /> <span className="yp-intent">intent.</span></h1></div>
          <div className="yp-hero-side"><p>I build interfaces, developer tools and automation systems. Currently working on Monolith, a Luau UI framework, and Havoc, a multipurpose Discord bot.</p><div className="yp-actions"><a href="#work" className="yp-button yp-primary">Selected work <ArrowDown size={16} /></a><LinkOut href={gh} className="yp-button">GitHub</LinkOut></div></div>
        </div>
        <div className="yp-hero-bottom"><span>01 / Portfolio</span><span>Designing, building, refining.</span></div>
      </section>

      <section className="yp-section" id="work">
        <div className="yp-section-head"><div><span className="yp-eyebrow">01 — Featured</span><h2>Current projects</h2></div><span className="yp-section-count">02</span></div>
        <article className="yp-feature">
          <div className="yp-feature-media yp-monolith-media">
            <span className="yp-media-label">MONOLITH <span>01 / UI FRAMEWORK</span></span>
            {failed ? <div className="yp-media-fallback"><Layers3 size={44} /><strong>Monolith</strong></div> : <img src="https://monolith.yentheterrible.workers.dev/assets/foundation.webp" alt="Monolith settings interface" onError={() => setFailed(true)} decoding="async" />}
          </div>
          <div className="yp-feature-copy"><span className="yp-eyebrow">Luau · In development</span><h3>Monolith<span>.</span></h3><p>A component-based interface framework inspired by Raycast and macOS. Built around responsive windows, configurable materials, reusable controls and application-level utilities.</p>
            <div className="yp-facts"><div><b>24</b><small>Components</small></div><div><b>10.8K+</b><small>Icon mappings</small></div><div><b>5</b><small>Theme presets</small></div></div>
            <div className="yp-actions"><LinkOut href={docs} className="yp-button yp-primary">Documentation</LinkOut><LinkOut href={gh + '/monolith'} className="yp-button">Source</LinkOut></div>
          </div>
        </article>
        <article className="yp-feature yp-feature-reverse">
          <div className="yp-feature-media yp-havoc-media">
            <span className="yp-media-label">HAVOC <span>02 / DISCORD BOT</span></span>
            <div className="yp-havoc-visual"><img src={import.meta.env.BASE_URL + 'havoc-avatar.jpg'} width={112} height={112} alt="Havoc bot avatar" loading="lazy" /><div><strong>havoc.</strong><span>Community automation</span></div></div>
            <div className="yp-havoc-modules">{['Moderation', 'Automod', 'Protection', 'Logging', 'Music', 'Tickets'].map(m => <span key={m}>{m}</span>)}</div>
          </div>
          <div className="yp-feature-copy"><span className="yp-eyebrow">Discord · Current project</span><h3>Havoc<span>.</span></h3><p>My latest Discord bot, designed for community management and everyday server operations. Moderation, automated protection, logging, music and support tools in one project.</p><p className="yp-secondary-copy">The website includes setup guides, permission references and module documentation.</p><div className="yp-actions"><LinkOut href={havoc} className="yp-button yp-primary">Visit website</LinkOut><LinkOut href={havoc + '/docs'} className="yp-button">Documentation</LinkOut></div></div>
        </article>
      </section>

      <section className="yp-section" id="repositories">
        <div className="yp-section-head"><div><span className="yp-eyebrow">02 — Public code</span><h2>Beyond the featured work.</h2></div><LinkOut href={gh + '?tab=repositories'} className="yp-inline">All repositories</LinkOut></div>
        <p className="yp-section-intro">Libraries, web projects, systems and smaller experiments from my GitHub.</p>
        <div className="yp-filters" aria-label="Filter repositories">{filters.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <div className="yp-repo-grid">{items.map(item => { const Icon = item.icon; return <article key={item.slug} className="yp-repo"><div className="yp-repo-top"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /><LinkOut href={gh + '/' + item.slug} className="yp-repo-link"><span className="yp-sr">View {item.name} on GitHub</span></LinkOut></div><h3><a href={gh + '/' + item.slug} target="_blank" rel="noopener noreferrer">{item.name}</a></h3><p>{item.description}</p><div className="yp-repo-meta"><span><i className={item.language.includes('Python') ? 'python' : item.language.includes('TypeScript') ? 'ts' : 'lua'} />{item.language}</span><span>{item.type}</span></div></article>; })}</div>
        <details className="yp-archive"><summary><span><FolderGit2 size={18} /> Earlier projects <small>03</small></span><span className="yp-plus">+</span></summary><div>{archive.map(a => <article key={a.name}><h3>{a.name}</h3><p>{a.description}</p></article>)}</div></details>
      </section>

      <section className="yp-section" id="experience">
        <div className="yp-section-head"><div><span className="yp-eyebrow">03 — Background</span><h2>Experience</h2></div></div>
        <div className="yp-experience">{experience.map(e => <article key={e.name}><div><h3>{e.name}</h3><span>{e.role}</span></div><p>{e.description}</p><div className="yp-member"><b>~{e.members}</b><small>Members</small></div></article>)}</div>
        <p className="yp-note">Approximate historical community membership, not software user counts.</p>
      </section>

      <section className="yp-section yp-about" id="about"><div><span className="yp-eyebrow">04 — Approach</span><h2>Details matter.</h2><p>My focus is on maintainable code, useful abstractions and interfaces that feel consistent. I like building systems that can grow without becoming harder to work with.</p></div><div className="yp-stack"><span className="yp-eyebrow">Technical interests</span><div>{['Python', 'TypeScript / JavaScript', 'Lua / Luau', 'C#', 'Rust', 'HTML / CSS', 'APIs & backend', 'UI engineering', 'Discord automation'].map(s => <span key={s}>{s}</span>)}</div></div></section>

      <section className="yp-section yp-contact" id="contact"><div><span className="yp-eyebrow">05 — Contact</span><h2>Let's build something.</h2><p>Project ideas, technical discussions and collaborations.</p></div><div className="yp-contact-links"><LinkOut href={gh} className="yp-contact-link"><Github size={18} /> GitHub</LinkOut><a href="mailto:yenthet3rrible@gmail.com" className="yp-contact-link"><Mail size={18} /> Email <ArrowUpRight size={15} /></a><button type="button" className="yp-contact-link" onClick={copyDiscord}>{copy ? <Check size={18} /> : <Copy size={18} />}<span>{copy ? 'Copied' : 'yentheterrible_'}</span><small>Discord</small></button><span className="yp-sr" role="status">{copy ? 'Discord username copied' : ''}</span></div></section>
    </main>
    <footer className="yp-shell yp-footer"><span>yen. <span>Independent developer</span></span><a href="#top">Back to top ↑</a></footer>
  </div>;
}
