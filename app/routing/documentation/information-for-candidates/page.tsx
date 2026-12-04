import { buildMetadata } from '../../../lib/seo';
import Link from 'next/link';
import PageHero from '../../../components/PageHero';
import PageSection from '../../../components/PageSection';
import DocArticle from '../../../components/DocArticle';
import TocNav from '../../../components/TocNav';
import Note from '../../../components/Note';

export const metadata = buildMetadata({
    title: 'Information for Candidates | Routing Committee',
    description: 'General information on the submission and review of applications for link to the NationCHAT IRC Network.',
    path: '/routing/documentation/information-for-candidates',
});

const toc = [
    { id: 'read-before-you-apply', label: 'Read before you apply' },
    { id: 'how-to-submit', label: 'How to submit' },
    { id: 'automatic-rejection', label: 'Automatic rejection' },
    { id: 'after-you-apply', label: 'After you apply' },
    { id: 'review-and-decision', label: 'Review & decision' },
];

const rejectionReasons = [
    'Application not emanating from the hosting company.',
    'Reliability information stating simply "99% of the time up".',
    'Missing O/S and hardware information.',
    'Missing authorization from the site admin for location of the server.',
    'Missing email address, real name, contact information for either the admin or the applicant.',
    "Missing the contact of the HOSTING site's ASN - with NIC handle. The NIC contact for the domain is NOT necessarily the contact for the SITE.",
    'Missing or inaccurate information on the site uplink/connection information (e.g. DS3 through CAIS and 10Mbps via CWIX).',
    'Mismatched AS Number to IP block - the system will check the IP block in the RADB worldwide routing registry to ensure the IP Net Block is sourced from the correct ASN. If the Net Block is not listed in the RADB worldwide registry, or is either missing an origin ASN or shows a different ASN to that specified, the application will be rejected.',
    'Please do NOT submit an application for a site using a dynamic IP address.',
];

export default function InformationForCandidatesPage() {
    return (
        <main>
            <PageHero
                eyebrow="Documentation · procedure"
                title="Information for candidates."
                lede="General information on the procedures used in the submission and review of applications for link to the NationCHAT IRC Network."
                meta={[
                    { label: 'Sections', value: '05' },
                    { label: 'Applies to', value: 'All applicants' },
                    { label: 'Status', value: 'Current' },
                ]}
            />

            <PageSection
                eyebrow="The document"
                title="Before you apply."
                lede="Read this in full. Any missing information will get your application rejected automatically."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[56px]">
                    <aside className="lg:col-span-3">
                        <TocNav items={toc} />
                    </aside>

                    <div className="lg:col-span-9">
                        <div className="nc-card px-[24px] py-[26px] md:px-[32px] md:py-[30px]">
                            <DocArticle no="01" title="Read before you apply">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        You <strong>MUST</strong> read this information entirely before submitting your application. If you are missing
                                        any requested information on your application, it WILL be rejected automatically. It is highly suggested that you
                                        also read the{' '}
                                        <Link href="/routing/documentation/server-technical-requirements/">
                                            Technical Requirements
                                        </Link>{' '}
                                        document as there are some items there which will affect the application process as well.
                                    </p>
                                    <p>
                                        <strong>NOTE:</strong> Applications will ONLY be accepted from a responsible person from the hosting company OR
                                        from the responsible applicant. All applications not emanating from the hosting company or from the responsible
                                        applicant will be declined.
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="02" title="How to submit your application">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        Visit the{' '}
                                        <Link href="/routing/server-applications/">Server Application</Link>{' '}
                                        page and complete the automated new link server application. This interface will guide the applicant step-by-step
                                        through the application, ensuring that all required information is filled out (although not necessarily correctly or
                                        accurately). This facilitates processing by allowing the committee <strong>Secretary</strong> to verify that the
                                        application is completed fully prior to releasing it to the routing-com list (and subsequently to the committee
                                        itself). This automated form interacts directly with the online database, and provided the application is completed
                                        fully, the database will be updated within 8 hours of receipt. A copy of your application will be sent to you when you
                                        submit the application.
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="03" title="Reasons for automatic rejection">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        When submitting the application, please make sure that all the requested information is fully and accurately
                                        completed:
                                    </p>
                                    <ul>
                                        {rejectionReasons.map((reason) => (
                                            <li key={reason}>{reason}</li>
                                        ))}
                                    </ul>
                                </div>
                            </DocArticle>

                            <DocArticle no="04" title="After you apply">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        Please do <strong>NOT</strong> email the Secretary or the list asking &quot;when is my application going to be
                                        reviewed&quot;. This is both unnecessary and wastes the time of the members and the Secretary. You can view your
                                        application status on the Routing Committee website by querying the{' '}
                                        <Link href="/routing/database/">DATABASE</Link>.
                                    </p>
                                    <p>
                                        Please (please, please) do <strong>NOT</strong> email or /msg the Secretary or the committee members online to say
                                        &quot;can you put in a good word for me?&quot; or &quot;do you think I have a good chance&quot;. The members of the
                                        committee are also very busy individuals in their own rights, and do not have time to review applications on the fly
                                        at the request of the applicant just to answer a &quot;do I have a chance&quot; type question.
                                    </p>
                                    <p>
                                        We do <strong>not</strong> require technical expertise; we do require some basic competence of all server admins,
                                        which includes competence with compilation and configuration of your server, and basic UNIX system operation and/or
                                        administration.
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="05" title="Review & decision">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        Once the applications have been reviewed, one of two things will happen, depending on the number of applications
                                        being reviewed for that period. Either:
                                    </p>
                                    <ol>
                                        <li>Applications which show potential will be short-listed and re-reviewed a short time later.</li>
                                        <li>An immediate vote will be taken of all the applicants in that review period.</li>
                                    </ol>
                                    <p>
                                        In the case of the former of these two options, all of the applicants who have been shortlisted will be notified that
                                        they are pending a second review. All the remaining applicants will be notified that we were unable to offer a test
                                        link at this time.
                                    </p>
                                    <p>
                                        <strong>NOTE:</strong> Applicants who are notified of acceptance for a test link are given a period of{' '}
                                        <strong>5 days</strong> to respond to the notification indicating that they still wish to link, and to provide any
                                        further information requested at that time. Any applicant (or their representative) who fails to respond to this
                                        notification within <strong>5 days</strong> will result in a withdrawal of the test link offer. Should this happen,
                                        the applicant must re-apply and follow this whole procedure again.
                                    </p>
                                </div>
                            </DocArticle>
                        </div>

                        <div className="mt-[28px] md:mt-[32px]">
                            <Note>
                                The NationCHAT welcomes individuals or groups who wish to contribute to the success of the network. This does not
                                exclusively mean server links - there are only a limited number of servers which may be linked at any time. Read the{' '}
                                <Link href="/routing/documentation/routing-committee-procedures/" className="nc-link font-medium">
                                    committee procedures
                                </Link>{' '}
                                or join{' '}
                                <a href="irc://irc.nationchat.org/Routing-Com" className="nc-link font-medium">#Routing-Com</a>{' '}
                                to find other ways to help.
                            </Note>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
}
