'use client'

import React, { createContext, useContext, useEffect, useMemo, useState, useRef, ReactNode } from 'react'
import { io, Socket } from 'socket.io-client'
import { playPing, notify, nameMentioned, nickProblem } from '../utils'
import { GATEWAY_URL } from '../../lib/gateway'

// Per-window scrollback. Without a cap a busy channel grows forever and every
// new line copies the whole array, so the tab slows down within hours.
const MAX_MESSAGES = 800
// Lines typed while offline. Kept small: a long offline backlog flushed at
// once would just trip the gateway's flood limit.
const MAX_PENDING = 20

const appendCapped = (list: Message[], msg: Message): Message[] =>
    list.length >= MAX_MESSAGES ? [...list.slice(list.length - MAX_MESSAGES + 1), msg] : [...list, msg]

// IRC names are case-insensitive: "#nationchat" and "#NationCHAT" are the
// same channel. Reuse whichever key we already have so the server's casing
// never opens a duplicate tab.
const findKey = (map: Record<string, unknown>, name: string): string => {
    if (!name) return name
    if (name in map) return name
    const lower = name.toLowerCase()
    return Object.keys(map).find(k => k.toLowerCase() === lower) ?? name
}
const sameName = (a?: string | null, b?: string | null) => !!a && !!b && a.toLowerCase() === b.toLowerCase()

// --- Types ---
export type Message = {
    user: string;
    text: string;
    target?: string;
    isSystem?: boolean;
    isMe?: boolean;
    timestamp: number;
    type?: 'privmsg' | 'join' | 'part' | 'quit' | 'nick' | 'mode' | 'topic' | 'kick' | 'message' | 'error' | 'notice' | 'action';
    nick?: string; // Payload nick for UI
    message?: string; // Payload message for UI
}

export type IRCUser = {
    nick: string;
    modes: string[];
}

export type ChannelState = {
    name: string;
    messages: Message[];
    users: IRCUser[];
    topic: string;
    unread: number;
    joined: boolean;
    isPm?: boolean;
}

interface WhoisInfo {
    nick: string;
    ident?: string;
    hostname?: string;
    realName?: string;
    channels?: string;
    server?: string;
    serverInfo?: string;
    idle?: string;
    idleHuman?: string;
    logon?: string;
    away?: string;
    operator?: string;
    bot?: string;
    error?: string;
}

interface ChatContextType {
    // State
    isConnected: boolean;
    isConnecting: boolean;
    connectionStatus: string;
    error: string | null;
    nick: string;
    setNick: (nick: string) => void;
    activeChannel: string;
    setActiveChannel: (chan: string) => void;
    channels: { [key: string]: ChannelState };
    joinedChannels: string[];
    messages: { [key: string]: Message[] };
    ignores: string[];
    channelList: { name: string; count: number; topic: string }[];
    channelListStatus: 'idle' | 'loading' | 'loaded' | 'unsupported';
    whois: { nick: string; loading: boolean; data: WhoisInfo | null } | null;

    // Actions
    connect: (server?: string) => void;
    disconnect: () => void;
    sendMessage: (text: string) => void;
    joinChannel: (chan: string) => void;
    partChannel: (chan: string) => void;
    changeNick: (newNick: string) => void;
    queryUser: (nick: string) => void;
    listChannels: () => void;
    toggleIgnore: (nick: string) => void;
    requestWhois: (nick: string) => void;
    flushPending: () => void;

    // Utils
    layoutClasses: string;
}

interface ChatContextType {
    hadSession: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
    const context = useContext(ChatContext);
    if (!context) throw new Error('useChatContext must be used within a ChatProvider');
    return context;
}

// Client-side helper to sort users
export const sortUsers = (a: IRCUser, b: IRCUser) => {
    const aOp = a.modes && a.modes.includes('o');
    const bOp = b.modes && b.modes.includes('o');
    const aVoice = a.modes && a.modes.includes('v');
    const bVoice = b.modes && b.modes.includes('v');

    if (aOp && !bOp) return -1;
    if (!aOp && bOp) return 1;
    if (!aOp && !bOp) {
        if (aVoice && !bVoice) return -1;
        if (!aVoice && bVoice) return 1;
    }
    return a.nick.localeCompare(b.nick);
}

// Strip mIRC colors utility
export const stripMircColors = (text: string) => {
    if (!text) return '';
    return text.replace(/\x03\d{0,2}(,\d{0,2})?|\x02|\x1F|\x16|\x1D|\x11|\x0F|\uFFFD/g, '');
}

// Frontend debug logger - every connection/IRC transition is visible in the
// browser console so runtime bugs surface immediately.
const dbg = (msg: string, ...rest: unknown[]) => {
    // Development only: in production this would print gateway traffic,
    // including message payloads, into every visitor's console.
    if (process.env.NODE_ENV === 'production') return;
    try {
        const line = `[webchat ${new Date().toISOString().slice(11, 19)}] ${msg}`;
        console.log(line, ...rest);
    } catch { /* logging must never crash the client */ }
};

