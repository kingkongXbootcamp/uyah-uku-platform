'use client';

import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, Mail, RotateCcw } from 'lucide-react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('Residency & Cultural Exchange');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = `mailto:kingkongxbootcamp@gmail.com?subject=${encodeURIComponent(`[Uyah-Uku] ${topic} — ${name || 'Inquiry'}`)}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nOrganization / Institution: ${organization || '-'}\nTopic: ${topic}\n\nMessage:\n${message}`,
  )}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message before sending.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setOrganization('');
    setTopic('Residency & Cultural Exchange');
    setMessage('');
    setError('');
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className='rounded-2xl border border-turquoise/30 bg-[#f4f9fb] p-8 text-ocean-950 shadow-sm'>
        <div className='flex items-start gap-4'>
          <CheckCircle2 className='mt-1 shrink-0 text-turquoise' size={28} />
          <div>
            <p className='eyebrow text-turquoise'>Inquiry Recorded</p>
            <h3 className='mt-2 font-display text-2xl font-semibold'>Thank you, {name}.</h3>
            <p className='mt-3 text-sm leading-7 text-ocean-950/75'>
              Your message regarding <strong className='font-semibold text-ocean-950'>{topic}</strong> has been prepared in the Uyah-Uku public demo. To deliver a direct copy to Metha&apos;s inbox
              right away, click the email button below.
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <a href={mailtoHref} className='inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-ocean-800'>
                <Mail size={15} /> Open in Email App
              </a>
              <button
                type='button'
                onClick={handleReset}
                className='inline-flex items-center gap-2 rounded-full border border-ocean-950/20 bg-white px-5 py-2.5 text-xs font-semibold text-ocean-950 transition hover:bg-ocean-950/5'
              >
                <RotateCcw size={15} /> Send Another Message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className='rounded-2xl border border-ocean-950/10 bg-white p-8 shadow-sm'>
      <p className='eyebrow text-turquoise'>Direct Inquiry Form</p>
      <h3 className='mt-2 font-display text-2xl text-ocean-950'>Send a message to Uyah-Uku</h3>
      <p className='mt-2 text-sm leading-6 text-ocean-950/65'>For residency selection committees, marine researchers, cultural practitioners, and community partners.</p>

      {error && <div className='mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800'>{error}</div>}

      <div className='mt-6 grid gap-5 sm:grid-cols-2'>
        <div>
          <label htmlFor='contact-name' className='block text-xs font-semibold uppercase tracking-wider text-ocean-950/80'>
            Full Name *
          </label>
          <input
            id='contact-name'
            type='text'
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='e.g. Dr. Anna Weber'
            className='mt-2 w-full rounded-xl border border-ocean-950/15 bg-paper px-4 py-3 text-sm text-ocean-950 outline-none transition focus:border-turquoise focus:bg-white'
          />
        </div>

        <div>
          <label htmlFor='contact-email' className='block text-xs font-semibold uppercase tracking-wider text-ocean-950/80'>
            Email Address *
          </label>
          <input
            id='contact-email'
            type='email'
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder='name@institution.org'
            className='mt-2 w-full rounded-xl border border-ocean-950/15 bg-paper px-4 py-3 text-sm text-ocean-950 outline-none transition focus:border-turquoise focus:bg-white'
          />
        </div>

        <div>
          <label htmlFor='contact-org' className='block text-xs font-semibold uppercase tracking-wider text-ocean-950/80'>
            Institution / Community (Optional)
          </label>
          <input
            id='contact-org'
            type='text'
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder='University, Foundation, NGO, or Salt Collective'
            className='mt-2 w-full rounded-xl border border-ocean-950/15 bg-paper px-4 py-3 text-sm text-ocean-950 outline-none transition focus:border-turquoise focus:bg-white'
          />
        </div>

        <div>
          <label htmlFor='contact-topic' className='block text-xs font-semibold uppercase tracking-wider text-ocean-950/80'>
            Collaboration Focus
          </label>
          <select
            id='contact-topic'
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className='mt-2 w-full rounded-xl border border-ocean-950/15 bg-paper px-4 py-3 text-sm text-ocean-950 outline-none transition focus:border-turquoise focus:bg-white'
          >
            <option value='Residency & Cultural Exchange'>Residency &amp; Cultural Exchange</option>
            <option value='Ocean & Coastal Research'>Ocean &amp; Coastal Research</option>
            <option value='Artisanal Salt Documentation'>Artisanal Salt Documentation</option>
            <option value='Media & Storytelling'>Media &amp; Storytelling</option>
          </select>
        </div>
      </div>

      <div className='mt-5'>
        <label htmlFor='contact-message' className='block text-xs font-semibold uppercase tracking-wider text-ocean-950/80'>
          Message *
        </label>
        <textarea
          id='contact-message'
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Share your inquiry, research context, or collaboration idea...'
          className='mt-2 w-full rounded-xl border border-ocean-950/15 bg-paper px-4 py-3 text-sm text-ocean-950 outline-none transition focus:border-turquoise focus:bg-white'
        />
      </div>

      <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>
        <span className='text-xs text-ocean-950/55'>* Required fields · Public demo mode (no personal data stored on server)</span>
        <button type='submit' className='inline-flex items-center gap-2.5 rounded-full bg-ocean-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-ocean-800'>
          Send Message <Send size={16} />
        </button>
      </div>
    </form>
  );
}
