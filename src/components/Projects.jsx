import { PROJECTS } from '../data/portfolio.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <SectionHeading
        eyebrow="Portfolio"
        title="Featured Projects"
        description="A selection of recent web applications and interactive interfaces."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
