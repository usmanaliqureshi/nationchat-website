import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'NationChat IRC Network',
    description: 'An introduction to the NationChat IRC network - IPv4 and IPv6 servers for everyone, the place "where fun begins".',
    path: '/nationchat-irc-network',
});

const facts = [
    { label: 'Servers', value: '08' },
    { label: 'Regions', value: 'NY · CA · DE' },
    { label: 'Protocols', value: 'IPv4 + IPv6' },
    { label: 'Encryption', value: 'TLS +6697' },
];

const entryPoints = [
    {
        href: '/servers',
        index: '01',
        label: 'Servers',
        title: 'The global mesh.',
        body: 'Eight nodes across three regions. Pick the closest one and connect in seconds.',
        action: 'Browse servers',
    },
    {
        href: '/webchat',
        index: '02',
        label: 'Webchat',
        title: 'No client needed.',
        body: 'Talk from the browser. Pick a nick, join a channel and you are on the network.',
        action: 'Open webchat',
    },
    {
        href: '/help',
        index: '03',
        label: 'Help',
        title: 'Real people, 24/7.',
        body: 'Commands, services or a stubborn client: the Help Team walks you through it.',
        action: 'Get help',
    },
];

export default function NationchatIrcNetworkPage() {
    return (
        <>
            <PageHero
                eyebrow="The network"
                title="NationChat IRC Network."
                lede="A global IRC network since 2014, with IPv4 and IPv6 servers, GNUWorld services and a community that keeps it friendly."
                meta={[
                    { label: 'Since', value: '2014' },
                    { label: 'Main channel', value: '#NationCHAT' },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="The basics"
                title="IPv4 and IPv6, for everyone."
                lede="We provide both IPv4 and IPv6 servers for our visitors. We were the first network on GNUWorld services to offer IPv6. Connect to the closest node for the lowest latency."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                    <div className="lg:col-span-7 nc-prose">
                        <p>
                            NationCHAT is known as the place <em>“where fun begins”.</em> It is an IRC network of
                            text, channels and real people, running the same way IRC always has, with modern
                            services layered on top.
                        </p>
                        <p>
                            Server linking, bouncers, vhosts, bots and the rest of GNUWorld are covered in the
                            services guide. If you just want to talk, open the webchat or point any IRC client at{' '}
                            <span className="font-mono text-[14px] text-[var(--ink)]">irc.nationchat.org</span> on port{' '}
                            <span className="font-mono text-[14px] text-[var(--ink)]">+6697</span>.
                        </p>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="nc-card overflow-hidden">
                            {facts.map((fact) => (
                                <div
                                    key={fact.label}
                                    className="flex items-baseline justify-between gap-[16px] px-[24px] py-[16px] border-b border-[var(--border-color)] last:border-0"
                                >
                                    <span className="nc-label">{fact.label}</span>
                                    <span className="font-serif text-[18px] leading-[1.2] text-[var(--ink)] text-right">
                                        {fact.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="Start here"
                title="Three ways in."
                lede="However you connect, the network is the same one, same channels, same people, same fun."
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
                    {entryPoints.map((item) => (
                        <Link key={item.href} href={item.href} className="nc-card nc-card-hover p-[26px] flex flex-col">
                            <span className="nc-label">
                                {item.index} · {item.label}
                            </span>
                            <h3 className="mt-[14px] font-serif text-[22px] leading-[1.2] text-[var(--ink)]">
                                {item.title}
                            </h3>
                            <p className="mt-[8px] text-[15px] leading-[26px] text-[var(--text-secondary)]">
                                {item.body}
                            </p>
                            <span className="mt-auto pt-[20px] inline-flex items-center gap-[7px] text-[14px] font-semibold text-[var(--forest)]">
                                {item.action}
                                <span aria-hidden>→</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="NationCHAT · since 2014"
                title="Come for the IRC. Stay for the people."
                lede="Pick a nick, join #NationCHAT and see what the network is about."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="/servers"
                secondaryLabel="Browse servers"
            />
        </>
    );
}
