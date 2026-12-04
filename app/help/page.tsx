'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

interface Cmd {
    cmd: string;
    desc: string;
    section: string;
    example?: string;
    hidden?: boolean;
}

const commands: Cmd[] = [
    // --- Basics ---
    { cmd: '/join', desc: 'Join a channel. If it does not exist, it is created.', section: 'Basics', example: '/join #NationCHAT' },
    { cmd: '/part', desc: 'Leave a channel.', section: 'Basics', example: '/part #NationCHAT' },
    { cmd: '/nick', desc: 'Change your current nickname.', section: 'Basics', example: '/nick CoolName' },
    { cmd: '/quit', desc: 'Disconnect from the network.', section: 'Basics', example: '/quit See you later!' },
    { cmd: '/msg', desc: 'Send a private message to a user.', section: 'Basics', example: '/msg BOSS hello!' },
    { cmd: '/me', desc: 'Send an action message to the channel.', section: 'Basics', example: '/me waves hello' },
    { cmd: '/away', desc: 'Mark yourself as away. Use /away again to return.', section: 'Basics', example: '/away grabbing coffee' },
    { cmd: '/back', desc: 'Clear your away status.', section: 'Basics', example: '/back' },
    { cmd: '/whois', desc: 'Get detailed info about a user.', section: 'Basics', example: '/whois Blacklist3d' },
    { cmd: '/list', desc: 'Show the list of public channels and their topics.', section: 'Basics', example: '/list' },
    { cmd: '/topic', desc: 'View or change the channel topic.', section: 'Basics', example: '/topic Welcome to #NationCHAT!', hidden: true },
    { cmd: '/notice', desc: 'Send a notice (private, can be ignored) to a user.', section: 'Basics', example: '/notice Friend hi there' },
    { cmd: '/ping', desc: 'Check your connection latency.', section: 'Basics', example: '/ping' },
    { cmd: '/clear', desc: 'Clear the current chat window.', section: 'Basics', example: '/clear' },

    // --- X Service (GNUWorld, Undernet style) ---
    // Taken from X's own help texts on the live network. There is no
    // NickServ/ChanServ/MemoServ: usernames and channels are both handled by X,
    // and passwords are managed on services.nationchat.org.
    { cmd: '/msg X hello', desc: 'Start creating your X username (or register at services.nationchat.org).', section: 'X Services', example: '/msg X hello' },
    { cmd: '/msg x@channels.nationchat.org login', desc: 'Log in to your username on every channel you have access to at once.', section: 'X Services', example: '/msg x@channels.nationchat.org login MyUser MyPass' },
    { cmd: '/mode <nick> +x', desc: 'After logging in, hide your host as username.users.nationchat.org.', section: 'X Services', example: '/mode MyNick +x' },
    { cmd: '/msg X info', desc: 'Show information about a username: nick, last seen, language, suspension.', section: 'X Services', example: '/msg X info BOSS' },
    { cmd: '/msg X verify', desc: 'Show whether a nick is logged in, with which username, and if they are staff.', section: 'X Services', example: '/msg X verify Nick' },
    { cmd: '/msg X op', desc: 'Op yourself or others in a channel where you have access.', section: 'X Services', example: '/msg X op #NationCHAT' },
    { cmd: '/msg X voice', desc: 'Voice one or more users in your channel.', section: 'X Services', example: '/msg X voice #NationCHAT Friend' },
    { cmd: '/msg X invite', desc: 'Make X invite you into your channel (e.g. when it is +i or +k).', section: 'X Services', example: '/msg X invite #MyChannel' },
    { cmd: '/msg X access', desc: 'Look up who has access to a channel, and at what level.', section: 'X Services', example: '/msg X access #MyChannel *' },
    { cmd: '/msg X adduser', desc: 'Add a username to your channel userlist (below your own level).', section: 'X Services', example: '/msg X adduser #MyChannel Friend 100' },
    { cmd: '/msg X chaninfo', desc: 'Show a channel\'s registration details.', section: 'X Services', example: '/msg X chaninfo #NationCHAT' },
    { cmd: '/msg X showcommands', desc: 'List every X command available to you in a channel.', section: 'X Services', example: '/msg X showcommands #MyChannel' },

    // --- Channel Ops ---
    { cmd: '/kick', desc: 'Kick a user from the channel (requires op).', section: 'Channel Ops', example: '/kick Spammer Go away' },
    { cmd: '/ban', desc: 'Ban a hostmask from the channel (requires op).', section: 'Channel Ops', example: '/ban Spammer!*@*' },
    { cmd: '/kickban', desc: 'Ban and kick in one action (requires op).', section: 'Channel Ops', example: '/kickban Spammer bye' },
    { cmd: '/mode', desc: 'Change channel or user modes.', section: 'Channel Ops', example: '/mode #NationCHAT +o Nick' },
    { cmd: '/invite', desc: 'Invite a user to an invite-only channel.', section: 'Channel Ops', example: '/invite Friend #Secret' },
    { cmd: '/deop', desc: 'Remove channel operator status (requires op).', section: 'Channel Ops', example: '/deop Nick' },
    { cmd: '/voice', desc: 'Give someone voice (requires op).', section: 'Channel Ops', example: '/voice Friend' },
    { cmd: '/hop', desc: 'Leave and immediately rejoin the current channel.', section: 'Channel Ops', example: '/hop' },
];

