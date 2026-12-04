'use client';

import { useEffect, useRef } from 'react';

// Cloudflare Turnstile (free, privacy-friendly bot check). The widget only
// renders when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set at build time; the
// matching secret lives in public/api/config.php as turnstile_secret.
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileApi {
    render: (el: HTMLElement, options: Record<string, unknown>) => string;
    remove: (widgetId: string) => void;
}

declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}

interface Props {
    /** Called with a fresh token, or '' when the token expires or fails. */
    onToken: (token: string) => void;
    /** Change this value to get a new widget (tokens are single-use). */
    resetKey?: number;
}

export default function Turnstile({ onToken, resetKey = 0 }: Props) {
    const boxRef = useRef<HTMLDivElement>(null);
    const onTokenRef = useRef(onToken);

    useEffect(() => {
        onTokenRef.current = onToken;
    }, [onToken]);

    useEffect(() => {
        const box = boxRef.current;
        if (!TURNSTILE_SITE_KEY || !box) return;

        let widgetId: string | undefined;
        let cancelled = false;

        const render = () => {
            if (cancelled || !window.turnstile) return;
            widgetId = window.turnstile.render(box, {
                sitekey: TURNSTILE_SITE_KEY,
                theme: 'light',
                callback: (token: string) => onTokenRef.current(token),
                'expired-callback': () => onTokenRef.current(''),
                'error-callback': () => onTokenRef.current(''),
            });
        };

        let script: HTMLScriptElement | null = null;
        if (window.turnstile) {
            render();
        } else {
            script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
            if (!script) {
                script = document.createElement('script');
                script.src = SCRIPT_SRC;
                script.async = true;
                document.head.appendChild(script);
            }
            script.addEventListener('load', render);
        }

        return () => {
            cancelled = true;
            script?.removeEventListener('load', render);
            if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
        };
    }, [resetKey]);

    if (!TURNSTILE_SITE_KEY) return null;
    return <div ref={boxRef} className="min-h-[65px]" />;
}
