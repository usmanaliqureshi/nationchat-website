import { redirect } from 'next/navigation';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'About Us',
    description: 'Learn about NationCHAT aliases and the people behind the network.',
    path: '/about-us',
    noindex: true, // alias of /aliases - keep one canonical URL in search
});

export default function AboutUsAliasPage() {
    redirect('/aliases');
}