const sections = ['Basics', 'X Services', 'Channel Ops'];

const faqs = [
    { q: 'How do I register my nickname?', a: 'NationCHAT uses GNUWorld (Undernet-style) services, so you register a username with X rather than a nickname. Create it at services.nationchat.org or start with `/msg X hello`. Each session, log in with `/msg x@channels.nationchat.org login <username> <password>`.' },
    { q: 'What is the Webchat?', a: 'The webchat lets you connect to the network directly in your browser, no IRC client needed. Open it from the "Connect Now" button.' },
    { q: 'Do you offer IPv6 access?', a: 'Yes, and we are proud to have been the first network on GNUWorld services to offer IPv6. Use irc6.nationchat.org, or newyork6 / sanjose6.nationchat.org.' },
    { q: 'How do I get a custom vHost?', a: 'Log in to X and set `/mode YourNick +x` to hide your host as username.users.nationchat.org. For a custom vhost, send a request on the Vhost page or ask the Vhost Team in #help.' },
    { q: 'What is the BNC service?', a: 'Our free ZNC bouncer fleet keeps your nick and connections alive 24/7. Request an account in #NationBNC.' },
    { q: 'Someone is harassing me? What do I do?', a: 'Ignore them, and report to the Abuse Team in #help or via our Complaints form. Do not engage or retaliate.' },
    { q: 'Can I link my own server?', a: 'Yes. We accept stable, high-bandwidth servers. Review the requirements in Applications or contact the Routing Committee.' },
    { q: 'Is my private data logged?', a: 'No. Private messages are not logged, and connection logs are purged after 48 hours.' },
];

const references = [
    { title: 'FAQ', href: '/help/faq', desc: 'Short answers to the questions the Help Team hears most.' },
    { title: 'User commands', href: '/help/user-commands', desc: 'Every core client command, with syntax and examples.' },
    { title: 'Channel modes', href: '/help/channel-modes', desc: 'The flags that control who can join, speak and stay.' },
    { title: 'User modes', href: '/help/user-modes', desc: 'Nickname-level flags such as +B, +x and +R.' },
    { title: 'X commands', href: '/help/x-commands', desc: 'The GNUWorld services bot, documented in nine languages.' },
    { title: 'Bot commands', href: '/help/bot-commands', desc: 'Weather, horoscope, YouTube, radio and VIP channel tools.' },
    { title: 'ZNC commands', href: '/help/znc-commands', desc: 'Bouncer commands for the free 24/7 ZNC fleet.' },
    { title: 'IRC abbreviations', href: '/help/irc-abbreviations', desc: 'The lingo people actually type in channels.' },
    { title: 'Help channels', href: '/help/help-channels', desc: 'Where to ask, and which channel fits your question.' },
];

