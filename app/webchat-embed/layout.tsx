import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Webchat Embed Widget',
    description: 'Embed the NationCHAT live webchat widget on your website.',
    path: '/webchat-embed',
    noindex: true, // utility iframe target - should never appear in search results
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
