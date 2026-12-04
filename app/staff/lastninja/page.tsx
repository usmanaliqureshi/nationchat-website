import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - LastNinja',
    description: 'LastNinja - Administrator and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/lastninja',
});

export default function LastNinjaPage() {
    return (
        <StaffProfile
            name="LastNinja"
            role="Administrator · IRC Operator"
            bio="Official NationCHAT Administrator and an IRC Operator on the network."
            facts={[
                { label: "In Real Life", value: "Patrick" },
                { label: "Location", value: "Germany" },
                { label: "Position", value: "Administrator, IRC Operator" },
            ]}
        />
    );
}
