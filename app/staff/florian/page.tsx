import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Florian',
    description: 'Florian - Developer and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/florian',
});

export default function FlorianPage() {
    return (
        <StaffProfile
            name="Florian"
            role="Developer · IRC Operator"
            bio="Official NationCHAT Developer and an IRC Operator on the network."
            facts={[
                { label: "In Real Life", value: "Florian" },
                { label: "Location", value: "Romania" },
                { label: "Website", value: "www.TNTRadio.ro", href: "https://www.tntradio.ro", linkText: "www.TNTRadio.ro" },
                { label: "Position", value: "Developer, IRC Operator" },
            ]}
        />
    );
}
