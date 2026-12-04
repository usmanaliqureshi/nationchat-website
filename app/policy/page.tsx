import { buildMetadata } from '../lib/seo';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';

export const metadata = buildMetadata({
    title: 'Policies',
    description: 'Read the NationCHAT network policies - general conduct, privacy, channel ownership, and server linking rules.',
    path: '/policy',
});

const sections = [
    {
        title: 'General Conduct',
        points: [
            '1. No harassment, hate speech, or illegal content. We maintain a zero-tolerance policy.',
            '2. No spamming, flooding, or automated scrolling scripts in public channels.',
            '3. Do not impersonate staff members. All official staff carry the IRCOp flag.',
            '4. No advertising of competing networks or services in public channels.',
            '5. Respect channel rules - Channel Founders (+q) set the tone in their own channels.',
        ],
    },
    {
        title: 'Privacy & Data',
        points: [
            'NationCHAT is a privacy-first network. Private messages are never logged on our servers.',
            'IP addresses are masked automatically via Host Cloaking (vhost) upon connection.',
            'Connection logs are retained for 48 hours solely for DDoS/abuse prevention, then permanently purged.',
            'We never sell or share user data. Your account data stays with X services only.',
        ],
    },
    {
        title: 'Channel Ownership',
        points: [
            'Channel Founders (+q) have autonomous control over their channel rules, within General Conduct.',
            'Network staff may intervene to address network-level threats (DDoS, raids, criminal content).',
            'Founder +q is granted by X services as configured by the channel founder.',
            'Unregistered channels are governed by whoever holds operator status at the time.',
        ],
    },
    {
        title: 'Server Linking Rules',
        points: [
            'No server may link to any other network without explicit approval from the Routing Committee.',
            'Split-routing is strictly prohibited.',
            'Leaf servers must run as clients only - no further linking allowed.',
            'All servers must sync clocks via NTP and maintain 99.9% uptime.',
            'Local operators must not have global kill/line capabilities unless authorized.',
        ],
    },
    {
        title: 'Bans & Appeals',
        points: [
            'Channel bans: set by channel operators per their own discipline.',
            'Network bans (K-Lines / G-Lines): issued for attacks, flooding, bots, or severe abuse.',
            'Ban appeals are handled by the Abuse Team - file one through our Complaints desk.',
            'Aggressive or repeated false appeals may extend the ban period.',
        ],
    },
];

const slugify = (value: string) =>
    value
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

export default function PolicyPage() {
    return (
        <main>
            <PageHero
                eyebrow="The rules"
                title="Network policies."
                lede="Standard operating procedures and user guidelines - written in plain language, applied across the whole network, and updated as NationCHAT grows."
                meta={[
                    { label: 'Sections', value: '05' },
                    { label: 'Scope', value: 'Network-wide' },
                    { label: 'Questions', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="The document"
                title="How the network is run."
                lede="Five sections cover conduct, privacy, ownership, linking and appeals. They apply to everyone on NationCHAT, staff included."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[56px]">
                    <aside className="lg:col-span-3">
                        <div className="lg:sticky lg:top-[132px]">
                            <span className="nc-label">On this page</span>
                            <ol className="mt-[16px] flex gap-[8px] overflow-x-auto pb-[4px] lg:block lg:overflow-visible lg:pb-0">
                                {sections.map((section, index) => (
                                    <li key={section.title}>
                                        <a
                                            href={`#${slugify(section.title)}`}
                                            className="group flex items-baseline gap-[12px] whitespace-nowrap lg:whitespace-normal py-[9px] lg:border-b lg:border-[var(--border-color)]"
                                        >
                                            <span className="font-mono text-[10.5px] tracking-[0.08em] text-[var(--forest)]">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span className="text-[13.5px] lg:text-[14px] text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                                                {section.title}
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </aside>

                    <div className="lg:col-span-9">
                        <div className="nc-card px-[24px] py-[26px] md:px-[32px] md:py-[30px]">
                            {sections.map((section, index) => (
                                <article
                                    key={section.title}
                                    id={slugify(section.title)}
                                    className="scroll-mt-[140px] py-[28px] border-b border-[var(--border-color)] last:border-b-0 last:pb-0 first:pt-0"
                                >
                                    <div className="flex items-baseline gap-[14px]">
                                        <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--forest)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h2 className="font-serif font-semibold text-[24px] md:text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                            {section.title}
                                        </h2>
                                    </div>
                                    <ul className="mt-[18px] space-y-[12px]">
                                        {section.points.map((point, pointIndex) => (
                                            <li key={pointIndex} className="flex gap-[16px]">
                                                <span className="pt-[1px] font-mono text-[10.5px] leading-[24px] text-[var(--text-secondary)] opacity-70 w-[20px] flex-shrink-0">
                                                    {String(pointIndex + 1).padStart(2, '0')}
                                                </span>
                                                <p className="text-[15px] leading-[26px] text-[var(--text-secondary)]">
                                                    {point.replace(/^\d+\.\s*/, '')}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>

                        <div className="mt-[28px] md:mt-[32px]">
                            <Note>
                                Have a question about a policy? The Abuse Team is reachable in{' '}
                                <a href="irc://irc.nationchat.org/help" className="nc-link font-medium">
                                    #help
                                </a>
                                , or submit a{' '}
                                <Link href="/account/complaints" className="nc-link font-medium">
                                    complaint
                                </Link>{' '}
                                and we will look into it.
                            </Note>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
}
