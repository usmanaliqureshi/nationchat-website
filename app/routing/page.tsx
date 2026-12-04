// Force refresh
import RoutingClient from './RoutingClient';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
    title: 'Routing Committee',
    description: 'Manage network infrastructure, peering requests, and view our server database and policies.',
    path: '/routing',
});

export default function RoutingPage() {
    return <RoutingClient />;
}
