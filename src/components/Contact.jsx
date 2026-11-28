import { FileText, Mail } from 'lucide-react';
import { CONTACT } from '../data/portfolio.js';
import { focusRing, iconButton } from '../ui.js';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Get In Touch
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">
            Let&apos;s build something amazing together
          </h2>
          <p className="leading-relaxed text-slate-400">
            Have a project in mind, a question, or just want to connect? Drop a message or reach
            out through my social channels.
          </p>
          <div className="space-y-4 pt-4">
            <a
              href={`mailto:${CONTACT.email}`}
              className={`flex items-center gap-3 rounded-lg text-slate-300 transition-colors hover:text-cyan-400 ${focusRing}`}
            >
              <div className={iconButton}>
                <Mail className="h-5 w-5" />
              </div>
              <span className="min-w-0 break-words">{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.resumeUrl}
              download="Abdulrahman_Elattar_CV.docx"
              className={`flex items-center gap-3 rounded-lg text-slate-300 transition-colors hover:text-cyan-400 ${focusRing}`}
            >
              <div className={iconButton}>
                <FileText className="h-5 w-5" />
              </div>
              <span>Download my CV</span>
            </a>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={iconButton}
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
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
