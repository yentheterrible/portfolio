import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { Header } from './components/Header';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { communities, github } from './data';

function Hero() {
  return (
    <div className="hero">
      <img
        className="ridge"
        src="/ridge-1536.webp"
        srcSet="/ridge-960.webp 960w, /ridge-1536.webp 1536w, /ridge-2172.webp 2172w"
        sizes="(max-width: 700px) 850px, 100vw"
        alt=""
        fetchPriority="high"
        width="2172"
        height="724"
      />
      <div className="shell">
        <h1>
          Hi, I’m Yen<span>.</span>
        </h1>
        <p>
          I’m an independent developer building UI libraries, automation tools,
          and concurrent systems.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View projects <ArrowDown size={18} />
          </a>
          <a
            className="button secondary"
            href={github + '?tab=repositories'}
            aria-label="GitHub repositories"
          >
            <Github size={18} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section className="shell split" id="experience" tabIndex={-1}>
      <div>
        <h2>Experience</h2>
        <p>Discord community roles</p>
      </div>
      <div>
        {communities.map(({ name, role, description }) => (
          <article key={name}>
            <h3>{name}</h3>
            <span>{role}</span>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="shell split" id="about" tabIndex={-1}>
      <h2>About me</h2>
      <div>
        <p>
          I spend most of my time on Monolith and its documentation. Building
          the examples often changes how I design the library. A settings panel
          is a good way to find out whether a control is easy to reuse or a
          theme is hard to change.
        </p>
        <p>
          I also work with Python for automation and TypeScript for the web.
          Lately I’ve been exploring concurrency in Swift, especially how to
          share work safely and measure when the extra coordination pays off.
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <About />
      </main>
      <Contact />
    </div>
  );
}
