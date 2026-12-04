'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Note from '../components/Note';
import { sendFormRequest } from '../lib/forms';

export default function ContactPage() {
    const [form, setForm] = useState({ nick: '', email: '', subject: 'General Inquiry', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest(
                `[Contact] ${form.subject} - ${form.nick || 'user'}`,
                {
                    Nickname: form.nick,
                    Email: form.email,
                    Subject: form.subject,
                    Message: form.message,
                }
            );
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    if (!mounted) return null;

    const supportItems = [
        { eyebrow: 'Live support', title: 'IRC support', desc: 'Join #help for real-time assistance from our Help Team.', cta: 'Join #help', href: '/webchat?channel=help' },
        { eyebrow: 'Complaints', title: 'Complaints desk', desc: 'Formal complaints about users or staff go through our complaints desk.', cta: 'File a complaint', href: '/account/complaints' },
        { eyebrow: 'Linking', title: 'Server linking', desc: 'Want to link a server? Review the routing committee requirements.', cta: 'Routing', href: '/routing' },
    ];

    const departments = [
        { title: 'Support', desc: 'For any kind of support join #help on IRC.', email: 'help@nationchat.org' },
        { title: 'X service', desc: 'For X and username related questions, contact us on IRC or by email.', email: 'services@nationchat.org' },
        { title: 'Abuse', desc: 'To report any type of abuse, contact us on IRC or by email.', email: 'help@nationchat.org' },
        { title: 'Routing committee', desc: 'For server linking join #routing-com on IRC.', email: 'routing-com@nationchat.org' },
        { title: 'Press inquiries', desc: 'For any press inquiries ask in #PR on IRC.', email: 'pr@nationchat.org' },
    ];

    return (
        <>
            <PageHero
                eyebrow="Get in touch"
                title="Contact us."
                lede="Ban appeals, linking requests, bug reports, or general support. We reply fast, and most answers are faster on IRC."
                meta={[
                    { label: 'IRC', value: 'Instant' },
                    { label: 'Email', value: '< 24h' },
                    { label: 'Complaints', value: '48h' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <span className="eyebrow">Where to start</span>
                    <div className="mt-[18px] grid grid-cols-1 gap-[14px] md:grid-cols-3">
                        {supportItems.map((item) => (
                            <Link key={item.title} href={item.href} className="nc-card nc-card-hover flex flex-col p-[24px]">
                                <span className="nc-label">{item.eyebrow}</span>
                                <span className="mt-[10px] font-serif text-[21px] leading-[1.2] text-[var(--ink)]">{item.title}</span>
                                <span className="mt-[7px] text-[14px] leading-[23px] text-[var(--text-secondary)]">{item.desc}</span>
                                <span className="nc-link mt-auto pt-[16px] text-[13.5px] font-medium">{item.cta} →</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border-color)] bg-[var(--feature-bg)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="max-w-[760px]">
                        <span className="eyebrow">Departments</span>
                        <h2 className="mt-[16px] font-serif font-semibold text-[32px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                            Direct addresses.
                        </h2>
                    </div>
                    <div className="mt-[26px] max-w-[760px]">
                        <Note>
                            Please use email only when a NationCHAT representative asks you to. Help is given on IRC.
                        </Note>
                    </div>
                    <div className="nc-card mt-[26px] overflow-hidden">
                        <div className="divide-y divide-[var(--border-color)]">
                            {departments.map((d) => (
                                <div
                                    key={d.title}
                                    className="grid grid-cols-1 items-baseline gap-x-[24px] gap-y-[6px] px-[22px] py-[18px] md:grid-cols-[220px_minmax(0,1fr)_auto]"
                                >
                                    <span className="font-serif text-[18px] leading-[1.2] text-[var(--ink)]">{d.title}</span>
                                    <span className="text-[14px] leading-[23px] text-[var(--text-secondary)]">{d.desc}</span>
                                    <a href={`mailto:${d.email}`} className="font-mono text-[12.5px] text-[var(--forest)] hover:underline md:text-right">
                                        {d.email}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
                        <div className="nc-card p-[26px] md:p-[34px] lg:col-span-7">
                            <span className="eyebrow">Message</span>
                            <h2 className="mt-[12px] font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                Send a transmission.
                            </h2>
                            <p className="mt-[6px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                It goes straight to our team inbox, or message us instantly in #help.
                            </p>

                            <form onSubmit={handleSubmit} className="mt-[24px] space-y-[18px]">
                                <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
                                    <div>
                                        <label htmlFor="nick" className="block nc-label mb-[7px]">
                                            Nickname
                                        </label>
                                        <input
                                            id="nick"
                                            className="nc-input"
                                            value={form.nick}
                                            onChange={(e) => setForm({ ...form, nick: e.target.value })}
                                            placeholder="YourNick"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block nc-label mb-[7px]">
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            className="nc-input"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block nc-label mb-[7px]">
                                        Subject
                                    </label>
                                    <select
                                        id="subject"
                                        className="nc-input"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                    >
                                        <option>General Inquiry</option>
                                        <option>Ban Appeal</option>
                                        <option>Server Link Application</option>
                                        <option>Bug Report</option>
                                        <option>vHost Request</option>
                                        <option>BNC Request</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block nc-label mb-[7px]">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={6}
                                        className="nc-input resize-none"
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="How can we help?"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[15px] font-semibold disabled:opacity-60"
                                >
                                    {status === 'sending'
                                        ? 'Delivering…'
                                        : status === 'sent'
                                          ? 'Transmission delivered'
                                          : status === 'error'
                                            ? 'Send failed. Try the IRC channel'
                                            : 'Send transmission'}
                                </button>
                            </form>
                        </div>

                        <div className="space-y-[16px] lg:col-span-5">
                            <div className="nc-card p-[24px]">
                                <span className="nc-label">Response times</span>
                                <dl className="mt-[14px] divide-y divide-[var(--border-color)]">
                                    {[
                                        ['#help on IRC', 'Instant'],
                                        ['Email', '< 24h'],
                                        ['Complaints', '48h'],
                                    ].map(([label, value]) => (
                                        <div key={label} className="flex items-baseline justify-between gap-[16px] py-[10px]">
                                            <dt className="text-[13.5px] text-[var(--text-secondary)]">{label}</dt>
                                            <dd className="font-mono text-[12.5px] text-[var(--ink)]">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <div className="nc-card p-[24px]">
                                <span className="nc-label">Community</span>
                                <div className="mt-[14px] flex flex-wrap gap-[8px]">
                                    {[
                                        { label: 'Facebook', href: 'https://www.facebook.com/NationCHAT' },
                                        { label: 'X / Twitter', href: 'https://x.com/NationCHAT' },
                                    ].map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="h-[36px] rounded-[8px] border border-[var(--border-color)] px-[14px] inline-flex items-center text-[13px] text-[var(--ink)] transition-colors hover:border-[var(--forest)]"
                                        >
                                            {s.label}
                                        </a>
                                    ))}
                                    <Link
                                        href="/webchat"
                                        className="h-[36px] rounded-[8px] border border-[var(--border-color)] px-[14px] inline-flex items-center text-[13px] text-[var(--ink)] transition-colors hover:border-[var(--forest)]"
                                    >
                                        Webchat
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
