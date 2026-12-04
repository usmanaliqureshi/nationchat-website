import { buildMetadata } from '../../lib/seo';
import AccountForm from '../../components/AccountForm';

export const metadata = buildMetadata({
    title: 'Forgotten Password',
    description: 'Reset the password for your NationCHAT X services account.',
    path: '/account/forgot',
});

export default function ForgotPage() {
    return <AccountForm variant="forgot" />;
}