import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';
import PageCta from '../components/PageCta';
import AliasItem from '../components/AliasItem';

export const metadata = buildMetadata({
    title: 'Aliases',
    description: 'All the NationCHAT network aliases in one place - the website, IRC servers, webchat, services portal and TeamSpeak addresses.',
    path: '/aliases',
});

const groups = [
    {
        title: 'Website & chat',
        aliases: [
            { label: 'Main website', value: 'www.nationchat.org', details: 'The official website and gateway to the network.' },
            { label: 'Webchat', value: 'chat.nationchat.org', details: 'Chat from your browser instantly, no client needed.' },
            { label: 'Webchat generator', value: 'nationchat.org/generator', details: 'Embed a live webchat widget on your own site.' },
        ],
    },
    {
        title: 'IRC servers',
        aliases: [
            { label: 'IRC (IPv4, SSL)', value: 'irc.nationchat.org', details: 'Primary entry point, TLS 6697 / plain 6667.' },
            { label: 'IRC (IPv6, SSL)', value: 'irc6.nationchat.org', details: 'IPv6 entry point with the same ports.' },
            { label: 'X services', value: 'services.nationchat.org', details: 'Account portal, vhosts and memos (X / GNUWorld).' },
            { label: 'User vhosts', value: '[user].users.nationchat.org', details: 'Default (+x) cloaks for registered users.' },
        ],
    },
    {
        title: 'Server locations',
        aliases: [
            { label: 'San Jose, USA', value: 'sanjose.nationchat.org', details: 'IPv6: sanjose6.nationchat.org' },
            { label: 'New York, USA', value: 'newyork.nationchat.org', details: 'IPv6: newyork6.nationchat.org' },
            { label: 'Nuremberg, Germany', value: 'nuremberg.nationchat.org', details: 'IPv6: nuremberg6.nationchat.org' },
        ],
    },
    {
        title: 'Voice & more',
        aliases: [
            { label: 'TeamSpeak 3', value: 'ts.nationchat.org', details: 'Voice chat: port 9987, open to friends.' },
            { label: 'Health & status', value: 'nationchat.org/status', details: 'Live network status, latency and server map.' },
        ],
    },
];

export default function AliasesPage() {
    return (
        <>
            <PageHero
                eyebrow="Address book"
                title="Network aliases."
                lede="The NationCHAT address book: every alias, hostname and server in one place. Tap any value to copy it."
                meta={[
                    { label: 'Groups', value: '04' },
                    { label: 'Aliases', value: '12' },
                    { label: 'Home', value: 'nationchat.org' },
                ]}
            />

            <PageSection eyebrow="The list" title="Every address, one page.">
                <div className="space-y-[44px]">
                    {groups.map((g, gi) => (
                        <div key={g.title}>
                            <div className="mb-[16px] flex items-baseline gap-[14px]">
                                <span className="nc-label">{String(gi + 1).padStart(2, '0')}</span>
                                <h2 className="font-serif text-[24px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                    {g.title}
                                </h2>
                                <span className="nc-label ml-auto">{String(g.aliases.length).padStart(2, '0')} entries</span>
                            </div>
                            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                                {g.aliases.map((a) => (
                                    <AliasItem key={a.value} label={a.label} value={a.value} details={a.details} />
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="max-w-[760px]">
                        <Note>
                            Old links like <code className="font-mono text-[13px]">/ts</code> and{' '}
                            <code className="font-mono text-[13px]">/webchat-generator</code> redirect here automatically.
                            Questions? Ping <code className="font-mono text-[13px]">#help</code>, and remember, this is
                            the place where fun begins.
                        </Note>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Aliases · network"
                title="Can't remember a host?"
                lede="Point your client at irc.nationchat.org on port 6697 with TLS, or open the browser chat and skip the setup entirely."
                primaryHref="/servers"
                primaryLabel="Server list"
                secondaryHref="/webchat"
                secondaryLabel="Open webchat"
            />
        </>
    );
}
