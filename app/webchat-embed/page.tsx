'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ChatWidget from '../components/ChatWidget';

export default function WebchatEmbedPage() {
    return (
        <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-[#0d1511]">
                <p className="text-[#93a79b] text-sm animate-pulse">Loading widget...</p>
            </div>
        }>
            <EmbedContent />
        </Suspense>
    );
}

function EmbedContent() {
    const params = useSearchParams();
    const [ready, setReady] = useState(false);
    // Picked once: computing it in render gave a new random guest nick on every re-render.
    const [fallbackNick] = useState(() => 'Guest' + Math.floor(Math.random() * 1000));
    const nick = params.get('nick') || fallbackNick;
    const channel = (params.get('channel') || 'NationCHAT').replace(/^#/, '');
    const server = params.get('server') || undefined;
    const title = params.get('title') || 'NationCHAT';

    useEffect(() => setReady(true), []);

    if (!ready) return null;

    return (
        <div className="h-screen w-full flex items-center justify-center bg-[#0d1511] p-3">
            <ChatWidget nick={nick} channel={channel} server={server} title={title} className="w-full max-w-md" />
        </div>
    );
}