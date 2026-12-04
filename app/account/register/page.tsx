import { buildMetadata } from '../../lib/seo';
import AccountForm from '../../components/AccountForm';

export const metadata = buildMetadata({
    title: 'Register',
    description: 'Create your NationCHAT X services account and register your nickname.',
    path: '/account/register',
});

export default function RegisterPage() {
    return <AccountForm variant="register" />;
}