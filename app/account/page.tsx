import { buildMetadata } from '../lib/seo';
import AccountForm from '../components/AccountForm';

export const metadata = buildMetadata({
    title: 'X Account Login',
    description: 'Sign in to your NationCHAT X services account.',
    path: '/account',
});

export default function AccountPage() {
    return <AccountForm variant="login" />;
}