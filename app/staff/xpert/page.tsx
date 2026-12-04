import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Xpert',
    description: 'Xpert - Administrator of the NationCHAT IRC network.',
    path: '/staff/xpert',
});

export default function XpertPage() {
    return (
        <StaffProfile
            name="Xpert"
            role="Administrator"
            bio="Official NationCHAT Administrator, helping manage and run the network."
            facts={[
                { label: "In Real Life", value: "Khalid Hussain Shah" },
                { label: "Location", value: "Pakistan" },
                { label: "Position", value: "Administrator" },
            ]}
        />
    );
}
