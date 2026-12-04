import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import CopyableServerText from '../../components/CopyableServerText';

export const metadata = buildMetadata({
    title: 'Database | Routing Committee',
    description: 'The NationCHAT server database - main, IPv4, and IPv6 servers with ports, SSL, and status.',
    path: '/routing/database',
});

type Server = {
    host: string;
    location: string;
    ports: string;
    sslPorts: string;
};

const mainServers: Server[] = [
    { host: 'irc.nationchat.org', location: 'International', ports: '6667 - 7000', sslPorts: '+6697' },
    { host: 'irc6.nationchat.org', location: 'International', ports: '6667 - 6669', sslPorts: '+6697' },
];

const ipv4Servers: Server[] = [
    { host: 'newyork.nationchat.org', location: 'New York, US', ports: '6667 - 7000', sslPorts: '+6697' },
    { host: 'sanjose.nationchat.org', location: 'San Jose, US', ports: '6667 - 7000', sslPorts: '+6697' },
    { host: 'nuremberg.nationchat.org', location: 'Nuremberg, DE', ports: '6667 - 7000', sslPorts: '+6697' },
];

const ipv6Servers: Server[] = [
    { host: 'newyork6.nationchat.org', location: 'New York, US', ports: '6667 - 6669', sslPorts: '+6697' },
    { host: 'sanjose6.nationchat.org', location: 'San Jose, US', ports: '6667 - 7000', sslPorts: '+6697' },
    { host: 'nuremberg6.nationchat.org', location: 'Nuremberg, DE', ports: '6667 - 7000', sslPorts: '+6697' },
];

function ServerTable({ label, title, servers }: { label: string; title: string; servers: Server[] }) {
    return (
        <div className="nc-card p-[22px] md:p-[28px]">
            <div className="flex flex-wrap items-baseline justify-between gap-[10px] mb-[18px]">
                <div className="flex items-baseline gap-[14px]">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--forest)]">{label}</span>
                    <h2 className="font-serif font-semibold text-[21px] leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">{title}</h2>
                </div>
                <span className="font-mono text-[10.5px] tracking-[0.08em] text-[var(--text-secondary)]">
                    {String(servers.length).padStart(2, '0')} NODES
                </span>
            </div>
            <div className="overflow-x-auto">
                <table className="nc-table min-w-[560px]">
                    <thead>
                        <tr>
                            <th>Server</th>
                            <th>Location</th>
                            <th>Ports</th>
                            <th>SSL</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {servers.map((server) => (
                            <tr key={server.host}>
                                <td><CopyableServerText address={server.host} /></td>
                                <td>{server.location}</td>
                                <td><span className="font-mono text-[12.5px]">{server.ports}</span></td>
                                <td><span className="font-mono text-[12.5px]">{server.sslPorts}</span></td>
                                <td>
                                    <span className="nc-badge nc-badge-accent">
                                        <span className="h-[5px] w-[5px] rounded-full bg-current" />
                                        Online
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function RoutingDatabasePage() {
    return (
        <main>
            <PageHero
                eyebrow="Server database"
                title="Routing database."
                lede="Every node in the mesh - the main round-robin, IPv4 and IPv6 entries - with ports, SSL and current status."
                meta={[
                    { label: 'Servers', value: '08' },
                    { label: 'SSL port', value: '+6697' },
                    { label: 'Uptime target', value: '99.9%' },
                ]}
            />

            <PageSection
                eyebrow="The mesh"
                title="Nodes by family."
                lede="Connect to the main round-robin, or pick a node near you. Every server accepts SSL on port 6697."
            >
                <div className="space-y-[16px]">
                    <ServerTable label="MAIN" title="Main servers." servers={mainServers} />
                    <ServerTable label="IPV4" title="IPv4 servers." servers={ipv4Servers} />
                    <ServerTable label="IPV6" title="IPv6 servers." servers={ipv6Servers} />
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        All servers support plain-text ports and SSL (<span className="font-mono text-[12px] text-[var(--ink)]">+6697</span>).
                        Live service status is on the{' '}
                        <Link href="/services/" className="nc-link font-medium">status page</Link>, and the linking
                        process is covered under{' '}
                        <Link href="/routing/server-applications/" className="nc-link font-medium">server applications</Link>.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
