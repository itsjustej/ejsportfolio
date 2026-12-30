import React from 'react';
import { skills } from '../data';

const Skills = () => (
  <section aria-labelledby="skills-title">
    <h2 id="skills-title" className="section-title">Skills</h2>
    <dl className="mt-10 space-y-7">
      {skills.map((group) => (
        <div key={group.name}>
          <dt className="font-bold text-aggie">{group.name}</dt>
          <dd className="mt-1 max-w-[46ch] text-xl leading-snug">{group.items}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
