import { buildMetadata } from '../../lib/seo';
import JsonLd from '../../components/JsonLd';
import { getFaqSchema } from '../../lib/schemas';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';

export const metadata = buildMetadata({
    title: 'FAQ - Frequently Asked Questions',
    description: 'Frequently asked questions about NationCHAT - channels, bots, X services, bans, connection issues and quit messages.',
    path: '/help/faq',
});

const sections = [
    {
        icon: 'fa-flag',
        accent: '#a855f7',
        title: 'First Steps & Channels',
        items: [
            {
                q: 'Can I Have My Own Channel?',
                a: 'There are dozens of channels on NationCHAT. You may open a channel at any time assuming the channel name you choose is not already in use. Simply type /j #channelname. NationCHAT has a Channel Registration available for well established channels and will provide a bot known as X (services bot).',
            },
            {
                q: 'Why do people get upset if I use capital letters LIKE THIS all the time?',
                a: 'It is considered annoying and rude. Capital letters are the IRC equivalent of shouting. You don\u2019t need to use capital letters to get your point across.',
            },
            {
                q: 'Why is no one talking?',
                a: 'People often chat and do other things at the same time. They might even be chatting in another chat room. Either be patient and wait for someone to speak to you or try joining another channel. You might even want to leave and try the channel a little later.',
            },
            {
                q: 'What is the Ping! Pong! I sometimes see in my status window?',
                a: 'That is the result of the server pinging you to see if you are still on the system. Your IRC program responds automatically. You can disable this in mIRC - ask in #help.',
            },
            {
                q: 'I need to join to 21 channels, but my server only allows 20. What can I do?',
                a: 'Well, first, consider leaving some of the other channels that you are in. After all, how many channels can you really hold a conversation in at one time? If you are sure you need all those channels, you will have to reconnect to another server - one that allows more channels. See the servers list.',
            },
        ],
    },
    {
        icon: 'fa-robot',
        accent: '#06b6d4',
        title: 'Bots',
        items: [
            {
                q: 'What is a bot?',
                a: 'A bot is a program that looks like an opped user while on IRC. It connects just like a user would. The bots help the owner to run their channels in various ways. They make shortcut commands available and can monitor things such as language, excess use of capital letters, flooding, etc. They will kick to warn the user to stop and then ban if the behavior is repeated. Our services bot (X) is available to any channel owner free of charge. It will enter the channel whenever the first user does and not leave until the channel is empty.',
            },
            {
                q: 'Can I run my own bot?',
                a: 'Yes, you may download and run your own bot as long as you keep it in your own channel or a channel where you have permission to take it. However, any bots that are mainly used to cause trouble to a channel or network are not permitted, such as War Bots or Clone Bots, among others. If you are caught running one of these disruptive bots on NationCHAT, you will be asked to remove it, or be killed, or you and they will be permanently G:lined. All bots should be set usermode +B (/mode BOT +B) upon connection to identify the bot(s) as a BOT to users and Network Staff via the /WHOIS command.',
            },
        ],
    },
    {
        icon: 'fa-user-shield',
        accent: '#ec4899',
        title: 'X Services & Usernames',
        items: [
            {
                q: 'How do I register my nickname?',
                a: 'NationCHAT is different than other networks you may have used in the past. NationCHAT has no nickname registration services, which means that anyone may use any nick that is available at any time. However you can register a username. This has nothing to do with the nickname you choose to use. Usernames are used to log in to our channel service bot, X, and a registered username may be required to join some channels. To register a username, visit the Services live site new user registration page, or use /msg X hello on IRC and follow the steps.',
            },
            {
                q: 'How do I login to X with my username?',
                a: () => (
                    <>
                        To login to X with your username, use the command: <Code>/msg x@channels.nationchat.org login username password</Code> or <Code>/login username password</Code>.
                        <br />
                        <br />
                        To hide your hostname/IP address, see below. Note that you must log in with your username at least once every 60 days or the username will be deleted. Also note that the only way to logout is to /quit and reconnect, and you may not be logged in from more than one nickname at a time.
                    </>
                ),
            },
            {
                q: 'How can I hide my real IP address/hostname?',
                a: () => (
                    <>
                        While you are connected to NationCHAT, the +x usermode will change your host to the NationCHAT users hostname, <Code>your_username.users.nationchat.org</Code>. To do this, you must first be logged into X, then type: <Code>/mode your_nickname +x</Code>. For example, if your nickname were "jingle" you would type: <Code>/mode jingle +x</Code>. Note that this change is only "temporary" - if you are disconnected from NationCHAT, or if you /quit, you will need to login again and re-use this command.
                    </>
                ),
            },
            {
                q: 'How can I add/remove users from the X list?',
                a: () => (
                    <>
                        To add a user to your channel&apos;s access list, use: <Code>/msg X adduser #channel username level</Code>. To remove a user from your channel&apos;s access list, use: <Code>/msg X remuser #channel username</Code>. Both commands require you to have an access level of 400 or more.
                    </>
                ),
            },
            {
                q: 'Which email address should I use when I register a username?',
                a: 'Any address you can access will work, including Gmail, Outlook, Proton Mail, or an address on your own domain. You do not need an email from your Internet Service Provider. NationCHAT only uses your email for account notices and password recovery. We never sell it, share it, or send unsolicited advertising. If a verification email does not arrive, check your spam or junk folder, then ask in #help.',
            },
            {
                q: 'My username got suspended. What do I do?',
                a: 'If your username has been suspended, email services [at] nationchat.org. Provide your username, email address, and verification question/answer, and ask for further information. While it usually takes only 24 hours or so to receive a response, you may have to wait as long as 3-5 days for an answer. You can join #help, the official channel of username registration help, for more information.',
            },
            {
                q: 'I am trying to log in on the Services site, but I get a cookie error. What should I do?',
                a: 'Cookie errors are almost always related to browser privacy settings. (1) Ensure cookies are allowed for nationchat.org in your browser settings. (2) If you are using enhanced tracking protection or incognito mode, allow first-party cookies for the session. (3) Clear site data and cookies for nationchat.org, then reload. (4) Make sure your system clock is accurate, as an incorrect clock will break secure HTTPS logins. Do not set your system date backwards, as that will invalidate the site SSL certificate. If you are still stuck, hop into #help.',
            },
            {
                q: 'Can I log into my username from two different hosts?',
                a: 'If your username has been registered for at least one year, you can log in from multiple hosts. Visit the Services page, log in, and change your "max logins" to 2 or 3, depending on how long your username has been registered.',
            },
            {
                q: 'I just registered my username. When can I register a channel?',
                a: 'Immediately after you have registered a username.',
            },
        ],
    },
    {
        icon: 'fa-hashtag',
        accent: '#facc15',
        title: 'Modes, Channels & Flooding',
        items: [
            {
                q: 'What is the meaning of +r?',
                a: () => (
                    <>
                        <Code>+r</Code> is a channel mode which restricts the channel to "Registered Users Only", meaning that only users who are logged in to X can join the channel. If you are an operator, and you want a non-registered user to join your channel, you can "override" this mode with the /invite command: <Code>/invite nickname #channel</Code>. Also, if you are an operator in the channel, you can unset this mode with: <Code>/mode #channel -r</Code>.
                    </>
                ),
            },
            {
                q: 'How do I register my channel?',
                a: () => (
                    <>
                        The purpose of Services is to register well-established channels. In order to register your channel to receive the channel service bot X, visit the Services live site, log in with your username and password, then click on "Register A Channel" or use <Code>/msg X register #channelname</Code> on IRC. The channel registration process is instant.
                    </>
                ),
            },
            {
                q: 'Why do I receive "Cannot send to channel"?',
                a: 'There may be several reasons for this: (1) The channel may be moderated (channel mode +m) and you are not voiced/opped. (2) You may be banned on the channel and you do not have voice/op status. (3) You may not even be on the channel.',
            },
            {
                q: 'People are join/part flooding my channel',
                a: () => (
                    <>
                        If your channel is subject to a Join/Part attack, try setting channel mode <Code>+r</Code> using <Code>/MODE #channel +r</Code>. If this does not stop the attack, try setting <Code>+i</Code> for a short time using <Code>/MODE #channel +i</Code>. Remember to deactivate <Code>+i</Code> or <Code>+r</Code> when the attack has stopped, else you will prevent some users from joining your channel. If you cannot stop the attack yourself after trying the possible methods above, come to <Code>#help</Code> and report the problem.
                    </>
                ),
            },
            {
                q: 'I am an operator in a registered channel, and my channel is +i or +k (invite-only or key required). How can I join?',
                a: () => (
                    <>
                        If you have an access level of at least 100, you can ask X to invite you to your channel. Issue the command: <Code>/msg X invite #channel</Code>. An invitation to a channel takes precedence over channel modes +i, +k, +l, and even +b.
                    </>
                ),
            },
            {
                q: 'Someone took over my channel. What do I do?',
                a: 'If someone took over your channel, and you have logs to prove that the channel is yours, you will have to contact an IRC Operator in order to get the channel returned to you. Please bear in mind that there are only a few IRC Operators on NationCHAT, and usually they are very busy taking care of the network, so please be patient. Nagging them will NOT get you helped any faster!',
            },
            {
                q: 'Someone is using my nickname. How do I get it back?',
                a: 'Since there is no nickname registration on NationCHAT, nicknames are not owned. Everybody is free to use whatever nickname is available. You can politely ask the person that is using the nick to change it, or wait for that person to disconnect. To avoid this problem in the future, try choosing a unique nickname.',
            },
            {
                q: 'Someone banned me! What can I do?',
                a: () => (
                    <>
                        What you need to understand is that channel ops may kick or ban an individual for any reason or for no reason at all. The most you can do is to ask a channel op to unban you. To do that, type <Code>/who #channel</Code> or <Code>/names #channel</Code> and <Code>/msg</Code> or <Code>/query</Code> one of the channel ops (their nick will be prefixed by an <Code>@</Code> symbol), and politely ask them to unban you. Note that if the channel is mode <Code>+s</Code> (secret), or the ops are usermode <Code>+i</Code> (invisible), you will not see their names displayed. #help cannot help to resolve these personal channel matters. If the channel is registered, you have access there, and the ban level is lower than your access level, you can unban yourself with: <Code>/msg X unban #channel yournick</Code>.
                    </>
                ),
            },
        ],
    },
    {
        icon: 'fa-user-tie',
        accent: '#f97316',
        title: 'Staff & Routing',
        items: [
            {
                q: 'What are IRC Operators, and how should I talk to them?',
                a: 'IRC Operators, often called opers or ircops, are volunteers who keep the network stable and help resolve issues that regular staff cannot handle, such as server routing or serious abuse. They are people giving their free time to support the community. If you need help from an oper, explain your issue clearly with relevant channel names or timestamps. For everyday chat questions, asking in #help is usually faster and frees up opers for network-wide emergencies.',
            },
            {
                q: 'How do I find an IRC Operator?',
                a: () => (
                    <>
                        To find an IRC Operator, switch to your status window and type: <Code>/who 0 o</Code> or ask in <Code>#help</Code>. Where the first 0 is numeric "zero". If there are any visible IRC Operators online, a list of them is printed, and those with an "H" by their nick are "here", that is, not away. Once you have found one that is marked as "here", politely message them and explain your problem, then wait patiently for an answer. Remember that IRC Operators volunteer their time to make NationCHAT a better place! Be courteous! Message an IRC Operator only if you have real problems such as takeovers or abuse. For general problems, ask in #help. You may also type /motd and read the text in your status window; often the server admin will list channels in their motd where you can find IRC Operator assistance.
                    </>
                ),
            },
            {
                q: 'How do I link my own server to NationCHAT?',
                a: 'You should read the NationCHAT Routing Committee\u2019s Information for Applicants and FAQ.',
            },
        ],
    },
    {
        icon: 'fa-gavel',
        accent: '#ef4444',
        title: 'Bans & Lines',
        items: [
            {
                q: 'What is a G/K-line?',
                a: () => (
                    <>
                        If you are trying to connect to NationCHAT and the server tells you that you have been K-lined or G-lined it means that you have been banned from NationCHAT and the reason for that ban is ALWAYS sent out right after the server tells you that you are banned. Some scripts, bots and bouncers hide this reason, but the reason is always sent. The difference between a G-line and a K-line is that a G-line is network-wide and a K-line is for one server. So if you are K-lined, you can use some other server to connect to NationCHAT.
                    </>
                ),
            },
            {
                q: 'I got G:lined with the "excessive connections" message. Why? And what can I do about it?',
                a: () => (
                    <>
                        In this case, the reason you were banned, is that the server detected too many connections from your host/IP address. Depending on what server you are using, more than 2 simultaneous connections from the same host or IP address may be regarded as abuse. Often, the reason for this is the use of a bnc or shell that is shared among several users. Once the limit is reached, the host is automatically G:lined. This method is used to ensure the safety of the servers and to protect the users of NationCHAT from clones and floodbots. This G:line usually lasts one hour, so there is no need for you to get impatient. If, after one hour, you are still banned, you can email help [at] nationchat.org for help. Explain your problem, and include the exact error message from the server along with your IP address or hostname.
                    </>
                ),
            },
        ],
    },
    {
        icon: 'fa-plug-circle-bolt',
        accent: '#3b82f6',
        title: 'Connection & Clients',
        items: [
            {
                q: 'Do you support IPv6?',
                a: () => (
                    <>
                        Yes, we do, but only on IPv6 enabled servers which you can find in the servers list with ipv6 in their address. By default, you will be able to hold up to 5 connections per /48 subnet, which is the normal subnet mask the ISP should have given you. If that is not the case and your ISP has given you a different subnet mask, please join <Code>#help</Code> stating this problem, your IP address, subnet mask and ISP. The staff will make an exception for this specific ISP.
                    </>
                ),
            },
            {
                q: 'A server refused my connection and mentioned "identd". What is that?',
                a: 'Identd is an older protocol once used to verify which user on a shared machine was connecting. In modern setups, you do not need to open TCP port 113 on your home router. In your IRC client, simply toggle ident ON (in mIRC, type: /identd on yournick). If you are on a mobile network, carrier-grade NAT, or VPN where ident cannot reach you, the cleanest solution is to connect through our free ZNC bouncer in #NationBNC, which stays connected and handles ident automatically.',
            },
            {
                q: 'I cannot send files or DCC chats. How do I fix this?',
                a: 'Modern clients and mobile networks frequently restrict DCC direct transfers. In mIRC, allow mIRC through Windows Defender Firewall rather than turning your firewall off. If both users are behind home routers, consider using cloud sharing, our webchat, or routing transfers through a BNC.',
            },
            {
                q: 'Do I have to install software to chat on NationCHAT?',
                a: 'No. Our browser Webchat works instantly on phones, tablets, and computers over encrypted SSL. Simply click Webchat in the navigation menu, pick a nickname, and you are immediately connected to #NationCHAT without installing anything.',
            },
            {
                q: 'How do I connect securely with SSL, and what is port 6697?',
                a: 'Port 6697 is our encrypted SSL/TLS port. In your IRC client settings, enable SSL/TLS and enter port 6697. Secure connections protect your communications, set your usermode to +Z, and let you join secure-only channels (+R).',
            },
            {
                q: 'Why does my client stall when connecting? (SASL Notice)',
                a: 'NationCHAT runs GNUWorld (X) services rather than SASL suites. If your client offers SASL authentication, turn SASL OFF to avoid connection pauses. Once connected, authenticate to X using: /msg x@channels.nationchat.org login your_username your_password.',
            },
            {
                q: 'Why do I disconnect on mobile, and how can I stay online 24/7?',
                a: 'Mobile operating systems put background apps to sleep to conserve battery. NationCHAT offers free ZNC bouncers that stay connected 24/7 in the cloud, hold your nickname, and replay messages you missed. Request yours in #NationBNC or on our BNC Request page.',
            },
            {
                q: 'What do those symbols before channels in a WHOIS mean?',
                a: () => (
                    <>
                        There are several symbols you may see prefixed to channel names in a user&apos;s WHOIS. These are: <Code>@#channel</Code> (the user has operator status in the channel), <Code>+#channel</Code> (the user has voice status in the channel), <Code>&lt;#channel</Code> (the user is invisible in a channel with channel mode <Code>+D</Code> or <Code>+d</Code> set), and <Code>-#channel</Code> (the user has user mode <Code>+d</Code> (deaf) set, and won&apos;t receive channel messages).
                    </>
                ),
            },
            {
                q: 'What do those quit messages mean?',
                a: 'A list of common quit messages and what they mean is shown below.',
            },
        ],
    },
];

