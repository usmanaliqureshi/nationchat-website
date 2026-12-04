import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Trust IPv4 Addresses',
    description: 'Internal NationCHAT tool for managing the IPv4 addresses trusted for administrative and BNC access.',
    path: '/admin-tools/trust-ipv4-addresses',
    noindex: true,
});

const features = [
    {
        title: 'Add an address',
        text: 'Register a new IPv4 address as trusted so the operator behind it gains the corresponding administrative access.',
    },
    {
        title: 'List trusted addresses',
        text: 'Review the current list of trusted IPv4 addresses together with the accounts and services each one covers.',
    },
    {
        title: 'Revoke access',
        text: 'Remove an address from the trusted list to immediately revoke its administrative access.',
    },
    {
        title: 'Verified only',
        text: 'Only addresses verified by the network team can be marked as trusted, keeping the access list locked down.',
    },
];

const related = [
    { href: '/admin-tools', label: 'Admin tools', caption: 'Overview' },
    { href: '/admin-tools/bnc-requests', label: 'BNC requests', caption: 'Queue' },
    { href: '/admin-tools/bncadduser', label: 'BNC ADDUSER', caption: 'Provisioning' },
];

export default function TrustIpv4Page() {
    return (
        <>
            <PageHero
                eyebrow="Access management"
                title="Trust IPv4 addresses."
                lede="Manage the IPv4 addresses authorized for administrative access to NationCHAT services."
                meta={[
                    { label: 'Tool', value: 'Trust list' },
                    { label: 'Access', value: 'Staff only' },
                ]}
            />

            <PageSection
                eyebrow="The allow-list"
                title="Who can act."
                lede="An address must be added to this list before its holder can act on protected staff-only functions."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                    <div className="lg:col-span-7">
                        <div className="nc-card overflow-hidden">
                            {features.map((feature, index) => (
                                <div
                                    key={feature.title}
                                    className="grid grid-cols-[46px_1fr] gap-[16px] px-[24px] md:px-[28px] py-[20px] border-b border-[var(--border-color)] last:border-0"
                                >
                                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] pt-[5px]">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div>
                                        <h3 className="font-serif text-[19px] leading-[1.25] text-[var(--ink)]">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-[7px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                                            {feature.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="nc-card p-[26px]">
                            <span className="nc-label">About this tool</span>
                            <p className="mt-[10px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                                The Trust IPv4 Addresses tool maintains the allow-list of IPv4 addresses whose
                                connections are treated as trusted by the network&apos;s administrative and BNC
                                services.
                            </p>
                        </div>
                        <div className="mt-[16px]">
                            <Note>
                                Restricted to authorized network staff. Only verified IPv4 addresses may be marked as
                                trusted.
                            </Note>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection tone="alt" eyebrow="Keep going" title="Admin tools.">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px]">
                    {related.map((item) => (
                        <Link key={item.href} href={item.href} className="nc-card nc-card-hover p-[22px] flex flex-col">
                            <span className="nc-label">{item.caption}</span>
                            <span className="mt-[10px] font-serif text-[20px] leading-[1.25] text-[var(--ink)]">
                                {item.label}
                            </span>
                            <span className="mt-auto pt-[16px] text-[13.5px] font-semibold text-[var(--forest)]">
                                Open →
                            </span>
                        </Link>
                    ))}
                </div>
            </PageSection>
        </>
    );
}
