import Link from 'next/link';
import TerminalMock from './components/TerminalMock';
import {
    GlobeIcon,
    ShieldIcon,
    LayersIcon,
    LaptopIcon,
    ServerIcon,
    UserRoundIcon,
    SmartphoneIcon,
    HistoryIcon,
    LockIcon,
    ChatBubbleIcon,
    SendGlyph,
} from './components/icons';

export const metadata = {
    title: {
        absolute: 'NationCHAT - Free Modern IRC Network, WebChat & Community',
    },
    description: 'Welcome to NationCHAT. The place where fun begins. Connect, chat, and build communities on our secure and fast IRC network - online since 2014.',
    alternates: {
        canonical: '/',
    },
};

const services = [
    { name: 'Username Registration', via: 'services.nationchat.org', cmd: '/msg X hello', desc: 'Create your permanent account handle with GNUWorld X.' },
    { name: 'Login to X', via: 'X@channels.nationchat.org', cmd: '/msg x@channels.nationchat.org login <user> <pass>', desc: 'Authenticate your session securely on connect.' },
    { name: 'Hidden Host (+x)', via: 'user mode', cmd: '/mode YourNick +x', desc: 'Mask your IP address behind an encrypted vhost cloak.' },
    { name: 'Channel Ops', via: 'X', cmd: '/msg X op #channel [nick]', desc: 'Request op privileges in channels you register or manage.' },
    { name: 'Access Control', via: 'X', cmd: '/msg X adduser #channel <user> <level>', desc: 'Assign permanent access levels (500, 400, 100, 50).' },
    { name: 'User Verification', via: 'X', cmd: '/msg X verify <nick>', desc: 'Confirm registration status and access level of any nick.' },
];

const steps = [
    {
        n: '01',
        title: 'Pick a server',
        desc: 'Connect to irc.nationchat.org on port +6697 (SSL) or 6667. GeoDNS automatically routes you to the closest node in North America or Europe.',
    },
    {
        n: '02',
        title: 'Choose a nickname',
        desc: 'Enter any handle in your web browser for instant access, or configure SASL authentication in your favorite desktop or mobile client.',
    },
    {
        n: '03',
        title: 'Start chatting',
        desc: 'Join #NationCHAT, #help, or #IdleRPG. Say hello and meet friendly operators and chatters worldwide.',
    },
];

