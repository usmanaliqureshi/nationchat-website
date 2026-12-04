'use client';

import { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

interface ChatWidgetProps {
    nick?: string;
    channel?: string;
    server?: string;
    title?: string;
    className?: string;
}

import { GATEWAY_URL as DEFAULT_GATEWAY } from '../lib/gateway';
import { nickProblem } from '../webchat/utils';

// The widget lives in small iframes for hours; keep only recent lines.
const MAX_WIDGET_MESSAGES = 300;

interface WidgetMsg {
    text: string;
    nick?: string;
    isSystem?: boolean;
    type?: string;
    isMe?: boolean;
    timestamp: number;
}

export default function ChatWidget({ nick = 'Guest', channel = 'NationCHAT', server, title = 'NationCHAT', className = '' }: ChatWidgetProps) {
    // Normalize once: callers may pass "#chan" or "chan" - the old code did
    // `#${channel}` inline and produced "##chan" for the former.
    const chan = channel.replace(/^#+/, '');
    const target = `#${chan}`;
    const [localNick, setLocalNick] = useState(nick);
    const [messages, setMessages] = useState<WidgetMsg[]>([]);
    const [input, setInput] = useState('');
    const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
    const [statusMsg, setStatusMsg] = useState('');
    const socketRef = useRef<Socket | null>(null);
    // Handlers are registered once per connect; the ref keeps them on the
    // current nick (which the server may change, e.g. "Nick_" on collision).
    const nickRef = useRef(localNick);
    useEffect(() => { nickRef.current = localNick; }, [localNick]);

    const push = (m: WidgetMsg) =>
        setMessages((prev) => (prev.length >= MAX_WIDGET_MESSAGES ? [...prev.slice(-(MAX_WIDGET_MESSAGES - 1)), m] : [...prev, m]));
    const isOurChannel = (c?: string) => !!c && c.toLowerCase() === target.toLowerCase();
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => () => { socketRef.current?.disconnect(); }, []);

    const connect = (e?: React.FormEvent) => {
        e?.preventDefault();
        const problem = nickProblem(localNick);
        if (problem) {
            setStatusMsg(problem);
            return;
        }
        setStatus('connecting');
        setStatusMsg('Connecting to NationCHAT...');

        socketRef.current?.disconnect();
        const socket = io(DEFAULT_GATEWAY, { transports: ['websocket'], upgrade: false });
        socketRef.current = socket;

        socket.on('connect', () => {
            socket.emit('join', { nick: nickRef.current.trim(), channel: chan, server: server || undefined });
        });

        socket.on('connect_error', (err) => {
            setStatus('error');
            setStatusMsg(`Cannot reach gateway: ${err.message}`);
        });

        socket.on('status', (d) => {
            if (d.connected) {
                setStatus('connected');
                setStatusMsg(`Connected as ${nickRef.current}`);
            } else if (d.invalidNick) {
                socket.disconnect();
                setStatus('idle');
                setStatusMsg(d.message);
            } else {
                setStatus('error');
                setStatusMsg(d.message || 'Disconnected');
            }
        });

        socket.on('status_update', (d) => setStatusMsg(d.text));

        socket.on('joined', (d) => setStatusMsg(`Joined ${d.channel}`));

        socket.on('message', (m) => {
            // One-channel widget: show our channel, plus notices and PMs sent
            // to us (tagged), but never traffic of other windows.
            const toMe = typeof m.target === 'string' && m.target.toLowerCase() === nickRef.current.toLowerCase();
            if (!isOurChannel(m.target) && !toMe) return;
            const from = m.nick || m.user;
            push({ text: m.text, nick: toMe && m.type !== 'notice' ? `${from} (private)` : from, type: 'message', timestamp: Date.now() });
        });

        socket.on('channel event', (ev) => {
            // quit/nick carry no channel; everything else must be ours.
            if (ev.channel && !isOurChannel(ev.channel)) return;
            if (ev.type === 'nick' && ev.oldNick && ev.oldNick.toLowerCase() === nickRef.current.toLowerCase()) {
                nickRef.current = ev.newNick;
                setLocalNick(ev.newNick);
            }
            let text = '';
            if (ev.type === 'join') text = `* ${ev.nick} joined ${ev.channel}`;
            else if (ev.type === 'part') text = `* ${ev.nick} left ${ev.channel}`;
            else if (ev.type === 'quit') text = `* ${ev.nick} quit (${ev.message || ''})`;
            else if (ev.type === 'nick') text = `* ${ev.oldNick} is now ${ev.newNick}`;
            else if (ev.type === 'mode') text = `* ${ev.nick} ${ev.text}`;
            if (text) push({ text, isSystem: true, timestamp: Date.now() });
        });

        socket.on('topic', (d) => setStatusMsg(`Topic: ${d.topic}`));
    };

    const send = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim()) return;
        if (!socketRef.current || status !== 'connected') return;
        if (input.startsWith('/')) {
            const parts = input.trim().split(' ');
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);
            if (cmd === '/join' || cmd === '/j') {
                // The widget shows a single channel; joined channels would be invisible.
                push({ text: 'This widget shows one channel. Open nationchat.org/webchat for more channels.', isSystem: true, timestamp: Date.now() });
            } else if (cmd === '/nick' && args[0]) {
                // Local nick updates when the server confirms (see 'channel event').
                const problem = nickProblem(args[0]);
                if (problem) push({ text: problem, isSystem: true, timestamp: Date.now() });
                else socketRef.current.emit('change_nick', args[0]);
            } else if (cmd === '/me') {
                socketRef.current.emit('sendMessage', { target, message: `\x01ACTION ${args.join(' ')}\x01` });
                push({ text: `* ${localNick} ${args.join(' ')}`, isMe: true, timestamp: Date.now() });
            } else if ((cmd === '/part' || cmd === '/leave')) {
                socketRef.current.emit('run_command', { command: 'raw', args: ['PART', target], channel: target });
            } else {
                // Pass the widget channel so channel-scoped commands (/kick,
                // /topic, /ban…) actually have an active channel server-side  - 
                // previously it was omitted and they silently did nothing.
                const cmdArgs = cmd === '/raw' || cmd === '/quote' ? [args.join(' ')] : args;
                socketRef.current.emit('run_command', { command: cmd.substring(1), args: cmdArgs, channel: target });
            }
        } else {
            socketRef.current.emit('sendMessage', { target, message: input });
            push({ text: input, nick: localNick, isMe: true, timestamp: Date.now() });
        }
        setInput('');
    };

    const online = status === 'connected';

    return (
        <div className={`flex flex-col rounded-2xl overflow-hidden bg-[#0d1511] text-[#d7ddda] font-sans border border-white/10 shadow-2xl ${className}`} style={{ height: 480 }}>
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#182a1f] to-[#101a14] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <span className="relative flex w-2.5 h-2.5">
                        <span className={`absolute inline-flex h-full w-full rounded-full animate-ping ${online ? 'bg-green-500 opacity-60' : 'bg-yellow-500 opacity-60'}`}></span>
                        <span className={`relative inline-flex rounded-full w-2.5 h-2.5 ${online ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                    </span>
                    <div>
                        <p className="font-bold text-sm leading-none">{title}</p>
                        <p className="text-[10px] text-[#93a79b] mt-0.5 truncate max-w-[160px]">{statusMsg}</p>
                    </div>
                </div>
                <button onClick={() => { socketRef.current?.disconnect(); setStatus('idle'); setStatusMsg('Disconnected'); }} className="text-[#93a79b] hover:text-white text-xs" title="Disconnect">
                    <i className="fa-solid fa-power-off"></i>
                </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto px-4 py-3 space-y-1.5 text-sm custom-scrollbar">
                {status === 'idle' && (
                    <form onSubmit={connect} className="h-full flex flex-col items-center justify-center gap-3 p-4">
                        <p className="text-xs text-[#93a79b] text-center">Live chat - powered by NationCHAT. No install needed.</p>
                        <input
                            value={localNick}
                            onChange={(e) => setLocalNick(e.target.value)}
                            placeholder="Nickname"
                            className="w-full max-w-[220px] px-3 py-2 rounded-lg bg-[#16221a] border border-white/10 text-sm focus:border-[#5fc096] outline-none text-center"
                        />
                        <button type="submit" className="px-5 py-2 rounded-lg font-bold text-sm bg-[#335a47] hover:bg-[#177a58] hover:brightness-110 transition-all">
                            Connect
                        </button>
                        <p className="text-[10px] text-[#6f7f76]">Joining {target}</p>
                    </form>
                )}
                {status !== 'idle' && messages.map((m, i) => (
                    <div key={i} className={`leading-relaxed break-words ${m.isSystem ? 'text-[#93a79b] text-xs' : ''}`}>
                        {!m.isSystem && m.nick && (
                            <span className={`font-bold mr-1.5 ${m.isMe ? 'text-[#7fe0b0]' : 'text-[#e6d9bf]'}`}>&lt;{m.nick}&gt;</span>
                        )}
                        {!m.isSystem && !m.nick && (
                            <span className={`font-bold mr-1.5 ${m.isMe ? 'text-[#7fe0b0]' : 'text-[#c3d0c9]'}`}>{m.isMe ? `* ${localNick} ` : ''}</span>
                        )}
                        {m.text}
                    </div>
                ))}
                {status === 'connecting' && <p className="text-xs text-[#93a79b] animate-pulse">Connecting...</p>}
                <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-[#0d1511]">
                {status === 'idle' ? (
                    <p className="text-xs text-[#93a79b]">Connect to start chatting</p>
                ) : (
                    <form onSubmit={send} className="flex gap-2">
                        <span className="px-2.5 py-2 bg-[#16221a] border border-white/10 rounded-lg text-xs font-bold flex items-center truncate max-w-[90px]">{localNick}</span>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={`Message ${target}...`}
                            className="flex-grow px-3 py-2 rounded-lg bg-[#16221a] border border-white/10 text-sm focus:border-[#5fc096] outline-none"
                        />
                        <button className="px-3.5 rounded-lg bg-[#335a47] hover:bg-[#177a58] text-white hover:brightness-110 transition-all">
                            <i className="fa-solid fa-paper-plane text-xs"></i>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}