const slugify = (t: string) =>
    t.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function FaqPage() {
    const faqSchemaItems: Array<{ q: string; a: string }> = [
        ...sections.flatMap((s) =>
            s.items
                .filter((it) => typeof it.a === 'string')
                .map((it) => ({ q: it.q, a: it.a as string }))
        ),
        ...quitMessages.map((qm) => ({ q: `Quit message: ${qm.k}`, a: qm.v })),
    ];

    const topicCount = sections.length + 1;
    const answerCount = sections.reduce((n, s) => n + s.items.length, 0) + quitMessages.length;
    const topics = [...sections.map((s) => s.title), 'Quit messages'];

    return (
        <main>
            <JsonLd schema={getFaqSchema(faqSchemaItems)} />
            <PageHero
                eyebrow="Good to know"
                title="Frequently asked questions."
                lede="Answers to the questions we hear the most: channels, bots, X services, bans, connection issues and quit messages."
                meta={[
                    { label: 'Topics', value: `${topicCount}` },
                    { label: 'Answers', value: `${answerCount}` },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="Topics"
                title="Start with the question you have."
                lede="Seven short collections, written by the people who run the network. Jump straight to a topic."
            >
                <nav className="flex flex-wrap gap-[8px]">
                    {topics.map((t) => (
                        <a
                            key={t}
                            href={`#${slugify(t)}`}
                            className="h-[32px] inline-flex items-center rounded-full border border-[var(--border-color)] px-[14px] text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--forest)] hover:text-[var(--ink)]"
                        >
                            {t}
                        </a>
                    ))}
                </nav>

                <div className="mt-[38px] md:mt-[44px] space-y-[46px] md:space-y-[54px]">
                    {sections.map((section, i) => (
                        <section key={section.title} id={slugify(section.title)} className="scroll-mt-[140px]">
                            <div className="flex items-baseline justify-between gap-[16px] border-b border-[var(--border-color)] pb-[12px] mb-[20px]">
                                <h2 className="font-serif font-semibold text-[25px] sm:text-[27px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                                    {section.title}
                                </h2>
                                <span className="nc-label shrink-0">
                                    {String(i + 1).padStart(2, '0')} / {String(topicCount).padStart(2, '0')}
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                                {section.items.map((item) => (
                                    <div key={item.q} className="nc-card p-[22px] md:p-[24px]">
                                        <h3 className="font-serif text-[18.5px] leading-[1.35] tracking-[-0.01em] text-[var(--ink)]">
                                            {item.q}
                                        </h3>
                                        <div className="mt-[9px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                            {typeof item.a === 'function' ? item.a() : item.a}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </PageSection>

            <PageSection
                eyebrow="Quit messages"
                title="What the quit line means."
                lede="Thirteen common messages, translated, so a disconnect reads like information instead of noise."
            >
                <div id={slugify('Quit messages')} className="nc-card overflow-hidden scroll-mt-[140px]">
                    {quitMessages.map((qm) => (
                        <div
                            key={qm.k}
                            className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-x-[28px] gap-y-[6px] px-[22px] md:px-[26px] py-[16px] border-b border-[var(--border-color)] last:border-b-0"
                        >
                            <dt className="font-mono text-[12.5px] leading-[20px] text-[var(--ink)]">{qm.k}</dt>
                            <dd className="text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{qm.v}</dd>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Still have a question?"
                lede="The friendly Help Team is live in #help, 24/7. Or browse the rest of the reference library."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/help"
                secondaryLabel="Help center"
            />
        </main>
    );
}

function Code({ children }: { children: React.ReactNode }) {
    return (
        <code className="rounded-[4px] border border-[var(--border-color)] bg-[var(--feature-bg)] px-[5px] py-[1px] font-mono text-[0.88em] text-[var(--ink)]">
            {children}
        </code>
    );
}

const quitMessages = [
    { k: 'Excess flood', v: 'This quit message shows that you attempted to send too much data to the IRC server, in too short a time period, and the server thought you were attempting to flood it. A good way to prevent this is to enable flood protection in your IRC client. mIRC users may click File -> Options -> IRC -> Flood, and then check "Enable flood protection".' },
    { k: 'Max sendQ exceeded', v: 'This quit message occurs when you failed to receive the data from the server quick enough - the IRC server tried to send you too much data and closed the connection. This is often caused if you perform a LIST of all IRC channels on NationCHAT, or if you execute a WHO query on a large channel.' },
    { k: 'Ping timeout', v: 'All IRC servers periodically send a PING request, to check that the client connection is still alive. The IRC client has to respond within a certain time period, or the connection is deemed to no longer be alive and is closed. If you get a lot of Ping timeout errors you may need to try a different (preferably closer) NationCHAT server.' },
    { k: 'Connection reset by peer', v: 'This is caused when the IRC client closes the connection to the server uncleanly, and the server doesn\u2019t realise the connection has been terminated. This leaves behind what is known as a ghost user. When the server attempts to send data to the client, it realises the connection no longer exists and it is reset.' },
    { k: 'Read error: EOF from client', v: 'This quit message is displayed when the client terminated the connection to the IRC server prematurely, and the server expected more data. Often caused if the IRC client software crashes or exits suddenly.' },
    { k: 'Write error, closing link', v: 'This quit message means that the IRC server, for some reason or another, failed to send data to the client. Due to this the client was disconnected.' },
    { k: 'Broken pipe', v: 'This quit message is caused when there is a sudden break in the connection between the IRC server and client. Can occur for many different reasons, but is generally due to the volatile nature of the internet.' },
    { k: '*.net *.split', v: 'This quit message shows that the user was on a server that split from the rest of the IRC network, known as a net split. When the servers reconnect, the user will rejoin all channels he/she was in.' },
    { k: 'Nick collision', v: 'This quit message is caused when two or more users change to the same nickname at the same time. The server disconnects the users.' },
    { k: 'Older nick overruled', v: 'This quit message is only seen after a netsplit, when servers reconnect to each other. If you changed nick during a netsplit, and a user on a server that split already had the nickname, then you will be disconnected to allow the older user to continue.' },
    { k: 'G-lined', v: 'This quit message is displayed when a user is banned from the entire IRC network, for various reasons. NationCHAT always sends the G-Line reason; if you cannot see it you should check that your IRC client may be hiding it.' },
    { k: 'K-lined', v: 'This quit message is displayed when a user is banned from a particular IRC server, for various reasons. On NationCHAT, K-lines and G-lines are effectively the same thing.' },
    { k: 'Killed (*.nationchat.org (reason))', v: 'This quit message is displayed when a user is forcibly disconnected from the IRC network. The reason is displayed in the quit message.' },
];