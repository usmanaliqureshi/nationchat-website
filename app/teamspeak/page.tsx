import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'TeamSpeak',
    description: 'Connect to NationCHAT on TeamSpeak 3 for crystal-clear voice chat with the community.',
    path: '/teamspeak',
});

const inputs = [
    { label: 'Address', value: 'ts.nationchat.org' },
    { label: 'Port', value: '9987' },
    { label: 'Password', value: 'None, open to friends' },
];

export default function TeamSpeakPage() {
    return (
        <>
            <PageHero
                eyebrow="Voice chat"
                title="TeamSpeak 3."
                lede="Text is great, but sometimes you need to hear it. Join our TeamSpeak server to hang out, game together, and run events with voice."
                meta={[
                    { label: 'Host', value: <span className="font-mono text-[15px]">ts.nationchat.org</span> },
                    { label: 'Port', value: '9987' },
                    { label: 'Access', value: 'Open' },
                ]}
            />

            <PageSection eyebrow="Connect" title="Three fields, one click.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
                    <div className="nc-card flex flex-col p-[26px] md:p-[32px] lg:col-span-6">
                        <span className="eyebrow">Server details</span>
                        <dl className="mt-[18px] divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
                            {inputs.map((i) => (
                                <div key={i.label} className="flex items-baseline justify-between gap-[16px] py-[13px]">
                                    <dt className="text-[13.5px] text-[var(--text-secondary)]">{i.label}</dt>
                                    <dd className="text-right font-mono text-[13px] text-[var(--ink)]">{i.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-auto pt-[24px]">
                            <a
                                href="ts3server://ts.nationchat.org?port=9987"
                                className="btn-primary inline-flex h-[46px] w-full items-center justify-center rounded-[9px] text-[14.5px] font-semibold"
                            >
                                Launch TeamSpeak
                            </a>
                            <p className="mt-[12px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                Opens in your TeamSpeak 3 client.{' '}
                                <a
                                    href="https://www.teamspeak.com/en/downloads/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nc-link"
                                >
                                    Download here
                                </a>{' '}
                                if needed.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-[14px] lg:col-span-6">
                        <div className="nc-card p-[24px]">
                            <span className="nc-label">Room etiquette</span>
                            <ul className="mt-[14px] space-y-[9px]">
                                {[
                                    'Mute your mic while idling to keep channels clean.',
                                    'Move to a separate room for private conversations.',
                                    'Recording requires the consent of everyone in the room.',
                                    'Same conduct rules apply as on IRC. Be kind.',
                                ].map((t) => (
                                    <li key={t} className="flex items-start gap-[10px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                        <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--accent)]" />
                                        <span>{t}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="nc-card p-[24px]">
                            <span className="nc-label">Use cases</span>
                            <ul className="mt-[14px] space-y-[9px]">
                                {['Gaming squads & co-op nights.', 'Podcasts & community radio blocks.', 'Staff meetings & event planning.', 'Just chilling with friends.'].map(
                                    (t) => (
                                        <li key={t} className="flex items-start gap-[10px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                            <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--accent)]" />
                                            <span>{t}</span>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                        <div className="nc-card p-[22px]">
                            <p className="text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                The IRC never sleeps, <span className="font-mono text-[12.5px] text-[var(--ink)]">#NationCHAT</span> is
                                always open alongside voice.
                            </p>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Voice · TeamSpeak"
                title="Text is great, voice is faster."
                lede="Hop into a room and say hello. If nobody is on voice yet, the webchat is always full of people."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="https://www.teamspeak.com/en/downloads/"
                secondaryLabel="Download TeamSpeak"
            />
        </>
    );
}
