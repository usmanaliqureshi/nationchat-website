import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Contact Us',
    description: 'Get in touch with the NationCHAT team - questions, feedback, abuse reports and support for the IRC network.',
    path: '/contact',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
