'use client';

import { useState } from 'react';
import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { SOCIALS, CONTACT_INFO } from '@/data/site';
import styles from './Contact.module.css';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: '', email: '', phone: '', message: '' };

function validate(values: FormState): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = 'Name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email.';

  if (!values.phone.trim()) errors.phone = 'Phone is required.';
  else if (!/^[+]?[\d\s-]{7,15}$/.test(values.phone)) errors.phone = 'Enter a valid phone number.';

  if (!values.message.trim()) errors.message = 'Message is required.';
  else if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [info, setInfo] = useState('');
  const [copied, setCopied] = useState(false);

  const showError = (field: keyof FormState) =>
    !!errors[field] && (touched[field] || submitted);

  const update = (field: keyof FormState, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setErrors(validate(next));
  };

  const blur = (field: keyof FormState) =>
    setTouched((t) => ({ ...t, [field]: true }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSendError('');
    setInfo('');
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        mode?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send');
      }

      setSent(true);
      setInfo('');
      setValues(EMPTY);
      setTouched({});
      setSubmitted(false);
      window.alert('Message sent successfully!');
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setSendError(
        msg || `Could not send. Email me at ${CONTACT_INFO.email}`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s build something together.</h2>
          <p className="section-lead">
            Have a project, a role, or a question? Send a message and I&apos;ll get
            back to you.
          </p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.info} as="aside">
            <a className={`${styles.row} card`} href={`mailto:${CONTACT_INFO.email}`}>
              <span className={styles.rowIcon}>
                <Icon name="mail" size={20} />
              </span>
              <span>
                <span className={`${styles.rowLabel} mono`}>Email</span>
                <span className={styles.rowValue}>{CONTACT_INFO.email}</span>
              </span>
            </a>

            <button type="button" className={`${styles.row} card`} onClick={copyEmail}>
              <span className={styles.rowIcon}>
                <Icon name="check" size={20} />
              </span>
              <span>
                <span className={`${styles.rowLabel} mono`}>Quick copy</span>
                <span className={styles.rowValue}>
                  {copied ? 'Email copied!' : 'Copy email address'}
                </span>
              </span>
            </button>

            <div className={`${styles.row} card`}>
              <span className={styles.rowIcon}>
                <Icon name="location" size={20} />
              </span>
              <span>
                <span className={`${styles.rowLabel} mono`}>Location</span>
                <span className={styles.rowValue}>{CONTACT_INFO.location}</span>
              </span>
            </div>

            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  className={styles.social}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  <Icon name={s.icon} size={20} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className={`${styles.form} card`} delay={120} as="div">
            <form onSubmit={onSubmit} noValidate>
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  placeholder="Your name"
                  className={showError('name') ? styles.fieldError : ''}
                  onChange={(e) => update('name', e.target.value)}
                  onBlur={() => blur('name')}
                />
                {showError('name') && <p className={styles.err}>{errors.name}</p>}
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    placeholder="you@example.com"
                    className={showError('email') ? styles.fieldError : ''}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => blur('email')}
                  />
                  {showError('email') && <p className={styles.err}>{errors.email}</p>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    value={values.phone}
                    placeholder="+91 00000 00000"
                    className={showError('phone') ? styles.fieldError : ''}
                    onChange={(e) => update('phone', e.target.value)}
                    onBlur={() => blur('phone')}
                  />
                  {showError('phone') && <p className={styles.err}>{errors.phone}</p>}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={3}
                  value={values.message}
                  placeholder="Tell me about your project..."
                  className={showError('message') ? styles.fieldError : ''}
                  onChange={(e) => update('message', e.target.value)}
                  onBlur={() => blur('message')}
                />
                {showError('message') && <p className={styles.err}>{errors.message}</p>}
              </div>

              <button
                type="submit"
                className={`btn btn-primary ${styles.submit}`}
                disabled={sending}
              >
                {sending ? 'Sending…' : 'Send message'}{' '}
                {!sending && <Icon name="arrow" size={18} />}
              </button>

              {sendError && <p className={styles.err}>{sendError}</p>}

              {sent && (
                <p className={styles.success}>
                  <Icon name="check" size={18} /> Form submitted.
                </p>
              )}
              {info && (
                <p className={styles.err} style={{ color: 'var(--accent)' }}>
                  {info}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
