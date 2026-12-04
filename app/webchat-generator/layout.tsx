import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Webchat Generator',
    description: 'NationCHAT webchat generator.',
    path: '/webchat-generator',
    noindex: true, // alias redirect of /generator
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
