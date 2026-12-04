import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
    title: 'BNC Request',
    description: 'Request a free ZNC bouncer account on NationCHAT - stay connected 24/7 with IPv6 and SSL support.',
    path: '/request/bnc',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
