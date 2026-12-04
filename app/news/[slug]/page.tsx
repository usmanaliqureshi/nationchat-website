import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles } from '../data';
import { headingsOf, wordCount } from '../slug';
import { parseArticleDate } from '../dates';
import { tagSlug } from '../tags';
import { buildMetadata } from '../../lib/seo';
import ArticleBody from '../ArticleBody';
import JsonLd from '../../components/JsonLd';
import { getArticleSchema } from '../../lib/schemas';

export function generateStaticParams() {
    return articles.map((a) => ({ slug: a.slug }));
}

// Next 15+ passes route params as a Promise.
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = articles.find((a) => a.slug === slug);
    if (!article) {
        return buildMetadata({ title: 'News Article Not Found', path: '/news', noindex: true });
    }
    return buildMetadata({
        title: `${article.title} | News`,
        description: article.excerpt,
        path: `/news/${article.slug}`,
        type: 'article',
        publishedTime: parseArticleDate(article.date),
    });
}

export default async function NewsArticlePage({ params }: Props) {
    const { slug } = await params;
    const article = articles.find((a) => a.slug === slug);
    if (!article) notFound();

    const others = articles.filter((a) => a.slug !== article.slug);
    const recent = others.filter((a) => !a.archived).slice(0, 4);
    const recentSlugs = new Set(recent.map((a) => a.slug));
    const sameTag = others.filter((a) => a.tag === article.tag && !recentSlugs.has(a.slug));
    const tagFillers = others.filter((a) => a.tag !== article.tag && !recentSlugs.has(a.slug));
    const related = [...sameTag, ...tagFillers].slice(0, 3);
    const relatedLabel = sameTag.length ? 'Related stories' : 'More to read';

    const headings = headingsOf(article.blocks);
    const readMinutes = Math.max(1, Math.round(wordCount(article) / 200));

    return (
        <main className="min-h-screen bg-[var(--bg-main)]">
            <JsonLd schema={getArticleSchema(article)} />

            {/* ============ ARTICLE HEADER ============ */}
            <header className="bg-[var(--hero-bg)] border-b border-[var(--border-color)]">
                <div className="nc-container pt-[36px] md:pt-[48px] pb-[44px] md:pb-[60px]">
                    <Link
                        href="/news"
                        className="inline-flex items-center gap-[8px] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                        <i className="fa-solid fa-arrow-left text-[10px]" aria-hidden="true" /> All news
                    </Link>

                    <div className="mt-[26px] grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                        <div className="lg:col-span-8 min-w-0">
                            <div className="flex flex-wrap items-center gap-[12px]">
                                <Link
                                    href={`/news/tag/${tagSlug(article.tag)}`}
                                    className="nc-badge nc-badge-accent transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                >
                                    {article.tag}
                                </Link>
                                <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                                    {article.date}
                                </span>
                                <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                                    By{' '}
                                    <Link href="/staff" className="transition-colors hover:text-[var(--accent)]">
                                        NationCHAT Staff
                                    </Link>
                                </span>
                                {article.updated && article.updated !== article.date && (
                                    <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                                        Updated {article.updated}
                                    </span>
                                )}
                                {article.archived && <span className="nc-badge">Archive</span>}
                            </div>
                            <h1 className="mt-[18px] font-serif font-semibold text-[34px] sm:text-[42px] lg:text-[50px] leading-[1.06] tracking-[-0.02em] text-[var(--ink)]">
                                {article.title}
                            </h1>
                            <p className="mt-[18px] max-w-[760px] text-[16.5px] md:text-[18px] leading-[29px] text-[var(--text-secondary)]">
                                {article.excerpt}
                            </p>
                        </div>

                        <div className={`lg:col-span-4 lg:border-l lg:border-[var(--border-color)] lg:pl-[40px] ${headings.length >= 2 ? 'hidden lg:block' : ''}`}>
                            {headings.length >= 2 ? (
                                <nav aria-label="On this page">
                                    <span className="nc-label">On this page</span>
                                    <ol className="mt-[16px] space-y-[9px]">
                                        {headings.map((heading, index) => (
                                            <li key={heading.id}>
                                                <a href={`#${heading.id}`} className="group flex items-baseline gap-[10px]">
                                                    <span className="font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                                                        {String(index + 1).padStart(2, '0')}
                                                    </span>
                                                    <span className="font-serif text-[14.5px] leading-[1.35] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--forest)]">
                                                        {heading.text}
                                                    </span>
                                                </a>
                                            </li>
                                        ))}
                                    </ol>
                                    <p className="mt-[18px] font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                                        {readMinutes} min read
                                    </p>
                                </nav>
                            ) : (
                                <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-[16px] lg:gap-[15px]">
                                    <div>
                                        <dt className="nc-label">Published</dt>
                                        <dd className="mt-[3px] font-serif text-[18px] leading-[1.2] text-[var(--ink)]">
                                            {article.date}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="nc-label">Section</dt>
                                        <dd className="mt-[3px] font-serif text-[18px] leading-[1.2] text-[var(--ink)]">
                                            {article.tag}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="nc-label">Reading time</dt>
                                        <dd className="mt-[3px] font-serif text-[18px] leading-[1.2] text-[var(--ink)]">
                                            {readMinutes} min
                                        </dd>
                                    </div>
                                </dl>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* ============ BODY + SIDEBAR ============ */}
            <div className="nc-container py-[56px] md:py-[76px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[56px]">
                    <div className="lg:col-span-8 min-w-0">
                        <div className="max-w-[760px]">
                            {article.archived && (
                                <p className="mb-[30px] rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] px-[18px] py-[14px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                    <i className="fa-solid fa-box-archive mr-[8px] text-[var(--accent)]" aria-hidden="true" />
                                    Archived post from the original NationCHAT news page. Servers, staff and services mentioned
                                    here may have changed since.
                                </p>
                            )}

                            <div className="nc-prose">
                                {article.blocks ? (
                                    <ArticleBody blocks={article.blocks} />
                                ) : (
                                    (article.body ?? []).map((p, i) => <p key={i}>{p}</p>)
                                )}
                            </div>

                            <div className="mt-[44px] rounded-[14px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[22px] md:p-[26px] flex flex-wrap items-center gap-[16px]">
                                <p className="flex-grow text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                                    Have questions about this update? Join{' '}
                                    <span className="font-mono text-[var(--accent)]">#NationCHAT</span> and ask the community or
                                    the Help Team.
                                </p>
                                <Link
                                    href="/webchat"
                                    className="btn-primary h-[40px] px-[18px] rounded-[8px] inline-flex items-center text-[13.5px] font-medium"
                                >
                                    Open webchat
                                </Link>
                            </div>
                        </div>
                    </div>

                    <aside className="lg:col-span-4">
                        <div className="space-y-[16px]">
                            {/* Recent news */}
                            <section className="nc-card p-[22px] md:p-[24px]">
                                <div className="flex items-center justify-between gap-[10px]">
                                    <span className="nc-label">Recent news</span>
                                    <Link
                                        href="/news"
                                        className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--forest)] transition-colors hover:text-[var(--accent)]"
                                    >
                                        All news
                                    </Link>
                                </div>
                                <ul className="mt-[12px] divide-y divide-[var(--border-color)]">
                                    {recent.map((a) => (
                                        <li key={a.slug} className="py-[13px] first:pt-0 last:pb-0">
                                            <Link href={`/news/${a.slug}`} className="group block">
                                                <span className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                                                    {a.date}
                                                </span>
                                                <span className="mt-[5px] block font-serif text-[16px] leading-[1.3] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                                    {a.title}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {/* Related stories */}
                            {related.length > 0 && (
                                <section className="nc-card p-[22px] md:p-[24px]">
                                    <span className="nc-label">{relatedLabel}</span>
                                    <ul className="mt-[12px] divide-y divide-[var(--border-color)]">
                                        {related.map((a) => (
                                            <li key={a.slug} className="py-[13px] first:pt-0 last:pb-0">
                                                <Link href={`/news/${a.slug}`} className="group block">
                                                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                                                        {a.tag}
                                                    </span>
                                                    <span className="mt-[4px] block font-serif text-[15.5px] leading-[1.32] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                                        {a.title}
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {/* Archive */}
                            <section className="rounded-[14px] bg-[var(--forest-ink)] px-[22px] py-[24px] text-[#f2f6f2] md:px-[24px]">
                                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8fd0b4]">
                                    From the archive
                                </span>
                                <h2 className="mt-[10px] font-serif text-[19px] leading-[1.25] text-[#f4f8f6]">
                                    Posts from the original site.
                                </h2>
                                <p className="mt-[8px] text-[13px] leading-[22px] text-[#b8cfc3]">
                                    Announcements from 2014 to 2016, carried over from the first NationCHAT news page.
                                </p>
                                <Link
                                    href="/news/#archive"
                                    className="mt-[14px] inline-flex items-center gap-[6px] text-[13px] font-semibold text-[#f4f8f6] transition-colors hover:text-[#a7e3c4]"
                                >
                                    Browse the archive <span aria-hidden>→</span>
                                </Link>
                            </section>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
