import { useLanguage } from '../i18n/useLanguage.js';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            {t('about.eyebrow')}
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">{t('about.heading')}</h2>
          <p className="leading-relaxed text-slate-400">{t('about.paragraphOne')}</p>
          <p className="leading-relaxed text-slate-400">{t('about.paragraphTwo')}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6">
            <div className="text-2xl font-extrabold text-cyan-400 md:text-3xl">
              {t('about.frontEndTitle')}
            </div>
            <p className="text-sm text-slate-400">{t('about.frontEndDescription')}</p>
          </div>
          <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6">
            <div className="text-2xl font-extrabold text-indigo-400 md:text-3xl">
              {t('about.educationTitle')}
            </div>
            <p className="text-sm text-slate-400">{t('about.educationDescription')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
