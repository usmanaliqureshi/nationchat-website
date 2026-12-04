import { buildMetadata } from '../lib/seo';
import Link from 'next/link';
import ServiceStatusTable from '../components/ServiceStatusTable';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'IRC Network Services & GNUWorld X Guide',
    description: 'Complete guide to NationCHAT services: GNUWorld X channel registration, access levels, host cloaking (+x), and free 24/7 ZNC bouncers.',
    path: '/services',
});

const accessLevels = [
    { level: '500', title: 'Channel Manager (Owner)', desc: 'Full control. Can add or remove any user level up to 499, modify channel settings, and set topic options.' },
    { level: '400 - 499', title: 'Op Manager', desc: 'Senior administrator. Can add or remove channel operators up to level 399, op/deop users, and manage bans.' },
    { level: '100 - 399', title: 'Channel Operator', desc: 'Standard channel op. Automatically receives operator status (+o) on join and can unban below their level.' },
    { level: '50 - 99', title: 'Channel Voice', desc: 'Helper / regular chatter. Automatically receives voice status (+v) on join, allowing them to speak in moderated (+m) channels.' },
    { level: '0', title: 'No Access / Peon', desc: 'Neutral status. Normal channel visitor with no special operator privileges.' },
    { level: '-1', title: 'Automated Kick / Ban', desc: 'Blacklisted. Automatically kicked and banned by X immediately upon entering the channel.' },
];

