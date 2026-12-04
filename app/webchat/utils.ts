// Client-safe helpers for the premium webchat UI.

// Mirrors validateNick() in backend/server.js. Checking in the browser gives
// the user an instant, specific reason instead of a round trip to the gateway.
const NICK_RE = /^[A-Za-z\[\]\\`_^{|}][A-Za-z0-9\[\]\\`_^{|}-]*$/;

export function nickProblem(nick: string): string | null {
    const n = (nick || '').trim();
    if (!n) return 'Please pick a nickname.';
    if (n.length > 30) return 'Nicknames can be at most 30 characters.';
    if (/\s/.test(n)) return 'Nicknames cannot contain spaces.';
    if (/^[0-9-]/.test(n)) return 'Nicknames cannot start with a digit or a dash.';
    if (!NICK_RE.test(n)) return 'Nicknames can only use letters, digits and [ ] \\ ` _ ^ { | } -';
    return null;
}

export const stripMircColors = (text: string): string => {
    if (!text) return '';
    return text
        .replace(/\x03\d{0,2}(,\d{0,2})?/g, '')  // color codes
        .replace(/[\x02\x1F\x1D\x11\x16\x0F\uFFFD]/g, '');
};

export interface IrcSegment {
    text: string;
    bold?: boolean;
    underline?: boolean;
    italic?: boolean;
    // mIRC color indexes (0-15). Resolved to a theme-appropriate CSS color
    // by the component so colors stay readable on light backgrounds.
    colorIdx?: number;
    bgIdx?: number;
}

// The classic 16 IRC colors. Used for backgrounds in both themes, and for
// foreground text on dark backgrounds.
export const IRC_PALETTE_DARK = [
    '#ffffff', '#000000', '#5858ff', '#00c400',
    '#ff2b2b', '#ff7600', '#ff00ff', '#fc7f00',
    '#ffff00', '#00fc00', '#009393', '#00ffff',
    '#0080ff', '#ff80ff', '#9191ff', '#d2d2d2',
];

// Foreground variants tuned for light backgrounds - bright colors get
// darkened/desaturated so text stays legible (classic light-client trick).
export const IRC_PALETTE_LIGHT = [
    '#26282c', '#000000', '#1a56db', '#177245',
    '#c2262d', '#8a3324', '#7c3aed', '#c2410c',
    '#8a6d1b', '#3f9a12', '#087f8c', '#0e7490',
    '#1d4ed8', '#db2777', '#4b5563', '#6b7280',
];

export function parseIrcSegments(text: string): IrcSegment[] {
    if (!text) return [];

    const segments: IrcSegment[] = [];
    let cur: IrcSegment = { text: '' };
    let i = 0;

    const flush = () => {
        if (cur.text) {
            segments.push({ ...cur });
            cur = { text: '' };
        }
    };

    while (i < text.length) {
        const ch = text[i];
        if (ch === '\x02') { flush(); cur.bold = !cur.bold; i++; continue; }
        if (ch === '\x1F') { flush(); cur.underline = !cur.underline; i++; continue; }
        if (ch === '\x1D') { flush(); cur.italic = !cur.italic; i++; continue; }
        if (ch === '\x11') { flush(); cur.bold = false; cur.underline = false; i++; continue; }
        if (ch === '\x16') { flush(); i++; continue; } // reverse video: strip (no CSS equivalent rendered)
        if (ch === '\x0F') { flush(); cur = { text: '' }; i++; continue; } // reset
        if (ch === '\x03') {
            flush();
            i++;
            let color = '';
            let bg = '';
            // foreground 1-2 digits
            while (i < text.length && /[0-9]/.test(text[i]) && color.length < 2) { color += text[i]; i++; }
            if (text[i] === ',' && text[i + 1] && /[0-9]/.test(text[i + 1])) {
                i++;
                while (i < text.length && /[0-9]/.test(text[i]) && bg.length < 2) { bg += text[i]; i++; }
            }
            if (color !== '') {
                cur.colorIdx = parseInt(color, 10) % 16;
                // A bare \x03 (no digits) RESETS formatting per the mIRC spec;
                // previously the last color stuck forever. Setting only a
                // foreground also clears any previous background.
                if (bg !== '') {
                    cur.bgIdx = parseInt(bg, 10) % 16;
                } else {
                    delete cur.bgIdx;
                }
            } else {
                delete cur.colorIdx;
                delete cur.bgIdx;
            }
            continue;
        }
        // literal backslash? append normally
        cur.text += ch;
        i++;
    }
    flush();
    return segments;
}

