import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Help Center',
    description: 'NationCHAT help center - FAQ, user & channel modes, user commands, bot and ZNC command references, IRC abbreviations and support channels.',
    path: '/help',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
