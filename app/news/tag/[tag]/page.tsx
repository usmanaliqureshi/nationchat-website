import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '../../../lib/seo';
import PageHero from '../../../components/PageHero';
import PageCta from '../../../components/PageCta';
import { allTags, articlesByTag, tagLabel } from '../../tags';

// Static export: every topic page is generated from the known tag list.
export const dynamicParams = false;

export function generateStaticParams() {
    return allTags().map((topic) => ({ tag: topic.slug }));
}

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { tag } = await params;
    const list = articlesByTag(tag);
    if (list.length === 0) {
        return buildMetadata({ title: 'News Topic Not Found', path: '/news', noindex: true });
    }
    const label = tagLabel(list[0].tag);
    const noun = list.length === 1 ? 'story' : 'stories';
    return buildMetadata({
        title: `${label} | News`,
        description: `Browse ${list.length} NationCHAT news ${noun} filed under ${label.toLowerCase()}. Updates, guides and announcements from the network.`,
        path: `/news/tag/${tag}`,
    });
}

export default async function NewsTagPage({ params }: Props) {
    const { tag } = await params;
    const list = articlesByTag(tag);
    if (list.length === 0) notFound();

    const label = tagLabel(list[0].tag);
    const noun = list.length === 1 ? 'story' : 'stories';

    return (
        <main className="min-h-screen bg-[var(--bg-main)]">
            <PageHero
                eyebrow="News topic"
                title={`${label}.`}
                lede={`Every NationCHAT story filed under ${label}, newest first. ${list.length} ${noun} and counting.`}
                meta={[
                    { label: 'Stories', value: `${list.length}` },
                    { label: 'Latest', value: list[0].date },
                    { label: 'Section', value: 'News' },
                ]}
            >
                <Link href="/news" className="nc-link text-[13.5px]">
                    <i className="fa-solid fa-arrow-left text-[10px]" aria-hidden="true" /> All news
                </Link>
                <a href="/feed.xml" className="nc-link text-[13.5px]">
                    <i className="fa-solid fa-rss text-[11px]" aria-hidden="true" /> RSS feed
                </a>
            </PageHero>

            <div className="nc-container py-[56px] md:py-[76px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
                    {list.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/news/${article.slug}`}
                            className="nc-card nc-card-hover p-[26px] md:p-[32px] flex flex-col group"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-[10px]">
                                <div className="flex flex-wrap items-center gap-[8px]">
                                    <span className="nc-badge nc-badge-accent">{article.tag}</span>
                                    {article.archived && <span className="nc-badge">Archive</span>}
                                </div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                                    {article.date}
                                </span>
                            </div>
                            <h2 className="mt-[18px] font-serif font-semibold text-[23px] md:text-[26px] leading-[1.16] tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                {article.title}
                            </h2>
                            <p className="mt-[12px] text-[14px] leading-[23px] text-[var(--text-secondary)] line-clamp-3">
                                {article.excerpt}
                            </p>
                            <span className="mt-auto pt-[20px] nc-link text-[13.5px]">
                                Read story <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>

            <PageCta
                title="Stay in the loop."
                lede="The fastest way to hear about network changes is to be on the network. Join #NationCHAT and say hello."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="/news"
                secondaryLabel="All news"
            />
        </main>
    );
}
