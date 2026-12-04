import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Rules | Routing Committee',
    description: 'The rules governing NationCHAT server administrators, operators, and outgoing links.',
    path: '/routing/rules',
});

const rules = [
    'When the server is in link test, only the Server Administrator will be granted with O:line. Once the server has been given permanent link status, the Server Administrator can add 1 Global IRC Operator & 1 Local IRC Operator.',
    'Server administrators have to inform the network official at routing-com [at] nationchat.org about their Global or Local IRC Operators before adding them. Everyone (Server admins/opers) are free to apply for global access if they want, as well as they are free to join official help channels if they can help the network in any way possible.',
    'Server administrators and their responding opers (either global or local) will not get global (*) access unless they are willing to work for the network. They will have to apply using the Applications form and they will be screened and tested according to the usual process.',
    'Server administrators and their responding opers (both global or local) will not get any access in official private channels/back channels of the network unless Network Admin\'s Or Admin-Crew invites you to join them.',
    'Server Administrators will be added in the back channel used by routing officials for routing purposes on the NationCHAT IRC Network.',
    'Server name will be given as per physical location of the IP of the server. For example, if the server is based in New York, US, then it will be named as newyork.ny.us.nationchat.org.',
    'Server administrators have to select an official channel for their servers and this channel is only for their specific servers. Once the channel name is made known, the channel will be registered immediately.',
    'All Opers will be given Network domain email addresses (@nationchat.org) to communicate with network matters.',
    'SSH access must be shared with the top routing members only.',
    'If a Server Administrator wants his/her server Co-administrator or Local/Global Oper to be involved in CSC related activities (e.g. the particular user needs training), an email should be sent to routing-com [at] nationchat.org as assigning trainee user to his/her respected Mentor is the work of the Senior Co-ordinator of the Network.',
    'Server Administrator can try to advertise the network and to bring stable and live users in the network; we will appreciate if your Opers will do the same.',
    'No abuse and no power abusing should take place towards non-registered/registered channels.',
    'Opers who are requested to give help under opless channels and non-registered channels should be requested by the Network Oper who is in charge with the whole process in helping for normal users.',
];

export default function RoutingRulesPage() {
    return (
        <main>
            <PageHero
                eyebrow="The rules"
                title="Routing rules."
                lede="Server administrators, their operators and all served channels must abide by these rules on the NationCHAT IRC Network."
                meta={[
                    { label: 'Rules', value: '13' },
                    { label: 'Applies to', value: 'Server admins' },
                    { label: 'Channel', value: '#Routing-Com' },
                ]}
            />

            <PageSection
                eyebrow="Server & operator rules"
                title="Thirteen rules, one standard."
                lede="Link status comes with obligations. These rules keep servers, operators and channels accountable."
            >
                <div className="nc-card px-[24px] py-[6px] md:px-[30px] md:py-[8px]">
                    {rules.map((rule, index) => (
                        <div key={index} className="flex gap-[16px] py-[16px] border-b border-[var(--border-color)] last:border-b-0">
                            <span className="pt-[1px] w-[22px] flex-shrink-0 font-mono text-[10.5px] leading-[24px] tracking-[0.08em] text-[var(--forest)]">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className="text-[14.5px] leading-[25px] text-[var(--text-secondary)]">{rule}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        Official correspondence regarding operators should be sent to{' '}
                        <span className="font-mono text-[12px] text-[var(--ink)]">routing-com [at] nationchat.org</span>. See the{' '}
                        <Link href="/routing/faq/" className="nc-link font-medium">FAQ</Link>{' '}
                        or{' '}
                        <Link href="/routing/documentation/" className="nc-link font-medium">documentation</Link>{' '}
                        for more guidance.
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
