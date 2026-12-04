import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';
import PageCta from '../components/PageCta';
import ServiceStatusTable from '../components/ServiceStatusTable';

export const metadata = buildMetadata({
    title: 'Network Uptime & Statistics',
    description: 'Network statistics and live uptime monitors for NationCHAT IRC - IRC, X, BNC and BOTS services.',
    path: '/statistics',
});

const figures = [
    { label: 'IRC service', value: '99.995%', note: 'All time' },
    { label: 'X service', value: '99.996%', note: 'All time' },
    { label: 'BNC service', value: '0.000%', note: 'Monitor paused' },
    { label: 'BOTS service', value: '0.000%', note: 'Monitor paused' },
];

export default function StatisticsPage() {
    return (
        <>
            <PageHero
                eyebrow="Network numbers"
                title="Network statistics."
                lede="Uptime monitors and status reporting for the services that keep NationCHAT running around the clock."
                meta={[
                    { label: 'Monitors', value: '04' },
                    { label: 'Window', value: 'All time' },
                    { label: 'Updated', value: 'Live' },
                ]}
            />

            <PageSection eyebrow="Uptime" title="The numbers, at a glance.">
                <div className="nc-card overflow-hidden">
                    <div className="grid grid-cols-1 gap-px bg-[var(--border-color)] sm:grid-cols-2 lg:grid-cols-4">
                        {figures.map((f) => (
                            <div key={f.label} className="bg-[var(--card-bg)] p-[26px]">
                                <span className="nc-label">{f.label}</span>
                                <p className="mt-[12px] font-serif text-[34px] leading-none tracking-[-0.02em] text-[var(--ink)]">
                                    {f.value}
                                </p>
                                <p className="mt-[10px] text-[13px] text-[var(--text-secondary)]">{f.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Paused monitors currently report <strong className="font-semibold text-[var(--ink)]">0.000%</strong>. Both the
                        IRC and X services are up. Values refresh continuously on the status page.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="Live monitors" title="Service status." tone="alt">
                <ServiceStatusTable />
            </PageSection>

            <PageCta
                eyebrow="Status · monitors"
                title="See something down?"
                lede="Tell us in #help and someone will look at the monitor. If a service is paused on purpose, the status table says so."
                primaryHref="/webchat?channel=help"
                primaryLabel="Report in #help"
                secondaryHref="/contact"
                secondaryLabel="Contact us"
            />
        </>
    );
}
