import { SKILL_GROUPS } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import SkillCard from './SkillCard.jsx';

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <SectionHeading
        eyebrow="Expertise"
        title="Tech Stack & Skills"
        description="The core technologies and tools I utilize to bring ideas to life."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <SkillCard key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}
