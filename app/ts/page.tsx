import { redirect } from 'next/navigation';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'TeamSpeak',
    description: 'NationCHAT TeamSpeak voice server details.',
    path: '/ts',
    noindex: true, // alias of /teamspeak
});

export default function TsAliasPage() {
    redirect('/teamspeak');
}
