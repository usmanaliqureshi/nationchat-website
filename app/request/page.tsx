'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import { sendFormRequest } from '../lib/forms';

type Kind = 'vhost' | 'bnc' | 'channel' | 'ban' | 'other';

const kindMeta: Record<Kind, { label: string; desc: string; channel: string }> = {
    vhost: { label: 'Custom vHost', desc: 'Request a privacy cloak like "my.cool.host"', channel: '#help' },
    bnc: { label: 'BNC (bouncer)', desc: 'Free ZNC account to stay online 24/7', channel: '#NationBNC' },
    channel: { label: 'Channel registration', desc: 'Register an official channel with X', channel: '#help' },
    ban: { label: 'Ban appeal', desc: 'Appeal a channel or network ban', channel: '#help' },
    other: { label: 'Other', desc: 'Anything else. We will route it', channel: '#help' },
};

export default function RequestPage() {
    const [kind, setKind] = useState<Kind>('vhost');
    const [form, setForm] = useState({ nick: '', detail: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    const meta = kindMeta[kind];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest(`[Request] ${meta.label} by ${form.nick || 'user'}`, {
                'Request type': meta.label,
                Nickname: form.nick,
                Details: form.detail,
            });
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    if (!mounted) return null;

    return (
        <>
            <PageHero
                eyebrow="Request desk"
                title="Make a request."
                lede="Need a vhost, a bouncer account, a channel, or a ban appeal? Pick a type, write the details, and the right team picks it up."
                meta={[
                    { label: 'Types', value: '05' },
                    { label: 'Reply', value: 'In channel' },
                    { label: 'Cost', value: 'Free' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="max-w-[880px]">
                        <span className="eyebrow">The request</span>
                        <h2 className="mt-[16px] font-serif font-semibold text-[32px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                            Start with a type.
                        </h2>
                        <p className="mt-[16px] text-[16.5px] md:text-[17.5px] leading-[28px] text-[var(--text-secondary)]">
                            Pick the category that matches what you need. Each one goes to a different team.
                        </p>
                        <div className="mt-[28px] grid grid-cols-2 gap-[10px] md:grid-cols-5">
                            {(Object.keys(kindMeta) as Kind[]).map((k) => (
                                <button
                                    key={k}
                                    type="button"
                                    onClick={() => setKind(k)}
                                    className={`flex h-full flex-col rounded-[12px] border p-[14px] text-left transition-colors ${
                                        kind === k
                                            ? 'border-[var(--forest)] bg-[var(--card-bg)]'
                                            : 'border-[var(--border-color)] bg-[var(--feature-bg)] hover:border-[#335a4766]'
                                    }`}
                                >
                                    <span
                                        className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                                            kind === k ? 'text-[var(--forest)]' : 'text-[var(--text-secondary)]'
                                        }`}
                                    >
                                        {k}
                                    </span>
                                    <span className="mt-[6px] text-[13.5px] font-semibold leading-[18px] text-[var(--ink)]">
                                        {kindMeta[k].label}
                                    </span>
                                    <span className="mt-[3px] text-[12px] leading-[17px] text-[var(--text-secondary)]">
                                        {kindMeta[k].desc}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <div className="nc-card mt-[22px] p-[26px] md:p-[34px]">
                            <div className="border-b border-[var(--border-color)] pb-[20px]">
                                <h2 className="font-serif text-[24px] leading-[1.2] text-[var(--ink)]">{meta.label}</h2>
                                <p className="mt-[6px] text-[14px] leading-[23px] text-[var(--text-secondary)]">{meta.desc}</p>
                            </div>

                            <form onSubmit={handleSubmit} className="mt-[22px] space-y-[18px]">
                                <div>
                                    <label htmlFor="nick" className="block nc-label mb-[7px]">
                                        Your IRC nickname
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
                                    <label htmlFor="detail" className="block nc-label mb-[7px]">
                                        Details
                                    </label>
                                    <textarea
                                        id="detail"
                                        rows={5}
                                        className="nc-input resize-none"
                                        value={form.detail}
                                        onChange={(e) => setForm({ ...form, detail: e.target.value })}
                                        placeholder={`Tell us what you need${kind === 'vhost' ? ' (e.g. my.new.vhost)' : ''}...`}
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[15px] font-semibold disabled:opacity-60"
                                >
                                    {status === 'sending'
                                        ? 'Submitting…'
                                        : status === 'sent'
                                          ? 'Request received'
                                          : status === 'error'
                                            ? `Send failed. Try ${meta.channel}`
                                            : 'Submit request'}
                                </button>
                            </form>

                            <div className="mt-[22px] border-t border-[var(--border-color)] pt-[16px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                                Prefer live chat? Ask in{' '}
                                <Link href={`/webchat?channel=${meta.channel.slice(1)}`} className="nc-link">
                                    {meta.channel}
                                </Link>. The relevant team usually replies right away.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