const quickSteps = [
    { n: '1', title: 'Connect to Chat', desc: 'Hop into chat using our instant Webchat or your favorite desktop or mobile IRC client.', href: '/webchat', linkText: 'Open Webchat' },
    { n: '2', title: 'Create Your Username', desc: 'Register a permanent username directly in chat with /msg X hello, or sign up via the web portal.', href: '/account/register', linkText: 'Register Username' },
    { n: '3', title: 'Log In Each Session', desc: 'Log in with /msg x@channels.nationchat.org login <username> <password> to authenticate across all channels at once.', href: '/help', linkText: 'View X Commands' },
    { n: '4', title: 'Hide Your Host (+x)', desc: 'Once logged in, protect your privacy with /mode YourNick +x to display username.users.nationchat.org.', href: '/request', linkText: 'Request Custom vHost' },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-[var(--bg-main)]">
            <PageHero
                eyebrow="GNUWorld services"
                title="Services & the X guide."
                lede="Register usernames, manage channel access lists, protect your privacy, and stay connected 24/7. Everything the network runs on, explained."
                meta={[
                    { label: 'Account system', value: 'X · GNUWorld' },
                    { label: 'Access levels', value: '500 → -1' },
                    { label: 'Bouncer', value: 'Free · 24/7' },
                ]}
            />

            {/* ============ GETTING STARTED ============ */}
            <PageSection
                eyebrow="Getting started"
                title="Four steps to get started."
                lede="From your first connection to a cloaked host, the whole onboarding path."
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
                    {quickSteps.map((s) => (
                        <div key={s.n} className="nc-card nc-card-hover p-[26px] flex flex-col">
                            <div className="font-serif text-[38px] leading-none text-[var(--forest)] dark:text-[#7fd0a8] select-none">
                                0{s.n}
                            </div>
                            <h3 className="mt-[18px] font-serif font-semibold text-[21px] leading-[1.2] text-[var(--ink)]">
                                {s.title}
                            </h3>
                            <p className="mt-[10px] text-[14px] leading-[23px] text-[var(--text-secondary)]">{s.desc}</p>
                            <Link href={s.href} className="mt-auto pt-[18px] nc-link text-[13px]">
                                {s.linkText} <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                            </Link>
                        </div>
                    ))}
                </div>
            </PageSection>

            {/* ============ GNUWORLD X ============ */}
            <PageSection
                tone="alt"
                eyebrow="GNUWorld (X)"
                title="One service bot. Every channel."
                lede="The Undernet CService architecture, explained."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[26px] lg:gap-[48px]">
                    <div className="lg:col-span-7 nc-prose">
                        <p>
                            NationCHAT runs GNUWorld channel services, where a single powerful service bot,{' '}
                            <strong>X</strong>, oversees channel security and user privileges.
                        </p>
                        <p>
                            Unlike networks using NickServ where individual nicknames are reserved, NationCHAT lets
                            anyone use any available nickname. Your security is anchored to your permanent{' '}
                            <strong>Username</strong>. You can switch nicknames at any time while retaining full channel
                            owner and operator privileges through your X account.
                        </p>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="nc-card p-[24px]">
                            <p className="nc-label">Quick start</p>
                            <div className="mt-[12px] rounded-[8px] bg-[var(--forest-ink)] px-[14px] py-[10px] font-mono text-[13px] text-[#8fd8b5]">
                                /msg X hello
                            </div>
                            <p className="mt-[12px] text-[13px] leading-[22px] text-[var(--text-secondary)]">
                                Create your username straight from chat, or use the web portal to register and manage
                                it.
                            </p>
                            <Link href="/account/register" className="mt-[14px] nc-link text-[13px]">
                                Open registration portal <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* ============ ACCESS LEVELS ============ */}
            <PageSection
                eyebrow="Access levels"
                title="Who can do what."
                lede="When you own a channel or hold manager status, you can grant automated permissions to friends and moderators using access levels."
            >
                <div className="nc-card overflow-hidden">
                    <div className="divide-y divide-[var(--border-color)]">
                        {accessLevels.map((lvl) => (
                            <div
                                key={lvl.level}
                                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-[6px] sm:gap-[24px] px-[22px] md:px-[26px] py-[16px]"
                            >
                                <div className="font-mono text-[14.5px] font-semibold text-[var(--accent)]">
                                    Level {lvl.level}
                                </div>
                                <div>
                                    <h3 className="font-serif text-[18px] leading-[1.25] text-[var(--ink)]">{lvl.title}</h3>
                                    <p className="mt-[3px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                        {lvl.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* ============ ZNC CALLOUT ============ */}
            <PageSection tone="alt">
                <div className="nc-card p-[26px] md:p-[36px] flex flex-col lg:flex-row lg:items-center gap-[24px] justify-between">
                    <div className="max-w-[620px]">
                        <span className="nc-badge nc-badge-accent">Free community benefit</span>
                        <h2 className="mt-[14px] font-serif font-semibold text-[28px] md:text-[32px] leading-[1.12] tracking-[-0.015em] text-[var(--ink)]">
                            Free 24/7 ZNC bouncer fleet.
                        </h2>
                        <p className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                            Never drop off IRC when closing your laptop or switching mobile apps. NationCHAT provides
                            dedicated ZNC accounts with scrollback buffers and SSL on port 6697.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-[12px] shrink-0">
                        <Link
                            href="/news/znc-bouncer-guide-24-7"
                            className="btn-ghost h-[44px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-medium"
                        >
                            Read guide
                        </Link>
                        <Link
                            href="/request/bnc"
                            className="btn-primary h-[44px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-medium"
                        >
                            Request BNC
                        </Link>
                    </div>
                </div>
            </PageSection>

            {/* ============ ACCOUNT + STATUS ============ */}
            <PageSection
                eyebrow="Account & status"
                title="Manage your account. Check the network."
                lede="Registration, recovery and live monitors, all in one place."
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px] mb-[28px]">
                    <div className="nc-card nc-card-hover p-[26px] flex flex-col">
                        <h3 className="font-serif font-semibold text-[21px] leading-[1.2] text-[var(--ink)]">
                            Web registration
                        </h3>
                        <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                            Register your permanent username to manage channels and cloak your IP.
                        </p>
                        <Link href="/account/register" className="mt-auto pt-[18px] nc-link text-[13px]">
                            Open registration portal <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="nc-card nc-card-hover p-[26px] flex flex-col">
                        <h3 className="font-serif font-semibold text-[21px] leading-[1.2] text-[var(--ink)]">
                            Reset password
                        </h3>
                        <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                            Lost access to your username? Reset your password in a couple of minutes.
                        </p>
                        <Link href="/account/forgotten-password" className="mt-auto pt-[18px] nc-link text-[13px]">
                            Password recovery tool <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                        </Link>
                    </div>
                </div>

                <div className="mb-[14px]">
                    <p className="nc-label">Live service status</p>
                    <p className="mt-[6px] text-[13.5px] text-[var(--text-secondary)]">
                        Real-time automated monitors for all core NationCHAT services.
                    </p>
                </div>
                <ServiceStatusTable />
            </PageSection>

            <PageCta
                title="Your username is your key."
                lede="Register once, then log in on any device to keep your channels, access and cloak."
                primaryHref="/account/register"
                primaryLabel="Create username"
                secondaryHref="/help"
                secondaryLabel="Read the help guide"
            />
        </main>
    );
}