export function ChatProvider({ children }: { children: ReactNode }) {
    // State matching client usage
    const [isConnected, setIsConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState('');
    const [error, setError] = useState<string | null>(null);
    // Tracks whether we ever started/connected a session this visit. Used to keep
    // the chat UI (with a "Reconnecting" banner) instead of snapping back to the
    // login screen when the IRC link drops or a connect attempt is denied.
    const [hadSession, setHadSession] = useState(() => {
        try { return localStorage.getItem('nationchat-hadSession') === '1'; } catch { return false; }
    });
    // Persistent session token to re-attach to the same IRC connection after backgrounding / tab freeze
    const [sessionToken, setSessionToken] = useState<string>(() => {
        try { return localStorage.getItem('nationchat-session-token') || ''; } catch { return ''; }
    });
    const sessionTokenRef = useRef(sessionToken);
    useEffect(() => { sessionTokenRef.current = sessionToken; }, [sessionToken]);

    const hadSessionRef = useRef(hadSession);
    useEffect(() => { hadSessionRef.current = hadSession; }, [hadSession]);

    // Lazy initializer: the random default is picked once, not on every render.
    const [nick, setNick] = useState(() => 'NationUser_' + Math.floor(Math.random() * 1000));
    const [initialChannel] = useState('#NationCHAT');

    const [channels, setChannels] = useState<{ [key: string]: ChannelState }>({
        '*status': {
            name: '*status',
            messages: [],
            users: [],
            topic: 'NationCHAT Server Console',
            unread: 0,
            joined: true,
        }
    });
    const [activeChannel, setActiveChannel] = useState<string>('*status');
    const [ignores, setIgnores] = useState<string[]>([]);
    const [channelList, setChannelList] = useState<{ name: string; count: number; topic: string }[]>([]);
    const [channelListStatus, setChannelListStatus] = useState<'idle' | 'loading' | 'loaded' | 'unsupported'>('idle');
    const [whois, setWhois] = useState<{ nick: string; loading: boolean; data: WhoisInfo | null } | null>(null);
    const whoisTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    // Nick the pending whois request was issued for - used to drop stale replies.
    const whoisRequestRef = useRef<string | null>(null);

    // Persisted prefs
    useEffect(() => {
        const savedNick = localStorage.getItem('nationchat-nick');
        if (savedNick) setNick(savedNick);
        const savedIgnores = localStorage.getItem('nationchat-ignores');
        if (savedIgnores) {
            try { setIgnores(JSON.parse(savedIgnores)); } catch { /* ignore */ }
        }
        // Resume a session that was interrupted by an accidental reload instead
        // of bouncing the user back to the nickname form.
        if (hadSession) {
            const savedServer = localStorage.getItem('nationchat-server') || 'irc.nationchat.org';
            const t = setTimeout(() => { connect(savedServer); }, 150); // wait for nick hydration
            return () => clearTimeout(t);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        localStorage.setItem('nationchat-ignores', JSON.stringify(ignores));
    }, [ignores]);

    // Socket ref
    const socketRef = useRef<Socket | null>(null);
    // Active channel ref for event handlers
    const activeChannelRef = useRef(activeChannel);
    // Pending messages while offline (typed while disconnected)
    const pendingQueueRef = useRef<{ target: string; message: string }[]>([]);
    // Channel the user just asked to join; its 'joined' echo switches the view.
    const pendingJoinRef = useRef<string | null>(null);
    const isConnectedRef = useRef(false);
    const nickRef = useRef(nick);
    const ignoresRef = useRef<string[]>([]);
    // Mirror of channels for socket handlers, which are registered once per
    // connect() and would otherwise read a stale snapshot.
    const channelsRef = useRef<{ [key: string]: ChannelState }>({});

    useEffect(() => {
        activeChannelRef.current = activeChannel;
    }, [activeChannel]);

    useEffect(() => {
        isConnectedRef.current = isConnected;
    }, [isConnected]);

    useEffect(() => {
        nickRef.current = nick;
    }, [nick]);

    useEffect(() => {
        ignoresRef.current = ignores;
    }, [ignores]);

    useEffect(() => {
        channelsRef.current = channels;
    }, [channels]);

    const resolveName = (name: string) => findKey(channelsRef.current, name);

    // Cleanup
    useEffect(() => {
        return () => {
            if (socketRef.current) socketRef.current.disconnect();
        }
    }, []);

    // Mobile wake / foreground listener: iOS freezes sockets in background,
    // so when returning to the app we immediately reconnect and resume session.
    useEffect(() => {
        const handleWake = () => {
            if (document.visibilityState === 'visible' && hadSessionRef.current) {
                dbg('Page visible / mobile foreground wake');
                if (socketRef.current) {
                    if (!socketRef.current.connected) {
                        dbg('Socket disconnected, connecting to resume session...');
                        socketRef.current.connect();
                    }
                }
            }
        };

        const handlePageShow = () => { handleWake(); };
        const handleOnline = () => { handleWake(); };

        document.addEventListener('visibilitychange', handleWake);
        window.addEventListener('pageshow', handlePageShow);
        window.addEventListener('online', handleOnline);

        return () => {
            document.removeEventListener('visibilitychange', handleWake);
            window.removeEventListener('pageshow', handlePageShow);
            window.removeEventListener('online', handleOnline);
        };
    }, []);

    // Derived state
    const joinedChannels = Object.keys(channels).filter(k => channels[k].joined);
    // useMemo keeps array identities stable between renders, so consumers
    // keyed on `messages` (e.g. scroll-to-bottom) only react to real message
    // changes instead of every unrelated provider re-render.
    const messages = useMemo(() => {
        return Object.keys(channels).reduce((acc, key) => {
            acc[key] = channels[key].messages;
            return acc;
        }, {} as { [key: string]: Message[] });
    }, [channels]);


    // Helper: Update Channel
    const updateChannel = (name: string, updater: (prev: ChannelState) => ChannelState) => {
        setChannels(prev => {
            const key = findKey(prev, name);
            return {
                ...prev,
                [key]: updater(prev[key] || { name: key, messages: [], users: [], topic: '', unread: 0, joined: false, isPm: !key.startsWith('#') && !key.startsWith('&') })
            };
        })
    };

    // Helper: Generate Message for UI
    const createMessage = (text: string, user: string, type: Message['type'] = 'message', isMe = false, isSystem = false): Message => ({
        user,
        nick: user,
        text,
        message: text,
        type,
        isMe,
        isSystem,
        timestamp: Date.now()
    });

    const addMessage = (target: string, msg: Message) => {
        const cleanText = msg.text ? stripMircColors(msg.text) : '';
        const uiMsg = { ...msg, text: cleanText, message: cleanText }; // Ensure compatibility

        setChannels(prev => {
            const wanted = target || activeChannelRef.current;
            if (!wanted) return prev;
            const actualTarget = findKey(prev, wanted);

            const prevChan = prev[actualTarget] || { name: actualTarget, messages: [], users: [], topic: '', unread: 0, joined: false, isPm: !actualTarget.startsWith('#') && !actualTarget.startsWith('&') };

            return {
                ...prev,
                [actualTarget]: {
                    ...prevChan,
                    messages: appendCapped(prevChan.messages, uiMsg),
                    unread: !sameName(actualTarget, activeChannelRef.current) ? prevChan.unread + 1 : 0
                }
            }
        });
    };

    // Channels to restore when the gateway session is (re)created: every
    // joined channel window, so a gateway restart does not silently leave the
    // user in tabs the new IRC connection never joined.
    const channelsToRestore = () =>
        Object.values(channelsRef.current)
            .filter(c => c.joined && !c.isPm && c.name !== '*status' && (c.name.startsWith('#') || c.name.startsWith('&')))
            .map(c => c.name);

    const emitJoin = (socket: Socket, targetServer: string) => {
        const finalNick = (nickRef.current || '').trim();
        const restore = channelsToRestore();
        const token = sessionTokenRef.current || '';
        dbg('emitting join', finalNick, restore, token ? `token: ${token.slice(0, 8)}...` : 'no token');
        socket.emit('join', {
            nick: finalNick,
            channel: initialChannel,
            channels: restore,
            server: targetServer,
            sessionToken: token
        });
        if (!activeChannelRef.current) setActiveChannel('*status');
    };

    const connect = (serverAddress?: string) => {
        if (isConnected || isConnecting) return;
        dbg('connect() called, server=', serverAddress || 'default');

        const problem = nickProblem(nickRef.current);
        if (problem) {
            setError(problem);
            setHadSession(false);
            try { localStorage.removeItem('nationchat-hadSession'); } catch { /* noop */ }
            return;
        }
        const targetServer = serverAddress || 'irc.nationchat.org';

        // Gateway socket still up but the IRC side gave up (kill, retries
        // exhausted). Reuse the socket: the gateway accepts a fresh join on it.
        // Previously this case returned early and "Retry now" did nothing.
        if (socketRef.current?.connected) {
            setIsConnecting(true);
            setError(null);
            setConnectionStatus('Reconnecting to IRC...');
            emitJoin(socketRef.current, targetServer);
            return;
        }

        // Mark the session as started (in memory only) so a denied attempt
        // keeps us in the chat shell with a banner - not back on the form.
        // localStorage persistence happens ONLY once IRC actually connects,
        // otherwise a reload with a dead gateway would auto-reconnect forever.
        setHadSession(true);

        // Tear down any stale socket before starting a fresh session
        if (socketRef.current) {
            socketRef.current.disconnect();
            socketRef.current = null;
        }

        setIsConnecting(true);
        setIsConnected(false);
        setError(null);
        setConnectionStatus('Initializing...');

        const socket = io(GATEWAY_URL, {
            transports: ['websocket'],
            upgrade: false,
            reconnection: true,
            reconnectionAttempts: 10,   // cap retries so a dead gateway doesn't get hammered forever
            reconnectionDelay: 1000,
            reconnectionDelayMax: 10000,
        });
        socketRef.current = socket;

        socket.on('connect', () => {
            dbg('socket.io connect -> emitting join');
            setConnectionStatus('Connected to Gateway, Handshaking IRC...');
            setIsConnecting(true);
            // The nick in the form (nickRef) wins. The old code preferred the
            // localStorage copy, so a returning user who typed a new nick
            // silently connected with the old one. Resume-after-reload still
            // works because the saved nick is loaded into the form on mount.
            // Socket.IO auto-reconnects also land here and restore channels.
            emitJoin(socket, targetServer);
        });

        socket.on('disconnect', (reason) => {
            dbg('socket.io disconnect', reason);
            if (reason === 'io client disconnect') {
                setIsConnected(false);
                setIsConnecting(false);
                setConnectionStatus('Disconnected');
            } else {
                // Background / network freeze on iOS:
                // Keep the chat UI alive, show reconnecting status
                setIsConnecting(true);
                setConnectionStatus('Reconnecting in background...');
            }
        });

        socket.on('connect_error', (err) => {
            dbg('socket.io connect_error', err.message);
            setError(`Connection Failed: ${err.message}`);
            setConnectionStatus(`Cannot reach the webchat gateway: ${err.message}`);
            setIsConnected(false);
            setIsConnecting(false);
        });

        socket.on('status', (data) => {
            dbg('status', data);
            if (data.connected) {
                setHadSession(true);
                // Persist only once IRC accepted us, so a rejected or invalid
                // nick is never saved and replayed on the next visit.
                try {
                    localStorage.setItem('nationchat-hadSession', '1');
                    localStorage.setItem('nationchat-nick', nickRef.current);
                    localStorage.setItem('nationchat-server', targetServer);
                } catch { /* noop */ }
                setIsConnected(true);
                setIsConnecting(false);
                setError(null);
                if (!data.resumed) {
                    addMessage('*status', createMessage(`Connected to ${targetServer}. Joining ${initialChannel}...`, 'System', 'notice', false, true));
                    // Explicitly emit join_channel for initialChannel so user joins on connection
                    socket.emit('join_channel', initialChannel);
                }

                // If IRC reconnected, flush anything typed while offline.
                // Items starting with "/" are commands - re-inject them through
                // the command parser instead of posting them as literal chat
                // text to a channel (that leaked /msg contents publicly).
                if (pendingQueueRef.current.length > 0) {
                    const queue = pendingQueueRef.current;
                    pendingQueueRef.current = [];
                    // Run after this handler so isConnectedRef is already true
                    // when queued commands go back through sendMessage.
                    isConnectedRef.current = true;
                    queue.forEach((p) => {
                        if (p.message.startsWith('/')) {
                            sendMessageRef.current?.(p.message);
                        } else {
                            socket.emit('sendMessage', { target: p.target, message: p.message });
                            addMessage(p.target, createMessage(p.message, nickRef.current, 'message', true));
                        }
                    });
                }
            } else {
                // IRC-level drop (e.g. server closed connection, banned, retries exhausted)
                setIsConnected(false);
                setIsConnecting(false);
                setConnectionStatus(data.message || 'Disconnected');
                if (data.invalidNick) {
                    // Back to the nickname form with the reason on screen,
                    // instead of an endless "Handshaking IRC..." spinner.
                    setError(data.message);
                    setHadSession(false);
                    try { localStorage.removeItem('nationchat-hadSession'); } catch { /* noop */ }
                } else if (data.message) {
                    setError(null);
                }
            }
        });

        socket.on('session_created', (data: { sessionToken: string }) => {
            dbg('session_created', data);
            if (data.sessionToken) {
                setSessionToken(data.sessionToken);
                sessionTokenRef.current = data.sessionToken;
                try { localStorage.setItem('nationchat-session-token', data.sessionToken); } catch { /* noop */ }
            }
        });

        socket.on('status_update', (data) => {
            setConnectionStatus(data.text);
            addMessage('*status', createMessage(data.text, 'System', 'notice', false, true));
        });

        const handleIncomingMessage = (msg: Message) => {
            const sender = msg.user || msg.nick || 'System';

            // Client-side ignore list
            if (ignoresRef.current.includes(sender.toLowerCase())) return;

            let target = msg.target || activeChannelRef.current || '*status';
            const toChannel = !!msg.target && (msg.target.startsWith('#') || msg.target.startsWith('&'));
            // Notices not sent to a channel (server notices, services, the
            // pre-registration "*"/"AUTH" ones) belong in *status.
            // They must never open a query tab named after their sender.
            if (msg.type === 'notice' && !toChannel) target = '*status';

            // Only a real private message opens / goes to a query window.
            const isPM = msg.type === 'privmsg' && !toChannel && sameName(msg.target, nickRef.current);

            if (isPM) {
                // PM received from sender
                target = sender;
                updateChannel(target, c => ({ ...c, isPm: true, joined: true }));
            }

            // Format message for UI
            const uiMsg: Message = {
                user: sender,
                nick: sender,
                text: msg.message || msg.text || '',
                message: msg.message || msg.text || '',
                type: 'message',
                isSystem: false,
                timestamp: msg.timestamp || Date.now()
            };

            addMessage(target, uiMsg);

            // Highlight: sound + desktop notification when my nick is mentioned
            const mentioned = nameMentioned(msg.text || msg.message || '', nickRef.current);
            const isActive = sameName(resolveName(target), activeChannelRef.current);
            if (mentioned && !isActive) {
                playPing();
                notify(`${target} · ${sender}`, stripMircColors(msg.text || msg.message || '').slice(0, 120));
            }
        };

        socket.on('message', handleIncomingMessage);

        socket.on('channellist', (data) => {
            setChannelList((data.channels || []).sort((a: { count: number }, b: { count: number }) => b.count - a.count));
            setChannelListStatus(data.unsupported ? 'unsupported' : 'loaded');
        });

        socket.on('whois_info', (data: WhoisInfo) => {
            // Stale-response guard: if a newer whois request is pending,
            // ignore answers for a previous target - otherwise the old reply
            // would clear the newer request's timeout and leave its popup
            // spinning forever.
            if (whoisRequestRef.current && data.nick &&
                data.nick.toLowerCase() !== whoisRequestRef.current.toLowerCase()) return;
            if (whoisTimerRef.current) { clearTimeout(whoisTimerRef.current); whoisTimerRef.current = null; }
            setWhois({ nick: data.nick, loading: false, data });
        });

        socket.on('userlist', (data) => {
            updateChannel(data.channel, c => ({ ...c, users: data.users.sort(sortUsers) }));
        });

        socket.on('topic', (data) => {
            updateChannel(data.channel, c => ({ ...c, topic: data.topic }));
        });

        socket.on('joined', (data) => {
            const chan = data.channel;
            updateChannel(chan, c => ({ ...c, joined: true }));
            // Follow joins requested by user, the initial channel, or if still on *status
            if (activeChannelRef.current === '*status' || sameName(pendingJoinRef.current, chan) || sameName(chan, initialChannel)) {
                pendingJoinRef.current = null;
                setActiveChannel(resolveName(chan));
            }
        });

        socket.on('system_message', (data) => {
            addMessage('*status', createMessage(data.text, 'System', 'notice', false, true));
        });

        socket.on('motd', (data) => {
            const lines = data.text ? data.text.split('\n') : [];
            lines.forEach((line: string) => {
                addMessage('*status', createMessage(line, 'System', 'notice', false, true));
            });
        });

        socket.on('raw', (data) => {
            if (activeChannelRef.current === '*status') {
                addMessage('*status', createMessage(data.text || JSON.stringify(data), 'System', 'message', false, true));
            }
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const handleChannelEvent = (event: any) => {
            const target = event.channel;
            if (!target && event.type !== 'quit' && event.type !== 'nick') return;

            if (event.type === 'error') {
                const errText = event.text || event.error || 'Cannot join channel';
                const msg = createMessage(`[ERROR] ${target ? target + ': ' : ''}${errText}`, 'System', 'error', false, true);
                addMessage('*status', msg);
                if (target) {
                    updateChannel(target, c => ({
                        ...c,
                        joined: false,
                        messages: appendCapped(c.messages, msg)
                    }));
                }
            } else if (event.type === 'join') {
                updateChannel(target, c => {
                    const exists = c.users.find(u => u.nick === event.nick);
                    const msg = createMessage(`* ${event.nick} has joined ${target}`, 'System', 'join', false, true);
                    return {
                        ...c,
                        messages: appendCapped(c.messages, msg),
                        users: exists ? c.users : [...c.users, { nick: event.nick, modes: [] }].sort(sortUsers)
                    }
                });
            } else if (event.type === 'part') {
                updateChannel(target, c => ({
                    ...c,
                    messages: appendCapped(c.messages, createMessage(`* ${event.nick} has left ${target} (${event.message || ''})`, 'System', 'part', false, true)),
                    users: c.users.filter(u => u.nick !== event.nick)
                }));
            } else if (event.type === 'mode') {
                const msg = createMessage(`* ${event.nick} sets mode: ${event.text}`, 'System', 'mode', false, true);
                updateChannel(target, c => {
                    // Logic to update user modes in list would go here - simplified for now
                    return { ...c, messages: appendCapped(c.messages, msg) };
                });
            } else if (event.type === 'kick') {
                const kicked = event.kicked || event.nick;
                const by = event.nick || 'someone';
                const reason = event.reason || event.message || '';
                updateChannel(target, c => ({
                    ...c,
                    messages: appendCapped(c.messages, createMessage(`* ${kicked} was kicked by ${by} (${reason})`, 'System', 'part', false, true)),
                    users: c.users.filter(u => u.nick !== kicked)
                }));
                // If I was kicked from the active channel, drop back to status
                if (sameName(kicked, nickRef.current)) {
                    updateChannel(target, c => ({ ...c, joined: false }));
                    if (sameName(activeChannelRef.current, target)) setActiveChannel('*status');
                }
            } else if (event.type === 'quit') {
                // Quit carries no channel - remove the user from EVERY channel
                // nicklist, otherwise quitters stay listed forever.
                setChannels(prev => {
                    const next: typeof prev = {};
                    for (const [name, c] of Object.entries(prev)) {
                        next[name] = { ...c, users: c.users.filter(u => u.nick !== event.nick) };
                    }
                    return next;
                });
                if (activeChannelRef.current) {
                    addMessage(activeChannelRef.current, createMessage(`* ${event.nick} quit (${event.message || ''})`, 'System', 'part', false, true));
                }
            } else if (event.type === 'nick') {
                // Rename the user in every channel nicklist. If it was us
                // (e.g. server appended "_" on a nick collision) sync our own
                // state so the UI doesn't keep showing the old nickname.
                const oldNick = event.oldNick;
                const newNick = event.newNick;
                if (!oldNick || !newNick) return;
                setChannels(prev => {
                    const next: typeof prev = {};
                    for (const [name, c] of Object.entries(prev)) {
                        next[name] = {
                            ...c,
                            users: c.users.map(u => (u.nick === oldNick ? { ...u, nick: newNick } : u)),
                        };
                    }
                    return next;
                });
                if (sameName(oldNick, nickRef.current)) {
                    // Update the ref now too: a PM can arrive before the next
                    // render and would be misrouted against the old nick.
                    nickRef.current = newNick;
                    setNick(newNick);
                    try { localStorage.setItem('nationchat-nick', newNick); } catch { /* noop */ }
                }
            }
        };

        socket.on('channel event', handleChannelEvent);

        socket.on('session_resumed', (data: {
            sessionToken: string;
            nick: string;
            server: string;
            channels: string[];
            topics?: Record<string, { topic: string; nick?: string }>;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            backlog?: Array<{ event: string; data: any; timestamp: number }>;
        }) => {
            dbg('session_resumed received', data);
            setIsConnected(true);
            setIsConnecting(false);
            setError(null);
            setConnectionStatus(`Connected to ${data.server || 'IRC'}`);

            if (data.sessionToken) {
                setSessionToken(data.sessionToken);
                sessionTokenRef.current = data.sessionToken;
                try { localStorage.setItem('nationchat-session-token', data.sessionToken); } catch { /* noop */ }
            }
            if (data.nick) {
                nickRef.current = data.nick;
                setNick(data.nick);
                try { localStorage.setItem('nationchat-nick', data.nick); } catch { /* noop */ }
            }
            if (Array.isArray(data.channels)) {
                data.channels.forEach(ch => {
                    updateChannel(ch, c => ({
                        ...c,
                        joined: true,
                        topic: data.topics?.[ch]?.topic || c.topic
                    }));
                });
                if (activeChannelRef.current === '*status') {
                    const target = data.channels.find(c => sameName(c, initialChannel)) || data.channels[0];
                    if (target) setActiveChannel(resolveName(target));
                }
            }
            if (Array.isArray(data.backlog)) {
                data.backlog.forEach(item => {
                    if (item.event === 'message') {
                        handleIncomingMessage(item.data);
                    } else if (item.event === 'channel event') {
                        handleChannelEvent(item.data);
                    } else if (item.event === 'status_update') {
                        addMessage('*status', createMessage(item.data.text, 'System', 'notice', false, true));
                    }
                });
            }
            addMessage('*status', createMessage(`[Session Resumed] Welcome back! Your chat session was kept alive while in background.`, 'System', 'notice', false, true));
        });

        // Handle errors
        socket.on('error', (event: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
            console.error('IRC Error:', event);
            // setError(typeof event === 'string' ? event : 'An error occurred');
        });
    };

    const disconnect = () => {
        dbg('disconnect() called (user action)');
        if (socketRef.current) {
            socketRef.current.emit('logout');
            socketRef.current.disconnect();
            socketRef.current = null;
        }
        setHadSession(false);
        setSessionToken('');
        sessionTokenRef.current = '';
        try {
            localStorage.removeItem('nationchat-hadSession');
            localStorage.removeItem('nationchat-session-token');
        } catch { /* noop */ }
        setIsConnected(false);
        setIsConnecting(false);
        setChannels({
            '*status': {
                name: '*status',
                messages: [],
                users: [],
                topic: 'NationCHAT Server Console',
                unread: 0,
                joined: true,
            }
        });
        setActiveChannel('*status');
        setConnectionStatus('Disconnected');
    };

    const queuePending = (target: string, message: string): boolean => {
        if (pendingQueueRef.current.length >= MAX_PENDING) {
            if (target) addMessage(target, createMessage(`Offline queue is full (${MAX_PENDING} lines). Not queued: ${message}`, 'System', 'error', false, true));
            return false;
        }
        pendingQueueRef.current.push({ target, message });
        return true;
    };

    const sendMessage = (text: string) => {
        if (!text || !socketRef.current) {
            dbg('sendMessage skipped: no socket', text);
            return;
        }
        // Add to history (if we had history state, skipping for now to match interface)

        if (text.startsWith('/')) {
            const parts = text.trim().split(' ');
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);

            // Handle local/mixed commands
            if (cmd === '/join' || cmd === '/j') {
                if (args[0]) joinChannel(args[0]);
            } else if (cmd === '/part' || cmd === '/leave') {
                partChannel(args[0] || activeChannel);
            } else if (cmd === '/nick') {
                if (args[0]) changeNick(args[0]);
                else if (activeChannel) addMessage(activeChannel, createMessage('Usage: /nick <newnick>', 'System', 'error', false, true));
            } else if (cmd === '/msg' || cmd === '/pm') {
                if (args.length >= 2) {
                    const target = args[0];
                    const msg = args.slice(1).join(' ');
                    setActiveChannel(target);
                    updateChannel(target, c => ({ ...c, isPm: true, joined: true }));
                    socketRef.current.emit('sendMessage', { target, message: msg });
                    addMessage(target, createMessage(msg, nick, 'message', true));
                }
            } else if (cmd === '/query' || cmd === '/q') {
                if (args.length >= 1) {
                    const target = args[0];
                    setActiveChannel(target);
                    updateChannel(target, c => ({ ...c, isPm: true, joined: true }));
                    if (args.length >= 2) {
                        const msg = args.slice(1).join(' ');
                        socketRef.current.emit('sendMessage', { target, message: msg });
                        addMessage(target, createMessage(msg, nick, 'message', true));
                    }
                }
            } else if (cmd === '/ns' || cmd === '/cs' || cmd === '/hs' || cmd === '/ms') {
                // GNUWorld X services shortcut aliases
                const serviceTarget = 'X';
                const subCmd = cmd.substring(1);
                let fullMsg = args.join(' ');
                if (subCmd === 'ms') fullMsg = `memos ${fullMsg}`.trim();
                if (fullMsg) {
                    setActiveChannel(serviceTarget);
                    updateChannel(serviceTarget, c => ({ ...c, isPm: true, joined: true }));
                    socketRef.current.emit('sendMessage', { target: serviceTarget, message: fullMsg });
                    addMessage(serviceTarget, createMessage(fullMsg, nick, 'message', true));
                }
            } else if (cmd === '/me') {
                if (activeChannel && !isConnectedRef.current) {
                    queuePending(activeChannel, text);
                } else if (activeChannel) {
                    socketRef.current.emit('sendMessage', { target: activeChannel, message: `\x01ACTION ${args.join(' ')}\x01` });
                    // Single action-typed entry - the earlier code added this
                    // message twice (once as type 'message', once as 'action').
                    addMessage(activeChannel, {
                        user: nick,
                        nick: nick,
                        text: `* ${nick} ${args.join(' ')}`,
                        message: `* ${nick} ${args.join(' ')}`,
                        type: 'action',
                        isMe: true,
                        isSystem: false,
                        timestamp: Date.now()
                    });
                }
            } else if (cmd === '/clear') {
                if (activeChannel) updateChannel(activeChannel, c => ({ ...c, messages: [] }));
            } else if (cmd === '/list') {
                // Handled locally - the backend exposes LIST via its own
                // 'list_channels' event, not through run_command.
                listChannels();
            } else {
                // Pass through other commands
                const runnable = ['/whois', '/raw', '/quote', '/notice', '/mode', '/kick', '/ban', '/kickban', '/topic', '/invite', '/away', '/back', '/op', '/deop', '/voice', '/devoice', '/ctcp'];
                if (runnable.includes(cmd)) {
                    if (!isConnectedRef.current) { queuePending(activeChannel, text); return; }
                    // Slight mapping adjustment for raw
                    const finalCmd = (cmd === '/raw' || cmd === '/quote') ? 'raw' : cmd.substring(1);
                    const finalArgs = (cmd === '/raw' || cmd === '/quote') ? [args.join(' ')] : args;
                    socketRef.current.emit('run_command', { command: finalCmd, args: finalArgs, channel: activeChannel });
                } else {
                    if (activeChannel) addMessage(activeChannel, createMessage(`Unknown command: ${cmd}`, 'System', 'error', false, true));
                }
            }
        } else {
            // Normal message
            if (activeChannel) {
                // If not connected to IRC yet, queue the message and tell the user
                if (!isConnectedRef.current) {
                    if (queuePending(activeChannel, text)) {
                        addMessage(activeChannel, createMessage(`Queued (offline), will send on reconnect: ${text}`, 'System', 'notice', false, true));
                    }
                    return;
                }
                // Optimistic UI update
                const msg = createMessage(text, nick, 'message', true);
                addMessage(activeChannel, msg);

                socketRef.current.emit('sendMessage', { target: activeChannel, message: text });
            }
        }
    };

    // Ref mirror of sendMessage so handlers registered earlier in connect()
    // (e.g. the reconnect queue flush) always call the latest closure.
    const sendMessageRef = useRef<((text: string) => void) | null>(null);

    // Keep the ref pointing at the latest sendMessage after every render.
    // (Assigning refs during render is unsafe under React 19 concurrent rendering.)
    useEffect(() => { sendMessageRef.current = sendMessage; });

    const listChannels = () => {
        if (!socketRef.current || !isConnectedRef.current) return;
        setChannelListStatus('loading');
        setChannelList([]);
        socketRef.current.emit('list_channels');
    };

    const toggleIgnore = (targetNick: string) => {
        setIgnores(prev => {
            const lower = targetNick.toLowerCase();
            return prev.includes(lower) ? prev.filter(n => n !== lower) : [...prev, lower];
        });
    };

    const requestWhois = (targetNick: string) => {
        whoisRequestRef.current = targetNick;
        setWhois({ nick: targetNick, loading: true, data: null });
        if (whoisTimerRef.current) clearTimeout(whoisTimerRef.current);
        whoisTimerRef.current = setTimeout(() => {
            setWhois(prev => (prev && prev.loading && prev.nick === targetNick
                ? { nick: targetNick, loading: false, data: { nick: targetNick, error: 'no_data' } }
                : prev));
            whoisTimerRef.current = null;
        }, 8000);

        if (socketRef.current && isConnectedRef.current) {
            socketRef.current.emit('run_command', { command: 'whois', args: [targetNick], channel: activeChannelRef.current });
        } else {
            setWhois({ nick: targetNick, loading: false, data: { nick: targetNick, error: 'not_connected' } });
        }
    };

    const flushPending = () => {
        if (socketRef.current && pendingQueueRef.current.length > 0) {
            pendingQueueRef.current.forEach((p) => {
                socketRef.current?.emit('sendMessage', { target: p.target, message: p.message });
            });
            pendingQueueRef.current = [];
        }
    };

    const joinChannel = (chan: string) => {
        if (!socketRef.current) return;
        const wanted = chan.startsWith('#') || chan.startsWith('&') ? chan : `#${chan}`;
        const target = resolveName(wanted);
        pendingJoinRef.current = target;
        socketRef.current.emit('join_channel', target);
        setActiveChannel(target);
        updateChannel(target, c => ({ ...c, joined: true }));
    };

    const partChannel = (chan: string) => {
        if (!socketRef.current) return;
        socketRef.current.emit('part_channel', chan);
        setChannels(prev => {
            const next = { ...prev };
            delete next[findKey(prev, chan)];
            return next;
        });
        if (sameName(activeChannel, chan)) {
            setActiveChannel('*status');
        }
    };

    // The nick in state changes only when the server confirms it (the 'nick'
    // channel event above). Setting it optimistically left the UI on a nick
    // the server had rejected, which also broke PM routing.
    const changeNick = (newNick: string) => {
        const problem = nickProblem(newNick);
        const where = activeChannelRef.current || '*status';
        if (problem) {
            addMessage(where, createMessage(problem, 'System', 'error', false, true));
            return;
        }
        if (!socketRef.current || !isConnectedRef.current) {
            addMessage(where, createMessage('Not connected. Nick not changed.', 'System', 'error', false, true));
            return;
        }
        socketRef.current.emit('change_nick', newNick.trim());
    };

    const queryUser = (targetNick: string) => {
        setActiveChannel(resolveName(targetNick));
        updateChannel(targetNick, c => ({ ...c, isPm: true, joined: true }));
    };

    const value = {
        isConnected, isConnecting, connectionStatus, error,
        hadSession,
        nick, setNick, activeChannel, setActiveChannel,
        channels, joinedChannels, messages,
        ignores, channelList, channelListStatus, whois,
        connect, disconnect, sendMessage, joinChannel, partChannel, changeNick, queryUser,
        listChannels, toggleIgnore, requestWhois, flushPending,
        layoutClasses: ''
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
}
