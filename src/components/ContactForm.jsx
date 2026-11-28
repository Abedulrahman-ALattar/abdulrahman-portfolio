import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { CONTACT } from '../data/portfolio.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { focusRing } from '../ui.js';

// ---------------------------------------------------------------------------
// Formspree configuration. The real endpoint is the safe default so production
// builds work even when VITE_FORMSPREE_ENDPOINT is not set (e.g. on Vercel).
// Set the env var only if you ever need to point the form at a different inbox.
// ---------------------------------------------------------------------------
const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mdegvzol';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: '', email: '', message: '' };

export default function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [submittedName, setSubmittedName] = useState('');
  const [submitError, setSubmitError] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const confirmationRef = useRef(null);
  const errorRef = useRef(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (status === 'success') {
      confirmationRef.current?.focus();
    } else if (status === 'error') {
      errorRef.current?.focus();
    } else if (status === 'idle') {
      nameRef.current?.focus();
    }
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => (previous[name] ? { ...previous, [name]: '' } : previous));
  };

  const validateForm = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = t('contact.form.nameError');
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = t('contact.form.emailError');
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = t('contact.form.messageError');
    }
    return nextErrors;
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldRefs = { name: nameRef, email: emailRef, message: messageRef };
      const firstInvalid = ['name', 'email', 'message'].find((field) => nextErrors[field]);
      fieldRefs[firstInvalid]?.current?.focus();
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    setSubmitError('');
    setStatus('sending');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Formspree responded with status ${response.status}`);
      }

      setSubmittedName(payload.name.split(/\s+/)[0]);
      setForm(EMPTY_FORM);
      setErrors({});
      setStatus('success');
    } catch {
      setSubmitError(t('contact.form.errorText'));
      setStatus('error');
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-slate-950 px-4 py-3 text-slate-200 placeholder:text-slate-400 transition-colors focus:outline-none ${
      hasError
        ? 'border-rose-500/60 focus:border-rose-500 focus-visible:ring-2 focus-visible:ring-rose-500/40'
        : 'border-slate-800 focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500/40'
    }`;

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center space-y-3 py-12 text-center"
      >
        <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-cyan-400" />
        <h3 ref={confirmationRef} tabIndex={-1} className="text-xl font-bold focus:outline-none">
          {t('contact.form.successTitle')}
        </h3>
        <p className="text-sm text-slate-400">
          {t('contact.form.successText', { name: submittedName ? `, ${submittedName}` : '' })}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setSubmittedName('');
          }}
          className={`cursor-pointer rounded text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300 ${focusRing}`}
        >
          {t('contact.form.sendAnother')}
        </button>
      </div>
    );
  }

  const isSending = status === 'sending';

  return (
    <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-300">
          {t('contact.form.nameLabel')}
        </label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder={t('contact.form.namePlaceholder')}
          className={inputClass(errors.name)}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-xs text-rose-400">
            {errors.name}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-300">
          {t('contact.form.emailLabel')}
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          placeholder={t('contact.form.emailPlaceholder')}
          className={inputClass(errors.email)}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-xs text-rose-400">
            {errors.email}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-300">
          {t('contact.form.messageLabel')}
        </label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          rows="4"
          required
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder={t('contact.form.messagePlaceholder')}
          className={`${inputClass(errors.message)} resize-none`}
        ></textarea>
        {errors.message && (
          <p id="message-error" role="alert" className="text-xs text-rose-400">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="space-y-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 focus:outline-none"
        >
          <p>{submitError}</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className={`rounded font-semibold underline decoration-rose-400/50 underline-offset-2 transition-colors hover:text-rose-200 ${focusRing}`}
          >
            {CONTACT.email}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={isSending}
        aria-busy={isSending}
        className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70 ${focusRing}`}
      >
        {isSending ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
            {t('contact.form.sending')}
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="h-4 w-4" />
            {t('contact.form.submit')}
          </>
        )}
      </button>
      <p className="text-center text-xs text-slate-400">{t('contact.form.helper')}</p>
    </form>
  );
}
