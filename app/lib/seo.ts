import type { Metadata } from 'next';

export const SITE_URL = 'https://nationchat.org';
export const SITE_NAME = 'NationCHAT';

const DEFAULT_DESCRIPTION =
    'Join NationCHAT, a premier IRC network for community, gaming, and technology enthusiasts. Real-time chat with SSL, IPv6 and global servers since 2014.';

type SeoInput = {
    /** Page title - the root template automatically appends "| NationCHAT". */
    title?: string;
    description?: string;
    /** Canonical path starting with "/", e.g. "/servers". Trailing slash enforced. */
    path?: string;
    /** Block indexing for utility/redirect/embed pages. */
    noindex?: boolean;
    /** Open Graph object type - news articles use "article". */
    type?: 'website' | 'article';
    /** Publish date for article-type pages. */
    publishedTime?: string | Date;
};

/**
 * Shared metadata builder so every route ships complete SEO tags:
 * unique title + description, canonical URL, Open Graph and Twitter cards
 * (branded /opengraph-image is attached by default).
 */
export function buildMetadata({ title, description, path = '/', noindex = false, type = 'website', publishedTime }: SeoInput): Metadata {
    const desc = description ?? DEFAULT_DESCRIPTION;
    const canonical = `${SITE_URL}${path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`}`;
    const ogImage = { url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME };

    return {
        ...(title ? { title } : {}),
        description: desc,
        alternates: { canonical },
        ...(noindex ? { robots: { index: false, follow: false } } : {}),
        openGraph: {
            ...(title ? { title } : {}),
            description: desc,
            url: canonical,
            siteName: SITE_NAME,
            locale: 'en_US',
            type,
            ...(type === 'article' && publishedTime ? { publishedTime: new Date(publishedTime).toISOString() } : {}),
            images: [ogImage],
        },
        twitter: {
            card: 'summary_large_image',
            site: '@NationCHAT',
            creator: '@NationCHAT',
            images: [ogImage.url],
        },
    };
}
