import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import StatsRelated from '../../components/StatsRelated';
import LayoutThumb from '../../components/LayoutThumb';

export const metadata = buildMetadata({
    title: 'Stats Layouts',
    description: 'Choose a layout for your NationCHAT stats page - default, darkred, darkgalaxy, justgrey, ocean, orange_grey, pisg and softgreen.',
    path: '/stats/layouts',
});

const layouts = [
    { name: 'default', file: 'default' },
    { name: 'darkred', file: 'darkred' },
    { name: 'darkgalaxy', file: 'darkgalaxy' },
    { name: 'justgrey', file: 'justgrey' },
    { name: 'ocean', file: 'ocean' },
    { name: 'orange_grey', file: 'orange_grey' },
    { name: 'pisg', file: 'pisg' },
    { name: 'softgreen', file: 'softgreen' },
];

export default function StatsLayoutsPage() {
    return (
        <>
            <PageHero
                eyebrow="Webstats · skins"
                title="Stats layouts."
                lede="Pick a layout for the webstats and the channel message. Set it with $stats layout or $stats skin through the stats bot."
                meta={[
                    { label: 'Layouts', value: '08' },
                    { label: 'Preview', value: 'Full-size' },
                    { label: 'Command', value: '$stats layout' },
                ]}
            />

            <PageSection eyebrow="The gallery" title="Choose a skin.">
                <div className="grid grid-cols-2 gap-[14px] md:grid-cols-3 lg:grid-cols-4">
                    {layouts.map((l) => (
                        <a
                            key={l.name}
                            href={`/cstats/images/${l.file}.png`}
                            className="nc-card nc-card-hover flex flex-col overflow-hidden"
                        >
                            <LayoutThumb file={l.file} name={l.name} />
                            <span className="flex items-center justify-between gap-[10px] px-[16px] py-[14px]">
                                <span className="font-mono text-[13px] text-[var(--ink)]">{l.name}</span>
                                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--forest)]">
                                    Preview →
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Click a thumbnail to view the full-size preview. Set a layout in your channel with{' '}
                        <code className="font-mono text-[13px]">$stats layout</code>, then type{' '}
                        <code className="font-mono text-[13px]">$stats layout</code> in the bot channel to see the list.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="Keep reading" title="More from the stats bot." tone="alt">
                <StatsRelated current="/stats/layouts" />
            </PageSection>
        </>
    );
}
