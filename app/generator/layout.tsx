import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Webchat Generator',
    description: 'Generate a free, embeddable NationCHAT webchat widget for your website in under a minute - configure nickname, channel and server.',
    path: '/generator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
