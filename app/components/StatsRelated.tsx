import Link from 'next/link';

const links = [
    { href: '/stats', label: 'Stats home', desc: 'The service overview' },
    { href: '/stats/stats-commands', label: 'Bot commands', desc: 'Everything Butler accepts' },
    { href: '/stats/layouts', label: 'Layouts', desc: 'Skins for the webstats' },
    { href: '/stats/languages', label: 'Languages', desc: '28 interface languages' },
    { href: '/stats/stats-faq', label: 'Stats FAQ', desc: 'Common questions' },
    { href: '/stats/request-stats', label: 'Request stats', desc: 'Set up your channel' },
];

/**
 * Cross-links shared by every /stats subpage.
 */
export default function StatsRelated({ current }: { current: string }) {
    return (
        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
            {links
                .filter((l) => l.href !== current)
                .map((l) => (
                    <Link key={l.href} href={l.href} className="nc-card nc-card-hover flex flex-col p-[22px]">
                        <span className="font-serif text-[18px] leading-[1.2] text-[var(--ink)]">{l.label}</span>
                        <span className="mt-[5px] text-[13.5px] text-[var(--text-secondary)]">{l.desc}</span>
                    </Link>
                ))}
        </div>
    );
}
