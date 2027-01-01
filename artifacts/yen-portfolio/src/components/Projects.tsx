import {
  ArrowUpRight,
  ChevronDown,
  MessageSquare,
  Layers,
  FolderGit2,
} from 'lucide-react';
import { docs, github, havoc, repositories, setupSteps } from '../data';
import { Gallery } from './Gallery';
import { Benchmark } from './Benchmark';

function Resource({ href, children }: { href: string; children: string }) {
  return (
    <a href={href}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

function Monolith() {
  return (
    <article className="feature">
      <div className="copy">
        <h3>
          <img src="/monolith/mark.svg" alt="" width="42" height="42" />
          Monolith
        </h3>
        <div className="meta">
          Luau <span>·</span> Roblox <span>·</span> In development
        </div>
        <p>
          I’m building a UI library for Roblox with reusable controls, themes
          and configuration profiles. As a window shrinks, its navigation adapts
          to keep tabs in reach.
        </p>
        <details>
          <summary>
            Engineering notes <ChevronDown size={16} />
          </summary>
          <p>
            Each window owns a cleanup scope. Destroying it disconnects
            listeners and tears down child controls in reverse order.
          </p>
          <p>
            In the offline Windows emulator, eight navigation tiles went from
            107 GUI descendants to 32. The tradeoff was startup work. Median
            process time for the window and menu test rose from 64 to 89 ms
            across 16 runs per revision.
          </p>
          <p>
            These timings include startup and teardown. Device testing is
            incomplete and the 0.1.0-dev API may change.
          </p>
          <Resource href={github + '/monolith/blob/main/docs/benchmarks.md'}>
            Offline measurements
          </Resource>
        </details>
        <div className="resources">
          <Resource href={docs}>Docs</Resource>
          <Resource href={docs + 'gallery/'}>Gallery</Resource>
          <Resource href={github + '/monolith'}>Source</Resource>
        </div>
      </div>
      <Gallery />
    </article>
  );
}

function SwiftCache() {
  return (
    <article className="feature swift">
      <div className="copy">
        <h3>
          <span className="layers">
            <Layers size={25} />
          </span>
          SwiftCache
        </h3>
        <div className="meta">
          Swift 6 <span>·</span> In-memory cache
        </div>
        <p>
          An LRU cache with two APIs. The actor shares a single load when
          several tasks request the same missing key. The lock-based API uses
          the same storage design for synchronous code.
        </p>
        <details>
          <summary>
            Engineering notes <ChevronDown size={16} />
          </summary>
          <p>
            Both versions evict the least recently used entries to meet count
            and cost limits. A min-heap tracks fixed and sliding expiration
            deadlines.
          </p>
          <p>
            For shared loads, cancelling one waiter leaves the others running.
            The last cancellation requests a stop and prevents late results from
            entering the cache. Automated tests cover that race.
          </p>
          <p>
            The lock was faster on single-caller lookups. The actor won on a mix
            of 75% hits and 25% replacements across eight tasks. Concurrent
            results divide elapsed time by total operations, so they measure
            throughput. Results vary by hardware and scheduling.
          </p>
          <Resource href={github + '/swift-cache#verification-and-benchmarks'}>
            Benchmark methodology
          </Resource>
        </details>
        <div className="resources">
          <Resource href={github + '/swift-cache#usage'}>Usage guide</Resource>
          <Resource href={github + '/swift-cache'}>Source</Resource>
        </div>
      </div>
      <Benchmark />
    </article>
  );
}

function Havoc() {
  return (
    <article className="feature havoc" id="havoc" aria-labelledby="havoc-title">
      <div className="copy">
        <h3 id="havoc-title">
          <span className="layers">
            <MessageSquare size={24} />
          </span>
          Havoc
        </h3>
        <div className="meta">
          Discord bot <span>·</span>
          <Resource href={github}>By Yen</Resource>
        </div>
        <p>
          I built Havoc to help Discord moderators manage their servers. Its
          setup command checks permissions before anyone changes a role or
          configures a logging channel.
        </p>
        <div className="resources">
          <Resource href={havoc}>Website</Resource>
          <Resource href={havoc + 'docs/'}>Docs</Resource>
        </div>
      </div>
      <div className="workflow">
        <h4>Setting up moderation logs</h4>
        <ol>
          {setupSteps.map(({ command, description }) => (
            <li key={command}>
              <code>{command}</code>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="shell" id="projects" tabIndex={-1}>
      <h2>Selected projects</h2>
      <Monolith />
      <SwiftCache />
      <Havoc />
      <div className="others">
        <h3>More projects</h3>
        {repositories.map((repo) => (
          <a key={repo.slug} href={github + '/' + repo.slug}>
            <FolderGit2 size={19} />
            <strong>{repo.name}</strong>
            <span>{repo.description}</span>
            <small>{repo.language}</small>
            <ArrowUpRight size={19} />
          </a>
        ))}
      </div>
    </section>
  );
}
