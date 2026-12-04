import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import ReferenceEntry from '../../components/ReferenceEntry';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'User Commands',
    description: 'NationCHAT user commands - SERVER, JOIN, LIST, NICK, WHOIS, WHO, MSG, NOTICE, IGNORE, AWAY, PING, PART, QUIT and more.',
    path: '/help/user-commands',
});

const commands = [
    {
        cmd: 'SERVER',
        icon: 'fa-server',
        accent: '#06b6d4',
        usage: '/SERVER <server name> <port>',
        desc: 'Connects/reconnects to the server or a newly specified one.',
        extra: 'To join another server as well as staying on your current server use this command: /SERVER -m <server name> <port>.',
    },
    {
        cmd: 'MOTD',
        icon: 'fa-scroll',
        accent: '#a855f7',
        usage: '/MOTD',
        desc: 'Shows the Message Of The Day.',
    },
    {
        cmd: 'JOIN',
        icon: 'fa-right-to-bracket',
        accent: '#22c55e',
        usage: '/JOIN #channel',
        desc: 'Joins a channel on the network.',
    },
    {
        cmd: 'LIST',
        icon: 'fa-list',
        accent: '#3b82f6',
        usage: '/LIST',
        desc: 'Type this command to get a list of channels on the network to find one you may want to join. Secret channels (mode +s) are not listed.',
    },
    {
        cmd: 'NICK',
        icon: 'fa-hashtag',
        accent: '#ec4899',
        usage: '/NICK <newnickname>',
        desc: 'With this command you are able to change your nickname.',
    },
    {
        cmd: 'WHOIS',
        icon: 'fa-magnifying-glass',
        accent: '#facc15',
        usage: '/WHOIS <nickname>',
        desc: 'Does a whois on the given nickname and shows statistical information if it\u2019s online, such as on which channels the user is, where he is connected, how long he has been idle and so.',
        extra: 'A TIP!! The idle time is how long the nick has been silent towards its IRC-server. Knowing the idle-time is useful if you wonder if the person has left the keyboard without putting on an away-message. The nick might be a Bot, or possibly a person that is ignoring you. Usage: /WHOIS <nickname> <nickname>',
    },
    {
        cmd: 'WHO',
        icon: 'fa-users',
        accent: '#06b6d4',
        usage: '/WHO <mask/channel>',
        desc: 'Shows people matching a specific mask (can be a channel also).',
    },
    {
        cmd: 'UWHO',
        icon: 'fa-user',
        accent: '#8b5cf6',
        usage: '/UWHO <nickname>',
        desc: 'Pops up the user central with information about the specified user.',
    },
    {
        cmd: 'USERHOST',
        icon: 'fa-network-wired',
        accent: '#f97316',
        usage: '/USERHOST <nickname>',
        desc: 'Returns the hostname and nickname of a user and some other miscellaneous information.',
    },
    {
        cmd: 'WHOWAS',
        icon: 'fa-clock-rotate-left',
        accent: '#64748b',
        usage: '/WHOWAS <nickname>',
        desc: 'Shows information about someone who -just- left IRC.',
    },
    {
        cmd: 'LUSERS',
        icon: 'fa-chart-pie',
        accent: '#22c55e',
        usage: '/LUSERS',
        desc: 'Shows statistics for server.',
    },
    {
        cmd: 'NAMES',
        icon: 'fa-person',
        accent: '#06b6d4',
        usage: '/NAMES #channel',
        desc: 'Shows the nicks of all people on the given channel.',
    },
    {
        cmd: 'QUERY',
        icon: 'fa-comment',
        accent: '#a855f7',
        usage: '/QUERY <nickname>',
        desc: 'Allows a particular chat with a specific nickname.',
    },
    {
        cmd: 'MSG',
        icon: 'fa-comment-dots',
        accent: '#ec4899',
        usage: '/MSG <nickname> <message>',
        desc: 'Send a private message to another user on the network.',
    },
    {
        cmd: 'NOTICE',
        icon: 'fa-bell',
        accent: '#facc15',
        usage: '/NOTICE <nickname> <message>',
        desc: 'Is used to send a short message to another person without opening up a private window.',
    },
    {
        cmd: 'IGNORE',
        icon: 'fa-volume-xmark',
        accent: '#ef4444',
        usage: '/IGNORE <nickname | IP hostmask | IP address>',
        desc: 'Unfortunately, there will be times when you don\u2019t want to talk to someone or else someone may be harassing you. Using /IGNORE command you\u2019ll not receive anymore messages from that person.',
        extra: 'To UNIGNORE them, use syntax: /IGNORE -r <nickname | IP hostmask | IP address>.',
    },
    {
        cmd: 'SILENCE',
        icon: 'fa-ear-deaf',
        accent: '#f97316',
        usage: '/SILENCE +<nickname | IP hostmask | IP address>',
        desc: 'This command tells the server to not send any information from the nick being silenced. In short, it is an ignore command that blocks the data being sent from the server to you.',
        extra: 'To remove it, use syntax: /SILENCE -<nickname | IP hostmask | IP address>. The silence settings are cleared when you disconnect from the server, but the ignore list is memorized in the IRC client.',
    },
    {
        cmd: 'AWAY',
        icon: 'fa-moon',
        accent: '#06b6d4',
        usage: '/AWAY <reason>',
        desc: 'Users will see the reason why you are away with /WHOIS command. Without the reason, you are not marked away anymore.',
    },
    {
        cmd: 'PING',
        icon: 'fa-arrows-left-right',
        accent: '#3b82f6',
        usage: '/PING <nickname>',
        desc: 'Gives you the ping time or lag time, between you and the person you pinged. Lag can be explained as the amount of time it takes for you to type your message and for others to read your messages.',
        extra: 'Unfortunately, lag is always a part of IRC, although most times it\u2019s not a problem, just a nuisance. DO NOT DO THIS WITHOUT ASKING THE USER IF YOU MAY DO SO.',
    },
    {
        cmd: 'DNS',
        icon: 'fa-globe',
        accent: '#22c55e',
        usage: '/DNS <nickname | IP address | IP hostmask>',
        desc: 'Uses your provider\u2019s DNS to resolve an IP address.',
    },
    {
        cmd: 'ADMIN',
        icon: 'fa-user-tie',
        accent: '#a855f7',
        usage: '/ADMIN',
        desc: 'Displays the admin info of a server. If a server name is included it will display the info of that server.',
    },
    {
        cmd: 'CYCLE / HOP',
        icon: 'fa-rotate-right',
        accent: '#ec4899',
        usage: '/CYCLE #channel <message> or /HOP #channel <message>',
        desc: 'Cycling a channel means that you leave a channel and then join it again right away. You can optionally enter a part message that will be displayed when you leave the channel.',
    },
    {
        cmd: 'PART',
        icon: 'fa-door-open',
        accent: '#facc15',
        usage: '/PART #channel <message>',
        desc: 'Leave a specific channel on the network.',
    },
    {
        cmd: 'PARTALL',
        icon: 'fa-person-walking-arrow-right',
        accent: '#ef4444',
        usage: '/PARTALL <message>',
        desc: 'Makes you leave all channels you are on.',
    },
    {
        cmd: 'QUIT',
        icon: 'fa-right-from-bracket',
        accent: '#06b6d4',
        usage: '/QUIT <message>',
        desc: 'Disconnect you from NationCHAT with the optional byebye message.',
    },
];

export default function UserCommandsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Slash commands"
                title="User commands."
                lede="A working list of the NationCHAT client commands: what they do, how to type them, and the small differences that trip people up. They change with time, so check back."
                meta={[
                    { label: 'Commands', value: `${commands.length}` },
                    { label: 'Prefix', value: '/' },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="Reference"
                title="Every command, with usage."
                lede="Grouped by what you are trying to do: connecting, finding people, talking, and leaving. Each card shows the exact syntax."
            >
                <div className="mb-[30px]">
                    <Note>
                        All commands must begin with a <span className="font-mono text-[var(--ink)]">/</span> (forward
                        slash), immediately followed by the command name.
                    </Note>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {commands.map((c) => (
                        <ReferenceEntry
                            key={c.cmd}
                            tag={c.cmd}
                            desc={c.desc}
                            note={c.extra}
                            usage={c.usage}
                        />
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Command not in the list?"
                lede="Ask in #help. If it exists on this network, someone there will point you to the right syntax."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}