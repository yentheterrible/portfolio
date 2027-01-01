import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { percentages, workloads } from '../benchmarks';

export function Benchmark() {
  const [index, setIndex] = useState(4);
  const workload = workloads[index];
  const widths = percentages(workload);
  return (
    <figure className="benchmark">
      <figcaption>SwiftCache benchmarks</figcaption>
      <div className="picker">
        <select
          aria-label="Benchmark workload"
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
        >
          {workloads.map(({ name }, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        <ChevronDown size={17} className="pointer-events-none" />
      </div>
      <div className="readings" aria-live="polite" aria-atomic="true">
        {[workload.actor, workload.locked].map((value, i) => (
          <div key={i}>
            <div className="flex justify-between gap-2">
              <span>{i === 0 ? 'Actor' : 'LockedCache'}</span>
              <strong>
                {value === null
                  ? 'No result'
                  : value.toLocaleString('en-US') + ' ns/op'}
              </strong>
            </div>
            <div className="track">
              <div style={{ width: (widths[i] ?? 0) + '%' }} />
            </div>
          </div>
        ))}
      </div>
      <p>
        Lower is faster. Median of five release runs, 100,000 operations each.
        Swift 6.0.3 on Debian 13, x86-64.
      </p>
    </figure>
  );
}
