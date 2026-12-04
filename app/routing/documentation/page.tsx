import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Documentation | Routing Committee',
    description: 'Official routing committee documentation - candidate information, committee procedures, technical requirements, channel guidelines, and bandwidth.',
    path: '/routing/documentation',
});

const documents = [
    {
        title: 'Information for Candidates',
        description: 'The submission and review procedures for applications to link to the NationCHAT IRC Network.',
        href: '/routing/documentation/information-for-candidates/',
        kind: 'PROCEDURE',
    },
    {
        title: 'Routing Committee Procedures',
        description: 'Operating procedures - the committee structure, new links, test link review, delink, and appellate procedure.',
        href: '/routing/documentation/routing-committee-procedures/',
        kind: 'PROCEDURE',
    },
    {
        title: 'Server Technical Requirements',
        description: 'Technical requirements for NationCHAT servers - NOC authorization, hardware, and machine standards.',
        href: '/routing/documentation/server-technical-requirements/',
        kind: 'STANDARD',
    },
    {
        title: '#routing-com Channel Guidelines',
        description: 'How the #routing-com channel works - clarification of documentation, not a help channel.',
        href: '/routing/documentation/routing-com-channel-guidelines/',
        kind: 'GUIDELINE',
    },
    {
        title: 'Bandwidth Requirements',
        description: 'Estimated bandwidth requirements for NationCHAT hub and client/leaf servers.',
        href: '/routing/documentation/bandwidth-requirements/',
        kind: 'STANDARD',
    },
    {
        title: 'Frequently Asked Questions',
        description: 'Common questions about the new server application process, answered by the committee.',
        href: '/routing/faq/',
        kind: 'FAQ',
    },
];

export default function RoutingDocumentationPage() {
    return (
        <main>
            <PageHero
                eyebrow="Documentation"
                title="The documents."
                lede="Official documents governing the review, selection, and maintenance of server links to the NationCHAT IRC Network."
                meta={[
                    { label: 'Documents', value: '06' },
                    { label: 'Applies to', value: 'Applicants' },
                    { label: 'Channel', value: '#Routing-Com' },
                ]}
            />

            <PageSection
                eyebrow="Library"
                title="Read before you apply."
                lede="Every applicant is expected to read these. Start with Information for Candidates, then check the technical standards."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
                    {documents.map((document, index) => (
                        <Link
                            key={document.title}
                            href={document.href}
                            className="nc-card nc-card-hover p-[24px] md:p-[26px] flex flex-col"
                        >
                            <div className="flex items-center justify-between gap-[12px]">
                                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--forest)]">
                                    DOC {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="nc-badge">{document.kind}</span>
                            </div>
                            <h2 className="mt-[14px] font-serif font-semibold text-[20px] leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                                {document.title}
                            </h2>
                            <p className="mt-[10px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">{document.description}</p>
                            <span className="mt-auto pt-[18px] font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent)]">
                                Read document &rarr;
                            </span>
                        </Link>
                    ))}
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        Applicants <strong className="font-semibold text-[var(--ink)]">MUST</strong> read the{' '}
                        <Link href="/routing/documentation/information-for-candidates/" className="nc-link font-medium">
                            Information for Candidates
                        </Link>{' '}
                        in full before submitting a{' '}
                        <Link href="/routing/server-applications/" className="nc-link font-medium">server application</Link>.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
