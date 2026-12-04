import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import StatsRelated from '../../components/StatsRelated';

export const metadata = buildMetadata({
    title: 'Stats Languages',
    description: 'All languages supported by the NationCHAT stats bot - from English and Dutch to Turkish, Romanian, Flemish and more.',
    path: '/stats/languages',
});

const languages: { code: string; name: string }[] = [
    { code: 'EN', name: 'English' },
    { code: 'NL', name: 'Dutch' },
    { code: 'IS', name: 'Icelandic' },
    { code: 'DE', name: 'German' },
    { code: 'SE', name: 'Swedish' },
    { code: 'SK', name: 'Slovak' },
    { code: 'NO', name: 'Norwegian' },
    { code: 'FI', name: 'Finnish' },
    { code: 'RU', name: 'Russian' },
    { code: 'PT', name: 'Portuguese' },
    { code: 'SI', name: 'Slovenian' },
    { code: 'GR', name: 'Greek' },
    { code: 'PT_BR', name: 'Portuguese (Brazil)' },
    { code: 'HU', name: 'Hungarian' },
    { code: 'HE', name: 'Hebrew' },
    { code: 'DA', name: 'Danish' },
    { code: 'EE', name: 'Estonian' },
    { code: 'BG', name: 'Bulgarian' },
    { code: 'FR', name: 'French' },
    { code: 'IT', name: 'Italian' },
    { code: 'YU', name: 'Serbian' },
    { code: 'ES', name: 'Spanish' },
    { code: 'CA', name: 'Catalan' },
    { code: 'SQ', name: 'Albanian' },
    { code: 'PL', name: 'Polish' },
    { code: 'TR', name: 'Turkish' },
    { code: 'NL_BE', name: 'Flemish' },
    { code: 'RO', name: 'Romanian' },
];

export default function StatsLanguagesPage() {
    return (
        <>
            <PageHero
                eyebrow="Stats bot · interface"
                title="Stats languages."
                lede="Butler can generate the stats page in 28 languages. Switch your channel with $stats lang. The setting applies to the page generated for you."
                meta={[
                    { label: 'Languages', value: '28' },
                    { label: 'Default', value: 'English' },
                    { label: 'Command', value: '$stats lang' },
                ]}
            />

            <PageSection eyebrow="The list" title="Pick your language.">
                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {languages.map((l) => (
                        <div key={l.code} className="nc-card flex items-center gap-[14px] px-[16px] py-[14px]">
                            <span className="flex h-[40px] w-[46px] shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-color)] bg-[var(--feature-bg)] font-mono text-[11.5px] font-semibold text-[var(--ink)]">
                                {l.code}
                            </span>
                            <span className="text-[14px] leading-[20px] text-[var(--ink)]">{l.name}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Sending <code className="font-mono text-[13px]">$stats lang</code> alone shows the list in the bot
                        channel. The language setting applies to the stats page generated for your channel.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="Keep reading" title="More from the stats bot." tone="alt">
                <StatsRelated current="/stats/languages" />
            </PageSection>
        </>
    );
}
