import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'FAQ | Routing Committee',
    description: 'Frequently asked questions about submitting a server link application to the NationCHAT IRC Network.',
    path: '/routing/faq',
});

const faqs = [
    {
        q: 'I keep getting the following error when I submit my application: "Sorry, we are unable to process your application at this time. Please ensure that all technical requirements outlined in the information for candidates document are complied with and reapply."',
        a: 'There are elements of your server information which do not conform to the "Information for Candidates" document or the "Technical Requirements" document. You must fully read all the relevant documentation and ensure that the criteria are specifically satisfied or this error will occur.',
    },
    {
        q: 'Why an FAQ?',
        a: 'In order to assist applicants seeking to submit an application. Often the same questions are asked repeatedly which can be covered by such an FAQ.',
    },
    {
        q: 'I have a server on xDSL or Cable, can I link?',
        a: 'No. We do not accept applications from servers on DSL or Cable.',
    },
    {
        q: 'How much bandwidth do I need to be considered?',
        a: 'At the very minimum, 4 Mbps with diverse connectivity to multiple providers. Otherwise, minimum 10 Mbps. Note also that if this bandwidth is shared with a business or ISP for its own purposes, then we will only consider the application if the total usage of the available bandwidth does not exceed 20% of available capacity at the time of application.',
    },
    {
        q: 'Do you accept applications from "rented shells", "IRCD Shells", or shell providers?',
        a: 'In short, Yes. The NationCHAT does accept servers from such entities as the servers provided are generally dedicated to the function, and often are sufficiently secured.',
    },
    {
        q: 'The Routing Committee is supposed to only look at the technical merits of a server application. I had an application submitted which was rejected without even being voted on simply because I used to be a member of xxxxx hacking or warez group. What gives?',
        a: 'It is true that the Routing Committee itself does look at only the technical aspects of the application. Having said that, the Routing Committee is subordinate to the NationCHAT Admin Crew who can at any time object to an application on non-technical grounds provided suitable explanation is given. (Note that this explanation does NOT have to be provided to the applicant, only to the routing-committee). Such override requires at least two voting-members of the NationCHAT Admin Crew to lodge an objection prior to the application being considered for vote by the Routing Committee. This is called "Override Authority" of the NationCHAT Admin Crew. Any such applications will usually contain a note that they had been overruled by the Admin Crew.',
    },
    {
        q: 'Why does the NationCHAT not accept applications (in general) from educational networks, despite those networks usually having excellent connectivity, bandwidth, and security?',
        a: "In the vast majority of cases, server applications from educational networks are submitted by students. For the NationCHAT, this represents an unstable element in that the IRC server then risks being neglected due to the student's studies and in a number of past cases, the administrator simply graduated and the server was left un-managed. We may, however, consider on a case-by-case basis applications from an educational network provided that the application comes from a faculty member, and that faculty member has the authority within the school or university organization to approve the running of an IRC server from that educational network. Note, however, that even if these requirements are met, this does not necessarily mean that the server will be accepted; again, these are rare occurrences, and only happen on a case-by-case basis.",
    },
    {
        q: 'I have a provider who provides dedicated servers, hosted in their rack spaces, for a monthly or annual fee. This provider has excellent connectivity, but the server itself is dedicated to my use and nobody else has access to it. Can I apply?',
        a: 'It depends. If you are the OWNER of the server, or if you are a legal associate or employee of the company who owns the server (and thus also have root access to it), then you may apply, provided the owner of the BANDWIDTH (i.e. the provider) also approves of running such a server in light of the inherent security and denial of service risk that IRC servers pose. In this case, at least one member of the administrative team for the server must also have physical access to the machine, in case of problems. As a general rule, we do not accept applications for servers located on "leased server" arrangements, such as RAQ servers, managed service providers, leased-hosting providers, etc.',
    },
];

export default function RoutingFaqPage() {
    return (
        <main>
            <PageHero
                eyebrow="Applications"
                title="New server FAQ."
                lede="Answers to the questions applicants ask most before linking a server to the NationCHAT IRC Network."
                meta={[
                    { label: 'Questions', value: '08' },
                    { label: 'Committee', value: '03' },
                    { label: 'Channel', value: '#Routing-Com' },
                ]}
            />

            <PageSection
                eyebrow="Questions"
                title="Asked before applying."
                lede="Read these first - most rejected applications miss something covered below."
            >
                <div className="nc-card px-[24px] py-[6px] md:px-[30px] md:py-[8px]">
                    {faqs.map((faq, index) => (
                        <article key={faq.q} className="py-[22px] border-b border-[var(--border-color)] last:border-b-0">
                            <div className="flex gap-[14px]">
                                <span className="pt-[2px] font-mono text-[10px] tracking-[0.08em] text-[var(--forest)] flex-shrink-0">
                                    Q{String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h2 className="font-serif font-semibold text-[18px] md:text-[19px] leading-[1.4] tracking-[-0.005em] text-[var(--ink)]">
                                        {faq.q}
                                    </h2>
                                    <p className="mt-[8px] text-[14px] leading-[25px] text-[var(--text-secondary)]">{faq.a}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        Before applying, read the{' '}
                        <Link href="/routing/documentation/information-for-candidates/" className="nc-link font-medium">
                            Information for Candidates
                        </Link>{' '}
                        and the{' '}
                        <Link href="/routing/documentation/server-technical-requirements/" className="nc-link font-medium">
                            Server Technical Requirements
                        </Link>
                        , then submit via the{' '}
                        <Link href="/routing/server-applications/" className="nc-link font-medium">
                            Server Application
                        </Link>{' '}
                        form.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
