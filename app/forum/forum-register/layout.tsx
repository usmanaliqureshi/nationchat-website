import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
    title: 'Forum Registration',
    description: 'Create your NationCHAT forums account and join the community discussion.',
    path: '/forum/forum-register',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
