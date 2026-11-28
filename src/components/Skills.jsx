import { SKILL_GROUPS } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import SectionHeading from './SectionHeading.jsx';
import SkillCard from './SkillCard.jsx';

export default function Skills() {
  const { strings, t } = useLanguage();

  return (
    <section id="skills" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <SectionHeading
        eyebrow={t('skills.eyebrow')}
        title={t('skills.title')}
        description={t('skills.description')}
      />

      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <SkillCard key={group.id} group={{ ...group, ...strings.skills.groups[group.id] }} />
        ))}
      </div>
    </section>
  );
}
