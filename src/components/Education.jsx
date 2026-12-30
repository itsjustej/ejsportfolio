import React from 'react';
import { education } from '../data';

const Education = () => (
  <section aria-labelledby="education-title">
    <h2 id="education-title" className="section-title">Education</h2>
    <h3 className="mt-10 text-2xl font-bold leading-tight text-aggie">{education.school}</h3>
    <p className="mt-2 font-semibold">{education.degree}</p>
    <p>{education.gpa}</p>

    <h4 className="mt-8 font-bold">Hackathon wins</h4>
    <ul className="mt-2 space-y-1">
      {education.hackathons.map((win) => (
        <li key={win}>{win}</li>
      ))}
    </ul>

    <h4 className="mt-8 font-bold">Awards and scholarships</h4>
    <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
      {education.awards.map((award, i) => (
        <li key={award} className={i === 0 ? 'sm:col-span-2' : ''}>{award}</li>
      ))}
    </ul>

    <h4 className="mt-8 font-bold">Organizations</h4>
    <p className="mt-2 max-w-[60ch]">{education.organizations}</p>

    <h4 className="mt-8 font-bold">Coursework</h4>
    <p className="mt-2 max-w-[60ch]">{education.coursework}</p>
  </section>
);

export default Education;
