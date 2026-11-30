import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  LayoutDashboard,
  Mail,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { CONTACT, PROFILE, PROJECTS } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { projectAnchorId, projectHash } from '../projectLinks.js';
import { focusRing, primaryButton, secondaryButton } from '../ui.js';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';

const ORBIT_PROJECT_IDS = [...new Set(['masahati', 'flavordash'])];
const orbitProjects = ORBIT_PROJECT_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter(
  Boolean,
);
const ORBIT_FALLBACK_ICONS = {
  masahati: LayoutDashboard,
  flavordash: UtensilsCrossed,
};

function shortProjectName(title) {
  return title.split('—')[0].trim();
}

function OrbitLogo({ project }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const FallbackIcon = ORBIT_FALLBACK_ICONS[project.id] ?? Sparkles;

  if (project.logo && !logoFailed) {
    return (
      <img
        src={project.logo}
        alt=""
        aria-hidden="true"
        onError={() => setLogoFailed(true)}
        className="h-4 w-4 shrink-0 object-contain"
      />
    );
  }

  return <FallbackIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-cyan-300" />;
}

function goToProject(event, id) {
  event.preventDefault();

  const hash = projectHash(id);
  const target = document.getElementById(projectAnchorId(id));
  if (!target) return;

  // Assigning location.hash keeps the URL, :target styling, and hashchange
  // listeners in sync for every badge instead of leaving a stale project active.
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }

  document.querySelectorAll('[data-project-card]').forEach((card) => {
    card.classList.toggle('is-project-active', card === target);
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  target.focus({ preventScroll: true });
}

export default function Hero() {
  const { strings, t } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="home"
      className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 pt-32 pb-20 md:flex-row md:pt-44 md:pb-32"
    >
      <div className="flex-1 space-y-6 text-center md:text-start">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <Sparkles className="h-3.5 w-3.5" />
          {t('hero.badge')}
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          {t('hero.greeting')}{' '}
          <span className="bg-linear-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            {strings.profile.name}
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
          {t('hero.intro')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 md:justify-start">
          <a href="#contact" className={primaryButton}>
            <Mail className="h-4 w-4" />
            {t('hero.contactMe')}
          </a>
          <a href="#projects" className={secondaryButton}>
            {t('hero.viewProjects')}
            <ArrowUpRight className="h-4 w-4 rtl:rotate-180" />
          </a>
        </div>
      </div>

      {/* Developer highlight card */}
      <div className="w-full max-w-sm">
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
          <div
            className="orbit-scene relative mx-auto flex h-[196px] w-[196px] items-center justify-center"
            role="group"
            aria-label={t('hero.orbit.label')}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-cyan-400/25 bg-[radial-gradient(circle,rgba(34,211,238,0.06),transparent_70%)]"
            ></div>

            <div className="orbit-rotor pointer-events-none absolute inset-0 z-20">
              {orbitProjects.map((project, index) => {
                const fullName = t(`projects.items.${project.id}.title`);
                const name = shortProjectName(fullName);

                return (
                  <div
                    key={project.id}
                    className={`pointer-events-none absolute inset-2 flex ${
                      index % 2 === 0 ? 'items-start justify-center' : 'items-end justify-center'
                    }`}
                  >
                    <a
                      href={projectHash(project.id)}
                      onClick={(event) => goToProject(event, project.id)}
                      aria-label={t('hero.orbit.project', { name })}
                      title={fullName}
                      className={`orbit-node pointer-events-auto relative z-30 inline-flex max-w-32 items-center gap-1.5 rounded-full border border-cyan-400/40 bg-slate-950/95 px-2 py-1 text-[11px] font-semibold text-slate-200 shadow-lg shadow-cyan-500/20 backdrop-blur transition-colors hover:border-cyan-300 hover:text-cyan-100 ${focusRing}`}
                    >
                      <OrbitLogo project={project} />
                      <span className="truncate">{name}</span>
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="pointer-events-none relative z-10 flex h-[84px] w-[84px] items-center justify-center overflow-hidden rounded-full border-2 border-cyan-400/50 bg-linear-to-br from-cyan-400/20 to-indigo-500/20 shadow-[0_0_24px_rgba(34,211,238,0.25)] ring-4 ring-slate-950">
              {photoFailed ? (
                <span aria-hidden="true" className="text-xl font-extrabold text-cyan-300">
                  {PROFILE.initials}
                </span>
              ) : (
                <img
                  src="/abed.png"
                  alt={t('profile.photoAlt')}
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>
          </div>

          <div className="text-center">
            <div className="truncate font-bold text-slate-100">{strings.profile.name}</div>
            <div className="text-sm text-slate-400">{t('profile.role')}</div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            {t('profile.availability')}
          </div>

          <div className="space-y-2 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{t('profile.specialties')}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{t('profile.location')}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {strings.profile.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs">
            <span className="text-slate-400">{t('profile.openTo')}</span>
            <div className="flex items-center gap-3">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('profile.githubAria')}
                className={`rounded text-slate-400 transition-colors hover:text-cyan-400 ${focusRing}`}
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('profile.linkedinAria')}
                className={`rounded text-slate-400 transition-colors hover:text-cyan-400 ${focusRing}`}
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className={`inline-flex items-center gap-1 rounded font-semibold text-cyan-400 transition-colors hover:text-cyan-300 ${focusRing}`}
              >
                {t('profile.letsTalk')}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
