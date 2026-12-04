'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import { sendFormRequest } from '../../lib/forms';

export default function ForumRegisterPage() {
    // No password fields: registration is a request handled by staff, and the
    // old form collected a password that was silently thrown away, so users
    // believed they had an account with a password nobody ever stored.
    const [form, setForm] = useState({ username: '', email: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest(`[Forums] New registration - ${form.username}`, {
                Username: form.username,
                Email: form.email,
            });
            setStatus('sent');
            window.location.href = '/forum/forum-register-confirmation';
        } catch (err) {
            setErrorMsg(err instanceof Error && err.message.startsWith('Please wait') ? err.message : 'Sending failed. Please try again, or ask in #NationCHAT.');
            setStatus('error');
        }
    };

    const valid = form.username.trim().length > 0 && form.email.trim().length > 0;

    return (
        <>
            <PageHero
                eyebrow="BBPress account"
                title="Request a forum account."
                lede="Staff review requests and email you a link to set your password, usually within 48 hours."
                meta={[
                    { label: 'Portal', value: 'BBPress' },
                    { label: 'Review', value: '48 hours' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[560px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Register</span>

                            <form onSubmit={handleSubmit} className="mt-[20px] space-y-[16px]">
                                <div>
                                    <label className="block nc-label mb-[7px]">Username</label>
                                    <input
                                        className="nc-input"
                                        value={form.username}
                                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                                        placeholder="Your online identity"
                                        required
                                        autoFocus
                                    />
                                </div>
                                <div>
                                    <label className="block nc-label mb-[7px]">Email address</label>
                                    <input
                                        type="email"
                                        className="nc-input"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        placeholder="you@example.com"
                                        required
                                    />
                                    <p className="mt-[7px] text-[12.5px] text-[var(--text-secondary)]">
                                        Used only for confirmation, never for spam.
                                    </p>
                                </div>

                                <p className="text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                    Never send a password through this form or in chat. You will set it yourself from
                                    the emailed link.
                                </p>

                                {status === 'error' && (
                                    <p className="rounded-[10px] border border-[#c98a86] bg-[#f7ebe9] px-[14px] py-[12px] text-[13.5px] leading-[22px] text-[#7a2f2a]">
                                        {errorMsg}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={!valid || status === 'sending'}
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[14.5px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending' ? 'Sending request…' : 'Request account'}
                                </button>
                            </form>

                            <div className="mt-[24px] pt-[18px] border-t border-[var(--border-color)] text-[13.5px] text-[var(--text-secondary)]">
                                Already have an account?{' '}
                                <Link href="/forum/forum-login" className="text-[var(--forest)] font-semibold hover:underline">
                                    Log in
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
