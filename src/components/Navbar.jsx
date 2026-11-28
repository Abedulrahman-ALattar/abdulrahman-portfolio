import { useEffect, useRef, useState } from 'react';
import { Download, Languages, Menu, Terminal, X } from 'lucide-react';
import { CONTACT } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { focusRing, navLink } from '../ui.js';

const NAV_LINKS = [
  { href: '#about', key: 'nav.about' },
  { href: '#skills', key: 'nav.skills' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#contact', key: 'nav.contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const handleChange = (event) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener('change', handleChange);
    return () => desktop.removeEventListener('change', handleChange);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-900/85 shadow-sm shadow-slate-950/30 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <a
          href="#home"
          className={`flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-400 to-indigo-500 bg-clip-text text-xl font-bold text-transparent ${focusRing}`}
        >
          <Terminal className="h-6 w-6 text-cyan-400" />
          <span>Abdulrahman.dev</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={navLink}>
              {t(link.key)}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('nav.languageLabel')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-2 text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-400 ${focusRing}`}
          >
            <Languages className="h-4 w-4" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>
          <a
            href={CONTACT.resumeUrl}
            download="Abdulrahman_Elattar_CV.docx"
            className={`flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-400 transition-all hover:bg-cyan-500/20 ${focusRing}`}
          >
            <Download className="h-4 w-4" />
            <span>{t('nav.resume')}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          className={`cursor-pointer rounded-md text-slate-300 hover:text-white md:hidden ${focusRing}`}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-4 border-b border-slate-800 bg-slate-900 px-6 py-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`rounded-md text-slate-300 hover:text-cyan-400 ${focusRing}`}
            >
              {t(link.key)}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('nav.languageLabel')}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2 font-semibold text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-400 ${focusRing}`}
          >
            <Languages className="h-4 w-4" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>
          <a
            href={CONTACT.resumeUrl}
            download="Abdulrahman_Elattar_CV.docx"
            onClick={closeMobileMenu}
            className={`flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950 ${focusRing}`}
          >
            <Download className="h-4 w-4" />
            <span>{t('nav.resume')}</span>
          </a>
        </div>
      )}
    </nav>
  );
}
