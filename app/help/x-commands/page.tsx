import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'X Commands',
    description: 'Download the full X services command reference for NationCHAT - available in English, Spanish, Romanian, German, French, Norwegian and Italian.',
    path: '/help/x-commands',
});

const files = [
    { file: 'xcmds-EN.txt', url: '/downloads/xcmds/xcmds-en.txt', lang: 'English', updated: 'April 3, 2016', reviewedBy: 'style' },
    { file: 'xcmds-ES.txt', url: '/downloads/xcmds/xcmds-es.txt', lang: 'Spanish', updated: 'April 3, 2016', reviewedBy: 'ShMaIn' },
    { file: 'xcmds-RO.txt', url: '/downloads/xcmds/xcmds-ro.txt', lang: 'Romanian', updated: 'April 11, 2016', reviewedBy: 'IRCuser' },
    { file: 'xcmds-DE.txt', url: '/downloads/xcmds/xcmds-de.txt', lang: 'German', updated: 'January 18, 2014', reviewedBy: 'LastNinja' },
    { file: 'xcmds-FR.txt', url: '/downloads/xcmds/xcmds-fr.txt', lang: 'French', updated: 'April 3, 2016', reviewedBy: 'Haydd' },
    { file: 'xcmds-NO.txt', url: '/downloads/xcmds/xcmds-no.txt', lang: 'Norwegian', updated: 'January 18, 2014', reviewedBy: 'Cardinale' },
    { file: 'xcmds-IT.txt', url: '/downloads/xcmds/xcmds-it.txt', lang: 'Italian', updated: 'May 3, 2016', reviewedBy: 'Florian' },
];

export default function XCommandsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Services reference"
                title="X commands."
                lede="Below are all the X command files: the complete reference for the NationCHAT channel services bot, available in multiple languages."
                meta={[
                    { label: 'Files', value: `${files.length}` },
                    { label: 'Format', value: '.txt' },
                    { label: 'Bot', value: 'X' },
                ]}
            />

            <PageSection
                eyebrow="Downloads"
                title="Pick your language."
                lede="Every file is plain text, kept close to its original revision date. Translations are maintained by volunteers."
            >
                <div className="nc-card p-[10px] md:p-[16px] overflow-x-auto">
                    <table className="nc-table min-w-[600px]">
                        <thead>
                            <tr>
                                <th className="pl-[14px]">File name</th>
                                <th>Language</th>
                                <th>Last updated</th>
                                <th className="pr-[14px]">Reviewed by</th>
                            </tr>
                        </thead>
                        <tbody>
                            {files.map((f) => (
                                <tr key={f.file}>
                                    <td className="pl-[14px]">
                                        <a
                                            href={f.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-[8px] whitespace-nowrap font-mono text-[12.5px] text-[var(--accent)] hover:underline hover:underline-offset-[3px]"
                                        >
                                            <i className="fa-solid fa-file-lines text-[11px]" aria-hidden="true"></i>
                                            {f.file}
                                        </a>
                                    </td>
                                    <td className="text-[13.5px] text-[var(--ink)]">{f.lang}</td>
                                    <td className="text-[13.5px]">{f.updated}</td>
                                    <td className="pr-[14px]">
                                        <a href={`/staff/${f.reviewedBy.toLowerCase()}`} className="text-[13.5px] text-[var(--text-secondary)] hover:text-[var(--accent)]">
                                            {f.reviewedBy}
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-[24px]">
                    <Note>
                        Right-click a file&apos;s link and choose &ldquo;Save Target As…&rdquo; to download it. More
                        language translations may be added in the future.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="GNUWorld · X"
                title="Need the bot running?"
                lede="Register your channel and X joins automatically. The services guide walks through usernames, access levels and bouncers."
                primaryHref="/services"
                primaryLabel="Read the X guide"
                secondaryHref="/webchat?channel=help"
                secondaryLabel="Ask in #help"
            />
        </main>
    );
}