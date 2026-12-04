import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import TrustForm from './TrustForm';

export const metadata = buildMetadata({
    title: 'Get Trust | Routing Committee',
    description: 'Apply for trust status with the NationCHAT Routing Committee.',
    path: '/routing/get-trust',
});

export default function RoutingGetTrustPage() {
    return (
        <main>
            <PageHero
                eyebrow="Trust & security"
                title="Get trust."
                lede="Apply to establish a trusted relationship with the Routing Committee - for server linking, operator access, or an exemption from anti-flood limits."
                meta={[
                    { label: 'Review', value: 'Manual' },
                    { label: 'Channel', value: '#Routing-Com' },
                    { label: 'Decided by', value: 'Committee' },
                ]}
            />

            <PageSection
                eyebrow="Application"
                title="Request trust."
                lede="Tell the committee who you are and what you need. Every request is read by a person - there is no automated approval."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] lg:gap-[28px]">
                    <div className="lg:col-span-7">
                        <div className="nc-card p-[24px] md:p-[30px]">
                            <h2 className="font-serif font-semibold text-[22px] leading-[1.2] text-[var(--ink)]">Trust application.</h2>
                            <p className="mt-[8px] text-[14px] leading-[24px] text-[var(--text-secondary)]">
                                Use this form to submit a trust request to the Routing Committee.
                            </p>
                            <TrustForm />
                        </div>
                    </div>

                    <aside className="lg:col-span-5">
                        <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[24px]">
                            <span className="nc-label">How review works</span>
                            <ol className="mt-[16px] space-y-[16px]">
                                {[
                                    { title: 'Submit', body: 'Send your nickname(s), a reachable email, and the reason you need trust.' },
                                    { title: 'Review', body: 'The committee checks your history on the network and what the trust is for.' },
                                    { title: 'Decision', body: 'You hear back in #Routing-Com or by email. There is no appeal queue.' },
                                ].map((step, index) => (
                                    <li key={step.title} className="flex gap-[14px]">
                                        <span className="font-mono text-[10px] leading-[22px] tracking-[0.08em] text-[var(--forest)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <div>
                                            <h3 className="text-[14px] font-medium text-[var(--ink)]">{step.title}</h3>
                                            <p className="mt-[3px] text-[13px] leading-[21px] text-[var(--text-secondary)]">{step.body}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="mt-[18px] rounded-[10px] border border-[var(--border-color)] p-[24px]">
                            <span className="nc-label">Before you ask</span>
                            <p className="mt-[10px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                                Read the{' '}
                                <Link href="/routing/faq/" className="nc-link">FAQ</Link>{' '}
                                and the{' '}
                                <Link href="/routing/documentation/" className="nc-link">documentation</Link>{' '}
                                first. Most trust questions are already answered there.
                            </p>
                        </div>
                    </aside>
                </div>
            </PageSection>
        </main>
    );
}
