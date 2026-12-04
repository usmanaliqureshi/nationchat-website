'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Client-side redirect - `redirect()` in a server component is unreliable
// under `output: 'export'` (static hosting has nothing to serve a 3xx from).
export default function WebchatGeneratorAliasPage() {
    const router = useRouter();
    useEffect(() => { router.replace('/generator/'); }, [router]);
    return (
        <main className="min-h-screen flex items-center justify-center bg-[var(--bg-main)]">
            <a href="/generator/" className="text-sm text-[var(--text-secondary)] underline">Redirecting to the Webchat Generator…</a>
        </main>
    );
}
