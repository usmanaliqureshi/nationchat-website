import { buildMetadata } from '../../../lib/seo';
import Link from 'next/link';
import PageHero from '../../../components/PageHero';
import PageSection from '../../../components/PageSection';
import DocArticle from '../../../components/DocArticle';
import Note from '../../../components/Note';

export const metadata = buildMetadata({
    title: '#routing-com Channel Guidelines | Routing Committee',
    description: 'Guidelines for the #routing-com channel - clarification of documentation, not a help channel.',
    path: '/routing/documentation/routing-com-channel-guidelines',
});

const purposeItems = [
    'We do not provide help with configuring ircd, nor do we "hand-hold" users or prospective server admins through the application process.',
    'The channel provides purely clarification of any ambiguities which may be encountered, or in some cases we can assist with linguistic support for non-English speakers to provide further clarification of the documentation.',
    "The channel is NOT a help channel - don't even bother asking for help from an IRC Operator to get ops in your channel, or other issues, because you will not find help here, and in fact will most likely be banned.",
    'Under most circumstances, questions which are asked in the channel which have a clear and concise answer available in the documentation will result in you being told to read the documentation first. We will only further assist you if the documentation does not clearly answer your question, or there is an issue which is not directly covered by the documents.',
];

const etiquetteItems = [
    'General "geek" chat is welcome in the channel, but please bear in mind that routing-committee information takes precedence over other "chatter". If you are asked to hold off on your chatter by an op or a member of the routing committee, then please respect that request.',
    'Please ensure that any on-join scripts and broadcast "away" messages are turned OFF while in the channel. Automatic away messages serve no purpose since if one is away they will obviously not answer. They only serve to send superfluous traffic to the channel with no benefit. Please turn them off!',
    'Do not ask for ops, as you will not get it. Only members of the routing-committee and IRC Operators/Admins may be opped in the channel. We are not specifically a help channel, and thus do not (at this time) employ the use of "helpers".',
    'If you are an applicant for a server, we will not answer questions like "do I have a chance" or "when is my application going to be voted on". You will be referred to the routing-com website which will give you the status of your application.',
];

export default function RoutingComChannelGuidelinesPage() {
    return (
        <main>
            <PageHero
                eyebrow="Documentation · guideline"
                title="#routing-com guidelines."
                lede="How the #routing-com channel works and how to use it - clarification of documentation, not a help channel."
                meta={[
                    { label: 'Sections', value: '02' },
                    { label: 'Channel', value: '#routing-com' },
                    { label: 'Status', value: 'Current' },
                ]}
            />

            <PageSection
                eyebrow="The document"
                title="What the channel is for."
                lede="Two sections cover the purpose of the channel and the etiquette expected inside it."
            >
                <div className="nc-card px-[24px] py-[26px] md:px-[32px] md:py-[30px] max-w-[980px]">
                    <DocArticle no="01" title="Purpose">
                        <div className="nc-prose max-w-[760px]">
                            <p>
                                We have set up the channel <span className="font-mono text-[13px] text-[var(--ink)]">#routing-com</span> to provide
                                some limited assistance to users with reference to Routing Committee procedures and to explain any elements of the
                                documentation which may be unclear.
                            </p>
                            <ul>
                                {purposeItems.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </DocArticle>

                    <DocArticle no="02" title="Channel etiquette">
                        <div className="nc-prose max-w-[760px]">
                            <ol>
                                {etiquetteItems.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ol>
                        </div>
                    </DocArticle>
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        Before joining the channel, read the{' '}
                        <Link href="/routing/documentation/" className="nc-link font-medium">documentation</Link>{' '}
                        - most answers are already there.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
