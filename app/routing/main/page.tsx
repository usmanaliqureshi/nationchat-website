import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Main | Routing Committee',
    description: 'Welcome to the NationCHAT Routing Committee website - the review, selection, and maintenance of server links.',
    path: '/routing/main',
});

export default function RoutingMainPage() {
    return (
        <main>
            <PageHero
                eyebrow="Routing committee"
                title="Welcome to the committee."
                lede="The Routing Committee is responsible for the review, selection and maintenance of server links to the NationCHAT IRC Network."
                meta={[
                    { label: 'Members', value: '03' },
                    { label: 'Channel', value: '#routing-com' },
                    { label: 'Documents', value: '05' },
                ]}
            />

            <PageSection
                eyebrow="Start here"
                title="What the committee does."
                lede="We decide which servers join the mesh, how they are configured, and who operates them."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                    <article className="nc-card p-[26px] md:p-[28px]">
                        <span className="nc-label">The committee</span>
                        <h2 className="mt-[12px] font-serif font-semibold text-[24px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                            Four officials, one mesh.
                        </h2>
                        <p className="mt-[10px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                            The committee consists of members from the NationCHAT Officials. They review link applications,
                            set technical standards, and maintain the routing database.
                        </p>
                        <Link href="/routing/members/" className="nc-link mt-[16px] font-medium">
                            Meet the members &rarr;
                        </Link>
                    </article>

                    <article className="nc-card p-[26px] md:p-[28px]">
                        <span className="nc-label">The channel</span>
                        <h2 className="mt-[12px] font-serif font-semibold text-[24px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                            #routing-com
                        </h2>
                        <div className="mt-[10px] space-y-[12px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                            <p>
                                Limited assistance may be available on IRC, but this is not a help channel - we only provide
                                general information referring to this site.
                            </p>
                            <p>
                                The channel clarifies ambiguities in the documentation, and can offer linguistic support
                                for non-English speakers.
                            </p>
                            <p>
                                While you are in <span className="font-mono text-[12.5px] text-[var(--ink)]">#routing-com</span>, turn
                                any on-join scripts and broadcast &quot;away&quot; messages <strong className="font-semibold text-[var(--ink)]">OFF</strong>.
                                Automatic away messages only send superfluous traffic to the channel.
                            </p>
                        </div>
                    </article>
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        If you are an applicant, we will not answer questions like &quot;do I have a chance&quot; or &quot;when is my
                        application going to be voted on&quot;. Your application status lives in the{' '}
                        <Link href="/routing/database/" className="nc-link font-medium">routing database</Link>.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
