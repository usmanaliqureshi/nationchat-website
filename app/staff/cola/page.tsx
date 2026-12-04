import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Cola',
    description: 'Cola - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/cola',
});

export default function ColaPage() {
    return (
        <StaffProfile
            name="Cola"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "Catalin Corozanu" },
                { label: "Location", value: "Romania" },
                { label: "Website", value: "www.catalin.info", href: "https://www.catalin.info", linkText: "www.catalin.info" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
