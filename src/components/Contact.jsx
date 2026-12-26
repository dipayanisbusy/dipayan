import { useState } from 'react';
import { AtSign, ExternalLink, FolderOpen, LoaderCircle, Mail, Send } from 'lucide-react';
import { Heading, Reveal } from './Reveal.jsx';
import { contact } from '../config/contact.js';
import { social } from '../config/social.js';

const configured = !contact.formEndpoint.includes('YOUR_FORM_ID');

const validate = (d) => {
  const errors = {};
  if (!d.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!d.projectType) errors.projectType = 'Please choose a project type.';
  if (d.description.trim().length < 20) errors.description = 'Please write at least 20 characters.';
  return errors;
};

// One labelled input with its error message.
function Field({ label, name, error, as: Tag = 'input', full, children, ...props }) {
  return (
    <label className={full ? 'full' : ''}>
      <span>{label}</span>
      <Tag name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} {...props}>{children}</Tag>
      {error && <em id={`${name}-error`}>{error}</em>}
    </label>
  );
}

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | setup

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = new FormData(form);
    const found = validate(Object.fromEntries(body));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.elements[first].focus();
    // No endpoint yet: say so honestly instead of pretending it sent.
    if (!configured) return setStatus('setup');

    setStatus('sending');
    try {
      const res = await fetch(contact.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error'); // the form keeps what the visitor typed
    }
  }

  const direct = [
    { label: 'EMAIL', value: social.email, href: `mailto:${social.email}`, Icon: Mail },
    { label: 'INSTAGRAM', value: social.instagramHandle, href: social.instagram, Icon: AtSign, external: true },
    { label: 'CLIENT PORTAL', value: 'Shared Drive folder', href: social.clientPortal, Icon: FolderOpen, external: true },
  ];

  return (
    <section id="contact" className="section alt">
      <div className="wrap contact-grid">
        <div>
          <Heading eyebrow="Contact" title="LET'S CREATE SOMETHING GREAT." />
          {direct.map(({ label, value, href, Icon, external }) => (
            <Reveal key={label}>
              <a className="card direct" href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                <Icon aria-hidden="true" />
                <span><small>{label}</small>{value}</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>

        <form className="card form" onSubmit={submit} noValidate>
          <Field label="Full Name" name="name" autoComplete="name" error={errors.name} />
          <Field label="Email Address" name="email" type="email" autoComplete="email" error={errors.email} />
          <Field label="Project Type" name="projectType" as="select" defaultValue="" error={errors.projectType} full>
            <option value="" disabled>Select one</option>
            {contact.projectTypes.map((t) => <option key={t}>{t}</option>)}
          </Field>
          <Field label="Estimated Budget (optional)" name="budget" />
          <Field label="Project Deadline (optional)" name="deadline" type="date" />
          <Field label="Project Description" name="description" as="textarea" rows="5" error={errors.description} full />
          <Field label="Additional Information (optional)" name="additional" as="textarea" rows="3" full />

          {/* Honeypot: hidden from people; bots that fill it are rejected by Formspree */}
          <input className="hp" type="text" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" />

          <button className="btn primary full" disabled={status === 'sending'}>
            {status === 'sending' ? <>SENDING… <LoaderCircle className="spin" size={18} /></> : <>SEND PROJECT ENQUIRY <Send size={18} /></>}
          </button>

          <div className="full" role="status" aria-live="polite">
            {status === 'success' && <p className="msg ok">Thank you. Your enquiry has been sent.</p>}
            {status === 'error' && <p className="msg bad">Your enquiry could not be sent. Please try again, or email <a href={`mailto:${social.email}`}>{social.email}</a>.</p>}
            {status === 'setup' && <p className="msg bad">The form is not connected yet, so nothing was sent. Please email <a href={`mailto:${social.email}`}>{social.email}</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