export default function HelpPage() {
    const [query, setQuery] = useState('');
    const [section, setSection] = useState<'All' | string>('All');

    const filtered = useMemo(() => {
        return commands.filter((c) => {
            const matchesSection = section === 'All' || c.section === section;
            const matchesQuery =
                !query ||
                c.cmd.toLowerCase().includes(query.toLowerCase()) ||
                c.desc.toLowerCase().includes(query.toLowerCase());
            return matchesSection && matchesQuery;
        });
    }, [query, section]);

    return (
        <main>
            <PageHero
                eyebrow="Command center"
                title="Help & guidelines."
                lede="Everything you need to get the most out of NationCHAT: slash commands, services, channel modes and the people who answer when you are stuck."
                meta={[
                    { label: 'Commands', value: `${commands.length}` },
                    { label: 'References', value: `${references.length}` },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="Command index"
                title="Find the exact command."
                lede="Search by command or by what you are trying to do, then filter down to basics, X services or channel ops."
            >
                <div className="flex flex-col gap-[18px] md:flex-row md:items-center md:justify-between mb-[24px]">
                    <div className="relative w-full md:max-w-[380px]">
                        <i className="fa-solid fa-magnifying-glass absolute left-[14px] top-1/2 -translate-y-1/2 text-[13px] text-[var(--text-secondary)]" aria-hidden="true"></i>
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search commands (e.g. register, kick, vhost)…"
                            aria-label="Search commands"
                            className="nc-input"
                            style={{ paddingLeft: '38px' }}
                        />
                    </div>
                    <div className="flex flex-wrap gap-[8px]">
                        {['All', ...sections].map((s) => (
                            <button
                                key={s}
                                onClick={() => setSection(s)}
                                className={`h-[32px] rounded-full border px-[14px] text-[12.5px] font-medium transition-colors ${
                                    section === s
                                        ? 'bg-[var(--forest-ink)] text-[#f4f7f4] border-[var(--forest-ink)]'
                                        : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--forest)] hover:text-[var(--ink)]'
                                }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="nc-label mb-[16px]">
                    {filtered.length} {filtered.length === 1 ? 'command' : 'commands'}
                </p>

                {filtered.length === 0 ? (
                    <p className="py-[28px] text-[14px] text-[var(--text-secondary)]">
                        No commands match “{query}”.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                        {filtered.map((c) => (
                            <div key={c.cmd} className="nc-card nc-card-hover p-[18px] flex flex-col">
                                <code className="self-start rounded-[5px] border border-[var(--border-color)] bg-[var(--feature-bg)] px-[8px] py-[3px] font-mono text-[12px] leading-[18px] text-[var(--forest)] dark:text-[#7fd0a8]">
                                    {c.cmd}
                                </code>
                                <p className="mt-[10px] text-[13.5px] leading-[21px] text-[var(--text-secondary)]">{c.desc}</p>
                                {c.example && (
                                    <p className="mt-[6px] truncate font-mono text-[11.5px] leading-[18px] text-[var(--text-secondary)]">
                                        <span className="text-[var(--forest)] dark:text-[#7fd0a8]">→</span> {c.example}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="FAQ"
                title="Questions we hear most."
                lede="The quick answers first. If yours is not here, the Help Team is one message away."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {faqs.map((f) => (
                        <div key={f.q} className="nc-card p-[24px]">
                            <h3 className="font-serif text-[19px] leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">{f.q}</h3>
                            <p className="mt-[10px] text-[14px] leading-[23px] text-[var(--text-secondary)]">{f.a}</p>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageSection
                eyebrow="Reference library"
                title="Go deeper."
                lede="Nine reference pages, from client commands to bouncer flags, kept current by the same team that runs the network."
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
                    {references.map((r) => (
                        <Link key={r.href} href={r.href} className="nc-card nc-card-hover p-[22px] group flex flex-col">
                            <h3 className="font-serif text-[19px] leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">{r.title}</h3>
                            <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{r.desc}</p>
                            <span className="mt-auto pt-[16px] inline-flex items-center gap-[7px] text-[13px] font-medium text-[var(--accent)]">
                                Open reference
                                <span aria-hidden="true" className="transition-transform group-hover:translate-x-[2px]">→</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Still stuck?"
                lede="Ask your question in #help and a human will pick it up, day or night. No bots reading from a script."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/contact"
                secondaryLabel="Contact support"
            />
        </main>
    );
}
