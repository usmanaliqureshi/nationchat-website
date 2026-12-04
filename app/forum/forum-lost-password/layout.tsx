import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
    title: 'Forum Password Recovery',
    description: 'Lost your NationCHAT forums password? Request a recovery email for your account.',
    path: '/forum/forum-lost-password',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
