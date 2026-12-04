import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Butler',
    description: 'Butler - Official stats bot of the NationCHAT IRC network.',
    path: '/staff/butler',
});

export default function ButlerPage() {
    return (
        <StaffProfile
            name="Butler"
            role="Stats Bot"
            bio="The official NationCHAT stats bot, tracking channel and network statistics across the IRC network."
            facts={[
                { label: "In Real Life", value: "Butler" },
                { label: "Location", value: "Land of Shadows" },
                { label: "Website", value: "www.TNTRadio.ro", href: "https://www.tntradio.ro", linkText: "www.TNTRadio.ro" },
                { label: "Position", value: "Stats Bot" },
            ]}
        />
    );
}
