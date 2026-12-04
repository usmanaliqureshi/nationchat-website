import { SITE_URL, SITE_NAME } from './seo';
import { parseArticleDate } from '../news/dates';

/**
 * Global Organization schema representing the NationCHAT network.
 */
export function getOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-192.png`,
        image: `${SITE_URL}/opengraph-image`,
        foundingDate: '2014',
        description: 'Premier IRC network for community, gaming, and technology enthusiasts with SSL, IPv6, global server mesh, and webchat.',
        sameAs: [
            'https://x.com/NationCHAT',
        ],
        contactPoint: {
            '@type': 'ContactPoint',
            email: 'help@nationchat.org',
            contactType: 'customer support',
            availableLanguage: ['English'],
        },
    };
}

/**
 * Global WebSite schema with brand definition.
 */
export function getWebSiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        description: 'The place where fun begins - a modern IRC network with free WebChat, ZNC bouncers, and global servers.',
    };
}

/**
 * FAQPage schema for FAQ documentation routes.
 */
export function getFaqSchema(items: Array<{ q: string; a: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
            },
        })),
    };
}

/**
 * Article / BlogPosting schema for news announcements and tutorials.
 */
export function getArticleSchema(article: { title: string; excerpt: string; date: string; updated?: string; slug: string }) {
    let isoDate = new Date().toISOString();
    const parsed = parseArticleDate(article.date);
    if (!isNaN(parsed.getTime())) {
        isoDate = parsed.toISOString();
    }

    let modifiedDate = isoDate;
    if (article.updated) {
        const updated = parseArticleDate(article.updated);
        if (!isNaN(updated.getTime())) modifiedDate = updated.toISOString();
    }

    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: isoDate,
        dateModified: modifiedDate,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/news/${article.slug}/`,
        },
        image: `${SITE_URL}/opengraph-image`,
        author: {
            '@type': 'Organization',
            name: 'NationCHAT Staff',
            url: `${SITE_URL}/staff/`,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/icon-192.png`,
            },
        },
    };
}

/**
 * WebApplication schema for client-side chat clients.
 */
export function getWebApplicationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'NationCHAT Webchat',
        url: `${SITE_URL}/webchat/`,
        applicationCategory: 'CommunicationApplication',
        operatingSystem: 'All Web Browsers',
        browserRequirements: 'Requires JavaScript and modern browser',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
        description: 'Connect to the NationCHAT IRC network directly from your browser. Free, secure, real-time messaging with SSL support.',
    };
}
