'use client';

import { useState } from 'react';
import { useToast } from '@/components/ui/Toast';
import { siteConfig } from '@/config/site';

export default function ContactPage() {
  const { notify } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    notify('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">Contact Us</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8 font-[var(--body-font)]">Questions about rig compatibility? We can help.</p>

      <div className="mb-8 space-y-1 text-sm text-[var(--text-secondary)]">
        <p>{siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
        <p>{siteConfig.phone}</p>
        <p>{siteConfig.email}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-brand w-full px-4 py-3" />
        <input required type="email" placeholder="Your email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-brand w-full px-4 py-3" />
        <textarea required placeholder="Your message" rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="input-brand w-full px-4 py-3 resize-none" />
        <button type="submit" className="btn-brand w-full px-6 py-3 text-sm">Send Message</button>
      </form>
    </div>
  );
}
