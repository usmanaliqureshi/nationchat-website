'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import { sendFormRequest } from '../../lib/forms';
import Turnstile, { TURNSTILE_SITE_KEY } from '../../components/Turnstile';

export default function BncRequestPage() {
    const [form, setForm] = useState({ xAccount: '', nickname: '', aup: '', honey: '' });
    const [captchaToken, setCaptchaToken] = useState('');
    const [captchaReset, setCaptchaReset] = useState(0);
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [serverMsg, setServerMsg] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setServerMsg('');
        try {
            const res = await sendFormRequest(
                `[BNC Request] ${form.nickname || form.xAccount || 'user'}`,
                {
                    'X Account': form.xAccount,
                    Nickname: form.nickname,
                    'AUP Agreement': form.aup.toUpperCase(),
                    _honey: form.honey,
                    _turnstile: captchaToken,
                }
            );
            setStatus('sent');
            if (res?.message) setServerMsg(res.message);
        } catch (err: unknown) {
            setStatus('error');
            // Turnstile tokens are single-use: get a fresh check for the retry.
            setCaptchaToken('');
            setCaptchaReset((n) => n + 1);
            if (err instanceof Error) {
                setServerMsg(err.message);
            }
        }
    };

    return (
        <>
            <PageHero
                eyebrow="Request desk · BNC"
                title="BNC request."
                lede="NationCHAT offers free ZNC accounts with IPv6 and SSL, so your IRC identity stays online even when your client is closed."
                meta={[
                    { label: 'Service', value: 'ZNC' },
                    { label: 'Cost', value: 'Free' },
                    { label: 'Setup', value: 'Instant' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
                        <div className="nc-card p-[26px] md:p-[30px]">
                            <span className="eyebrow">About</span>
                            <h2 className="mt-[12px] font-serif text-[24px] leading-[1.2] text-[var(--ink)]">What is ZNC?</h2>
                            <p className="mt-[12px] text-[14.5px] leading-[26px] text-[var(--text-secondary)]">
                                ZNC is an advanced IRC network bouncer with various settings, a popular and very stable
                                server that stays between the real IRC server and you. When you disconnect from the ZNC
                                server, it stays connected to the IRC server, logging your messages, queries, channels and
                                many other settings. When you connect back, everything that was saved is there, and you are
                                in the same channels you were before disconnecting.
                            </p>
                        </div>
                        <div className="nc-card flex flex-col p-[26px] md:p-[30px]">
                            <span className="eyebrow">Help &amp; rules</span>
                            <h2 className="mt-[12px] font-serif text-[24px] leading-[1.2] text-[var(--ink)]">Need help?</h2>
                            <p className="mt-[12px] text-[14.5px] leading-[26px] text-[var(--text-secondary)]">
                                If you have questions, ask in{' '}
                                <Link href="/webchat?channel=NationBNC" className="nc-link">
                                    #NationBNC
                                </Link>
                                . If nobody answers, email{' '}
                                <a href="mailto:bnc@nationchat.org" className="nc-link">
                                    bnc@nationchat.org
                                </a>
                                .
                            </p>
                            <p className="mt-[12px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                                A BNC account requires a username registered with X and a valid email address on file.
                                Please be patient and respect the{' '}
                                <Link href="/teams/bnc-team" className="nc-link">
                                    BNC team members
                                </Link>. They do it for free, and for you.
                            </p>
                            <div className="mt-auto flex flex-wrap items-center gap-x-[18px] gap-y-[8px] border-t border-[var(--border-color)] pt-[16px] text-[13px]">
                                <Link href="/webchat?channel=NationBNC" className="nc-link font-medium">
                                    Ask in #NationBNC →
                                </Link>
                                <a href="mailto:bnc@nationchat.org" className="nc-link font-medium">
                                    Email the team →
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="nc-card mt-[18px] flex flex-col gap-[16px] p-[24px] sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <span className="nc-label">Setup guide</span>
                            <h3 className="mt-[8px] font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                New to ZNC bouncers?
                            </h3>
                            <p className="mt-[4px] max-w-[560px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                Read the full guide to AdiIRC, Revolution IRC, Palaver and terminal clients with SSL on
                                port 6697.
                            </p>
                        </div>
                        <Link
                            href="/news/znc-bouncer-guide-24-7"
                            className="btn-primary h-[42px] shrink-0 rounded-[9px] px-[18px] inline-flex items-center text-[13.5px] font-semibold"
                        >
                            Read the BNC guide
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border-color)] bg-[var(--feature-bg)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[720px]">
                        <div className="nc-card p-[26px] md:p-[34px]">
                            <span className="eyebrow">BNC account</span>
                            <h2 className="mt-[12px] font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                Request a BNC.
                            </h2>
                            <p className="mt-[6px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                Automated instant setup. Your bouncer credentials are emailed to the address registered on your X account.
                            </p>

                            <form onSubmit={handleSubmit} className="mt-[24px] space-y-[18px]">
                                <div>
                                    <label htmlFor="xAccount" className="block nc-label mb-[7px]">
                                        X account <span className="text-[var(--accent)]">*</span>
                                    </label>
                                    <input
                                        id="xAccount"
                                        className="nc-input"
                                        value={form.xAccount}
                                        onChange={(e) => setForm({ ...form, xAccount: e.target.value })}
                                        placeholder="Your X username"
                                        required
                                    />
                                    <p className="pt-[8px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                        Your X account must be at least 7 days old. One BNC per X account.
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="nickname" className="block nc-label mb-[7px]">
                                        Nickname <span className="text-[var(--accent)]">*</span>
                                    </label>
                                    <input
                                        id="nickname"
                                        className="nc-input"
                                        value={form.nickname}
                                        onChange={(e) => setForm({ ...form, nickname: e.target.value })}
                                        placeholder="Your IRC nickname"
                                        required
                                    />
                                </div>
                                {/* Honeypot: hidden from people, filled in by bots. */}
                                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                    <label htmlFor="nc_extra_field">Leave this field empty</label>
                                    <input
                                        id="nc_extra_field"
                                        name="nc_extra_field"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={form.honey}
                                        onChange={(e) => setForm({ ...form, honey: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <span className="mb-[7px] block nc-label">
                                        Do you agree with the AUP <span className="text-[var(--accent)]">*</span>
                                    </span>
                                    <div className="grid grid-cols-2 gap-[10px]">
                                        {['yes', 'no'].map((opt) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => setForm({ ...form, aup: opt })}
                                                className={`h-[42px] rounded-[9px] border text-[13.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                                                    form.aup === opt
                                                        ? 'border-[var(--forest)] bg-[var(--card-bg)] text-[var(--forest)]'
                                                        : 'border-[var(--border-color)] bg-[var(--feature-bg)] text-[var(--text-secondary)] hover:border-[#335a4766]'
                                                }`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                    <p className="pt-[8px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                        You must accept the Acceptable Use Policy before requesting a BNC account.
                                    </p>
                                </div>

                                {status === 'sent' && serverMsg && (
                                    <div className="flex items-start gap-[10px] rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[14px] text-[13.5px] leading-[22px] text-[#1c362b]">
                                        <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[var(--forest)]" />
                                        <span>{serverMsg}</span>
                                    </div>
                                )}
                                {status === 'error' && serverMsg && (
                                    <div className="flex items-start gap-[10px] rounded-[10px] border border-[#c98a86] bg-[#f7ebe9] p-[14px] text-[13.5px] leading-[22px] text-[#7a2f2a]">
                                        <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#a5413a]" />
                                        <span>{serverMsg}</span>
                                    </div>
                                )}

                                <Turnstile onToken={setCaptchaToken} resetKey={captchaReset} />

                                <button
                                    type="submit"
                                    disabled={status === 'sending' || (!!TURNSTILE_SITE_KEY && !captchaToken)}
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[15px] font-semibold disabled:opacity-60"
                                >
                                    {status === 'sending'
                                        ? 'Provisioning BNC…'
                                        : status === 'sent'
                                          ? 'BNC created & connected'
                                          : status === 'error'
                                            ? 'Try again'
                                            : 'Submit BNC request'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
