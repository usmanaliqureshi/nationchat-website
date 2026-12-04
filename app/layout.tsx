import './globals.css'
import { Inter, Outfit, Newsreader, JetBrains_Mono } from 'next/font/google'
import type { Metadata } from 'next'

import { ChatProvider } from './webchat/context/ChatContext'
import { ThemeProvider } from './components/ThemeProvider'
import PageLayout from './components/PageLayout'
import JsonLd from './components/JsonLd'
import { getOrganizationSchema, getWebSiteSchema } from './lib/schemas'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-WVT4QSTJSL'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const newsreader = Newsreader({
    subsets: ['latin'],
    variable: '--font-serif',
    style: ['normal', 'italic'],
})
const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
    // Resolves canonical/OG/twitter URLs to absolute - silences build
    // warnings and makes relative image refs work in social previews.
    metadataBase: new URL('https://nationchat.org'),
    title: {
        template: '%s | NationCHAT',
        default: 'NationCHAT - The Place Where Fun Begins',
    },
    description: 'Join NationCHAT, a premier IRC network for community, gaming, and technology enthusiasts. Experience real-time chat with a modern twist, secure connections, and global reach.',
    keywords: ['IRC', 'chat', 'internet relay chat', 'community', 'gaming', 'tech', 'real-time', 'messaging', 'NationCHAT'],
    robots: { index: true, follow: true },
    openGraph: {
        title: 'NationCHAT - The Place Where Fun Begins',
        description: 'Join the next generation of IRC. Secure, fast, and feature-rich chat network.',
        url: '/',
        siteName: 'NationCHAT',
        locale: 'en_US',
        type: 'website',
        images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'NationCHAT IRC Network' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'NationCHAT IRC Network',
        description: 'Join the next generation of IRC. Secure, fast, and feature-rich chat network.',
        creator: '@NationCHAT',
        images: ['/opengraph-image'],
    },
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'NationCHAT',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" data-scheme="forest" suppressHydrationWarning>
            <head>
                {/* FA >= 6.4.2 required: fa-x-twitter (footer X logo) does not
                    exist in the old 6.4.0 build and rendered as an empty box */}
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
                <meta name="theme-color" content="#335a47" />
                <link rel="alternate" type="application/rss+xml" title="NationCHAT News" href="/feed.xml" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{var s=localStorage.getItem('nationchat-scheme');if(!s)s='forest';document.documentElement.setAttribute('data-scheme',s);}catch(e){document.documentElement.setAttribute('data-scheme','forest');}if('serviceWorker' in navigator){window.addEventListener('load',function(){if(${process.env.NODE_ENV === 'production' ? 'true' : 'false'}){navigator.serviceWorker.register('/sw.js').catch(function(){});}else{navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});if(window.caches){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}}).catch(function(){});}});}`,
                    }}
                />
                {/* Google tag (gtag.js) */}
                <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GA_MEASUREMENT_ID}');`,
                    }}
                />
                <JsonLd schema={getOrganizationSchema()} />
                <JsonLd schema={getWebSiteSchema()} />
            </head>
            <body className={`${inter.variable} ${outfit.variable} ${newsreader.variable} ${jetbrainsMono.variable} font-sans antialiased flex flex-col min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-300`}>
                <ThemeProvider>
                    <ChatProvider>
                        <PageLayout>
                            {children}
                        </PageLayout>
                    </ChatProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
