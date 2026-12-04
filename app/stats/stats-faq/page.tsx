import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import StatsRelated from '../../components/StatsRelated';

export const metadata = buildMetadata({
    title: 'Stats FAQ',
    description: 'Frequently asked questions about the NationCHAT free statistics service - how stats are generated, requested and configured with the Butler stats bot.',
    path: '/stats/stats-faq',
});

const faqs = [
    {
        q: 'What is the NationCHAT statistics service?',
        a: 'NationCHAT runs a free IRC statistics service for all channels on the network. Statistics are generated with pisg by Butler, the official stats bot, and published as public web pages for every registered channel.',
    },
    {
        q: 'How often are the statistics updated?',
        a: 'The service makes sure the stats generated through pisg are re-generated as often as possible. Because the service is free of charge, the intervals are usually between ten and twelve hours, depending on the amount of stats to be calculated.',
    },
    {
        q: 'How do I request statistics for my channel?',
        a: 'Request the Butler bot to generate statistics for your channel. Start from the Request page and follow the steps there. Running bots in your channel with the stats commands configures most of the service automatically.',
    },
    {
        q: 'How do I change the language of my stats page?',
        a: 'Use the command $stats lang with the Butler stats bot. Sending "$stats lang" alone shows the list of supported languages, then choose one and the stats page is generated in that language.',
    },
    {
        q: 'How do I change the skin or layout?',
        a: '$stats skin changes the channel message and "$stats skin" shows the full skin list, also available on the Layouts page. $stats layout changes the layout of the webstats itself.',
    },
    {
        q: 'Who controls the stats of my channel?',
        a: 'The channel master manages the stats. $stats addmaster adds a user as master of the channel and $stats delmaster removes master rights. User information can be checked with $stats whois.',
    },
    {
        q: 'How do I get the full list of commands?',
        a: 'Type $stats help in the bot channel to have Butler show the complete command help page, or visit the Stats Bot Commands page here on the website.',
    },
    {
        q: 'Do I need to pay for the statistics?',
        a: 'No. The statistics service is completely free of charge and available to all NationCHAT channels.',
    },
];

export default function StatsFaqPage() {
    return (
        <>
            <PageHero
                eyebrow="Frequently asked questions"
                title="Stats FAQ."
                lede="Common questions about the free statistics service and the Butler stats bot."
                meta={[
                    { label: 'Questions', value: '08' },
                    { label: 'Bot', value: 'Butler' },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection eyebrow="Answers" title="The short version.">
                <div className="nc-card overflow-hidden">
                    <div className="divide-y divide-[var(--border-color)]">
                        {faqs.map((f, i) => (
                            <div key={f.q} className="grid grid-cols-1 gap-[10px] px-[24px] py-[22px] md:grid-cols-[64px_minmax(0,1fr)] md:gap-[22px] md:px-[28px]">
                                <span className="nc-label pt-[4px]">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    <h2 className="font-serif text-[19px] leading-[1.3] text-[var(--ink)]">{f.q}</h2>
                                    <p className="mt-[7px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">{f.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Can&apos;t find your answer? Ask for help in{' '}
                        <Link href="/webchat?channel=help" className="nc-link">
                            #help
                        </Link>{' '}
                        on the network, or type <code className="font-mono text-[13px]">$stats help</code> in the bot channel.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="Keep reading" title="More from the stats bot." tone="alt">
                <StatsRelated current="/stats/stats-faq" />
            </PageSection>
        </>
    );
}
