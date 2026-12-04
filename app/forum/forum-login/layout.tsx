import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
    title: 'Forum Login',
    description: 'Log in to the NationCHAT community forums to join discussions, events and support threads.',
    path: '/forum/forum-login',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
