import React from 'react';
import { Download } from 'lucide-react';
import { links } from '../data';
import DriveField from './DriveField';

const Hero = () => (
  <section id="home" className="overflow-hidden bg-aggie text-white">
    <div className="wrap grid gap-x-10 pt-8 md:pt-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_410px]">
      <div className="lg:self-center lg:pb-12">
        <h1 className="hero-name">
          Enrique <br />
          Lockhart
        </h1>
        <p className="mt-6 max-w-[36em] text-lg md:text-xl md:leading-relaxed">
          I’m Ej, a computer science student at North Carolina A&amp;T. I’ve built software at Cisco, SAS and
          GE Vernova, and the project I’m proudest of is the stat tracker I built for A&amp;T flag football.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="btn-gold">See my projects</a>
          <a href={links.resume} download className="btn-outline">
            <Download size={18} aria-hidden="true" /> Download resume
          </a>
        </div>
      </div>

      <img
        src="/profile.webp"
        alt="Enrique Lockhart in a light blue polo"
        width="402"
        height="411"
        className="mx-auto mt-8 w-full max-w-[300px] self-end lg:mt-0 lg:max-w-none"
      />
    </div>
    <DriveField />
  </section>
);

export default Hero;
