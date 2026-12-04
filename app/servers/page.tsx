import CopyableServerText from '../components/CopyableServerText';
import { buildMetadata } from '../lib/seo';
import ServerLatency, { ServerStatusChip } from '../components/ServerLatency';
import WorldMap, { type MapNode } from '../components/WorldMap';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

// Physical hub locations shown on the map.
const mapNodes: MapNode[] = [
    { name: 'New York', region: 'US East', coords: [40.7128, -74.006] },
    { name: 'San Jose', region: 'US West', coords: [37.3382, -121.8863] },
    { name: 'Nuremberg', region: 'EU Central', coords: [49.4521, 11.0767] },
];

export const metadata = buildMetadata({
    title: 'Servers',
    description: 'View the NationCHAT global IRC network. IPv4 & IPv6 servers across New York, San Jose and Nuremberg with SSL support.',
    path: '/servers',
});

interface ServerRow {
    server: string;
    location: string;
    region: string;
    ipv4: string | null;
    ipv6: string | null;
    ports: string;
    ssl: boolean;
    sslPorts: string;
    recommended?: boolean;
}

const ipv4Servers: ServerRow[] = [
    {
        server: 'newyork.nationchat.org',
        location: 'New York, NY · US East',
        region: 'United States',
        ipv4: 'newyork.nationchat.org',
        ipv6: 'newyork6.nationchat.org',
        ports: '6667-7000',
        ssl: true,
        sslPorts: '+6697',
    },
    {
        server: 'sanjose.nationchat.org',
        location: 'San Jose, CA · US West',
        region: 'United States',
        ipv4: 'sanjose.nationchat.org',
        ipv6: 'sanjose6.nationchat.org',
        ports: '6667-7000',
        ssl: true,
        sslPorts: '+6697',
    },
    {
        server: 'nuremberg.nationchat.org',
        location: 'Nuremberg · EU Central',
        region: 'Europe',
        ipv4: 'nuremberg.nationchat.org',
        ipv6: 'nuremberg6.nationchat.org',
        ports: '6667-7000',
        ssl: true,
        sslPorts: '+6697',
    },
];

