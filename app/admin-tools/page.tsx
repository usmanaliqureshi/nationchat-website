import { buildMetadata } from '../lib/seo';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';

export const metadata = buildMetadata({
    title: 'Admin Tools',
    description: 'Internal operational tools for the NationCHAT network - BNC requests, BNC account management and trusted IPv4 addresses management.',
    path: '/admin-tools',
    noindex: true,
});

const tools = [
    {
        href: '/admin-tools/bnc-requests',
        title: 'BNC requests',
        text: 'Review and manage bouncer (BNC) account requests from network users.',
    },
    {
        href: '/admin-tools/bncadduser',
        title: 'BNC adduser',
        text: 'Provision new BNC accounts and add users to the bouncer service.',
    },
    {
        href: '/admin-tools/trust-ipv4-addresses',
        title: 'Trust IPv4 addresses',
        text: 'Manage the set of IPv4 addresses trusted for administrative access.',
    },
];

export default function AdminToolsPage() {
    return (
        <>
            <PageHero
                eyebrow="Internal operations"
                title="Admin tools."
                lede="Administrative tools for NationCHAT staff to manage network services. Nothing here is linked from the public navigation."
                meta={[
                    { label: 'Tools', value: '03' },
                    { label: 'Access', value: 'Restricted' },
                    { label: 'Indexed', value: 'No' },
                ]}
            />

            <PageSection eyebrow="Staff only" title="The toolbox.">
                <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
                    {tools.map((t, i) => (
                        <Link key={t.href} href={t.href} className="nc-card nc-card-hover flex flex-col p-[26px]">
                            <span className="nc-label">Tool {String(i + 1).padStart(2, '0')}</span>
                            <span className="mt-[12px] font-serif text-[22px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                                {t.title}
                            </span>
                            <span className="mt-[8px] text-[14px] leading-[23px] text-[var(--text-secondary)]">{t.text}</span>
                            <span className="nc-link mt-auto pt-[18px] text-[13.5px] font-medium">Open tool →</span>
                        </Link>
                    ))}
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        These pages are restricted to authorized network staff only. Access requires the approved
                        operator credentials.
                    </Note>
                </div>
            </PageSection>
        </>
    );
}
