'use client';

import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero';

export default function GeneratorPage() {
    const [nick, setNick] = useState('Guest');
    const [channel, setChannel] = useState('NationCHAT');
    const [server, setServer] = useState('');
    const [title, setTitle] = useState('NationCHAT');
    const [copied, setCopied] = useState(false);

    // Debounced mirror of the form values. The live preview iframe reconnects
    // to the real IRC network on every remount, so updating it per keystroke
    // flooded the gateway with connections while the user typed a nickname.
    const [preview, setPreview] = useState({ nick: 'Guest', channel: 'NationCHAT', server: '', title: 'NationCHAT' });
    useEffect(() => {
        const t = setTimeout(() => {
            setPreview({
                nick: nick || 'Guest',
                channel: (channel || 'NationCHAT').replace(/^#/, ''),
                server,
                title: title || 'NationCHAT',
            });
        }, 800);
        return () => clearTimeout(t);
    }, [nick, channel, server, title]);

    const embedUrl = () => {
        const p = new URLSearchParams({ nick: nick || 'Guest', channel: channel || 'NationCHAT', title: title || 'NationCHAT' });
        if (server.trim()) p.set('server', server.trim());
        return `${typeof window !== 'undefined' ? window.location.origin : ''}/webchat-embed?${p.toString()}`;
    };

    const htmlSnippet = () =>
`<!-- NationCHAT Webchat Widget -->
<div id="nationchat-chat"></div>
<iframe
  src="${embedUrl()}"
  width="100%"
  height="500"
  style="border:0;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.3)"
  allow="clipboard-write"
  loading="lazy"
></iframe>`;

    const copy = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard may be blocked in insecure contexts
        }
    };

    return (
        <>
            <PageHero
                eyebrow="Embed widget"
                title="Webchat generator."
                lede="Put a live NationCHAT chat on your website in under a minute. Configure it, preview the real thing, then copy the embed code."
                meta={[
                    { label: 'Format', value: 'iframe' },
                    { label: 'Height', value: '500px' },
                    { label: 'Setup', value: '1 minute' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12 lg:items-start">
                        {/* Builder */}
                        <div className="space-y-[18px] lg:col-span-5">
                            <div className="nc-card p-[26px] md:p-[30px]">
                            <span className="eyebrow">Widget settings</span>
                            <div className="mt-[22px] space-y-[18px]">
                                <div>
                                    <label htmlFor="nick" className="block nc-label mb-[7px]">
                                        Default nickname
                                    </label>
                                    <input id="nick" className="nc-input" value={nick} onChange={(e) => setNick(e.target.value)} placeholder="Guest" />
                                </div>
                                <div>
                                    <label htmlFor="channel" className="block nc-label mb-[7px]">
                                        Channel
                                    </label>
                                    <input
                                        id="channel"
                                        className="nc-input"
                                        value={channel}
                                        onChange={(e) => setChannel(e.target.value.replace(/^#/, ''))}
                                        placeholder="NationCHAT"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="title" className="block nc-label mb-[7px]">
                                        Widget title
                                    </label>
                                    <input id="title" className="nc-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="NationCHAT" />
                                </div>
                                <div>
                                    <label htmlFor="server" className="block nc-label mb-[7px]">
                                        Server (optional)
                                    </label>
                                    <select id="server" className="nc-input" value={server} onChange={(e) => setServer(e.target.value)}>
                                        <option value="">Round robin (default)</option>
                                        <option value="newyork.nationchat.org">New York</option>
                                    </select>
                                </div>
                            </div>
                            <p className="mt-[22px] border-t border-[var(--border-color)] pt-[16px] text-[13px] leading-[22px] text-[var(--text-secondary)]">
                                The preview connects to the live network. Send a message to test it. Everything here is
                                free and needs no account.
                            </p>
                        </div>

                        <div className="nc-card p-[24px]">
                            <span className="nc-label">Good to know</span>
                            <ul className="mt-[14px] space-y-[10px]">
                                {[
                                    ['No account required', 'Guests can chat immediately; registered nicks keep their identity.'],
                                    ['Any website', 'A plain iframe works on static hosts, WordPress, Ghost and custom apps.'],
                                    ['IPv4 + IPv6', 'Uses the round robin by default, or pin a specific server above.'],
                                ].map(([title, text]) => (
                                    <li key={title} className="text-[13px] leading-[21px] text-[var(--text-secondary)]">
                                        <span className="font-semibold text-[var(--ink)]">{title}.</span> {text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        </div>

                        {/* Preview + code */}
                        <div className="space-y-[24px] lg:col-span-7">
                            <div className="nc-card p-[20px]">
                                <div className="mb-[14px] flex items-center justify-between gap-[12px]">
                                    <span className="eyebrow">Live preview</span>
                                    <span className="flex items-center gap-[7px] font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                                        <span className="h-[6px] w-[6px] rounded-full bg-[var(--accent)]" />
                                        connected
                                    </span>
                                </div>
                                <div className="overflow-hidden rounded-[10px] border border-[var(--border-color)]">
                                    <iframe
                                        src={`${typeof window !== 'undefined' ? window.location.origin : ''}/webchat-embed?nick=${encodeURIComponent(preview.nick)}&channel=${encodeURIComponent(preview.channel)}&title=${encodeURIComponent(preview.title)}${preview.server ? `&server=${encodeURIComponent(preview.server)}` : ''}`}
                                        width="100%"
                                        height="320"
                                        style={{ border: 0 }}
                                    />
                                </div>
                            </div>

                            <div className="nc-card p-[20px]">
                                <div className="mb-[14px] flex items-center justify-between gap-[12px]">
                                    <span className="eyebrow">Embed code</span>
                                    <button
                                        type="button"
                                        onClick={() => copy(htmlSnippet())}
                                        className="btn-ghost h-[34px] rounded-[8px] px-[14px] text-[12.5px] font-semibold"
                                    >
                                        {copied ? 'Copied' : 'Copy code'}
                                    </button>
                                </div>
                                <pre className="nc-pre overflow-x-auto text-[11.5px] leading-[19px]" style={{ whiteSpace: 'pre' }}>{htmlSnippet()}</pre>
                                <p className="mt-[14px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                    Paste this anywhere in your HTML. Keep{' '}
                                    <code className="font-mono text-[12px]">NEXT_PUBLIC_GATEWAY_URL</code> reachable for the gateway.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
