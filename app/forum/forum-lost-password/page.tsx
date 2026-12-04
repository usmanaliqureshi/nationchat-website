'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import { sendFormRequest } from '../../lib/forms';

export default function ForumLostPasswordPage() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest('[Forums] Lost password', { Email: email });
            setStatus('sent');
            window.location.href = '/forum/forum-lost-password-confirmation';
        } catch {
            setStatus('error');
        }
    };

    return (
        <>
            <PageHero
                eyebrow="BBPress account"
                title="Lost password."
                lede="We will email you a confirmation link to reset your forum password."
                meta={[
                    { label: 'Portal', value: 'BBPress' },
                    { label: 'Delivery', value: 'Email' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[560px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Password recovery</span>
                            <p className="mt-[10px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                Enter the email you registered with.
                            </p>

                            <form onSubmit={handleSubmit} className="mt-[20px] space-y-[16px]">
                                <div>
                                    <label className="block nc-label mb-[7px]">Email address</label>
                                    <input
                                        type="email"
                                        className="nc-input"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        required
                                        autoFocus
                                    />
                                </div>

                                {status === 'error' && (
                                    <p className="rounded-[10px] border border-[#c98a86] bg-[#f7ebe9] px-[14px] py-[12px] text-[13.5px] leading-[22px] text-[#7a2f2a]">
                                        Sending failed. Please wait a moment and try again, or ask in #NationCHAT.
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[14.5px] font-semibold disabled:opacity-60"
                                >
                                    {status === 'sending' ? 'Requesting…' : 'Get new password'}
                                </button>
                            </form>

                            <div className="mt-[24px] pt-[18px] border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-[10px] text-[13.5px] text-[var(--text-secondary)]">
                                <Link href="/forum/forum-login" className="hover:text-[var(--forest)] transition-colors">
                                    Remembered it? <span className="text-[var(--forest)] font-semibold">Back to login</span>
                                </Link>
                                <Link href="/forum/forum-register" className="hover:text-[var(--forest)] transition-colors">
                                    No account yet? <span className="text-[var(--forest)] font-semibold">Register here</span>
                                </Link>
                            </div>
                        </div>

                        <div className="mt-[20px]">
                            <p className="text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                                The confirmation link expires after a limited time. If no email arrives, check your spam
                                folder.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
