import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, FileText, Mail } from 'lucide-react';
import { CONTACT } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { focusRing, iconButton } from '../ui.js';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleEmailClick = () => {
    const showCopied = () => {
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(CONTACT.email);
        showCopied();
      } catch {
        // Fallback for browsers without the async Clipboard API or insecure contexts.
        const helper = document.createElement('textarea');
        helper.value = CONTACT.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          if (document.execCommand('copy')) showCopied();
        } catch {
          // Copying can be blocked; the mailto fallback link remains available.
        } finally {
          document.body.removeChild(helper);
        }
      }
    };

    copyEmail();
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            {t('contact.eyebrow')}
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">{t('contact.heading')}</h2>
          <p className="leading-relaxed text-slate-400">{t('contact.description')}</p>
          <div className="space-y-4 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEmailClick}
                aria-label={`${t('contact.emailAria')}: ${CONTACT.email}`}
                className={`flex min-w-0 items-center gap-3 rounded-lg text-slate-300 transition-colors hover:text-cyan-400 ${focusRing}`}
              >
                <div
                  className={`${iconButton} ${
                    copied ? 'border-emerald-500/40 text-emerald-400' : ''
                  }`}
                >
                  {copied ? (
                    <Check aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    <Mail aria-hidden="true" className="h-5 w-5" />
                  )}
                </div>
                <span className="min-w-0 break-words">{CONTACT.email}</span>
              </a>
              <span
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium transition-colors ${
                  copied
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-transparent text-transparent'
                }`}
              >
                {copied ? t('contact.copied') : '\u00a0'}
              </span>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label={t('contact.mailtoAria')}
                title={t('contact.mailtoAria')}
                className={`${iconButton} shrink-0`}
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <a
              href={CONTACT.resumeUrl}
              download="Abdulrahman_Elattar_CV.docx"
              className={`flex items-center gap-3 rounded-lg text-slate-300 transition-colors hover:text-cyan-400 ${focusRing}`}
            >
              <div className={iconButton}>
                <FileText aria-hidden="true" className="h-5 w-5" />
              </div>
              <span>{t('contact.downloadCv')}</span>
            </a>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('profile.githubAria')}
                className={iconButton}
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('profile.linkedinAria')}
                className={iconButton}
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
