import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_LANGUAGE, translations } from './translations.js';
import { LanguageContext } from './useLanguage.js';

const STORAGE_KEY = 'portfolio-language';

function readStoredLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readStoredLanguage);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable (private mode); the toggle still works in memory.
    }
  }, [language]);

  const value = useMemo(() => {
    const strings = translations[language] ?? translations[DEFAULT_LANGUAGE];

    const t = (path, vars) => {
      const text = path.split('.').reduce((node, key) => node?.[key], strings);
      if (typeof text !== 'string') return '';
      return text.replace(/\{(\w+)\}/g, (_, key) => vars?.[key] ?? '');
    };

    const toggleLanguage = () => setLanguage((current) => (current === 'en' ? 'ar' : 'en'));

    return { language, setLanguage, toggleLanguage, strings, t };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