export default function ServersPage() {
    return (
        <main className="min-h-screen bg-[var(--bg-main)]">
            <PageHero
                eyebrow="Network topology"
                title="Global server mesh."
                lede={
                    <>
                        We were the first network on GNUWorld services to offer{' '}
                        <strong className="font-semibold text-[var(--ink)]">IPv6 servers</strong>. Connect to the
                        closest node for the lowest latency.
                    </>
                }
                meta={[
                    { label: 'Global regions', value: '3 continents' },
                    { label: 'Addressing', value: 'IPv4 + IPv6' },
                    { label: 'Encryption', value: 'TLS on +6697' },
                ]}
            />

            {/* ============ MAP ============ */}
            <PageSection
                eyebrow="Network map"
                title="Three hubs, one mesh."
                lede="New York, San Jose and Nuremberg sit on a private backbone. Every node carries the same channels and services, so you can hop between them without losing the conversation."
                actions={<span className="nc-badge nc-badge-accent">3 global regions</span>}
            >
                <div className="nc-card p-[10px] md:p-[16px] overflow-hidden">
                    <div className="rounded-[10px] overflow-hidden">
                        <WorldMap nodes={mapNodes} />
                    </div>
                </div>
            </PageSection>

            {/* ============ ROUND ROBIN ============ */}
            <PageSection
                tone="alt"
                eyebrow="Round robin"
                title="One address. The nearest node answers."
                lede="Use the round-robin hostname and let the network route you automatically, no need to memorise individual servers."
            >
                <div className="nc-card p-[26px] md:p-[36px]">
                    <div className="flex flex-wrap items-start justify-between gap-[16px]">
                        <div>
                            <CopyableServerText
                                address="irc.nationchat.org"
                                className="font-mono text-[24px] md:text-[30px] leading-none tracking-[-0.01em] text-[var(--ink)]"
                            />
                            <p className="nc-label mt-[12px]">Global round robin · IPv4 &amp; IPv6</p>
                        </div>
                        <span className="nc-badge nc-badge-accent">
                            <i className="fa-solid fa-circle text-[6px]" aria-hidden="true" /> Recommended
                        </span>
                    </div>

                    <div className="mt-[30px] grid grid-cols-1 md:grid-cols-3 gap-[20px] md:gap-[28px]">
                        <div className="border-t border-[var(--border-color)] pt-[16px]">
                            <p className="nc-label">Addresses</p>
                            <div className="mt-[10px] space-y-[7px] text-[13px] text-[var(--ink)]">
                                <div><CopyableServerText address="irc.nationchat.org" /></div>
                                <div><CopyableServerText address="irc6.nationchat.org" /></div>
                            </div>
                        </div>
                        <div className="border-t border-[var(--border-color)] pt-[16px]">
                            <p className="nc-label">Ports</p>
                            <div className="mt-[10px] space-y-[7px] font-mono text-[13px] text-[var(--text-secondary)]">
                                <p>6667-7000 <span className="text-[11px] opacity-70">plain · IPv4</span></p>
                                <p>6667-6669 <span className="text-[11px] opacity-70">plain · IPv6</span></p>
                                <p>+6697 <span className="text-[11px] opacity-70">TLS</span></p>
                            </div>
                        </div>
                        <div className="border-t border-[var(--border-color)] pt-[16px]">
                            <p className="nc-label">Live latency</p>
                            <div className="mt-[10px]">
                                <ServerLatency hosts={['irc.nationchat.org']} />
                            </div>
                            <p className="mt-[10px] text-[11.5px] leading-[18px] text-[var(--text-secondary)]">
                                Measured from our edge gateway every 30 seconds.
                            </p>
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* ============ REGIONAL NODES ============ */}
            <PageSection
                eyebrow="Regional nodes"
                title="Pick your closest hub."
                lede="Each location listens on plain and TLS ports for both address families. Copy a hostname to drop it straight into your IRC client."
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
                    {ipv4Servers.map((s) => (
                        <div key={s.server} className="nc-card nc-card-hover p-[26px] flex flex-col">
                            <div className="flex items-center justify-between gap-[12px]">
                                <span className="nc-label">{s.region}</span>
                                <ServerStatusChip hosts={[s.ipv4!]} />
                            </div>

                            <h3 className="mt-[16px] font-serif text-[25px] leading-[1.12] tracking-[-0.01em] text-[var(--ink)]">
                                {s.location}
                            </h3>
                            <p className="mt-[6px] font-mono text-[12.5px] text-[var(--accent)]">{s.server}</p>

                            <div className="mt-[22px] border-t border-[var(--border-color)] text-[13px]">
                                <div className="flex items-center justify-between gap-[12px] py-[10px] border-b border-[var(--border-color)]">
                                    <span className="text-[var(--text-secondary)]">IPv4</span>
                                    <CopyableServerText address={s.ipv4!} />
                                </div>
                                <div className="flex items-center justify-between gap-[12px] py-[10px] border-b border-[var(--border-color)]">
                                    <span className="text-[var(--text-secondary)]">IPv6</span>
                                    <CopyableServerText address={s.ipv6!} />
                                </div>
                                <div className="flex items-center justify-between gap-[12px] py-[10px] border-b border-[var(--border-color)]">
                                    <span className="text-[var(--text-secondary)]">Ports</span>
                                    <span className="font-mono text-[12.5px] text-[var(--ink)]">
                                        {s.ports} · {s.sslPorts}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-[12px] py-[10px]">
                                    <span className="text-[var(--text-secondary)]">Latency</span>
                                    <ServerLatency hosts={[s.ipv4!]} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageCta
                title="Ready to jump in?"
                lede="Pick a server, grab a nickname, and start chatting. Takes less than a minute."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="irc://irc.nationchat.org"
                secondaryLabel="irc://irc.nationchat.org"
            />
        </main>
    );
}
