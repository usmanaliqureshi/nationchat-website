import { buildMetadata } from '../../lib/seo';

// Legacy duplicate of /account/forgot (same form, same content). Keep the URL
// working for old links but point search engines at the primary page.
export const metadata = buildMetadata({
    title: 'Forgotten Password',
    description: 'Reset the password for your NationCHAT X services account.',
    path: '/account/forgot',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
