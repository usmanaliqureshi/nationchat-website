import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Service Requests',
    description: 'Request vHosts, BNC (ZNC) accounts and custom bots on the NationCHAT IRC network - free for registered users.',
    path: '/request',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
