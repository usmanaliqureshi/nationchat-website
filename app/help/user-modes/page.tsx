import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import ReferenceEntry from '../../components/ReferenceEntry';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'User Modes',
    description: 'NationCHAT user modes - bot (+B), deaf (+d), invisible (+i), restrictive messaging (+R), registered (+r), wallops (+w), hidden host (+x) and secured (+z).',
    path: '/help/user-modes',
});

const modes = [
    {
        mode: '+B',
        name: 'Bot',
        icon: 'fa-robot',
        accent: '#06b6d4',
        usage: '/MODE nickname +B',
        desc: 'This mode marks a user as a BOT to other users and Network Staff. This will add a line to /WHOIS so people can easily recognize bots.',
        body: 'All bots connecting to any NationCHAT server must set user mode +B (Bot) when connecting and must get permission of the channel owner before joining a channel. It is recommended to set this mode on bots and bots only.',
    },
    {
        mode: '+d',
        name: 'Deaf',
        icon: 'fa-ear-deaf',
        accent: '#facc15',
        usage: '/MODE nickname +d',
        desc: 'This marks the client as deaf and the client will receive no messages or notices sent to channels.',
        body: 'Queries and private messages will still be received. Users who have this mode set will have a - symbol next to every channel in their /WHOIS result.',
    },
    {
        mode: '+i',
        name: 'Invisible',
        icon: 'fa-user-secret',
        accent: '#ec4899',
        usage: '/MODE nickname +i',
        desc: 'No normal user can find you using /WHOIS, /NAMES or similar search facilities.',
        body: 'This user mode is now activated for all clients which connect to NationCHAT and cannot be disabled.',
    },
    {
        mode: '+R',
        name: 'Restrictive Messaging',
        icon: 'fa-user-lock',
        accent: '#a855f7',
        usage: '/MODE nickname +R',
        desc: 'Allows you to only receive PRIVMSGs/NOTICEs from registered users (logged to X).',
    },
    {
        mode: '+r',
        name: 'Registered',
        icon: 'fa-address-card',
        accent: '#22c55e',
        usage: 'set by services automatically',
        desc: 'This mode indicates that you are using a registered username and have logged to X (channel services bot).',
        body: 'NationCHAT services automatically sets this user mode on you when you log in with X and will remove it when you quit. You cannot set or unset this mode yourself. User mode +r is settable by services only.',
    },
    {
        mode: '+w',
        name: 'Wallops / Walluser',
        icon: 'fa-bullhorn',
        accent: '#3b82f6',
        usage: '/MODE nickname +w',
        desc: 'Allows you to receive walluser messages sent by IRC operators.',
    },
    {
        mode: '+x',
        name: 'Hidden Host',
        icon: 'fa-mask',
        accent: '#06b6d4',
        usage: '/MODE nickname +x or //MODE $me +x',
        desc: 'Changes your host to "username.users.nationchat.org", where username is your X account name.',
        body: 'On some NationCHAT servers this mode is automatically set on you on connect. Users will see you quit and rejoin IRC with this new host. You are advised to set this mode before entering any channels for maximum security. Once this mode is set, it cannot be deactivated. To remove the hidden host you must reconnect to IRC or "jump" your bouncer.',
    },
    {
        mode: '+z',
        name: 'Secured Connection',
        icon: 'fa-lock',
        accent: '#22c55e',
        usage: 'set by the server automatically',
        desc: 'This mode is automatically set when a user is securely connected via SSL/TLS.',
        body: 'This mode cannot be unset and it\u2019s set by the server only.',
    },
];

export default function UserModesPage() {
    return (
        <main>
            <PageHero
                eyebrow="Nickname flags"
                title="User modes."
                lede="The flags that travel with you rather than a channel: visibility, privacy, bot status and how you appear in someone else's /WHOIS."
                meta={[
                    { label: 'Modes', value: `${modes.length}` },
                    { label: 'Who sets', value: 'You / services' },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="Reference"
                title="Every flag, with usage."
                lede="They change with time, so check back to be sure you are up to date. Each card shows what the mode does and who is allowed to set it."
            >
                <div className="mb-[30px]">
                    <Note>
                        You can only change your own user modes, so the nickname in each command always stands for the
                        nick you are using at the time. All commands must begin with a{' '}
                        <span className="font-mono text-[var(--ink)]">/</span>.
                    </Note>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {modes.map((m) => (
                        <ReferenceEntry
                            key={m.mode}
                            tag={m.mode}
                            title={m.name}
                            desc={m.desc}
                            note={m.body}
                            usage={m.usage}
                        />
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Need a mode explained?"
                lede="If a /WHOIS line or a channel error does not make sense, paste it in #help. No question is too basic."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}