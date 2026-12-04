/**
 * PM2 ecosystem file — production run mode for the NationCHAT gateway.
 *
 * Usage:
 *   pm2 start backend/ecosystem.config.cjs
 *   pm2 save
 *   pm2 startup   (then follow the printed command to persist across reboots)
 *
 * Tweak env vars here (or via `pm2 env 0 IRC_SERVER=...`).
 */
module.exports = {
    apps: [
        {
            name: 'nationchat-gateway',
            script: './server.js',
            cwd: __dirname,
            instances: 1, // one is right for IRC bridging; see docs for scale-out
            exec_mode: 'fork',
            autorestart: true,
            max_memory_restart: '1G', // auto-restart if the gateway leaks past 1GB
            restart_delay: 3000,      // cool-off before automatic restart
            kill_timeout: 6000,
            wait_ready: false,
            time: true,               // timestamped pm2 logs
            // Kept next to the app, not in world-readable /tmp. Rotate with
            // `pm2 install pm2-logrotate`.
            out_file: './logs/pm2-out.log',
            error_file: './logs/pm2-err.log',
            merge_logs: true,
            env: {
                NODE_ENV: 'production',
                GATEWAY_PORT: '3001',
                // Only these sites may open webchat sessions (no trailing slash).
                // The /webchat-embed iframe is served from nationchat.org too.
                CORS_ORIGIN: 'https://nationchat.org,https://www.nationchat.org',
                // nginx sits in front: take the client IP from X-Forwarded-For.
                // Must be true behind a proxy, or every user shares one IP slot.
                TRUST_PROXY: 'true',
                MAX_CONN_PER_IP: '5',
                MAX_TOTAL_CONN: '500',
                // Set to the password of the WEBIRC block on the IRC server to
                // pass real user IPs through. Keep it out of git: prefer
                // `WEBIRC_PASSWORD=... pm2 start ecosystem.config.cjs --update-env`.
                // WEBIRC_PASSWORD: '',
                IRC_SERVER: 'irc.nationchat.org',
                IRC_PORT: '6667',
                IRC_USE_SSL: 'false',
                IRC_REGISTRATION_TIMEOUT_MS: '20000',
                IRC_MAX_RETRIES: '5',
                IRC_RETRY_BASE_MS: '2000',
                IRC_RETRY_MAX_MS: '30000',
                IRC_MAX_RAPID_DROPS: '3',
            },
        },
    ],
};