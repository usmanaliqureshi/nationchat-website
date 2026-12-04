import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import StatsRelated from '../../components/StatsRelated';

export const metadata = buildMetadata({
    title: 'Stats Bot Commands',
    description: 'Every command accepted by Butler, the official NationCHAT stats bot - stats, language, skin, layout, version, help and master management.',
    path: '/stats/stats-commands',
});

interface Command {
    cmd: string;
    desc: string;
    note?: string;
    soon?: boolean;
}

const commands: Command[] = [
    { cmd: '$stats', desc: 'Shows the Stats page' },
    { cmd: '$stats lang', desc: 'Change language for the stats page', note: 'To view the language list, type: $stats lang' },
    { cmd: '$stats skin', desc: 'Change skin for the channel message', note: ':url: is replaced by the bot with the correct stats link. To view the skin list, type "$stats skin" or open Layouts.' },
    { cmd: '$stats layout', desc: 'Change layout for the webstats', note: 'To view the layout list, type: $stats layout' },
    { cmd: '$stats version', desc: 'Shows version of StatsScript and author' },
    { cmd: '$stats help', desc: 'Shows this help page' },
    { cmd: '$stats addmaster', desc: 'Adds a user as master of the channel', soon: true },
    { cmd: '$stats delmaster', desc: 'Removes master rights from a user', soon: true },
    { cmd: '$stats whois', desc: 'Shows information about a user', soon: true },
];

export default function StatsCommandsPage() {
    return (
        <>
            <PageHero
                eyebrow="Butler · stats bot"
                title="Bot commands."
                lede="Every command accepted by Butler, the official stats bot on the NationCHAT network."
                meta={[
                    { label: 'Commands', value: '09' },
                    { label: 'Coming soon', value: '03' },
                    { label: 'Prefix', value: '$stats' },
                ]}
            />

            <PageSection eyebrow="The reference" title="What you can type.">
                <div className="nc-card overflow-hidden">
                    <div className="divide-y divide-[var(--border-color)]">
                        {commands.map((c) => (
                            <div
                                key={c.cmd}
                                className="grid grid-cols-1 items-baseline gap-x-[24px] gap-y-[6px] px-[22px] py-[18px] md:grid-cols-[220px_minmax(0,1fr)_auto]"
                            >
                                <code className="font-mono text-[14px] font-semibold text-[var(--forest)]">{c.cmd}</code>
                                <div>
                                    <p className="text-[14.5px] leading-[24px] text-[var(--ink)]">{c.desc}</p>
                                    {c.note && (
                                        <p className="mt-[4px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{c.note}</p>
                                    )}
                                </div>
                                {c.soon && (
                                    <span className="nc-badge justify-self-start md:justify-self-end">Soon</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="Keep reading" title="More from the stats bot." tone="alt">
                <StatsRelated current="/stats/stats-commands" />
            </PageSection>

            <PageCta
                eyebrow="Stats bot · Butler"
                title="Set up stats for your channel."
                lede="Invite Butler, choose a layout, and the numbers start collecting. Questions go to #help as always."
                primaryHref="/stats/request-stats"
                primaryLabel="Request stats"
                secondaryHref="/webchat?channel=help"
                secondaryLabel="Ask in #help"
            />
        </>
    );
}
