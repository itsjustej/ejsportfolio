import React from 'react';
import { parserDemo } from '../data';

// A worked example from the project, with its test results
const ParserDemo = () => (
  <div className="rounded-lg bg-ink p-6 text-white md:p-8">
    <p className="text-xl font-semibold leading-snug md:text-2xl">“{parserDemo.sentence}”</p>
    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-5">
      {parserDemo.record.map(([field, value]) => (
        <div key={field}>
          <dt className="text-sm text-white/75">{field}</dt>
          <dd className="font-bold text-gold">{value}</dd>
        </div>
      ))}
    </dl>
    <p className="mt-8 font-semibold">Plays with every field correct</p>
    <dl className="mt-3 space-y-3">
      {parserDemo.results.map((r) => (
        <div key={r.name} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5">
          <dt>{r.name}</dt>
          <dd className="font-bold tabular-nums">{r.score}%</dd>
          <div className="col-span-2 h-2.5 bg-white/15" aria-hidden="true">
            <div className={`h-full ${r.best ? 'bg-gold' : 'bg-white/60'}`} style={{ width: `${r.score}%` }} />
          </div>
        </div>
      ))}
    </dl>
  </div>
);

export default ParserDemo;
