// Single source for the webchat gateway address.
//
// This is a static export, so NEXT_PUBLIC_GATEWAY_URL is baked into the JS at
// build time. next.config.js refuses a production build without a valid
// https:// value; the localhost fallback therefore only ever applies in dev.
export const GATEWAY_URL = (process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:3001').replace(/\/+$/, '');
