import { articles } from '../news/data';
import { parseArticleDate } from '../news/dates';
import { SITE_URL, SITE_NAME } from '../lib/seo';

// Static export: the feed is generated once at build time.
export const dynamic = 'force-static';

const XML_ENTITIES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
};

function escapeXml(value: string): string {
    return value
        .replace(/[&<>"']/g, (char) => XML_ENTITIES[char])
        // Strip control characters that are not legal in XML 1.0.
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
}

function timestamp(date: string): number {
    const parsed = parseArticleDate(date).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
}

function pubDate(date: string): string {
    const parsed = parseArticleDate(date);
    return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export function GET() {
    const sorted = [...articles].sort((a, b) => timestamp(b.date) - timestamp(a.date));
    // lastBuildDate describes the build, not the newest article. Using the
    // newest article date made the feed look future-dated when building early.
    const lastBuildDate = new Date().toUTCString();

    const items = sorted
        .map((article) => {
            const url = `${SITE_URL}/news/${article.slug}/`;
            return [
                '    <item>',
                `      <title>${escapeXml(article.title)}</title>`,
                `      <link>${escapeXml(url)}</link>`,
                `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
                `      <pubDate>${pubDate(article.date)}</pubDate>`,
                `      <category>${escapeXml(article.tag)}</category>`,
                `      <description>${escapeXml(article.excerpt)}</description>`,
                '    </item>',
            ].join('\n');
        })
        .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} News</title>
    <link>${SITE_URL}/news/</link>
    <description>Updates, guides and announcements from the ${escapeXml(SITE_NAME)} IRC network.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <ttl>60</ttl>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
        },
    });
}
