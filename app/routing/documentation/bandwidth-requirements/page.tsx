import { buildMetadata } from '../../../lib/seo';
import Link from 'next/link';
import PageHero from '../../../components/PageHero';
import PageSection from '../../../components/PageSection';
import Note from '../../../components/Note';

export const metadata = buildMetadata({
    title: 'Bandwidth Requirements | Routing Committee',
    description: 'Estimated bandwidth requirements for NationCHAT hub and client/leaf servers.',
    path: '/routing/documentation/bandwidth-requirements',
});

const rows = [
    {
        type: 'HUB',
        connections: '4 leaf connections',
        operational: '1.042 Mbps',
        burst: '2.476 Mbps',
    },
    {
        type: 'Client / Leaf',
        connections: '1 hub uplink + 4000 clients',
        operational: '3.148 Mbps',
        burst: '7.141 Mbps',
    },
];

export default function BandwidthRequirementsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Documentation · standard"
                title="Bandwidth requirements."
                lede="Estimates of the total bandwidth a NationCHAT hub or leaf server actually consumes, measured over a two-week window in July 2014."
                meta={[
                    { label: 'Measured', value: 'July 2014' },
                    { label: 'Window', value: '14 days' },
                    { label: 'Applies to', value: 'Hub + leaf' },
                ]}
            />

            <PageSection
                eyebrow="Figures"
                title="What a server actually uses."
                lede="The table below gives average bandwidth figures for the two server roles on the network."
            >
                <div className="nc-card p-[22px] md:p-[28px]">
                    <div className="overflow-x-auto">
                        <table className="nc-table min-w-[640px]">
                            <thead>
                                <tr>
                                    <th>Server type</th>
                                    <th>Connections</th>
                                    <th>Nominal operational</th>
                                    <th>Burst / high traffic</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.type}>
                                        <td>
                                            <span className="font-medium text-[var(--ink)]">{row.type}</span>
                                        </td>
                                        <td>{row.connections}</td>
                                        <td><span className="font-mono text-[12.5px] text-[var(--ink)]">{row.operational}</span></td>
                                        <td><span className="font-mono text-[12.5px] text-[var(--ink)]">{row.burst}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-[16px] font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                        Two-week average · July 2014 · NationCHAT traffic only
                    </p>
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="Considerations"
                title="Don't overcommit the uplink."
                lede="The averages above cover NationCHAT traffic only - they exclude the hosting site's normal business operations."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                    <article className="nc-card p-[24px] md:p-[26px]">
                        <span className="nc-label">Rule of thumb</span>
                        <h3 className="mt-[12px] font-serif font-semibold text-[21px] leading-[1.2] text-[var(--ink)]">
                            70% headroom, minimum.
                        </h3>
                        <p className="mt-[10px] text-[14px] leading-[24px] text-[var(--text-secondary)]">
                            Any site which consumes 70% or more of its available bandwidth for general business operations
                            will not be well suited to running a NationCHAT server. This factor should be borne in mind when
                            determining whether a site has resources to host a server.
                        </p>
                    </article>
                    <article className="nc-card p-[24px] md:p-[26px]">
                        <span className="nc-label">Burst ceilings</span>
                        <dl className="mt-[14px] grid grid-cols-2 gap-[16px]">
                            {[
                                { value: '2.476', unit: 'Mbps', label: 'Hub burst' },
                                { value: '7.141', unit: 'Mbps', label: 'Leaf burst' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <dd className="font-serif font-semibold text-[24px] leading-[1.1] text-[var(--ink)]">
                                        {stat.value}
                                        <span className="ml-[5px] font-mono text-[11px] font-normal tracking-[0.06em] text-[var(--text-secondary)]">
                                            {stat.unit}
                                        </span>
                                    </dd>
                                    <dt className="mt-[4px] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                                        {stat.label}
                                    </dt>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-[14px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                            Size the link for the burst figure, not the average - quiet hours do not last.
                        </p>
                    </article>
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        See the{' '}
                        <Link href="/routing/documentation/server-technical-requirements/" className="nc-link font-medium">
                            Server Technical Requirements
                        </Link>{' '}
                        for the full hosting requirements and NOC authorization process.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
