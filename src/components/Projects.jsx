import React from 'react';
import { ExternalLink, Github, Play } from 'lucide-react';
import { projects, links } from '../data';
import ParserDemo from './ParserDemo';

const Project = ({ project, featured, flipped }) => {
  const DemoIcon = project.demo?.label === 'Watch demo' ? Play : ExternalLink;
  return (
    <article
      className={
        featured
          ? `grid items-center gap-x-12 gap-y-5 md:col-span-2 ${
              flipped
                ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:[&>*:first-child]:order-last'
                : 'lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]'
            }`
          : ''
      }
    >
      {project.visual === 'parser' ? (
        <ParserDemo />
      ) : (
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="aspect-[2/1] w-full rounded-lg border border-ink/15 bg-white object-cover object-top"
        />
      )}
      <div className={featured ? '' : 'mt-5'}>
        <h3 className={`text-2xl font-bold leading-tight ${featured ? 'md:text-3xl' : ''}`}>{project.title}</h3>
        {project.note && <p className="mt-1 font-semibold text-aggie">{project.note}</p>}
        <p className="mt-3 max-w-[60ch]">{project.text}</p>
        <p className="mt-3 text-muted">{project.tech}</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          {project.demo && (
            <a href={project.demo.href} target="_blank" rel="noopener noreferrer" className="link">
              <DemoIcon size={18} aria-hidden="true" /> {project.demo.label}
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
          <a href={project.code} target="_blank" rel="noopener noreferrer" className="link">
            <Github size={18} aria-hidden="true" /> View code
            <span className="sr-only"> for {project.title}</span>
          </a>
        </div>
      </div>
    </article>
  );
};

const Projects = () => (
  <section id="projects" className="bg-mist py-20 md:py-28">
    <div className="wrap">
      <h2 className="section-title">Projects</h2>
      <div className="mt-12 grid gap-x-12 gap-y-16 md:mt-16 md:grid-cols-2 md:gap-y-20">
        {projects.map((project, i) => (
          <Project key={project.title} project={project} featured={i < 2} flipped={i === 1} />
        ))}
      </div>
      <a href={links.github} target="_blank" rel="noopener noreferrer" className="link mt-14">
        See everything on GitHub
      </a>
    </div>
  </section>
);

export default Projects;
