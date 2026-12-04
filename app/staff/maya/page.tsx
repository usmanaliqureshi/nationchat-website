import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Maya',
    description: 'Maya - Developer and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/maya',
});

export default function MayaPage() {
    return (
        <StaffProfile
            name="Maya"
            role="Developer · IRC Operator"
            bio="Official NationCHAT Developer and an IRC Operator on the network."
            facts={[
                { label: "In Real Life", value: "Louise" },
                { label: "Location", value: "Malta" },
                { label: "Position", value: "Developer, IRC Operator" },
            ]}
        />
    );
}
