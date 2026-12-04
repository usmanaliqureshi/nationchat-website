const { PHASE_PRODUCTION_BUILD } = require('next/constants');

// This is a static export: NEXT_PUBLIC_* values are compiled into the JS.
// A production build without a real gateway URL used to ship
// "http://localhost:3001" to every visitor, so refuse it here instead.
// Note that .env.local is loaded for production builds too; pass the real
// value on the command line or in .env.production.local.
function assertGatewayUrl() {
    const url = process.env.NEXT_PUBLIC_GATEWAY_URL || '';
    if (process.env.ALLOW_INSECURE_GATEWAY === '1') return;
    let parsed = null;
    try { parsed = new URL(url); } catch { /* invalid */ }
    const bad = !parsed
        || parsed.protocol !== 'https:'
        || ['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(parsed.hostname);
    if (bad) {
        throw new Error(
            `NEXT_PUBLIC_GATEWAY_URL must be a public https:// URL for production builds (got "${url || 'unset'}"). ` +
            'Example: NEXT_PUBLIC_GATEWAY_URL=https://gateway.nationchat.org npm run build. ' +
            'Set ALLOW_INSECURE_GATEWAY=1 only for a local test build.'
        );
    }
}

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => {
    // `next lint` also loads the config in the build phase; only guard real builds.
    if (phase === PHASE_PRODUCTION_BUILD && process.argv.includes('build')) assertGatewayUrl();
    return {
        output: 'export',
        trailingSlash: true,
        images: {
            unoptimized: true,
        },
    };
};
