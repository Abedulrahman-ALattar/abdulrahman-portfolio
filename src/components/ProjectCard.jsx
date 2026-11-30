import { ArrowUpRight, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage.js';
import { projectAnchorId } from '../projectLinks.js';
import { focusRing, pill, smallPrimaryLink, smallSecondaryLink } from '../ui.js';
import { GithubIcon } from './BrandIcons.jsx';

export default function ProjectCard({ project }) {
  const { t } = useLanguage();

  return (
    <article
      id={projectAnchorId(project.id)}
      data-project-card=""
      tabIndex={-1}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 transition-all duration-300 hover:border-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-slate-950 target:border-cyan-500/60"
    >
      <div className="relative aspect-[2/1] overflow-hidden bg-slate-950">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} ${t('projects.screenshotAlt')}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-400">
            <ImageIcon aria-hidden="true" className="h-8 w-8 text-slate-500" />
            <span className="text-xs font-medium">{t('projects.screenshotComingSoon')}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        <div className="absolute top-4 right-4 left-4 flex flex-wrap gap-2">
          <span className={`${pill} border-slate-700 bg-slate-950/80 text-cyan-300 backdrop-blur`}>
            {project.role}
          </span>
          <span className={`${pill} border-slate-700 bg-slate-950/80 text-slate-300 backdrop-blur`}>
            {project.type}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-7">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            {project.logo && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-700/80 bg-slate-950/80 p-1">
                <img
                  src={project.logo}
                  alt={`${project.title} ${t('projects.logoAlt')}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <h3 className="text-2xl font-bold text-slate-100 transition-colors group-hover:text-cyan-400">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded ${focusRing}`}
                >
                  {project.title}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-cyan-400 rtl:rotate-180"
                  />
                </a>
              ) : (
                project.title
              )}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`${pill} border-slate-700 bg-slate-800 text-cyan-300`}
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={smallPrimaryLink}>
                <ExternalLink className="h-4 w-4" />
                {t('projects.liveDemo')}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={smallSecondaryLink}
              >
                <GithubIcon className="h-4 w-4" />
                {t('projects.gitHub')}
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="text-sm text-slate-400">{t('projects.linksComingSoon')}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
