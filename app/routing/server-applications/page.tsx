import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Server Applications | Routing Committee',
    description: 'Submit a new server link application to the NationCHAT IRC Network - administrator, machine owner, and server details.',
    path: '/routing/server-applications',
});

const sections = [
    {
        title: 'Administrator details',
        fields: [
            "Admin's full name",
            "Admin's e-mail",
            "Admin's phone number",
            "Admin's nickname(s)",
            'How long have you been on IRC',
            'What experience do you have as a Server Admin',
            'Do you have root access',
            'Do you have physical access',
        ],
    },
    {
        title: 'Machine owner details',
        fields: [
            "Machine owner's full name",
            "Machine owner's e-mail",
            "Machine owner's contact number",
        ],
    },
    {
        title: 'Server information',
        fields: [
            "Server hostname (NULL if there isn't one)",
            'Server IP',
            'Server physical location',
            "Server's intended name",
            'Server CPU Type',
            'Server CPU speed',
            'Server amount of RAM',
            'Server OS',
            'Please provide the "uname -a" output of your server',
            'Server connectivity',
            'Can your server act as a hub',
            "Server's current uptime & loads",
            'Reason for last reboot',
            'Ports dedicated to IRCd (min. 6667, 8888)',
            'Current or intended user load',
            'Current file descriptor limit per process',
            'Which name resolver and version do you use?',
            'Maximum local bandwidth (NIC speed, cable speed to switch/router)',
            'Please describe how the physical connection to the network [switched vlan, switched ethernet, hub or other]',
            'URL to network map (if available)',
            'Please provide the full dmesg output',
            'Please provide output of "ps -fax"',
            'What kind of packet filtering (DDOS protection) do you have on this server?',
            'Ping / Traceroute',
        ],
    },
];

const slugify = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function RoutingServerApplicationsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Link application"
                title="Server applications."
                lede="Apply to link a new server to the NationCHAT IRC Network. All information marked with an asterisk is required."
                meta={[
                    { label: 'Sections', value: '03' },
                    { label: 'Review', value: 'Manual' },
                    { label: 'Read first', value: '02 docs' },
                ]}
            />

            <PageSection
                eyebrow="What we ask for"
                title="Everything the committee needs."
                lede="Complete the three sections below and send them to routing-com. Incomplete applications are rejected automatically."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[56px]">
                    <aside className="lg:col-span-3">
                        <div className="lg:sticky lg:top-[132px]">
                            <span className="nc-label">Sections</span>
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
                                        <h2 className="font-serif font-semibold text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                                            {section.title}
                                        </h2>
                                    </div>
                                    <ul className="mt-[16px] grid sm:grid-cols-2 gap-x-[28px] gap-y-[9px]">
                                        {section.fields.map((field) => (
                                            <li key={field} className="flex gap-[10px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                                <span className="font-mono text-[11px] leading-[22px] text-[var(--forest)]">*</span>
                                                {field}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>

                        <div className="mt-[28px] md:mt-[32px]">
                            <Note>
                                Before submitting, you <strong className="font-semibold text-[var(--ink)]">MUST</strong> read the{' '}
                                <Link href="/routing/documentation/information-for-candidates/" className="nc-link font-medium">
                                    Information for Candidates
                                </Link>{' '}
                                and the{' '}
                                <Link href="/routing/documentation/server-technical-requirements/" className="nc-link font-medium">
                                    Server Technical Requirements
                                </Link>
                                . Track your application status in the{' '}
                                <Link href="/routing/database/" className="nc-link font-medium">database</Link>.
                            </Note>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
}
