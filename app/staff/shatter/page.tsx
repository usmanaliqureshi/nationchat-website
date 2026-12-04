import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - shatter',
    description: 'shatter - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/shatter',
});

export default function ShatterPage() {
    return (
        <StaffProfile
            name="shatter"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "shatter" },
                { label: "Location", value: "Canada" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
