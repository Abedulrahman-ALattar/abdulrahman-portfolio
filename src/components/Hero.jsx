import { ArrowRight, ArrowUpRight, Briefcase, Mail, MapPin, Sparkles } from 'lucide-react';
import { CONTACT, PROFILE } from '../data/portfolio.js';
import { focusRing, primaryButton, secondaryButton } from '../ui.js';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 pt-32 pb-20 md:flex-row md:pt-44 md:pb-32"
    >
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <Sparkles className="h-3.5 w-3.5" />
          Front-End Software Engineer
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Hi, I&apos;m{' '}
          <span className="bg-linear-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            {PROFILE.name}
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
          Front-End Software Engineer based in Gaza, Palestine, specializing in building modern,
          performant, and user-centric web applications with React and Tailwind CSS.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 md:justify-start">
          <a href="#contact" className={primaryButton}>
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
          <a href="#projects" className={secondaryButton}>
            View Projects
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Developer highlight card */}
      <div className="w-full max-w-sm">
        <div className="space-y-5 rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-indigo-500 text-lg font-extrabold text-slate-950">
              {PROFILE.initials}
            </div>
            <div className="min-w-0">
              <div className="truncate font-bold text-slate-100">{PROFILE.name}</div>
              <div className="text-sm text-slate-400">{PROFILE.role}</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            {PROFILE.availability}
          </div>

          <div className="space-y-2 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{PROFILE.specialties}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROFILE.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs">
            <span className="text-slate-400">Open to remote &amp; on-site</span>
            <div className="flex items-center gap-3">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={`rounded text-slate-400 transition-colors hover:text-cyan-400 ${focusRing}`}
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={`rounded text-slate-400 transition-colors hover:text-cyan-400 ${focusRing}`}
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className={`inline-flex items-center gap-1 rounded font-semibold text-cyan-400 transition-colors hover:text-cyan-300 ${focusRing}`}
              >
                Let&apos;s talk
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
