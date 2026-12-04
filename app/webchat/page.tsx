import WebchatClient from './WebchatClient';
import { buildMetadata } from '../lib/seo';
import JsonLd from '../components/JsonLd';
import { getWebApplicationSchema } from '../lib/schemas';

export const metadata = buildMetadata({
    title: 'WebChat - Free Online IRC Client',
    description: 'Connect to NationCHAT directly from your browser. Free, secure, real-time messaging with SSL and IPv6 support - no installation required.',
    path: '/webchat',
});

export default function WebchatPage() {
    return (
        <>
            <JsonLd schema={getWebApplicationSchema()} />
            <WebchatClient />
        </>
    );
}
