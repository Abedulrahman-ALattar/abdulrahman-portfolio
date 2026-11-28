import { useLanguage } from '../i18n/useLanguage.js';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-900 py-8 text-center text-sm text-slate-400">
      <p>{t('footer', { year: CURRENT_YEAR })}</p>
    </footer>
  );
}
