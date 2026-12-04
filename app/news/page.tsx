import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import { articles } from './data';
import { allTags } from './tags';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

const latest = articles.filter((a) => !a.archived);
const archive = articles.filter((a) => a.archived);

export const metadata = buildMetadata({
    title: 'News',
    description: 'Latest updates from the NationCHAT network - upgrades, events, and announcements.',
    path: '/news',
});

export default function NewsPage() {
    return (
        <main className="min-h-screen bg-[var(--bg-main)]">
            <PageHero
                eyebrow="Transmission log"
                title="Network news."
                lede="Upgrades, events and announcements from the operators behind NationCHAT, straight from the network, no marketing filter."
                meta={[
                    { label: 'Latest', value: `${latest.length} stories` },
                    { label: 'Archive', value: `${archive.length} posts` },
                    { label: 'Since', value: '2014' },
                ]}
            >
                <span className="nc-label w-full">Browse by topic</span>
                {allTags().map((topic) => (
                    <Link
                        key={topic.slug}
                        href={`/news/tag/${topic.slug}`}
                        className="nc-badge transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                        {topic.label}
                        <span className="text-[var(--accent)]">{topic.count}</span>
                    </Link>
                ))}
                <a
                    href="/feed.xml"
                    className="nc-badge transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                    <i className="fa-solid fa-rss text-[9px]" aria-hidden="true" /> RSS
                </a>
            </PageHero>

            {/* ============ LATEST ============ */}
            <PageSection>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
                    {latest.map((a) => (
                        <Link
                            key={a.slug}
                            href={`/news/${a.slug}`}
                            className="nc-card nc-card-hover p-[26px] md:p-[32px] flex flex-col group"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-[10px]">
                                <span className="nc-badge nc-badge-accent">{a.tag}</span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                                    {a.date}
                                </span>
                            </div>
                            <h2 className="mt-[18px] font-serif font-semibold text-[23px] md:text-[26px] leading-[1.16] tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                {a.title}
                            </h2>
                            <p className="mt-[12px] text-[14px] leading-[23px] text-[var(--text-secondary)] line-clamp-3">
                                {a.excerpt}
                            </p>
                            <span className="mt-auto pt-[20px] nc-link text-[13.5px]">
                                Read story <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </PageSection>

            {/* ============ ARCHIVE ============ */}
            {archive.length > 0 && (
                <div id="archive" className="scroll-mt-[calc(var(--nc-header-h)+24px)]">
                    <PageSection
                        tone="alt"
                        eyebrow="From the archive"
                        title="Posts from the original site."
                        lede="Announcements from 2014 to 2016, carried over from the first NationCHAT news page."
                    >
                    <div className="nc-card overflow-hidden">
                        <ul className="divide-y divide-[var(--border-color)]">
                            {archive.map((a) => (
                                <li key={a.slug}>
                                    <Link
                                        href={`/news/${a.slug}`}
                                        className="flex flex-col sm:flex-row sm:items-center gap-[6px] sm:gap-[18px] px-[20px] md:px-[26px] py-[15px] transition-colors hover:bg-[var(--feature-bg)] group"
                                    >
                                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] sm:w-[110px] flex-shrink-0">
                                            {a.date}
                                        </span>
                                        <span className="flex-grow font-serif text-[17px] leading-[1.3] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                            {a.title}
                                        </span>
                                        <span className="nc-badge w-fit">{a.tag}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    </PageSection>
                </div>
            )}

            <PageCta
                title="Stay in the loop."
                lede="The fastest way to hear about network changes is to be on the network. Join #NationCHAT and say hello."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="/servers"
                secondaryLabel="Browse servers"
            />
        </main>
    );
}