export default function Home() {
    return (
        <main className="flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)]">
            {/* ============ HERO, matches the editorial redesign mock-up ============ */}
            <section className="relative overflow-hidden bg-[var(--hero-bg)]">
                {/* Foggy conifer photo, fading into the page on its left edge */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2 pointer-events-none select-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/hero-forest-wide.jpg"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-[50%_50%] brightness-[1.1] saturate-[0.86]"
                    />
                    {/* atmospheric haze to match the mock-up's misty photo treatment */}
                    <div className="absolute inset-0 hero-photo-haze" />
                    <div className="absolute inset-0 hero-photo-fade" />
                </div>

                <div className="nc-container relative">
                    <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[474px]">
                        {/* Left: copy + actions */}
                        <div className="lg:col-span-6 pt-[34px] lg:pt-[40px] pb-[44px] lg:pb-[45px] relative z-10">
                            <span className="eyebrow">The IRC network for real communities</span>

                            <h1 className="font-serif font-bold text-[40px] sm:text-[52px] lg:text-[58px] xl:text-[75px] leading-[1.04] lg:leading-[72px] tracking-[-0.034em] text-[var(--ink)] mt-[15px] lg:mt-[16px]">
                                Real-time chat,
                                <br />
                                without the noise.
                            </h1>

                            <p className="mt-[18px] lg:mt-[12px] text-[17px] lg:text-[20px] leading-[26px] lg:leading-[28px] text-[#4c5652] dark:text-[var(--text-secondary)] max-w-[420px] xl:max-w-[560px]">
                                A fast, independent IRC network built for people who value open conversation, reliable infrastructure, and control.
                            </p>

                            <div className="mt-[30px] lg:mt-[29px] flex flex-wrap items-center gap-x-[8px] gap-y-[10px] sm:gap-[17px]">
                                <Link
                                    href="/webchat"
                                    className="btn-primary h-[43px] px-[14px] sm:px-[29px] rounded-[9px] inline-flex items-center justify-center whitespace-nowrap text-[15px] sm:text-[15.5px] font-medium"
                                >
                                    Start chatting
                                </Link>
                                <Link
                                    href="/servers"
                                    className="btn-ghost h-[43px] px-[14px] sm:px-[29px] rounded-[9px] inline-flex items-center justify-center whitespace-nowrap text-[15px] sm:text-[15.5px] font-medium"
                                >
                                    Explore the network
                                </Link>
                            </div>

                            <div className="mt-[32px] lg:mt-[32px] w-full max-w-[491px] h-px bg-[#cbd1ca] dark:bg-[var(--border-color)]" />

                            <div className="mt-[14px] flex flex-wrap items-center gap-x-[33px] gap-y-2 font-mono text-[12px] text-[#2f4341] dark:text-[var(--text-secondary)]">
                                <span className="whitespace-nowrap">EST. 2014</span>
                                <span className="w-px h-[15px] bg-[#9aa79f] dark:bg-[var(--border-color)]" />
                                <span className="whitespace-nowrap">IPv4 / IPv6</span>
                                <span className="w-px h-[15px] bg-[#9aa79f] dark:bg-[var(--border-color)]" />
                                <span className="whitespace-nowrap">TLS +6697</span>
                                <span className="w-px h-[15px] bg-[#9aa79f] dark:bg-[var(--border-color)]" />
                                <Link href="/webchat" className="whitespace-nowrap hover:text-[var(--accent)] transition-colors">
                                    24/7 #help
                                </Link>
                            </div>
                        </div>

                        {/* Right: live chat mock-up */}
                        <div className="lg:col-span-6 relative z-10 pb-[44px] lg:pb-0">
                            <div className="lg:absolute lg:top-[44px] lg:right-0 xl:top-[47px] xl:right-[55px] w-full max-w-[598px] mx-auto lg:mx-0">
                                <TerminalMock className="lg:min-h-[370px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PILLARS BAND ============ */}
            <section className="bg-[var(--feature-bg)] border-y border-[var(--border-color)]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 md:grid-cols-[419fr_515fr_446fr]">
                        {/* Pillar 1 */}
                        <div className="flex items-center gap-[37px] py-[30px] md:py-[88px] md:pr-[28px]">
                            <GlobeIcon className="nc-icon -ml-[3px] w-[46px] h-[46px] md:w-[54px] md:h-[54px] shrink-0" strokeWidth={1.6} />
                            <div>
                                <h3 className="font-serif font-semibold text-[24px] md:text-[26px] leading-[30px] text-[var(--ink)]">3 global regions</h3>
                                <p className="mt-[6px] text-[15px] md:text-[16px] leading-[22px] text-[#5e6b64] dark:text-[var(--text-secondary)] [word-spacing:3px]">
                                    New York · San Jose · Nuremberg
                                </p>
                            </div>
                        </div>

                        {/* Pillar 2 */}
                        <div className="relative flex items-center gap-[37px] py-[30px] md:py-[88px] md:pl-[59px] md:pr-[28px]">
                            <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-[76px] bg-[var(--border-color)]" />
                            <ShieldIcon className="nc-icon -ml-[3px] w-[46px] h-[46px] md:w-[54px] md:h-[54px] shrink-0" strokeWidth={1.6} />
                            <div>
                                <h3 className="font-serif font-semibold text-[24px] md:text-[26px] leading-[30px] text-[var(--ink)]">Privacy by default</h3>
                                <p className="mt-[6px] text-[15px] md:text-[16px] leading-[22px] text-[#5e6b64] dark:text-[var(--text-secondary)] [word-spacing:3px]">
                                    Host cloaking when you connect
                                </p>
                            </div>
                        </div>

                        {/* Pillar 3 */}
                        <div className="relative flex items-center gap-[37px] py-[30px] md:py-[88px] md:pl-[58px]">
                            <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-[76px] bg-[var(--border-color)]" />
                            <LayersIcon className="nc-icon -ml-[3px] w-[46px] h-[46px] md:w-[54px] md:h-[54px] shrink-0" strokeWidth={1.6} />
                            <div>
                                <h3 className="font-serif font-semibold text-[24px] md:text-[26px] leading-[30px] text-[var(--ink)]">Built on IRC</h3>
                                <p className="mt-[6px] text-[15px] md:text-[16px] leading-[22px] text-[#5e6b64] dark:text-[var(--text-secondary)] [word-spacing:3px]">
                                    Open protocol. Real community.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ FEATURES ============ */}
            <section className="bg-[var(--bg-main)] pt-[46px] md:pt-[92px] pb-[64px] md:pb-[88px]">
                <div className="nc-container">
                    <h2 className="font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[47px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                        Everything you need to connect.
                    </h2>

                    <div className="mt-[30px] md:mt-[30px] grid grid-cols-1 md:grid-cols-[452fr_475fr_453fr]">
                        <div className="relative flex items-start gap-[30px] py-[26px] md:py-0 md:pr-[30px]">
                            <LaptopIcon className="nc-icon -ml-[5px] w-[56px] h-[56px] md:w-[64px] md:h-[64px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                            <div>
                                <h3 className="font-serif font-semibold text-[22px] md:text-[24px] leading-[30px] text-[var(--ink)]">Chat in your browser</h3>
                                <p className="mt-[8px] text-[16px] md:text-[17px] leading-[25px] md:min-h-[50px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                                    Join instantly, no client required.
                                </p>
                                <Link
                                    href="/webchat"
                                    className="inline-flex items-center gap-2 mt-[14px] text-[14px] font-medium text-[var(--accent)] hover:underline"
                                >
                                    Launch Webchat <span aria-hidden>→</span>
                                </Link>
                            </div>
                        </div>

                        <div className="relative flex items-start gap-[30px] py-[26px] md:py-0 md:pl-[38px] md:pr-[8px]">
                            <span className="hidden md:block absolute left-0 top-0 w-px h-[128px] bg-[var(--border-color)]" />
                            <ServerIcon className="nc-icon -ml-[5px] w-[56px] h-[56px] md:w-[64px] md:h-[64px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                            <div>
                                <h3 className="font-serif font-semibold text-[22px] md:text-[24px] leading-[30px] text-[var(--ink)]">A network that travels</h3>
                                <p className="mt-[8px] text-[16px] md:text-[17px] leading-[25px] md:min-h-[50px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                                    Global nodes with IPv4, IPv6 and TLS.
                                </p>
                                <Link
                                    href="/servers"
                                    className="inline-flex items-center gap-2 mt-[14px] text-[14px] font-medium text-[var(--accent)] hover:underline"
                                >
                                    Server status &amp; ports <span aria-hidden>→</span>
                                </Link>
                            </div>
                        </div>

                        <div className="relative flex items-start gap-[30px] py-[26px] md:py-0 md:pl-[58px]">
                            <span className="hidden md:block absolute left-0 top-0 w-px h-[128px] bg-[var(--border-color)]" />
                            <UserRoundIcon className="nc-icon -ml-[5px] w-[56px] h-[56px] md:w-[64px] md:h-[64px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                            <div>
                                <h3 className="font-serif font-semibold text-[22px] md:text-[24px] leading-[30px] text-[var(--ink)]">Your nick. Your channels.</h3>
                                <p className="mt-[8px] text-[16px] md:text-[17px] leading-[25px] md:min-h-[50px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                                    Register with X, manage access and cloak your host.
                                </p>
                                <Link
                                    href="/services"
                                    className="inline-flex items-center gap-2 mt-[14px] text-[14px] font-medium text-[var(--accent)] hover:underline"
                                >
                                    X services guide <span aria-hidden>→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ GNUWORLD SERVICES ============ */}
            <section className="bg-[var(--feature-bg)] border-y border-[var(--border-color)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="max-w-[760px] mb-[40px] md:mb-[46px]">
                        <span className="eyebrow">Undernet-style architecture</span>
                        <h2 className="mt-[16px] font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[47px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                            Powered by GNUWorld Services.
                        </h2>
                        <p className="mt-[16px] text-[17px] md:text-[18px] leading-[28px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                            One unified service bot, <span className="font-mono font-semibold text-[var(--ink)]">X</span>, manages accounts and channels with zero bot
                            bloat. Use <span className="font-mono text-[var(--accent)]">/msg X showcommands</span> to inspect all network privileges.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
                        {services.map((s) => (
                            <div
                                key={s.name}
                                className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-[14px] p-[24px] transition-colors hover:border-[var(--forest)]"
                            >
                                <div className="flex items-baseline justify-between gap-3 mb-[10px]">
                                    <h3 className="font-serif text-[20px] leading-[26px] text-[var(--ink)]">{s.name}</h3>
                                    <span className="text-[11px] font-mono text-[var(--text-secondary)] whitespace-nowrap">{s.via}</span>
                                </div>
                                <p className="text-[14px] leading-[22px] text-[#4b565c] dark:text-[var(--text-secondary)] mb-[14px]">{s.desc}</p>
                                <code className="block text-[12.5px] font-mono bg-[var(--bg-main)] border border-[var(--border-color)] rounded-[8px] px-[12px] py-[9px] text-[#1d5c46] dark:text-emerald-300 break-all">
                                    {s.cmd}
                                </code>
                            </div>
                        ))}
                    </div>

                    <div className="mt-[30px]">
                        <Link
                            href="/services"
                            className="btn-ghost h-[43px] px-[24px] rounded-[9px] inline-flex items-center gap-2 text-[14.5px] font-medium"
                        >
                            <span>View full access levels &amp; services documentation</span>
                            <span aria-hidden>→</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ FREE ZNC BOUNCERS ============ */}
            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[44px] lg:gap-[56px] items-center">
                        <div className="lg:col-span-6">
                            <span className="eyebrow">Never miss a message</span>
                            <h2 className="mt-[16px] font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[47px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                                Stay online 24/7 with a free ZNC bouncer.
                            </h2>
                            <p className="mt-[18px] text-[17px] md:text-[18px] leading-[28px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                                Never miss private messages, channel alerts, or conversation context when you put your laptop to sleep or switch Wi-Fi
                                networks. We provide free, fully maintained ZNC bouncers for active chatters.
                            </p>

                            <div className="mt-[30px] space-y-[22px]">
                                <div className="flex items-start gap-[20px]">
                                    <SmartphoneIcon className="nc-icon w-[26px] h-[26px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                                    <div>
                                        <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">Multi-device playback</h3>
                                        <p className="mt-[4px] text-[14.5px] leading-[22px] text-[#4b565c] dark:text-[var(--text-secondary)] max-w-[420px]">
                                            Stay connected on desktop, phone, and tablet without taking duplicate nicknames.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-[20px]">
                                    <HistoryIcon className="nc-icon w-[26px] h-[26px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                                    <div>
                                        <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">Buffer scrollback</h3>
                                        <p className="mt-[4px] text-[14.5px] leading-[22px] text-[#4b565c] dark:text-[var(--text-secondary)] max-w-[420px]">
                                            Unread channel messages and private queries are delivered the second you reopen your app.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-[20px]">
                                    <LockIcon className="nc-icon w-[26px] h-[26px] shrink-0 mt-[2px]" strokeWidth={1.5} />
                                    <div>
                                        <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">Native SSL + SASL support</h3>
                                        <p className="mt-[4px] text-[14.5px] leading-[22px] text-[#4b565c] dark:text-[var(--text-secondary)] max-w-[420px]">
                                            Encrypted TLS port +6697 connection with automated GNUWorld X authentication.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-[32px] flex flex-wrap items-center gap-[17px]">
                                <Link
                                    href="/request/bnc"
                                    className="btn-primary h-[43px] px-[24px] rounded-[9px] inline-flex items-center text-[14.5px] font-medium"
                                >
                                    Request free BNC
                                </Link>
                                <Link
                                    href="/news/znc-bouncer-guide-24-7"
                                    className="btn-ghost h-[43px] px-[24px] rounded-[9px] inline-flex items-center text-[14.5px] font-medium"
                                >
                                    Read ZNC setup guide
                                </Link>
                            </div>
                        </div>

                        {/* Config panel, same terminal language as the hero */}
                        <div className="lg:col-span-6">
                            <div className="font-mono rounded-[14px] bg-[var(--term-bg)] border border-[#242c31] shadow-[0_36px_70px_-32px_rgba(12,20,16,0.5)] overflow-hidden text-[13px] leading-[22px]">
                                <div className="h-[46px] px-[22px] flex items-center bg-[var(--term-panel)] border-b border-[#252c31]">
                                    <span className="w-[11px] h-[11px] rounded-full bg-[#45c980]" />
                                    <span className="ml-[13px] text-[13px] text-[#c3cbd0]">znc.nationchat.org:6697 (SSL)</span>
                                    <span className="ml-auto text-[11px] tracking-[0.14em] text-[#79848b]">MULTI-DEVICE BNC</span>
                                </div>
                                <div className="px-[22px] py-[20px] space-y-[14px]">
                                    <div className="text-[#7d898f]"># Connect your client through your personal bouncer:</div>
                                    <div className="bg-[var(--term-panel)] border border-[#252c31] rounded-[10px] px-[16px] py-[12px]">
                                        <div className="text-[#3ecf8e] font-semibold">/server znc.nationchat.org +6697</div>
                                        <div className="text-[#99a3a8] mt-[2px]">Password: username/nationchat:your_password</div>
                                    </div>
                                    <div className="text-[#7d898f] pt-[4px]"># Buffer playback delivers unread chat on reconnect:</div>
                                    <div className="border-l-2 border-[#3ecf8e] pl-[14px] text-[#b9c2c6] space-y-[2px]">
                                        <div>*** [Playback] Buffer replay started for #nationchat</div>
                                        <div>&lt;Sayana&gt; Welcome back! Check out our new guide at /news</div>
                                        <div>&lt;BOSS&gt; All server nodes synchronized across New York and Nuremberg.</div>
                                        <div>*** [Playback] End of buffer playback</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ WORD ON THE NETWORK ============ */}
            <section className="bg-[var(--feature-bg)] border-y border-[var(--border-color)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="max-w-[760px] mb-[40px] md:mb-[46px]">
                        <span className="eyebrow">Word on the network</span>
                        <h2 className="mt-[16px] font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[47px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                            Trusted by the community.
                        </h2>
                        <p className="mt-[16px] text-[17px] md:text-[18px] leading-[28px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                            Over a decade of independent, uninterrupted chat with real operators who care about the medium.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[18px]">
                        <figure className="lg:col-span-7 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-[14px] p-[28px] md:p-[40px]">
                            <blockquote className="font-serif text-[24px] md:text-[30px] leading-[1.28] text-[var(--ink)] mb-[24px]">
                                &quot;We get criticised for being &apos;small&apos; - I tell them they don&apos;t make diamonds as big as bricks.&quot;
                            </blockquote>
                            <figcaption className="flex items-center gap-[14px]">
                                <div className="w-[42px] h-[42px] rounded-full bg-[var(--forest)] text-[#f4f7f4] flex items-center justify-center font-serif font-semibold text-[15px]">
                                    st
                                </div>
                                <div>
                                    <div className="font-serif font-semibold text-[16px] text-[var(--ink)]">stell</div>
                                    <div className="text-[13px] text-[#5e6b64] dark:text-[var(--text-secondary)]">NationCHAT IRC Operations</div>
                                </div>
                            </figcaption>
                        </figure>

                        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-[18px]">
                            <figure className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-[14px] p-[28px]">
                                <blockquote className="font-serif text-[19px] leading-[1.4] text-[var(--ink)] mb-[16px]">
                                    &quot;They all use NationCHAT to idle because it&apos;s reliable.&quot;
                                </blockquote>
                                <figcaption className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#5e6b64] dark:text-[var(--text-secondary)]">
                                    stell · on why the network stays busy
                                </figcaption>
                            </figure>

                            <figure className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-[14px] p-[28px]">
                                <div className="flex items-center gap-[10px] text-[var(--accent)] mb-[12px]">
                                    <ChatBubbleIcon className="w-[18px] h-[18px]" strokeWidth={1.6} />
                                    <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] font-semibold">Rock solid uptime</span>
                                </div>
                                <p className="text-[14.5px] leading-[23px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                                    A network that has stayed rock solid through the years, backed by real infrastructure and dedicated human operators.
                                </p>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ GETTING STARTED ============ */}
            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="max-w-[760px] mb-[40px] md:mb-[46px]">
                        <span className="eyebrow">Getting started</span>
                        <h2 className="mt-[16px] font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[47px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                            Connect in seconds.
                        </h2>
                        <p className="mt-[16px] text-[17px] md:text-[18px] leading-[28px] text-[#4b565c] dark:text-[var(--text-secondary)]">
                            Three simple steps to join the conversation, whether you prefer browser chat or a native IRC client.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
                        {steps.map((step) => (
                            <div
                                key={step.n}
                                className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-[14px] p-[28px] transition-colors hover:border-[var(--forest)]"
                            >
                                <div className="font-serif text-[42px] leading-none text-[var(--forest)] dark:text-[#7fd0a8] mb-[18px] select-none">
                                    {step.n}
                                </div>
                                <h3 className="font-serif text-[22px] leading-[28px] text-[var(--ink)] mb-[10px]">{step.title}</h3>
                                <p className="text-[14.5px] leading-[23px] text-[#4b565c] dark:text-[var(--text-secondary)]">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-[34px]">
                        <Link
                            href="/webchat"
                            className="btn-primary h-[46px] px-[26px] rounded-[9px] inline-flex items-center gap-[10px] text-[15px] font-medium"
                        >
                            <SendGlyph className="w-[17px] h-[17px]" />
                            <span>Open webchat, no install required</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="bg-[var(--feature-bg)] border-t border-[var(--border-color)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="rounded-[18px] bg-[var(--forest-ink)] text-[#f2f6f2] px-[32px] py-[48px] md:px-[64px] md:py-[72px] text-center relative overflow-hidden">
                        <div
                            className="absolute inset-0 pointer-events-none opacity-60"
                            style={{
                                background:
                                    'radial-gradient(60% 90% at 50% 0%, rgba(63,160,120,0.22) 0%, rgba(28,54,43,0) 70%)',
                            }}
                        />
                        <div className="relative">
                            <span className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#8fd0b4]">
                                Open relay · Real people
                            </span>
                            <h2 className="mt-[16px] font-serif font-semibold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.1] tracking-[-0.02em] text-[#f4f8f6]">
                                Ready for a conversation without algorithms?
                            </h2>
                            <p className="mt-[16px] text-[16px] md:text-[18px] leading-[28px] text-[#b8cfc3] max-w-[640px] mx-auto">
                                Join thousands of chatters worldwide. Fast, independent, and free since 2014. No phone number or app installation
                                required.
                            </p>
                            <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[17px]">
                                <Link
                                    href="/webchat"
                                    className="h-[46px] px-[26px] rounded-[9px] bg-[#f4f7f4] hover:bg-white text-[#1c362b] inline-flex items-center gap-[10px] text-[15px] font-semibold transition-colors"
                                >
                                    <SendGlyph className="w-[16px] h-[16px]" />
                                    <span>Start chatting now</span>
                                </Link>
                                <Link
                                    href="/servers"
                                    className="h-[46px] px-[26px] rounded-[9px] border border-[#4d7a63] hover:border-[#8fd0b4] text-[#f2f6f2] inline-flex items-center gap-[10px] text-[15px] font-medium transition-colors"
                                >
                                    <ServerIcon className="w-[17px] h-[17px]" strokeWidth={1.6} />
                                    <span>Browse server network</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
