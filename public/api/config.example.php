<?php
/**
 * NationCHAT Form Mailer Configuration Template
 * Copy this file to config.php and enter your SMTP credentials.
 */

defined('NC_MAILER') or die('Direct access forbidden.');

return [
    // Outgoing SMTP server settings
    'smtp_host'   => 'mail.nationchat.org',
    'smtp_port'   => 465,                     // 465 (SSL) or 587 (STARTTLS)
    'smtp_secure' => 'ssl',                   // 'ssl' or 'tls'
    'smtp_user'   => 'help@nationchat.org',
    'smtp_pass'   => 'YOUR_SMTP_PASSWORD_HERE',

    // Sender identity (must match or be permitted by SMTP user)
    'from_email'  => 'help@nationchat.org',
    'from_name'   => 'NationCHAT Forms',

    // Where form submissions should be delivered
    'to_emails'   => [
        'admin@example.org',
    ],

    // Rate limiting: max submissions per IP in the given window
    'rate_limit_max'    => 6,
    'rate_limit_window' => 300, // 5 minutes in seconds

    // Automation API Gateway (CService & ZNC Provisioning)
    'gateway_url'       => 'https://gateway.nationchat.org',
    'automation_secret' => 'YOUR_AUTOMATION_SECRET_HERE',

    // Cloudflare Turnstile secret key for the BNC request form. Leave empty to
    // turn the check off. The site key goes in NEXT_PUBLIC_TURNSTILE_SITE_KEY.
    'turnstile_secret'  => '',
];
