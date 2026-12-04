import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'BNC Requests',
    description: 'Internal NationCHAT tool for reviewing and actioning bouncer (BNC) account requests submitted by users.',
    path: '/admin-tools/bnc-requests',
    noindex: true,
});

const steps = [
    {
        title: 'Inbox',
        text: 'Review the list of pending BNC account requests submitted by network users, with the nick and contact details of each requester.',
    },
    {
        title: 'Verify',
        text: 'Confirm the requester meets the eligibility requirements for a bouncer account before any provisioning work begins.',
    },
    {
        title: 'Provision',
        text: 'Approve the request and create the BNC account through the BNC ADDUSER tool, then communicate the connection details.',
    },
    {
        title: 'Decline',
        text: 'Reject requests that do not meet the requirements and log the reason for future reference.',
    },
];

const related = [
    { href: '/admin-tools', label: 'Admin tools', caption: 'Overview' },
    { href: '/admin-tools/bncadduser', label: 'BNC ADDUSER', caption: 'Provisioning' },
    { href: '/admin-tools/trust-ipv4-addresses', label: 'Trust IPv4 addresses', caption: 'Access' },
];

export default function BncRequestsPage() {
    return (
        <>
            <PageHero
                eyebrow="Bouncer management"
                title="BNC requests."
                lede="Review and action requests from users who want a bouncer (BNC) account on the NationCHAT service."
                meta={[
                    { label: 'Tool', value: 'Requests' },
                    { label: 'Access', value: 'Staff only' },
                ]}
            />

            <PageSection
                eyebrow="The workflow"
                title="Request to account."
                lede="Every BNC account starts as an incoming request. Each one must be verified before a new account is created."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                    <div className="lg:col-span-7">
                        <div className="nc-card overflow-hidden">
                            {steps.map((step, index) => (
                                <div
                                    key={step.title}
                                    className="grid grid-cols-[46px_1fr] gap-[16px] px-[24px] md:px-[28px] py-[20px] border-b border-[var(--border-color)] last:border-0"
                                >
                                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] pt-[5px]">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div>
                                        <h3 className="font-serif text-[19px] leading-[1.25] text-[var(--ink)]">
                                            {step.title}
                                        </h3>
                                        <p className="mt-[7px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                                            {step.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="nc-card p-[26px]">
                            <span className="nc-label">Before you start</span>
                            <p className="mt-[10px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                                The BNC Requests tool is where staff work through incoming bouncer account requests.
                                Keeping the queue clean is what keeps the BNC service for legitimate, approved users
                                only.
                            </p>
                        </div>
                        <div className="mt-[16px]">
                            <Note>
                                Restricted to authorized network staff. Users can request a BNC account through the
                                regular{' '}
                                <Link href="/request/bnc" className="text-[var(--forest)] font-semibold hover:underline">
                                    request desk
                                </Link>
                                .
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
