import { PROJECTS } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  const { strings, t } = useLanguage();

  return (
    <section id="projects" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <SectionHeading
        eyebrow={t('projects.eyebrow')}
        title={t('projects.title')}
        description={t('projects.description')}
      />

      <div className="grid gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={{ ...project, ...strings.projects.items[project.id] }} />
        ))}
      </div>
    </section>
  );
}
