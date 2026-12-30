import React from 'react';
import { experience, earlier } from '../data';

const Experience = () => (
  <section id="experience" className="wrap py-20 md:py-28">
    <h2 className="section-title">Experience</h2>

    <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">
      {experience.map((job) => (
        <article key={job.company} className="grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <div>
            <h3 className="text-2xl font-bold leading-tight text-aggie md:text-3xl">{job.company}</h3>
            <p className="mt-2 font-semibold leading-snug">{job.title}</p>
            <p className="mt-1 text-muted">{job.period}</p>
          </div>
          <ul className="max-w-[68ch] list-disc space-y-3 pl-5 marker:text-gold">
            {job.points.map((point) => (
              <li key={point} className="pl-1">{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>

    <h3 className="mt-20 text-2xl font-bold">Before that</h3>
    <div className="mt-6 space-y-10">
      {earlier.map((job) => (
        <article key={job.company}>
          <h4 className="font-bold text-aggie">{job.company}</h4>
          <p className="text-muted">{job.title}, {job.period}</p>
          <p className="mt-2 max-w-[60ch]">{job.text}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
