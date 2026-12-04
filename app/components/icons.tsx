/**
 * Thin outline icon set used across the editorial redesign.
 * All icons share a 24x24 viewBox, 1.5px stroke and rounded joins so they
 * read exactly like the mock-up's feature column icons.
 */
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number };

function Base({ strokeWidth = 1.5, children, ...props }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            {children}
        </svg>
    );
}

export function GlobeIcon(props: IconProps) {
    return (
        <Base {...props}>
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        </Base>
    );
}

export function ShieldIcon(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </Base>
    );
}

export function LayersIcon(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        </Base>
    );
}

export function LaptopIcon(props: IconProps) {
    return (
        <Base {...props}>
            <rect x="4.6" y="4" width="14.8" height="11.4" rx="1.3" />
            <rect x="1.8" y="17.6" width="20.4" height="3.6" rx="1.8" />
            <path d="M9.7 17.6h4.6" />
        </Base>
    );
}

export function ServerIcon(props: IconProps) {
    return (
        <Base {...props}>
            <rect x="2.6" y="3.2" width="18.8" height="7.4" rx="2.1" />
            <rect x="2.6" y="13.4" width="18.8" height="7.4" rx="2.1" />
            <circle cx="6.9" cy="6.9" r="0.85" fill="currentColor" stroke="none" />
            <circle cx="9.9" cy="6.9" r="0.85" fill="currentColor" stroke="none" />
            <circle cx="6.9" cy="17.1" r="0.85" fill="currentColor" stroke="none" />
            <circle cx="9.9" cy="17.1" r="0.85" fill="currentColor" stroke="none" />
        </Base>
    );
}

export function UserRoundIcon(props: IconProps) {
    return (
        <Base {...props}>
            <circle cx="12" cy="7.1" r="4.1" />
            <path d="M4.9 21a7.1 7.1 0 0 1 14.2 0" />
            <path d="M3.2 21h17.6" />
        </Base>
    );
}

export function SmartphoneIcon(props: IconProps) {
    return (
        <Base {...props}>
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M12 18h.01" />
        </Base>
    );
}

export function HistoryIcon(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
        </Base>
    );
}

export function LockIcon(props: IconProps) {
    return (
        <Base {...props}>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </Base>
    );
}

export function ChatBubbleIcon(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </Base>
    );
}

/* ---------- Terminal chrome icons (small UI glyphs) ---------- */

export function UserGlyph(props: IconProps) {
    return (
        <Base {...props}>
            <circle cx="12" cy="7.6" r="3.6" />
            <path d="M5.4 20.4a6.6 6.6 0 0 1 13.2 0" />
        </Base>
    );
}

export function GearGlyph(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2" />
            <circle cx="12" cy="12" r="3" />
        </Base>
    );
}

export function MenuGlyph(props: IconProps) {
    return (
        <Base {...props}>
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
        </Base>
    );
}

export function SendGlyph(props: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="none"
            aria-hidden="true"
            {...props}
        >
            <path d="M2.4 2.9a.65.65 0 0 0-.9.78l2.5 7.06c.06.18.21.32.4.36l7.9 1.65c.32.07.32.53 0 .6l-7.9 1.65a.65.65 0 0 0-.4.36L1.5 22.42a.65.65 0 0 0 .9.78l19.1-9.06a.66.66 0 0 0 0-1.18z" />
        </svg>
    );
}
