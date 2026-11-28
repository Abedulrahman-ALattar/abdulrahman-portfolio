import { Code2, Palette, Terminal } from 'lucide-react';
import { pill } from '../ui.js';

const ICONS = {
  code: Code2,
  palette: Palette,
  terminal: Terminal,
};

const ACCENTS = {
  cyan: {
    icon: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-400',
    badge: 'hover:border-cyan-500/50 hover:text-cyan-300',
  },
  indigo: {
    icon: 'border-indigo-500/20 bg-indigo-500/10 text-indigo-400',
    badge: 'hover:border-indigo-500/50 hover:text-indigo-300',
  },
  purple: {
    icon: 'border-purple-500/20 bg-purple-500/10 text-purple-400',
    badge: 'hover:border-purple-500/50 hover:text-purple-300',
  },
};

export default function SkillCard({ group }) {
  const Icon = ICONS[group.icon] ?? Code2;
  const accent = ACCENTS[group.accent] ?? ACCENTS.cyan;

  return (
    <div className="h-full space-y-5 rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 transition-all hover:border-cyan-500/40 hover:bg-slate-900/60 md:p-7">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.icon}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-bold text-slate-100">{group.title}</h3>
        <p className="text-sm leading-relaxed text-slate-400">{group.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className={`${pill} border-slate-800 bg-slate-950/60 text-slate-300 transition-colors ${accent.badge}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
