import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';
import ApplicationForms from './ApplicationForms';

export const metadata = buildMetadata({
    title: 'Applications',
    description: 'Apply for a server link or a staff position on the NationCHAT IRC Network.',
    path: '/applications',
});

const appTypes = [
    {
        eyebrow: 'Server link',
        title: 'Link a server.',
        subtitle: 'Expand the network with your region',
        bullets: [
            'Static IPv4 & IPv6 addresses',
            'Minimum 1Gbps uplink',
            'DDoS protection (or route via our hubs)',
            'UnrealIRCd / Nefarious + services knowledge',
            '24/7 uptime commitment',
            '30-day monitored trial period',
        ],
        note: 'Reviewed manually by the Routing Committee. Contact #routing-com after applying.',
    },
    {
        eyebrow: 'Staff',
        title: 'Join the crew.',
        subtitle: 'Help the team that keeps NationCHAT fun',
        bullets: [
            '16+ years old',
            'Active community member',
            'Anope / GNUWorld / UnrealIRCd experience',
            'Strict knowledge of IRC protocols',
            'Friendly, helpful, and patient',
            'Able to work across timezones',
        ],
        note: 'Shortlisted candidates are interviewed in a private channel by senior staff.',
    },
];

export default function ApplicationsPage() {
    return (
        <>
            <PageHero
                eyebrow="Join the network"
                title="Applications."
                lede="We are always looking for reliable servers and dedicated people who love IRC as much as we do. Choose a track below and send the form."
                meta={[
                    { label: 'Tracks', value: '02' },
                    { label: 'Server trial', value: '30 days' },
                    { label: 'Review', value: 'Manual' },
                ]}
            />

            <PageSection eyebrow="Two tracks" title="What we are looking for.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
                    {appTypes.map((app) => (
                        <div key={app.title} className="nc-card flex flex-col p-[28px]">
                            <span className="nc-label">{app.eyebrow}</span>
                            <h3 className="mt-[12px] font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                {app.title}
                            </h3>
                            <p className="mt-[5px] text-[14px] text-[var(--text-secondary)]">{app.subtitle}</p>
                            <ul className="mt-[20px] space-y-[9px] border-t border-[var(--border-color)] pt-[18px]">
                                {app.bullets.map((b) => (
                                    <li key={b} className="flex items-start gap-[10px] text-[14.5px] leading-[23px] text-[var(--ink)]">
                                        <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--accent)]" />
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-auto pt-[20px] text-[13px] leading-[22px] text-[var(--text-secondary)]">
                                {app.note}
                            </p>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageSection
                eyebrow="The form"
                title="Apply now."
                lede="Both tracks are reviewed by people, not scripts. Be accurate. It is the first thing we check."
                tone="alt"
                className="scroll-mt-[130px]"
            >
                <div id="apply-form" className="scroll-mt-[150px]">
                    <ApplicationForms />
                </div>
            </PageSection>

            <PageCta
                eyebrow="Routing · staff"
                title="Questions before applying?"
                lede="Read the linking documentation first, or ask in #routing-com. The committee answers directly."
                primaryHref="/routing/documentation"
                primaryLabel="Read the docs"
                secondaryHref="/webchat?channel=routing-com"
                secondaryLabel="Join #routing-com"
            />
        </>
    );
}
