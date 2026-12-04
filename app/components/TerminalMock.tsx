import { UserGlyph, GearGlyph, MenuGlyph, SendGlyph } from './icons';

/**
 * Dark IRC "chat window" mock-up used in the hero and the ZNC section.
 * Every metric here (46px header, 21px line pitch, 14px mono) is taken
 * straight from the redesign mock-up so the panel reads pixel-identical.
 */
const messages = [
    { time: '14:32', nick: 'Sayana:', color: '#3ecf8e', text: 'Welcome to #nationchat! Enjoy your stay.' },
    { time: '14:33', nick: 'BOSS:', color: '#38a9f0', text: 'IPv6 is live across all nodes.' },
    { time: '14:34', nick: 'Oaric:', color: '#f5c542', text: 'Need a hand? Join #help.' },
];

export default function TerminalMock({ className = '' }: { className?: string }) {
    return (
        <div
            className={`font-mono rounded-[14px] bg-[var(--term-bg)] border border-[#242c31] shadow-[0_36px_70px_-32px_rgba(12,20,16,0.5)] overflow-hidden flex flex-col ${className}`}
        >
            {/* Title bar */}
            <div className="h-[46px] px-[22px] flex items-center bg-[var(--term-panel)] border-b border-[#252c31] shrink-0">
                <span className="w-[11px] h-[11px] rounded-full bg-[#45c980] shrink-0" />
                <span className="ml-[13px] text-[15px] font-bold text-[#e9edf0] whitespace-nowrap">#nationchat</span>
                <span className="ml-[11px] text-[15px] text-[#5c666c]">/</span>
                <span className="ml-[12px] hidden sm:inline text-[11.5px] tracking-[0.18em] text-[#79848b] whitespace-nowrap">
                    LIVE NETWORK
                </span>
                <span className="ml-auto flex items-center gap-[21px] text-[#8a949a] shrink-0">
                    <UserGlyph className="w-[21px] h-[21px]" strokeWidth={2} />
                    <GearGlyph className="w-[21px] h-[21px]" strokeWidth={2} />
                    <MenuGlyph className="w-[21px] h-[21px]" strokeWidth={2} />
                </span>
            </div>

            {/* Transcript */}
            <div className="flex-1 px-[22px] pt-[24px] pb-[16px] text-[14px] leading-[21px] space-y-[17px]">
                {messages.map((m) => (
                    <div key={m.time} className="grid grid-cols-[59px_77px_1fr] max-sm:grid-cols-[52px_70px_1fr]">
                        <span className="text-[#8b959a]">{m.time}</span>
                        <span className="font-semibold" style={{ color: m.color }}>
                            {m.nick}
                        </span>
                        <span className="text-[#d2d7da]">{m.text}</span>
                    </div>
                ))}
            </div>

            {/* Compose */}
            <div className="px-[21px] pt-[10px] pb-[11px] border-t border-[#2a3337] shrink-0">
                <div className="h-[40px] rounded-[9px] border border-[#2a3236] px-[18px] flex items-center gap-3">
                    <span className="text-[14px] text-[#76818a] truncate">Message #nationchat...</span>
                    <SendGlyph className="ml-auto -mr-[9px] w-[17px] h-[17px] text-[#b9c2c7] shrink-0" />
                </div>
            </div>

            {/* Status bar */}
            <div className="h-[42px] px-[22px] border-t border-[#343c41] flex items-center justify-between text-[12.5px] shrink-0">
                <span className="flex items-center whitespace-nowrap">
                    <span className="w-[9px] h-[9px] rounded-full bg-[#45c980]" />
                    <span className="ml-[10px] text-[#c3cbd0]">Connected</span>
                    <span className="mx-[12px] text-[#5c666c]">·</span>
                    <span className="text-[#99a3a8]">New York</span>
                </span>
                <span className="text-[#99a3a8] hidden sm:inline">#nationchat</span>
            </div>
        </div>
    );
}
