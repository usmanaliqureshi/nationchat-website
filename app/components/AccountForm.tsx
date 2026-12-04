'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageHero from './PageHero';
import { sendFormRequest } from '../lib/forms';

export type AccountFormVariant = 'login' | 'register' | 'forgot' | 'complaints';

const hero: Record<AccountFormVariant, { title: string; meta: { label: string; value: string }[] }> = {
    login: {
        title: 'Sign in to X.',
        meta: [
            { label: 'Portal', value: 'GNUWorld' },
            { label: 'Session', value: 'Web' },
        ],
    },
    register: {
        title: 'Create an X account.',
        meta: [
            { label: 'Service', value: 'X' },
            { label: 'Delivery', value: 'Email' },
        ],
    },
    forgot: {
        title: 'Reset your password.',
        meta: [
            { label: 'Service', value: 'X' },
            { label: 'Delivery', value: 'Email' },
        ],
    },
    complaints: {
        title: 'File a complaint.',
        meta: [
            { label: 'Team', value: 'Abuse' },
            { label: 'Response', value: '48 hours' },
        ],
    },
};

const meta: Record<AccountFormVariant, {
    title: string;
    subtitle: string;
    fields: { key: string; label: string; type: string; placeholder: string; multiline?: boolean; full?: boolean }[];
    button: string;
    accent: string;
    icon: string;
}> = {
    login: {
        title: 'Sign in to X Services',
        subtitle: 'Authenticate your registered nickname to access the GNUWorld CService Web Portal.',
        fields: [
            { key: 'nick', label: 'Nickname', type: 'text', placeholder: 'Your registered nick' },
            { key: 'password', label: 'Password', type: 'password', placeholder: 'Your X account password' },
        ],
        button: 'Sign In to Services Portal',
        accent: '#06b6d4',
        icon: 'fa-right-to-bracket',
    },
    register: {
        title: 'Create an X Account',
        subtitle: 'Register your nickname on X (GNUWorld CService). Account credentials will be emailed to you immediately.',
        fields: [
            { key: 'nick', label: 'Nickname', type: 'text', placeholder: 'Choose a nickname' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            { key: 'password', label: 'Password (optional)', type: 'password', placeholder: 'Leave blank to generate randomly' },
            { key: 'detail', label: 'Notes (optional)', type: 'textarea', placeholder: 'Anything the staff should know?', multiline: true },
        ],
        button: 'Register X Account',
        accent: '#a855f7',
        icon: 'fa-user-plus',
    },
    forgot: {
        title: 'Reset Your Password',
        subtitle: 'Enter your registered nickname and email to immediately reset your password.',
        fields: [
            { key: 'nick', label: 'Nickname', type: 'text', placeholder: 'Your registered nick' },
            { key: 'email', label: 'Registered Email', type: 'email', placeholder: 'Email used at registration' },
        ],
        button: 'Reset Password',
        accent: '#facc15',
        icon: 'fa-key',
    },
    complaints: {
        title: 'File a Complaint',
        subtitle: 'Complaints are reviewed by the Abuse Team within 48 hours. False claims may be actioned on.',
        fields: [
            { key: 'nick', label: 'Your Nickname', type: 'text', placeholder: 'YourNick' },
            { key: 'email', label: 'Email (contact)', type: 'email', placeholder: 'you@example.com' },
            { key: 'against', label: 'Reported User / Channel', type: 'text', placeholder: 'nick or #channel', full: true },
            { key: 'detail', label: 'Details', type: 'textarea', placeholder: 'What happened? Include timestamps / logs if possible.', multiline: true },
        ],
        button: 'Submit Complaint',
        accent: '#ef4444',
        icon: 'fa-flag',
    },
};

export default function AccountForm({ variant }: { variant: AccountFormVariant }) {
    const m = meta[variant];
    const [mounted, setMounted] = useState(false);
    const [status, setStatus] = useState<'idle' | 'sending' | 'redirecting' | 'sent' | 'error'>('idle');
    const [serverMsg, setServerMsg] = useState<string>('');
    const [verifiedUser, setVerifiedUser] = useState<{ username: string; password?: string } | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handlePageShow = (e: PageTransitionEvent) => {
            if (e.persisted) {
                setStatus('idle');
                setVerifiedUser(null);
            }
        };
        window.addEventListener('pageshow', handlePageShow);
        return () => window.removeEventListener('pageshow', handlePageShow);
    }, []);

    const performCserviceRedirect = (username: string, password: string) => {
        if (!username || !password) return;
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'https://services.nationchat.org/live/login.php';
        form.style.display = 'none';

        const u = document.createElement('input');
        u.type = 'hidden';
        u.name = 'username';
        u.value = username;
        form.appendChild(u);

        const p = document.createElement('input');
        p.type = 'hidden';
        p.name = 'password';
        p.value = password;
        form.appendChild(p);

        const r = document.createElement('input');
        r.type = 'hidden';
        r.name = 'redir';
        r.value = 'index.php';
        form.appendChild(r);

        document.body.appendChild(form);
        form.submit();
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget as HTMLFormElement);
        const fields: Record<string, string> = {};
        for (const f of m.fields) {
            const value = ((data.get(f.key) as string) ?? '').trim();
            if (value) fields[f.label || f.key] = value;
        }

        setStatus('sending');
        setServerMsg('');

        try {
            // Skip client throttle for login verification so user can retry a typo immediately
            const skipThrottle = variant === 'login';
            const res = await sendFormRequest(`[X Account] ${m.title}`, fields, skipThrottle);

            if (variant === 'login') {
                const authenticatedNick = (fields['Nickname'] || fields['nick'] || res.username || 'User') as string;
                const enteredPass = (fields['Password'] || fields['password'] || '') as string;
                setVerifiedUser({ username: authenticatedNick, password: enteredPass });
                setStatus('redirecting');

                // Option 1: Auto-redirect to GNUWorld CService Web Portal
                setTimeout(() => {
                    performCserviceRedirect(authenticatedNick, enteredPass);
                }, 100);
                return;
            }

            setStatus('sent');
            if (res?.message) {
                setServerMsg(res.message);
            }
        } catch (err: unknown) {
            setStatus('error');
            if (err instanceof Error) {
                setServerMsg(err.message);
            } else {
                setServerMsg('An unexpected error occurred. Please try again.');
            }
        }
    };

    const copyLoginCmd = () => {
        if (!verifiedUser) return;
        const cmd = `/login ${verifiedUser.username} ${verifiedUser.password || ''}`;
        navigator.clipboard.writeText(cmd.trim()).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    if (!mounted) return null;

    const inputCls = 'nc-input';

    const h = hero[variant];

    return (
        <>
            <PageHero
                eyebrow="X services"
                title={h.title}
                lede={m.subtitle}
                meta={h.meta}
            />
            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[560px]">
                        <div className="nc-card p-[28px] md:p-[34px]">

                    {/* Auto-Redirecting View for Login (Option 1) */}
                    {variant === 'login' && status === 'redirecting' && verifiedUser ? (
                        <div className="space-y-6 text-center py-6">
                            <div className="w-16 h-16 mx-auto rounded-2xl border border-[var(--border-color)] bg-[var(--feature-bg)] flex items-center justify-center text-[var(--forest)] text-2xl">
                                <i className="fa-solid fa-circle-notch fa-spin"></i>
                            </div>
                            <div>
                                <h2 className="font-serif text-[22px] leading-[1.25] text-[var(--ink)]">
                                    Redirecting to Services Portal...
                                </h2>
                                <p className="text-sm text-[var(--text-secondary)] mt-2">
                                    Logged in as <span className="text-[var(--forest)] font-mono font-semibold">{verifiedUser.username}</span>. Opening GNUWorld CService Dashboard.
                                </p>
                            </div>
                            <div className="max-w-md mx-auto space-y-[10px] rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[16px] text-[12.5px] leading-[20px] text-[var(--text-secondary)]">
                                <p>If your browser does not redirect automatically:</p>
                                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                                    <button
                                        type="button"
                                        onClick={() => performCserviceRedirect(verifiedUser.username, verifiedUser.password || '')}
                                        className="btn-primary h-[38px] rounded-[9px] px-[14px] text-[12.5px] font-semibold inline-flex items-center justify-center gap-2"
                                    >
                                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        Open CService Portal
                                    </button>
                                    <Link
                                        href={`/webchat?nick=${encodeURIComponent(verifiedUser.username)}`}
                                        className="h-[38px] rounded-[9px] border border-[var(--border-color)] px-[14px] text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 text-[var(--ink)]"
                                    >
                                        <i className="fa-solid fa-comments"></i>
                                        Launch WebChat
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ) : variant === 'login' && status === 'sent' && verifiedUser ? (
                        <div className="space-y-6">
                            <div className="rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[18px] text-[var(--ink)]">
                                <div className="flex items-center gap-3 mb-2">
                                    <i className="fa-solid fa-circle-check text-[var(--forest)] text-2xl"></i>
                                    <h2 className="font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                        Authenticated as <span className="text-[var(--forest)] font-mono">{verifiedUser.username}</span>
                                    </h2>
                                </div>
                                <p className="text-sm text-[var(--text-secondary)]">
                                    Your X Account credentials are active and verified against GNUWorld CService.
                                </p>
                            </div>

                            <div className="space-y-[10px] rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[16px]">
                                <div className="flex items-center justify-between nc-label">
                                    <span>IRC Client Login Command</span>
                                    <button
                                        type="button"
                                        onClick={copyLoginCmd}
                                        className="text-[var(--forest)] hover:text-[var(--ink)] transition-colors flex items-center gap-1.5"
                                    >
                                        <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`}></i>
                                        <span>{copied ? 'Copied' : 'Copy'}</span>
                                    </button>
                                </div>
                                <div className="font-mono text-sm text-[var(--ink)] break-all select-all rounded-[8px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[10px] text-[#dcebe1]">
                                    /login {verifiedUser.username} {verifiedUser.password || '••••••••'}
                                </div>
                                <p className="text-[12.5px] leading-[20px] text-[var(--text-secondary)]">
                                    Paste this command in your IRC client status window or perform list.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => performCserviceRedirect(verifiedUser.username, verifiedUser.password || '')}
                                    className="btn-primary h-[46px] flex-1 rounded-[9px] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2"
                                >
                                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                    Open CService Web Portal
                                </button>
                                <Link
                                    href={`/webchat?nick=${encodeURIComponent(verifiedUser.username)}`}
                                    className="h-[46px] rounded-[9px] border border-[var(--border-color)] px-[18px] text-[13.5px] font-semibold text-[var(--ink)] inline-flex items-center justify-center"
                                >
                                    <i className="fa-solid fa-comments mr-2"></i>
                                    WebChat
                                </Link>
                            </div>
                        </div>
                    ) : variant === 'register' && status === 'sent' ? (
                        <div className="space-y-6">
                            <div className="rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[18px] text-[var(--ink)]">
                                <div className="flex items-center gap-3 mb-2">
                                    <i className="fa-solid fa-circle-check text-[var(--forest)] text-2xl"></i>
                                    <h2 className="font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                        X Account Registered Successfully!
                                    </h2>
                                </div>
                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                    {serverMsg || 'Your account credentials have been created and dispatched to your email address.'}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Link
                                    href="/account"
                                    className="btn-primary h-[46px] flex-1 rounded-[9px] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2"
                                >
                                    <i className="fa-solid fa-right-to-bracket"></i>
                                    Sign In to Services Portal
                                </Link>
                                <Link
                                    href="/webchat"
                                    className="h-[46px] rounded-[9px] border border-[var(--border-color)] px-[18px] text-[13.5px] font-semibold text-[var(--ink)] inline-flex items-center justify-center"
                                >
                                    Launch WebChat
                                </Link>
                            </div>
                        </div>
                    ) : variant === 'complaints' && status === 'sent' ? (
                        <div className="space-y-6">
                            <div className="rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[18px] text-[var(--ink)]">
                                <div className="flex items-center gap-3 mb-2">
                                    <i className="fa-solid fa-clipboard-check text-[var(--forest)] text-2xl"></i>
                                    <h2 className="font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                        Complaint Submitted
                                    </h2>
                                </div>
                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                    {serverMsg || 'Your complaint has been logged and delivered directly to the NationCHAT Abuse Team. We investigate all valid reports within 48 hours.'}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Link
                                    href="/account"
                                    className="btn-primary h-[46px] flex-1 rounded-[9px] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2"
                                >
                                    <i className="fa-solid fa-arrow-left"></i>
                                    Back to Account Services
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStatus('idle');
                                        setServerMsg('');
                                    }}
                                    className="h-[46px] rounded-[9px] border border-[var(--border-color)] px-[18px] text-[13.5px] font-semibold text-[var(--ink)] inline-flex items-center justify-center"
                                >
                                    Submit Another Report
                                </button>
                            </div>
                        </div>
                    ) : variant === 'forgot' && status === 'sent' ? (
                        <div className="space-y-6">
                            <div className="rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[18px] text-[var(--ink)]">
                                <div className="flex items-center gap-3 mb-2">
                                    <i className="fa-solid fa-envelope-circle-check text-[var(--forest)] text-2xl"></i>
                                    <h2 className="font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                        Password Reset Dispatched
                                    </h2>
                                </div>
                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                    {serverMsg || 'A new temporary password has been generated and sent to your registered email address.'}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Link
                                    href="/account"
                                    className="btn-primary h-[46px] flex-1 rounded-[9px] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2"
                                >
                                    <i className="fa-solid fa-right-to-bracket"></i>
                                    Proceed to Sign In
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStatus('idle');
                                        setServerMsg('');
                                    }}
                                    className="h-[46px] rounded-[9px] border border-[var(--border-color)] px-[18px] text-[13.5px] font-semibold text-[var(--ink)] inline-flex items-center justify-center"
                                >
                                    Reset Another Nick
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={submit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                                {m.fields.map((f) => (
                                    <div key={f.key} className={`space-y-1.5 ${f.multiline || f.full ? 'sm:col-span-2' : ''}`}>
                                        <label className="block nc-label mb-[7px]">{f.label}</label>
                                        {f.multiline ? (
                                            <textarea name={f.key} rows={5} className={`${inputCls} resize-none`} placeholder={f.placeholder} required={!f.label.includes('(optional)')}></textarea>
                                        ) : (
                                            <input name={f.key} type={f.type} className={inputCls} placeholder={f.placeholder} required={!f.label.includes('(optional)')} />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {status === 'sent' && serverMsg && (
                                <div className="flex items-start gap-[10px] rounded-[10px] border border-[#9fc3b0] bg-[#eef5ef] p-[14px] text-[13.5px] leading-[22px] text-[var(--ink)]">
                                    <i className="fa-solid fa-circle-check text-[var(--forest)] mt-0.5 text-base"></i>
                                    <span>{serverMsg}</span>
                                </div>
                            )}
                            {status === 'error' && serverMsg && (
                                <div className="flex items-start gap-[10px] rounded-[10px] border border-[#c98a86] bg-[#f7ebe9] p-[14px] text-[13.5px] leading-[22px] text-[#7a2f2a]">
                                    <i className="fa-solid fa-triangle-exclamation text-[#a5413a] mt-0.5 text-base"></i>
                                    <span>{serverMsg}</span>
                                </div>
                            )}

                            <button type="submit" disabled={status === 'sending' || status === 'redirecting'} className="btn-primary h-[48px] w-full rounded-[9px] text-[14.5px] font-semibold disabled:opacity-60">
                                {status === 'sending' ? (
                                    <span className="flex items-center justify-center gap-2"><i className="fa-solid fa-circle-notch fa-spin"></i> Authenticating...</span>
                                ) : status === 'redirecting' ? (
                                    <span className="flex items-center justify-center gap-2"><i className="fa-solid fa-circle-notch fa-spin"></i> Redirecting to Portal...</span>
                                ) : status === 'sent' ? (
                                    <>{m.button} processed <i className="fa-solid fa-check ml-2"></i></>
                                ) : status === 'error' ? (
                                    <>Try again <i className="fa-solid fa-rotate-left ml-2"></i></>
                                ) : (
                                    <>{m.button} <i className="fa-solid fa-arrow-right ml-1"></i></>
                                )}
                            </button>
                        </form>
                    )}

                    {/* Quick navigation links */}
                    <div className="flex flex-wrap items-center justify-between gap-[10px] mt-[20px] pt-[16px] border-t border-[var(--border-color)] text-[13px] text-[var(--text-secondary)]">
                        {variant === 'login' ? (
                            <>
                                <Link href="/account/forgot" className="hover:text-[var(--forest)] transition-colors">
                                    Forgot your password?
                                </Link>
                                <Link href="/account/register" className="hover:text-[var(--forest)] transition-colors">
                                    Need an account? <span className="text-[var(--forest)] font-semibold">Register</span>
                                </Link>
                            </>
                        ) : variant === 'forgot' ? (
                            <>
                                <Link href="/account" className="hover:text-[var(--forest)] transition-colors">
                                    Remembered your password? <span className="text-[var(--forest)] font-semibold">Sign in</span>
                                </Link>
                                <Link href="/account/register" className="hover:text-[var(--forest)] transition-colors">
                                    Create new account
                                </Link>
                            </>
                        ) : variant === 'register' ? (
                            <>
                                <Link href="/account" className="hover:text-[var(--forest)] transition-colors">
                                    Already have an account? <span className="text-[var(--forest)] font-semibold">Sign in</span>
                                </Link>
                                <Link href="/account/forgot" className="hover:text-[var(--forest)] transition-colors">
                                    Forgot password?
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/account" className="hover:text-[var(--forest)] transition-colors">
                                    Account Services
                                </Link>
                                <Link href="/contact" className="hover:text-[var(--forest)] transition-colors">
                                    Contact Support
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="mt-[18px] border-t border-[var(--border-color)] pt-[16px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                        {variant === 'login' ? (
                            <span>
                                Signing in authenticates your account against <span className="font-mono text-[var(--forest)]">X (GNUWorld CService)</span> and logs you directly into the web services portal.
                                To join IRC immediately instead, use <Link href="/webchat" className="text-[var(--forest)] hover:underline">WebChat</Link> or <span className="font-mono">/login &lt;nick&gt; &lt;pass&gt;</span>.
                            </span>
                        ) : variant === 'register' ? (
                            <span>
                                Nickname registration on <span className="font-mono text-[var(--forest)]">X (GNUWorld CService)</span> is automated.
                                Your account will be created immediately, and credentials will be emailed to your inbox.
                            </span>
                        ) : variant === 'forgot' ? (
                            <span>
                                Password reset on <span className="font-mono text-[var(--forest)]">X Services</span> is automated.
                                A new secure password will be generated and dispatched immediately to your registered email address.
                            </span>
                        ) : (
                            <span>
                                Submissions are delivered straight to the network team&apos;s inbox and handled promptly. You can also
                                reach them any time on IRC with <span className="font-mono">/msg X help</span>.
                            </span>
                        )}
                    </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}