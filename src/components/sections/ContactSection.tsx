'use client';

import React, { useState } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { Profile } from '@/types';

export const ContactSection: React.FC<{ profile: Profile }> = ({ profile }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setError('Gagal terkirim. Coba lagi, atau kirim email langsung.');
    } finally {
      setLoading(false);
    }
  };

  const channels = [
    profile.phone ? { label: 'WhatsApp', href: 'https://wa.me/' + profile.phone.replace(/\D/g, '') } : null,
    profile.socialLinks?.linkedin ? { label: 'LinkedIn', href: profile.socialLinks.linkedin } : null,
    profile.socialLinks?.github ? { label: 'GitHub', href: profile.socialLinks.github } : null,
    profile.socialLinks?.instagram ? { label: 'Instagram', href: profile.socialLinks.instagram } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" className="chapter">
      <div className="wrap">
        <SectionTitle icon="contact" title="Let’s work together" note="Open to full-time roles and freelance projects." />
        <div>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="link-draw break-all text-[clamp(1.1rem,2vw,1.45rem)] font-medium text-neutral-950"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer text-[0.78rem] text-neutral-400 transition-colors hover:text-neutral-950"
            >
              {copied ? 'Copied ✓' : 'Copy address'}
            </button>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
            {/* Channels */}
            <ul className="border-t border-neutral-200">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-neutral-200">
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-[0.94rem] text-neutral-700 transition-colors hover:text-neutral-950"
                  >
                    <span>{c.label}</span>
                    <span
                      aria-hidden
                      className="text-neutral-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-950"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Minimal Underlined Form */}
            <div className="min-w-0" lang="id">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 border-y border-neutral-200 py-10">
                  <div className="text-[1.5rem] font-medium tracking-[-0.025em] text-neutral-950">Terkirim ✓</div>
                  <p className="text-[0.94rem] text-neutral-500">Terima kasih! Pesan Anda sudah diterima.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline-ink mt-2">
                    Kirim pesan lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <p className="border-l-2 border-red-600 pl-3 text-[0.86rem] text-red-600">{error}</p>
                  )}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="label text-neutral-400">Nama</span>
                      <input
                        type="text"
                        required
                        placeholder="Nama lengkap"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="field"
                      />
                    </label>
                    <label className="block">
                      <span className="label text-neutral-400">Email</span>
                      <input
                        type="email"
                        required
                        placeholder="nama@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="field"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="label text-neutral-400">Pesan</span>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tulis pesan singkat…"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="field resize-none"
                    />
                  </label>
                  <button type="submit" disabled={loading} className="btn-ink">
                    {loading ? 'Mengirim…' : 'Kirim pesan'} <span aria-hidden>→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
