import { MetadataRoute } from 'next'
import { articles } from './news/data'
import { parseArticleDate } from './news/dates'
import { allTags } from './news/tags'

// Static export: metadata routes must be generated at build time.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://nationchat.org'

    // Every public, indexable route. Pages marked noindex (aliases such as
    // /about-us and /ts, the /webchat-embed iframe target, and /admin-tools)
    // are left out: listing them here sends search engines mixed signals.
    const routesBase = [
        '', '/webchat', '/generator',
        '/servers', '/staff', '/services', '/network-policy',
        '/contact', '/news', '/help', '/policy', '/applications',
        '/account', '/account/register', '/account/forgot', '/account/complaints',
        '/request', '/request/bnc', '/request/vhost', '/request/bots',
        '/events', '/forums', '/teams', '/routing', '/teamspeak',
        '/statistics', '/stats', '/stats/stats-commands', '/stats/layouts',
        '/stats/languages', '/stats/stats-faq', '/stats/request-stats',
        '/nationchat-irc-network', '/nationchat-channel', '/help-channel',
        '/dns-block-listing-dnsbl', '/training-session-2', '/training-session-2-answers',
        '/idlerpg',
        // Help docs
        '/help/faq', '/help/bot-commands', '/help/znc-commands', '/help/user-modes',
        '/help/channel-modes', '/help/user-commands', '/help/irc-abbreviations',
        '/help/help-channels', '/help/x-commands',
        // Staff member pages
        '/staff/boss', '/staff/oaric', '/staff/blacklist3d', '/staff/side-kick',
        '/staff/style', '/staff/maya', '/staff/pagal', '/staff/suntop', '/staff/ace',
        '/staff/ircuser', '/staff/stell', '/staff/ripper', '/staff/ali',
        '/staff/cardinale', '/staff/ralph', '/staff/sangele', '/staff/florian',
        '/staff/geanina', '/staff/mikee016', '/staff/don', '/staff/umair',
        '/staff/lastninja', '/staff/cola', '/staff/shmain', '/staff/cadaver',
        '/staff/xpert', '/staff/shatter', '/staff/starrain', '/staff/wesnut',
        '/staff/haydd', '/staff/morfeo', '/staff/felix_xp', '/staff/butler',
        // Teams
        '/teams/bnc-team', '/teams/help-team', '/teams/bots-team',
        '/teams/vhost-team', '/teams/abuse-team',
        // Routing committee
        '/routing/members', '/routing/main', '/routing/database', '/routing/rules',
        '/routing/faq', '/routing/server-applications', '/routing/get-trust',
        '/routing/documentation', '/routing/documentation/information-for-candidates',
        '/routing/documentation/routing-committee-procedures',
        '/routing/documentation/server-technical-requirements',
        '/routing/documentation/routing-com-channel-guidelines',
        '/routing/documentation/bandwidth-requirements',
        // Forum auth
        '/forum/forum-login', '/forum/forum-register', '/forum/forum-lost-password',
        '/forum/forum-register-confirmation', '/forum/forum-lost-password-confirmation',
    ]

    // News article pages (dynamic [slug] route)
    const articleRoutes = articles.map((a) => `/news/${a.slug}`)

    // News topic pages (dynamic [tag] route)
    const tagRoutes = allTags().map((topic) => `/news/tag/${topic.slug}`)

    const routes = [...routesBase, ...articleRoutes, ...tagRoutes]

    const pages: MetadataRoute.Sitemap = routes.map((route) => {
        let priority = 0.6;
        let changeFrequency: 'daily' | 'weekly' | 'monthly' = 'monthly';
        let lastModified = new Date();

        if (route === '') {
            priority = 1.0;
            changeFrequency = 'daily';
        } else if (route === '/webchat') {
            priority = 0.95;
            changeFrequency = 'daily';
        } else if (['/servers', '/services', '/news', '/help', '/generator', '/request/bnc'].includes(route)) {
            priority = 0.9;
            changeFrequency = 'weekly';
        } else if (route.startsWith('/news/tag/')) {
            priority = 0.5;
            changeFrequency = 'monthly';
        } else if (route.startsWith('/news/')) {
            priority = 0.8;
            changeFrequency = 'monthly';
            const slug = route.replace('/news/', '');
            const art = articles.find((a) => a.slug === slug);
            if (art?.date) {
                const parsed = parseArticleDate(art.date);
                if (!isNaN(parsed.getTime())) {
                    lastModified = parsed;
                }
            }
        } else if (route.startsWith('/help/') || route.startsWith('/request/') || route === '/account/register') {
            priority = 0.8;
            changeFrequency = 'weekly';
        } else if (route.startsWith('/teams/') || route.startsWith('/routing/')) {
            priority = 0.6;
            changeFrequency = 'monthly';
        } else if (route.startsWith('/stats') || route.startsWith('/statistics')) {
            priority = 0.5;
            changeFrequency = 'weekly';
        } else if (route.startsWith('/staff/')) {
            priority = 0.5;
            changeFrequency = 'monthly';
        } else if (route.startsWith('/forum/')) {
            priority = 0.4;
            changeFrequency = 'monthly';
        }

        return {
            url: `${baseUrl}${route === '' ? '/' : `/${route.replace(/^\/+/, '')}/`}`,
            lastModified,
            changeFrequency,
            priority,
        };
    });

    return pages;
}