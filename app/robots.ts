import { MetadataRoute } from 'next'

// Static export: metadata routes must be generated at build time.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/private/', '/admin/'],
        },
        sitemap: 'https://nationchat.org/sitemap.xml',
    }
}