// Split an already color-stripped string into { text, url, image, youtube } spans.
export interface LinkSpan {
    text: string;
    url: string;
    isImage: boolean;
    isYoutube?: boolean;
    youtubeId?: string;
}

const IMG_RE = /\.(png|jpe?g|gif|webp|bmp|svg|avif)(\?.*)?$/i;
const URL_RE = /(https?:\/\/[^\s<>"']+)/gi;

export function getYouTubeId(url: string): string | null {
    try {
        const u = new URL(url);
        if (u.hostname === 'youtu.be' || u.hostname === 'www.youtu.be') {
            const id = u.pathname.slice(1).split('/')[0]?.split('?')[0];
            return id && id.length >= 6 ? id : null;
        }
        if (u.hostname.includes('youtube.com')) {
            if (u.pathname.startsWith('/shorts/')) {
                const id = u.pathname.split('/')[2]?.split('?')[0];
                return id && id.length >= 6 ? id : null;
            }
            const id = u.searchParams.get('v');
            return id && id.length >= 6 ? id : null;
        }
    } catch {
        return null;
    }
    return null;
}

export function extractLinks(text: string): (string | LinkSpan)[] {
    const parts: (string | LinkSpan)[] = [];
    const tokens = text.split(URL_RE);
    for (const tok of tokens) {
        if (!tok) continue;
        if (/^https?:\/\//i.test(tok)) {
            const url = tok.replace(/[),.;:"']+$/, '');
            const ytId = getYouTubeId(url);
            const isImage = IMG_RE.test(url) || url.includes('i.imgur.com') || url.includes('media.giphy.com');
            parts.push({
                text: url,
                url,
                isImage: !ytId && isImage,
                isYoutube: !!ytId,
                youtubeId: ytId || undefined,
            });
        } else {
            parts.push(tok);
        }
    }
    return parts.length ? parts : [text];
}

// Sound engine - a soft two-tone chime, no audio assets needed.
let audioCtx: AudioContext | null = null;

export function playPing() {
    try {
        if (typeof window === 'undefined') return;
        // Sound is opt-in: the WebchatClient toggle persists '1'/'0'. The old
        // check compared against 'off' (a value nothing ever wrote), so the
        // chime played even with the toggle switched off.
        if (localStorage.getItem('nationchat-sound') !== '1') return;

        audioCtx = audioCtx || new (window.AudioContext || (window as (Window & { webkitAudioContext?: typeof AudioContext })).webkitAudioContext)();
        if (audioCtx.state === 'suspended') void audioCtx.resume();

        const now = audioCtx.currentTime;
        [880, 1174.66].forEach((freq, idx) => {
            const osc = audioCtx!.createOscillator();
            const gain = audioCtx!.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const start = now + idx * 0.12;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);
            osc.connect(gain);
            gain.connect(audioCtx!.destination);
            osc.start(start);
            osc.stop(start + 0.3);
        });
    } catch {
        // audio unavailable - ignore
    }
}

export function requestNotificationPermission() {
    try {
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
            void Notification.requestPermission();
        }
    } catch {
        // unsupported
    }
}

export function notify(title: string, body: string) {
    try {
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body, icon: '/icon-192.png' });
        }
    } catch {
        // unsupported
    }
}

export function nameMentioned(text: string, nick: string): boolean {
    if (!text || !nick) return false;
    return new RegExp(`(^|[^A-Za-z0-9_-])${nick.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z0-9_-]|$)`, 'i').test(text);
}