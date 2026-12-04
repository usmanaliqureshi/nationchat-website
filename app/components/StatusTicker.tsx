'use client';

import { useState, useEffect } from 'react';

export default function StatusTicker() {
    const [active, setActive] = useState(0);

    const messages = [
        { nick: 'Sayana', text: 'Welcome to #nationchat! Enjoy your stay 🎉', color: 'text-neon-pink' },
        { nick: 'BOSS', text: 'Network stable. IPv6 rollouts live across all nodes.', color: 'text-neon-purple' },
        { nick: 'Oaric', text: 'Join #help if you need anything - we are friendly 🙂', color: 'text-neon-cyan' },
        { nick: 'atomic', text: 'The place where fun begins. Been here since 2014!', color: 'text-green-500' },
        { nick: 'blacklist3d', text: 'Reminder: register your nick with /msg X hello', color: 'text-yellow-500' },
    ];

    useEffect(() => {
        const id = setInterval(() => setActive(a => (a + 1) % messages.length), 4200);
        return () => clearInterval(id);
    }, [messages.length]);

    return (
        <div className="h-8 overflow-hidden text-sm">
            <div
                className="transition-transform duration-500 ease-out"
                style={{ transform: `translateY(-${active * 2}rem)` }}
            >
                {messages.map((m, i) => (
                    <div key={i} className="h-8 flex items-center justify-center gap-2 whitespace-nowrap">
                        <span className={`font-bold ${m.color}`}>&lt;{m.nick}&gt;</span>
                        <span className="text-[var(--text-secondary)] max-w-md truncate">{m.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}