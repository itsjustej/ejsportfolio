import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { links } from '../data';

const empty = { name: '', email: '', subject: '', message: '' };

const rules = {
  name: (v) => (v.trim() ? '' : 'Enter your name.'),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter an email like name@domain.com.'),
  subject: (v) => (v.trim() ? '' : 'Add a subject.'),
  message: (v) => (v.trim() ? '' : 'Write a message.'),
};

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', half: true },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', half: true },
  { name: 'subject', label: 'Subject', type: 'text' },
  { name: 'message', label: 'Message', multiline: true },
];

const contactLinks = [
  { text: links.email, href: `mailto:${links.email}` },
  { text: links.phone, href: links.phoneHref },
  { text: 'LinkedIn', href: links.linkedin, external: true },
  { text: 'GitHub', href: links.github, external: true },
];

const Contact = () => {
  const [formData, setFormData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed
  const formRef = useRef(null);

  const setError = (name, message) => setErrors((prev) => ({ ...prev, [name]: message }));

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(name, '');
    if (status === 'sent') setStatus('idle');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = Object.fromEntries(fields.map((f) => [f.name, rules[f.name](formData[f.name])]));
    setErrors(found);
    const firstBad = fields.find((f) => found[f.name]);
    if (firstBad) {
      formRef.current.elements.namedItem(firstBad.name).focus();
      return;
    }

    setStatus('sending');
    emailjs
      .send('service_service', 'template_service', formData, '9KTqfYDynDBizZ6x5')
      .then(() => {
        setStatus('sent');
        setFormData(empty);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('failed');
      });
  };

  return (
    <section id="contact" className="bg-aggie py-20 text-white md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="section-title">Get in touch</h2>
          <p className="mt-6 max-w-[42ch] text-lg">
            I’m looking for a full-time, entry-level software role starting August 2027. I also build websites
            for local clients. I’m based in Charlotte, North Carolina.
          </p>
          <ul className="mt-6 text-lg font-semibold">
            {contactLinks.map((item) => (
              <li key={item.text}>
                <a
                  href={item.href}
                  {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex min-h-[44px] items-center underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            const Input = field.multiline ? 'textarea' : 'input';
            const error = errors[field.name];
            return (
              <div key={field.name} className={field.half ? '' : 'sm:col-span-2'}>
                <label htmlFor={field.name} className="font-semibold">{field.label}</label>
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  rows={field.multiline ? 5 : undefined}
                  autoComplete={field.autoComplete}
                  required
                  value={formData[field.name]}
                  onChange={handleChange}
                  onBlur={(e) => setError(field.name, rules[field.name](e.target.value))}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${field.name}-error` : undefined}
                  className={`mt-1.5 block w-full rounded-md border-2 bg-white px-3.5 py-2.5 text-ink ${
                    error ? 'border-gold' : 'border-white'
                  }`}
                />
                {error && (
                  <p id={`${field.name}-error`} className="mt-1.5 font-medium text-gold">{error}</p>
                )}
              </div>
            );
          })}
          <div className="sm:col-span-2">
            <button type="submit" className="btn-gold">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="mt-4 empty:hidden">
              {status === 'sent' && 'Message sent. I’ll get back to you soon.'}
              {status === 'failed' &&
                `Your message didn’t send, but it’s still here. Try again, or email ${links.email}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
