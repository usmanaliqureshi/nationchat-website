import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'BNC ADDUSER',
    description: 'Internal NationCHAT tool for adding users to the BNC service and creating new bouncer accounts.',
    path: '/admin-tools/bncadduser',
    noindex: true,
});

const steps = [
    {
        title: 'Identify user',
        text: 'Enter the network nick and account of the user who receives the BNC account.',
    },
    {
        title: 'Set credentials',
        text: 'Define the login details for the bouncer account, following the standard BNC password policy.',
    },
    {
        title: 'Choose server',
        text: 'Assign the account to the appropriate BNC server and confirm the service limits for the new user.',
    },
    {
        title: 'Create account',
        text: 'Submit the form to provision the account and receive the confirmation with the connection details.',
    },
];

const related = [
    { href: '/admin-tools', label: 'Admin tools', caption: 'Overview' },
    { href: '/admin-tools/bnc-requests', label: 'BNC requests', caption: 'Queue' },
    { href: '/admin-tools/trust-ipv4-addresses', label: 'Trust IPv4 addresses', caption: 'Access' },
];

export default function BncAddUserPage() {
    return (
        <>
            <PageHero
                eyebrow="Bouncer provisioning"
                title="BNC ADDUSER."
                lede="Provision new accounts on the NationCHAT BNC service for approved users."
                meta={[
                    { label: 'Tool', value: 'ADDUSER' },
                    { label: 'Access', value: 'Staff only' },
                ]}
            />

            <PageSection
                eyebrow="The workflow"
                title="Provision an account."
                lede="An account should only be created once the corresponding request has been approved through the BNC Requests tool."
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
                            <span className="nc-label">Command</span>
                            <div className="mt-[12px] rounded-[10px] bg-[var(--forest-ink)] px-[16px] py-[14px] font-mono text-[12.5px] leading-[20px] text-[#dcebe1]">
                                bncadduser &lt;nick&gt; &lt;password&gt; [server]
                            </div>
                            <p className="mt-[16px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                                The tool creates new user accounts on the bouncer service. Approve the request first,
                                then provision, never the other way around.
                            </p>
                        </div>
                        <div className="mt-[16px]">
                            <Note>
                                Restricted to authorized network staff. New BNC accounts are only created for approved
                                requests.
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
