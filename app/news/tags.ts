import { articles, type Article } from './data';

/** URL-safe tag slug, e.g. "IRC CLIENTS" -> "irc-clients". */
export function tagSlug(tag: string): string {
    return tag
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/** Human-readable label for a tag, kept short enough for a page title. */
const TAG_LABELS: Record<string, string> = {
    GUIDE: 'Guides',
    'IRC CLIENTS': 'IRC Clients',
    ROUTING: 'Routing',
    SECURITY: 'Security',
    UPDATE: 'Updates',
    EVENT: 'Events',
    STATUS: 'Status',
    SITE: 'Site',
    GENERAL: 'General',
};

export function tagLabel(tag: string): string {
    return TAG_LABELS[tag.toUpperCase()] ?? tag;
}

/** Topic order for the browse strip: current, useful topics first. */
const TAG_ORDER = ['GUIDE', 'IRC CLIENTS', 'ROUTING', 'SECURITY', 'UPDATE', 'EVENT', 'STATUS', 'SITE', 'GENERAL'];

export function allTags(): { tag: string; slug: string; label: string; count: number }[] {
    const counts = new Map<string, number>();
    for (const article of articles) {
        const tag = article.tag.toUpperCase();
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }

    const tags = [...counts.entries()].map(([tag, count]) => ({
        tag,
        slug: tagSlug(tag),
        label: tagLabel(tag),
        count,
    }));

    return tags.sort((a, b) => {
        const ai = TAG_ORDER.indexOf(a.tag);
        const bi = TAG_ORDER.indexOf(b.tag);
        if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
        return a.label.localeCompare(b.label);
    });
}

export function articlesByTag(slug: string): Article[] {
    return articles.filter((article) => tagSlug(article.tag) === slug);
}
