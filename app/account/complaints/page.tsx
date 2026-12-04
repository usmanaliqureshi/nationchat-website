import { buildMetadata } from '../../lib/seo';
import AccountForm from '../../components/AccountForm';

export const metadata = buildMetadata({
    title: 'Complaints',
    description: 'File a complaint with the NationCHAT Abuse Team.',
    path: '/account/complaints',
});

export default function ComplaintsPage() {
    return <AccountForm variant="complaints" />;
}