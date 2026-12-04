<?php
/**
 * NationCHAT Secure Form Submission & Automation Handler
 * Transmits website form submissions directly via authentic SSL SMTP.
 * Automates X Account (CService GNUWorld) & BNC (ZNC + vanity host) provisioning.
 * Stylized specifically for a clean, modern Light Mode email experience.
 */

// ------------------------------------------------------------- 1. Headers & CORS --

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$allowed_origins = [
    'https://nationchat.org',
    'https://www.nationchat.org',
    'http://localhost:3000',
    'http://localhost:3001',
];

if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
} else if (empty($origin)) {
    header("Access-Control-Allow-Origin: *");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit;
}

// ------------------------------------------------------------- 2. Load Config --

define('NC_MAILER', true);
$config_file = __DIR__ . '/config.php';

if (!file_exists($config_file)) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server configuration missing. Please notify administration.',
    ]);
    exit;
}

$config = require $config_file;

// ------------------------------------------------------------- 3. Rate Limiting --

$ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$limit_max = isset($config['rate_limit_max']) ? (int)$config['rate_limit_max'] : 10;
$limit_window = isset($config['rate_limit_window']) ? (int)$config['rate_limit_window'] : 300;

$tmp_dir = sys_get_temp_dir() . '/nc_mail_throttle';
if (!is_dir($tmp_dir)) {
    @mkdir($tmp_dir, 0700, true);
}

$throttle_file = $tmp_dir . '/' . md5($ip) . '.json';
$now = time();
$throttle_data = ['count' => 0, 'first_time' => $now];

if (file_exists($throttle_file)) {
    $raw = @file_get_contents($throttle_file);
    $saved = $raw ? json_decode($raw, true) : null;
    if (is_array($saved) && isset($saved['count'], $saved['first_time'])) {
        if ($now - $saved['first_time'] < $limit_window) {
            $throttle_data = $saved;
        }
    }
}

if ($throttle_data['count'] >= $limit_max) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'message' => 'Too many requests. Please wait a few moments before trying again.',
    ]);
    exit;
}

$throttle_data['count']++;
@file_put_contents($throttle_file, json_encode($throttle_data));

// ------------------------------------------------------------- 4. Parse Input --

$raw_input = file_get_contents('php://input');
$data = json_decode($raw_input, true);

if (!is_array($data) || empty($data)) {
    $data = $_POST;
}

if (empty($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Empty request body received.']);
    exit;
}

// Honeypot trap for bots
if (!empty($data['_honey']) || !empty($data['_gotcha']) || !empty($data['honeypot'])) {
    echo json_encode(['success' => true, 'message' => 'Thank you for your message.']);
    exit;
}

// Subject sanitization
$subject = trim($data['_subject'] ?? $data['subject'] ?? 'NationCHAT Form Submission');
$subject = preg_replace('/[\r\n]+/', ' ', $subject);
if (mb_strlen($subject) > 120) {
    $subject = mb_substr($subject, 0, 120);
}

// Page Reference Metadata
$page_url = trim($data['_page_url'] ?? $_SERVER['HTTP_REFERER'] ?? 'https://nationchat.org');
$page_path = trim($data['_page_path'] ?? '');
if (empty($page_path) && !empty($page_url)) {
    $parsed_p = @parse_url($page_url);
    $page_path = $parsed_p['path'] ?? '/';
}
$page_title = trim($data['_page_title'] ?? '');
$referrer = trim($data['_referrer'] ?? '');

// Reply-To extraction
$reply_to = '';
$email_candidates = ['Email', 'email', 'From', 'from', 'user_email', 'contact_email', 'Nick/Email'];
foreach ($email_candidates as $cand) {
    if (!empty($data[$cand])) {
        $val = trim((string)$data[$cand]);
        if (filter_var($val, FILTER_VALIDATE_EMAIL)) {
            $reply_to = $val;
            break;
        }
    }
}

// Filter and sanitize payload fields
$clean_fields = [];
foreach ($data as $key => $val) {
    if (strpos($key, '_') === 0) continue;
    if (in_array(strtolower($key), ['honeypot', 'captcha'], true)) continue;
    if (is_array($val)) {
        $clean_fields[$key] = implode(', ', array_map('strval', $val));
    } elseif (is_scalar($val)) {
        $clean_fields[$key] = trim((string)$val);
    }
}

// ------------------------------------------------------------- 5. SMTP Helper Functions --

function nc_smtp_read($fp) {
    $data = '';
    $code = 0;
    while (($line = fgets($fp, 1024)) !== false) {
        $data .= $line;
        if (preg_match('/^([0-9]{3})([ -])(.*)$/', $line, $m)) {
            $code = (int)$m[1];
            if ($m[2] === ' ') {
                break;
            }
        }
    }
    return [$code, $data];
}

function nc_smtp_cmd($fp, $cmd, $expected_code) {
    if (!empty($cmd)) {
        fwrite($fp, $cmd . "\r\n");
    }
    [$code, $resp] = nc_smtp_read($fp);
    if ($code !== $expected_code) {
        throw new Exception("SMTP Error for '{$cmd}': expected {$expected_code}, got {$code} ({$resp})");
    }
    return $resp;
}

function nc_send_email($config, $to_emails, $subject, $text_body, $html_body, $reply_to = '', $from_override_name = '') {
    $host = $config['smtp_host'] ?? 'mail.nationchat.org';
    $port = (int)($config['smtp_port'] ?? 465);
    $user = $config['smtp_user'] ?? '';
    $pass = $config['smtp_pass'] ?? '';
    $from_email = $config['from_email'] ?? $user;
    $from_name = $from_override_name ?: ($config['from_name'] ?? 'NationCHAT Forms');
    $to_list = (array)$to_emails;

    $ssl_ctx = stream_context_create([
        'ssl' => [
            'verify_peer'      => true,
            'verify_peer_name' => true,
            'allow_self_signed'=> false,
        ]
    ]);

    $remote_target = ($port === 465) ? "ssl://{$host}:{$port}" : "tcp://{$host}:{$port}";
    $fp = stream_socket_client($remote_target, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ssl_ctx);

    if (!$fp) {
        throw new Exception("Connection to SMTP server failed: {$errno} {$errstr}");
    }

    stream_set_timeout($fp, 15);

    [$code, $resp] = nc_smtp_read($fp);
    if ($code !== 220) {
        throw new Exception("SMTP banner rejected: {$code} ({$resp})");
    }

    nc_smtp_cmd($fp, "EHLO nationchat.org", 250);

    if ($port === 587) {
        nc_smtp_cmd($fp, "STARTTLS", 220);
        stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        nc_smtp_cmd($fp, "EHLO nationchat.org", 250);
    }

    nc_smtp_cmd($fp, "AUTH LOGIN", 334);
    nc_smtp_cmd($fp, base64_encode($user), 334);
    nc_smtp_cmd($fp, base64_encode($pass), 235);

    nc_smtp_cmd($fp, "MAIL FROM:<{$from_email}>", 250);

    foreach ($to_list as $rcpt) {
        $rcpt = trim($rcpt);
        if (!empty($rcpt)) {
            nc_smtp_cmd($fp, "RCPT TO:<{$rcpt}>", 250);
        }
    }

    nc_smtp_cmd($fp, "DATA", 354);

    $boundary = "----=_Part_" . md5(uniqid(microtime(), true));
    $encoded_subject = "=?UTF-8?B?" . base64_encode($subject) . "?=";
    $encoded_from_name = "=?UTF-8?B?" . base64_encode($from_name) . "?=";

    $headers = [
        "Date: " . date('r'),
        "From: {$encoded_from_name} <{$from_email}>",
        "To: " . implode(', ', $to_list),
        "Subject: {$encoded_subject}",
        "MIME-Version: 1.0",
        "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
        "X-Mailer: NationCHAT Mailer",
    ];

    if (!empty($reply_to)) {
        $headers[] = "Reply-To: <{$reply_to}>";
    }

    $mime_content = implode("\r\n", $headers) . "\r\n\r\n";

    $mime_content .= "--{$boundary}\r\n";
    $mime_content .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $mime_content .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $mime_content .= chunk_split(base64_encode($text_body)) . "\r\n";

    $mime_content .= "--{$boundary}\r\n";
    $mime_content .= "Content-Type: text/html; charset=UTF-8\r\n";
    $mime_content .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $mime_content .= chunk_split(base64_encode($html_body)) . "\r\n";

    $mime_content .= "--{$boundary}--\r\n";

    $lines = explode("\r\n", $mime_content);
    foreach ($lines as $line) {
        if (isset($line[0]) && $line[0] === '.') {
            $line = '.' . $line;
        }
        fwrite($fp, $line . "\r\n");
    }

    nc_smtp_cmd($fp, ".", 250);
    nc_smtp_cmd($fp, "QUIT", 221);
    fclose($fp);
}

// ------------------------------------------------------------- 6. Gateway Automation Client --

function nc_call_gateway($endpoint, $payload, $config) {
    $url = rtrim($config['gateway_url'] ?? 'https://gateway.nationchat.org', '/') . $endpoint;
    $secret = $config['automation_secret'] ?? '';
    $json_data = json_encode($payload);

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "POST");
        curl_setopt($ch, CURLOPT_POSTFIELDS, $json_data);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 18);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'Content-Length: ' . strlen($json_data),
            'X-Automation-Secret: ' . $secret,
            'Accept: application/json',
        ]);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 2);
        $result = curl_exec($ch);
        $http_code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err = curl_error($ch);
        curl_close($ch);

        if ($err) {
            throw new Exception("Gateway connection error: " . $err);
        }
        $decoded = json_decode($result, true);
        return [$http_code, $decoded];
    } else {
        $opts = [
            'http' => [
                'method'  => 'POST',
                'header'  => "Content-Type: application/json\r\n" .
                             "X-Automation-Secret: {$secret}\r\n" .
                             "Accept: application/json\r\n",
                'content' => $json_data,
                'timeout' => 18,
                'ignore_errors' => true,
            ],
            'ssl' => [
                'verify_peer' => true,
                'verify_peer_name' => true,
            ]
        ];
        $context = stream_context_create($opts);
        $result = @file_get_contents($url, false, $context);
        $resp_headers = function_exists('http_get_last_response_headers') ? http_get_last_response_headers() : ($GLOBALS['http_response_header'] ?? []);
        if (!empty($resp_headers) && is_array($resp_headers)) {
            if (preg_match('#HTTP/\S+\s+(\d+)#', $resp_headers[0], $m)) {
                $http_code = (int)$m[1];
            }
        }
        $decoded = json_decode($result, true);
        return [$http_code, $decoded];
    }
}

/**
 * Check a Cloudflare Turnstile token. Returns true when the token is valid.
 */
function nc_verify_turnstile($secret, $token, $ip) {
    if ($secret === '' || $token === '') {
        return false;
    }
    $post = http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]);
    $url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 10);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 2);
        $result = curl_exec($ch);
        curl_close($ch);
    } else {
        $context = stream_context_create([
            'http' => [
                'method'  => 'POST',
                'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
                'content' => $post,
                'timeout' => 10,
            ],
        ]);
        $result = @file_get_contents($url, false, $context);
    }
    $decoded = is_string($result) ? json_decode($result, true) : null;
    return is_array($decoded) && !empty($decoded['success']);
}

// ------------------------------------------------------------- 7. Automated Email Builders --

function nc_build_x_account_emails($username, $password, $email) {
    $safe_user = htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    $safe_pass = htmlspecialchars($password, ENT_QUOTES, 'UTF-8');
    $safe_email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

    $text = "NationCHAT Network - Your X Account Details\n";
    $text .= "====================================================\n\n";
    $text .= "Hello {$username},\n\n";
    $text .= "Your NationCHAT X Account has been created and is active on GNUWorld CService.\n\n";
    $text .= "ACCOUNT CREDENTIALS:\n";
    $text .= "----------------------------------------------------\n";
    $text .= "Nickname:         {$username}\n";
    $text .= "Password:         {$password}\n";
    $text .= "Registered Email: {$email}\n\n";
    $text .= "HOW TO LOG IN ON IRC:\n";
    $text .= "----------------------------------------------------\n";
    $text .= "/login {$username} {$password}\n";
    $text .= "  (or: /msg x@channels.nationchat.org login {$username} {$password})\n\n";
    $text .= "TIPS:\n";
    $text .= "- You can add '/login {$username} {$password}' to your IRC client's perform list.\n";
    $text .= "- Type '/msg X showcommands' on IRC to view available service commands.\n";
    $text .= "- Network Servers: irc.nationchat.org (Port 6667 / SSL 6697)\n";
    $text .= "- WebChat: https://nationchat.org/webchat\n\n";
    $text .= "If you have questions, join #NationCHAT or contact help@nationchat.org.\n";

    $html = "
    <!DOCTYPE html>
    <html lang=\"en\">
    <head>
    <meta charset=\"UTF-8\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <title>Your NationCHAT X Account Details</title>
    </head>
    <body style=\"margin: 0; padding: 28px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a;\">
    <div style=\"max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07); border: 1px solid #e2e8f0;\">
        <div style=\"height: 5px; background: linear-gradient(90deg, #a855f7 0%, #06b6d4 100%);\"></div>
        
        <div style=\"padding: 26px 28px 20px 28px; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;\">
            <div style=\"display: flex; align-items: center; justify-content: space-between;\">
                <span style=\"font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;\">Nation<span style=\"color: #a855f7;\">CHAT</span></span>
                <span style=\"display: inline-block; background-color: #f3e8ff; color: #7e22ce; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;\">Account Active</span>
            </div>
            <h1 style=\"margin: 14px 0 0 0; color: #0f172a; font-size: 20px; font-weight: 700;\">Your X Account Details</h1>
        </div>

        <div style=\"padding: 24px 28px;\">
            <p style=\"font-size: 15px; line-height: 1.6; color: #334155; margin: 0 0 18px 0;\">
                Hello <strong>{$safe_user}</strong>,<br>
                Your NationCHAT X Account has been successfully registered on GNUWorld CService. You can now authenticate immediately upon connecting to the network.
            </p>

            <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 22px;\">
                <div style=\"font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;\">Account Credentials</div>
                <table style=\"width: 100%; border-collapse: collapse; font-size: 14px;\">
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b; width: 38%;\">Nickname:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\">{$safe_user}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Password:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; background-color: #e2e8f0; padding-left: 8px; border-radius: 4px;\">{$safe_pass}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Registered Email:</td>
                        <td style=\"padding: 6px 0; color: #334155;\">{$safe_email}</td>
                    </tr>
                </table>
            </div>

            <div style=\"margin-bottom: 22px;\">
                <div style=\"font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 8px;\">How to log in on IRC:</div>
                <div style=\"background-color: #0f172a; border-left: 3px solid #a855f7; padding: 12px 14px; border-radius: 6px; margin-bottom: 8px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #a855f7; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">Quick Login Command:</div>
                    <div style=\"color: #38bdf8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 14px; font-weight: 700; word-break: break-all;\">
                        /login {$safe_user} {$safe_pass}
                    </div>
                </div>
                <div style=\"background-color: #0f172a; border-left: 3px solid #06b6d4; padding: 12px 14px; border-radius: 6px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">Alternative Service Command:</div>
                    <div style=\"color: #38bdf8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; font-weight: 700; word-break: break-all;\">
                        /msg <span style=\"color: #38bdf8 !important; text-decoration: none !important;\">x&#64;<!-- -->channels.nationchat.org</span> login {$safe_user} {$safe_pass}
                    </div>
                </div>
                <div style=\"font-size: 12px; color: #64748b; margin-top: 8px;\">
                    Tip: Add <code>/login {$safe_user} {$safe_pass}</code> to your client's perform list on connect so you are always logged in automatically.
                </div>
            </div>

            <div style=\"padding: 14px 16px; background-color: #f1f5f9; border-radius: 8px; font-size: 13px; color: #475569; line-height: 1.5;\">
                <strong>Network Info:</strong><br>
                Host: <code style=\"font-weight: 600;\">irc.nationchat.org</code> &bull; Plain: <code>6667</code> &bull; SSL: <code>6697</code><br>
                WebChat: <a href=\"https://nationchat.org/webchat\" style=\"color: #0284c7; text-decoration: none; font-weight: 600;\">nationchat.org/webchat</a>
            </div>
        </div>

        <div style=\"padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.5;\">
            Need help? Join <code style=\"color: #0284c7;\">#NationCHAT</code> on IRC or write to <a href=\"mailto:help@nationchat.org\" style=\"color: #0284c7; text-decoration: none;\">help@nationchat.org</a>.
        </div>
    </div>
    </body>
    </html>
    ";

    return [$text, $html];
}

function nc_build_x_reset_emails($username, $password, $email) {
    $safe_user = htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    $safe_pass = htmlspecialchars($password, ENT_QUOTES, 'UTF-8');
    $safe_email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

    $text = "NationCHAT Network - X Account Password Reset\n";
    $text .= "====================================================\n\n";
    $text .= "Hello {$username},\n\n";
    $text .= "Your NationCHAT X Account password has been reset successfully.\n\n";
    $text .= "NEW ACCOUNT CREDENTIALS:\n";
    $text .= "----------------------------------------------------\n";
    $text .= "Nickname:         {$username}\n";
    $text .= "New Password:     {$password}\n";
    $text .= "Registered Email: {$email}\n\n";
    $text .= "HOW TO LOG IN ON IRC:\n";
    $text .= "----------------------------------------------------\n";
    $text .= "/login {$username} {$password}\n";
    $text .= "  (or: /msg x@channels.nationchat.org login {$username} {$password})\n\n";
    $text .= "TO CHANGE PASSWORD AFTER LOGGING IN:\n";
    $text .= "/msg X set password <newpassword>\n\n";
    $text .= "WebChat: https://nationchat.org/webchat\n\n";
    $text .= "If you did not request this password reset, please contact help@nationchat.org or join #NationCHAT immediately.\n";

    $html = "
    <!DOCTYPE html>
    <html lang=\"en\">
    <head>
    <meta charset=\"UTF-8\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <title>Your NationCHAT X Account Password Reset</title>
    </head>
    <body style=\"margin: 0; padding: 28px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a;\">
    <div style=\"max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07); border: 1px solid #e2e8f0;\">
        <div style=\"height: 5px; background: linear-gradient(90deg, #facc15 0%, #06b6d4 100%);\"></div>
        
        <div style=\"padding: 26px 28px 20px 28px; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;\">
            <div style=\"display: flex; align-items: center; justify-content: space-between;\">
                <span style=\"font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;\">Nation<span style=\"color: #06b6d4;\">CHAT</span></span>
                <span style=\"display: inline-block; background-color: #fef08a; color: #854d0e; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;\">Password Reset</span>
            </div>
            <h1 style=\"margin: 14px 0 0 0; color: #0f172a; font-size: 20px; font-weight: 700;\">Your X Account Password Has Been Reset</h1>
        </div>

        <div style=\"padding: 24px 28px;\">
            <p style=\"font-size: 15px; line-height: 1.6; color: #334155; margin: 0 0 18px 0;\">
                Hello <strong>{$safe_user}</strong>,<br>
                A password reset was requested for your NationCHAT X Account. Your account password has been updated and is ready to use immediately.
            </p>

            <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 22px;\">
                <div style=\"font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;\">Updated Credentials</div>
                <table style=\"width: 100%; border-collapse: collapse; font-size: 14px;\">
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b; width: 38%;\">Nickname:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\">{$safe_user}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">New Password:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; background-color: #e2e8f0; padding-left: 8px; border-radius: 4px;\">{$safe_pass}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Registered Email:</td>
                        <td style=\"padding: 6px 0; color: #334155;\">{$safe_email}</td>
                    </tr>
                </table>
            </div>

            <div style=\"margin-bottom: 22px;\">
                <div style=\"font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 8px;\">How to log in on IRC:</div>
                <div style=\"background-color: #0f172a; border-left: 3px solid #06b6d4; padding: 12px 14px; border-radius: 6px; margin-bottom: 8px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">Quick Login Command:</div>
                    <div style=\"color: #38bdf8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 14px; font-weight: 700; word-break: break-all;\">
                        /login {$safe_user} {$safe_pass}
                    </div>
                </div>
                <div style=\"background-color: #0f172a; border-left: 3px solid #a855f7; padding: 12px 14px; border-radius: 6px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #a855f7; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">Alternative Service Command:</div>
                    <div style=\"color: #38bdf8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; font-weight: 700; word-break: break-all;\">
                        /msg <span style=\"color: #38bdf8 !important; text-decoration: none !important;\">x&#64;<!-- -->channels.nationchat.org</span> login {$safe_user} {$safe_pass}
                    </div>
                </div>
                <div style=\"font-size: 12px; color: #64748b; margin-top: 8px;\">
                    To change your password anytime after logging in: <code>/msg X set password &lt;newpassword&gt;</code>
                </div>
            </div>

            <div style=\"padding: 14px 16px; background-color: #f1f5f9; border-radius: 8px; font-size: 13px; color: #475569; line-height: 1.5;\">
                <strong>Sign in online:</strong><br>
                WebChat: <a href=\"https://nationchat.org/webchat\" style=\"color: #0284c7; text-decoration: none; font-weight: 600;\">nationchat.org/webchat</a> &bull; Server: <code style=\"font-weight: 600;\">irc.nationchat.org:6667</code>
            </div>
        </div>

        <div style=\"padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.5;\">
            If you did not request this change, please contact <a href=\"mailto:help@nationchat.org\" style=\"color: #0284c7; text-decoration: none;\">help@nationchat.org</a> or join <code style=\"color: #0284c7;\">#NationCHAT</code> on IRC immediately.
        </div>
    </div>
    </body>
    </html>
    ";

    return [$text, $html];
}

function nc_build_bnc_emails($username, $password, $vanity_host, $email) {
    $safe_user = htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    $safe_pass = htmlspecialchars($password, ENT_QUOTES, 'UTF-8');
    $safe_host = htmlspecialchars($vanity_host, ENT_QUOTES, 'UTF-8');

    $text = "NationCHAT Network - Your ZNC Bouncer Account\n";
    $text .= "====================================================\n\n";
    $text .= "Hello {$username},\n\n";
    $text .= "Your NationCHAT ZNC Bouncer account has been created and is active!\n";
    $text .= "It is already connected to irc.nationchat.org and will automatically join #NationCHAT and #NationBNC.\n\n";
    $text .= "QUICK CONNECT COMMAND (mIRC / HexChat / AdiIRC):\n";
    $text .= "----------------------------------------------------\n";
    $text .= "Paste this directly into your IRC client's status window and press Enter:\n\n";
    $text .= "SSL (Recommended):\n";
    $text .= "/server bnc.nationchat.org:+1234 {$username}:{$password}\n\n";
    $text .= "Plain (Non-SSL):\n";
    $text .= "/server bnc.nationchat.org:4321 {$username}:{$password}\n\n";
    $text .= "BNC CONNECTION CREDENTIALS:\n";
    $text .= "----------------------------------------------------\n";
    $text .= "BNC Server:       bnc.nationchat.org\n";
    $text .= "SSL Port:         1234 (Recommended)\n";
    $text .= "Plain Port:       4321\n";
    $text .= "Username:         {$username}\n";
    $text .= "Password:         {$password}\n";
    $text .= "Server Password:  {$username}:{$password}\n";
    $text .= "Vanity Hostname:  {$vanity_host}\n";
    $text .= "Network:          NationCHAT\n";
    $text .= "Channels Joined:  #NationCHAT, #NationBNC\n\n";
    $text .= "IN WEECHAT / IRSSI:\n";
    $text .= "/server add nationbnc bnc.nationchat.org/1234 -ssl\n";
    $text .= "/set irc.server.nationbnc.password \"{$username}:{$password}\"\n";
    $text .= "/connect nationbnc\n\n";
    $text .= "CONTROL & SETTINGS:\n";
    $text .= "Type '/msg *status help' or '/msg *controlpanel help' in your IRC window to manage your bouncer.\n\n";
    $text .= "Support: Join #NationBNC or #NationCHAT on IRC, or email bnc@nationchat.org.\n";

    $html = "
    <!DOCTYPE html>
    <html lang=\"en\">
    <head>
    <meta charset=\"UTF-8\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <title>Your NationCHAT ZNC Bouncer Details</title>
    </head>
    <body style=\"margin: 0; padding: 28px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a;\">
    <div style=\"max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07); border: 1px solid #e2e8f0;\">
        <div style=\"height: 5px; background: linear-gradient(90deg, #0284c7 0%, #a855f7 100%);\"></div>
        
        <div style=\"padding: 26px 28px 20px 28px; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;\">
            <div style=\"display: flex; align-items: center; justify-content: space-between;\">
                <span style=\"font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;\">Nation<span style=\"color: #0284c7;\">CHAT</span></span>
                <span style=\"display: inline-block; background-color: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;\">BNC Active</span>
            </div>
            <h1 style=\"margin: 14px 0 0 0; color: #0f172a; font-size: 20px; font-weight: 700;\">Your ZNC Bouncer Details</h1>
        </div>

        <div style=\"padding: 24px 28px;\">
            <p style=\"font-size: 15px; line-height: 1.6; color: #334155; margin: 0 0 18px 0;\">
                Hello <strong>{$safe_user}</strong>,<br>
                Your NationCHAT ZNC Bouncer account has been created and is already connected to IRC! It comes pre-loaded with your dedicated vanity host and is joined to <code>#NationCHAT</code> and <code>#NationBNC</code>.
            </p>

            <div style=\"margin-bottom: 22px;\">
                <div style=\"font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 6px;\">How to Connect in your IRC Client (mIRC / HexChat / AdiIRC):</div>
                <div style=\"font-size: 12px; color: #64748b; margin-bottom: 10px;\">
                    Just copy and paste this command directly into your IRC client&apos;s status window and press Enter:
                </div>

                <div style=\"background-color: #0f172a; border-left: 3px solid #0284c7; padding: 14px 16px; border-radius: 8px; margin-bottom: 8px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">SSL Connection Command (Recommended):</div>
                    <div style=\"color: #38bdf8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 14px; font-weight: 700; word-break: break-all;\">
                        /server bnc.nationchat.org:+1234 {$safe_user}:{$safe_pass}
                    </div>
                </div>

                <div style=\"background-color: #0f172a; border-left: 3px solid #64748b; padding: 12px 16px; border-radius: 8px; margin-bottom: 10px;\">
                    <div style=\"font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;\">Plain Connection (Non-SSL):</div>
                    <div style=\"color: #e2e8f0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; font-weight: 700; word-break: break-all;\">
                        /server bnc.nationchat.org:4321 {$safe_user}:{$safe_pass}
                    </div>
                </div>
            </div>

            <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 22px;\">
                <div style=\"font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;\">Connection Details Breakdown</div>
                <table style=\"width: 100%; border-collapse: collapse; font-size: 14px;\">
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b; width: 38%;\">BNC Server:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, monospace;\">bnc.nationchat.org</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">SSL Port:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, monospace;\">1234 <span style=\"font-weight: normal; color: #059669; font-size: 12px;\">(SSL Recommended)</span></td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Plain Port:</td>
                        <td style=\"padding: 6px 0; color: #334155; font-family: ui-monospace, monospace;\">4321</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Username:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, monospace;\">{$safe_user}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Password:</td>
                        <td style=\"padding: 6px 0; color: #0f172a; font-weight: 700; font-family: ui-monospace, monospace; background-color: #e2e8f0; padding-left: 8px; border-radius: 4px;\">{$safe_pass}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Vanity Host:</td>
                        <td style=\"padding: 6px 0; color: #7e22ce; font-weight: 700; font-family: ui-monospace, monospace;\">{$safe_host}</td>
                    </tr>
                    <tr>
                        <td style=\"padding: 6px 0; color: #64748b;\">Channels:</td>
                        <td style=\"padding: 6px 0; color: #0284c7; font-weight: 700; font-family: ui-monospace, monospace;\">#NationCHAT, #NationBNC <span style=\"font-weight: normal; color: #059669; font-size: 12px;\">(Auto-joined)</span></td>
                    </tr>
                </table>
            </div>

            <div style=\"padding: 14px 16px; background-color: #f1f5f9; border-radius: 8px; font-size: 13px; color: #475569; line-height: 1.5;\">
                <strong>Management &amp; Controls:</strong><br>
                Once connected, type <code style=\"font-weight: 600;\">/msg *status help</code> or <code style=\"font-weight: 600;\">/msg *controlpanel help</code> directly in your IRC client to adjust buffer sizes, add more channels, or customize your bouncer.
            </div>
        </div>

        <div style=\"padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.5;\">
            Support: Join <code style=\"color: #0284c7;\">#NationBNC</code> or <code style=\"color: #0284c7;\">#NationCHAT</code> on IRC or email <a href=\"mailto:bnc@nationchat.org\" style=\"color: #0284c7; text-decoration: none;\">bnc@nationchat.org</a>.
        </div>
    </div>
    </body>
    </html>
    ";

    return [$text, $html];
}

// ------------------------------------------------------------- 8. Automation Flow Execution --

$is_x_reg = (stripos($subject, '[X Account]') !== false) && (stripos($subject, 'Create an X Account') !== false || stripos($subject, 'Register') !== false);
$is_x_login = (stripos($subject, '[X Account]') !== false) && (stripos($subject, 'Sign in') !== false || stripos($subject, 'Login') !== false);
$is_x_forgot = (stripos($subject, '[X Account]') !== false) && (stripos($subject, 'Reset') !== false || stripos($subject, 'Forgot') !== false || stripos($subject, 'Lost') !== false);
$is_bnc = (stripos($subject, '[BNC Request]') !== false);

$admin_extra_note = '';

if ($is_x_reg) {
    $nick = $clean_fields['Nickname'] ?? $clean_fields['nick'] ?? '';
    $user_email = $clean_fields['Email'] ?? $clean_fields['email'] ?? $reply_to;
    $user_pass = $clean_fields['Password (optional)'] ?? $clean_fields['Password'] ?? $clean_fields['password'] ?? '';

    if (empty($nick)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please provide a nickname for your X Account.']);
        exit;
    }
    if (empty($user_email)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please provide a valid email address.']);
        exit;
    }

    try {
        [$code, $resp] = nc_call_gateway('/api/automation/account/register', [
            'username' => $nick,
            'email'    => $user_email,
            'password' => $user_pass,
        ], $config);

        if ($code !== 200 || empty($resp['success'])) {
            $msg = $resp['message'] ?? 'X Account registration failed. Please try again.';
            http_response_code($code >= 400 ? $code : 400);
            echo json_encode(['success' => false, 'message' => $msg]);
            exit;
        }

        $created_user = $resp['username'];
        $created_pass = $resp['password'];
        $user_id = $resp['user_id'] ?? 'N/A';
        $admin_extra_note = "[AUTOMATION SUCCESS: X Account '{$created_user}' (ID: {$user_id}) registered on CService]";

        // Dispatch credential email to user
        try {
            [$user_text, $user_html] = nc_build_x_account_emails($created_user, $created_pass, $user_email);
            nc_send_email($config, [$user_email], "Your NationCHAT X Account Details - {$created_user}", $user_text, $user_html, 'help@nationchat.org', 'NationCHAT Services');
        } catch (Exception $mailErr) {
            error_log("Failed to send X Account email to user {$user_email}: " . $mailErr->getMessage());
        }

        // Notify admin (Usman)
        try {
            $safe_c_user = htmlspecialchars($created_user, ENT_QUOTES, 'UTF-8');
            $safe_u_email = htmlspecialchars($user_email, ENT_QUOTES, 'UTF-8');
            $safe_ip = htmlspecialchars($ip, ENT_QUOTES, 'UTF-8');
            $admin_text = "Automated X Account Registration:\nNickname: {$created_user}\nID: {$user_id}\nEmail: {$user_email}\nIP: {$ip}\nStatus: Active\n";
            $admin_html = "<div style='font-family:sans-serif;padding:16px;'><h3>Automated X Account Created</h3><p><strong>Nickname:</strong> {$safe_c_user}<br><strong>ID:</strong> {$user_id}<br><strong>Email:</strong> {$safe_u_email}<br><strong>IP:</strong> {$safe_ip}</p></div>";
            nc_send_email($config, $config['to_emails'], "[Automated] X Account Registered: {$created_user}", $admin_text, $admin_html, $user_email);
        } catch (Exception $_) {}

        echo json_encode([
            'success' => true,
            'message' => "Your X Account '{$created_user}' has been registered successfully! Credentials have been sent to {$user_email}.",
        ]);
        exit;

    } catch (Exception $e) {
        error_log("Gateway error during X Account registration: " . $e->getMessage());
        http_response_code(502);
        echo json_encode(['success' => false, 'message' => 'Unable to connect to registration services. Please try again shortly or contact help@nationchat.org.']);
        exit;
    }
}

if ($is_x_login) {
    $nick = $clean_fields['Nickname'] ?? $clean_fields['nick'] ?? $clean_fields['username'] ?? '';
    $user_pass = $clean_fields['Password'] ?? $clean_fields['password'] ?? '';

    if (empty($nick)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please provide your nickname.']);
        exit;
    }
    if (empty($user_pass)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please enter your password.']);
        exit;
    }

    try {
        [$code, $resp] = nc_call_gateway('/api/automation/account/verify-login', [
            'username' => $nick,
            'password' => $user_pass,
        ], $config);

        if ($code !== 200 || empty($resp['success'])) {
            $msg = $resp['message'] ?? 'Authentication failed. Please verify your credentials.';
            http_response_code($code >= 400 ? $code : 401);
            echo json_encode(['success' => false, 'message' => $msg]);
            exit;
        }

        $v_user = $resp['username'] ?? $nick;
        $v_id = $resp['user_id'] ?? null;
        $v_email = $resp['email'] ?? '';

        echo json_encode([
            'success'  => true,
            'username' => $v_user,
            'user_id'  => $v_id,
            'email'    => $v_email,
            'message'  => "Welcome back, {$v_user}! Your X Account credentials have been verified successfully.",
        ]);
        exit;

    } catch (Exception $e) {
        error_log("Gateway error during X Account login verification: " . $e->getMessage());
        http_response_code(502);
        echo json_encode(['success' => false, 'message' => 'Unable to connect to authentication services. Please try again shortly.']);
        exit;
    }
}

if ($is_x_forgot) {
    $nick = $clean_fields['Nickname'] ?? $clean_fields['nick'] ?? $clean_fields['username'] ?? '';
    $user_email = $clean_fields['Email'] ?? $clean_fields['email'] ?? $clean_fields['Registered Email'] ?? $reply_to;

    if (empty($nick) || empty($user_email)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please provide both your registered nickname and registered email address.']);
        exit;
    }

    try {
        [$code, $resp] = nc_call_gateway('/api/automation/account/reset-password', [
            'username' => $nick,
            'email'    => $user_email,
        ], $config);

        if ($code !== 200 || empty($resp['success'])) {
            $msg = $resp['message'] ?? 'Password reset failed. Please check your details.';
            http_response_code($code >= 400 ? $code : 400);
            echo json_encode(['success' => false, 'message' => $msg]);
            exit;
        }

        $reset_user = $resp['username'] ?? $nick;
        $new_pass = $resp['password'] ?? null;
        $target_email = $resp['email'] ?: $user_email;
        $user_id = $resp['user_id'] ?? 'N/A';

        // Dispatch reset email to user if a new password was generated
        if (!empty($new_pass)) {
            try {
                [$user_text, $user_html] = nc_build_x_reset_emails($reset_user, $new_pass, $target_email);
                nc_send_email($config, [$target_email], "NationCHAT X Account Password Reset - {$reset_user}", $user_text, $user_html, 'help@nationchat.org', 'NationCHAT Services');
            } catch (Exception $mailErr) {
                error_log("Failed to send password reset email to {$target_email}: " . $mailErr->getMessage());
            }

            // Notify admin (Usman)
            try {
                $safe_r_user = htmlspecialchars($reset_user, ENT_QUOTES, 'UTF-8');
                $safe_t_email = htmlspecialchars($target_email, ENT_QUOTES, 'UTF-8');
                $safe_ip = htmlspecialchars($ip, ENT_QUOTES, 'UTF-8');
                $admin_text = "Automated X Account Password Reset:\nNickname: {$reset_user}\nID: {$user_id}\nEmail: {$target_email}\nIP: {$ip}\nStatus: Password Reset & Delivered\n";
                $admin_html = "<div style='font-family:sans-serif;padding:16px;'><h3>Automated X Account Password Reset</h3><p><strong>Nickname:</strong> {$safe_r_user}<br><strong>ID:</strong> {$user_id}<br><strong>Email:</strong> {$safe_t_email}<br><strong>IP:</strong> {$safe_ip}</p></div>";
                nc_send_email($config, $config['to_emails'], "[Automated] X Account Password Reset: {$reset_user}", $admin_text, $admin_html, $target_email);
            } catch (Exception $_) {}
        }

        echo json_encode([
            'success'  => true,
            'username' => $reset_user,
            'message'  => $resp['message'] ?? "If the provided nickname and email match an active account, reset instructions have been dispatched.",
        ]);
        exit;

    } catch (Exception $e) {
        error_log("Gateway error during X Account password reset: " . $e->getMessage());
        http_response_code(502);
        echo json_encode(['success' => false, 'message' => 'Unable to connect to password reset services. Please try again shortly or contact help@nationchat.org.']);
        exit;
    }
}

if ($is_bnc) {
    $nick = $clean_fields['Nickname'] ?? $clean_fields['nickname'] ?? '';
    $x_acc = $clean_fields['X Account'] ?? $clean_fields['xAccount'] ?? '';
    $aup = $clean_fields['AUP Agreement'] ?? $clean_fields['aup'] ?? '';

    // Cloudflare Turnstile: enforced once turnstile_secret is set in config.php.
    $turnstile_secret = trim((string)($config['turnstile_secret'] ?? ''));
    if ($turnstile_secret !== '') {
        $token = trim((string)($data['_turnstile'] ?? ''));
        if (!nc_verify_turnstile($turnstile_secret, $token, $ip)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Please complete the security check and try again.']);
            exit;
        }
    }

    if (strtoupper(trim($aup)) !== 'YES') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'You must accept the Acceptable Use Policy (AUP) to request a BNC account.']);
        exit;
    }
    if (empty($x_acc)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please enter your X account username.']);
        exit;
    }

    try {
        [$code, $resp] = nc_call_gateway('/api/automation/bnc/provision', [
            'nickname' => $nick,
            'xAccount' => $x_acc,
            'clientIp' => $ip,
        ], $config);

        if ($code !== 200 || empty($resp['success'])) {
            $msg = $resp['message'] ?? 'BNC provisioning failed. Please try again.';
            http_response_code($code >= 400 ? $code : 400);
            echo json_encode(['success' => false, 'message' => $msg]);
            exit;
        }

        $bnc_user = $resp['username'];
        $bnc_pass = $resp['password'];
        $vanity_host = $resp['vanity_host'] ?? 'custom';
        $ula = $resp['ula'] ?? 'N/A';
        // The gateway returns the email registered on the X account; credentials go only there.
        $user_email = (string)($resp['email'] ?? '');
        $email_masked = (string)($resp['email_masked'] ?? 'the email on your X account');
        $x_name = (string)($resp['x_account'] ?? $x_acc);
        $admin_extra_note = "[AUTOMATION SUCCESS: BNC '{$bnc_user}' provisioned with vanity {$vanity_host} ({$ula})]";

        // Dispatch credential email to user
        try {
            [$user_text, $user_html] = nc_build_bnc_emails($bnc_user, $bnc_pass, $vanity_host, $user_email);
            nc_send_email($config, [$user_email], "Your NationCHAT ZNC Bouncer Details - {$bnc_user}", $user_text, $user_html, 'bnc@nationchat.org', 'NationCHAT BNC Team');
        } catch (Exception $mailErr) {
            error_log("Failed to send BNC email to user {$user_email}: " . $mailErr->getMessage());
        }

        // Notify admin (Usman)
        try {
            $safe_bnc = htmlspecialchars($bnc_user, ENT_QUOTES, 'UTF-8');
            $safe_vanity = htmlspecialchars($vanity_host, ENT_QUOTES, 'UTF-8');
            $safe_u_email = htmlspecialchars($user_email, ENT_QUOTES, 'UTF-8');
            $safe_ip = htmlspecialchars($ip, ENT_QUOTES, 'UTF-8');
            $admin_text = "Automated BNC Provisioned:\nX Account: {$x_name}\nUsername: {$bnc_user}\nVanity Host: {$vanity_host}\nULA: {$ula}\nEmail: {$user_email}\nIP: {$ip}\n";
            $admin_html = "<div style='font-family:sans-serif;padding:16px;'><h3>Automated BNC Created</h3><p><strong>Username:</strong> {$safe_bnc}<br><strong>Vanity Host:</strong> {$safe_vanity}<br><strong>ULA:</strong> {$ula}<br><strong>Email:</strong> {$safe_u_email}<br><strong>IP:</strong> {$safe_ip}</p></div>";
            nc_send_email($config, $config['to_emails'], "[Automated] BNC Created: {$bnc_user} ({$vanity_host})", $admin_text, $admin_html, $user_email);
        } catch (Exception $_) {}

        echo json_encode([
            'success' => true,
            'message' => "Your ZNC Bouncer account has been created and connected! Credentials have been sent to {$email_masked}, the email on your X account.",
        ]);
        exit;

    } catch (Exception $e) {
        error_log("Gateway error during BNC provisioning: " . $e->getMessage());
        http_response_code(502);
        echo json_encode(['success' => false, 'message' => 'Unable to connect to BNC provisioning services. Please try again shortly or contact #NationBNC.']);
        exit;
    }
}

// ------------------------------------------------------------- 9. Standard Form Delivery (Admin Notification) --

$client_ua = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown Browser';
$date_str = gmdate('Y-m-d H:i:s') . ' UTC';

// Plain Text Body
$text_body = "NationCHAT Website Submission\n";
$text_body .= "====================================================\n";
$text_body .= "Subject:    {$subject}\n";
$text_body .= "Source URL: {$page_url}\n";
if (!empty($page_title)) {
    $text_body .= "Page Title: {$page_title}\n";
}
if (!empty($reply_to)) {
    $text_body .= "Reply-To:   {$reply_to}\n";
}
$text_body .= "Date (UTC): {$date_str}\n";
$text_body .= "Client IP:  {$ip}\n\n";
$text_body .= "SUBMITTED FIELDS:\n";
$text_body .= "----------------------------------------------------\n";
foreach ($clean_fields as $k => $v) {
    $text_body .= sprintf("%-20s: %s\n", $k, $v);
}
$text_body .= "----------------------------------------------------\n";
$text_body .= "User Agent: {$client_ua}\n";

// HTML Body
$safe_subject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$safe_page_url = htmlspecialchars($page_url, ENT_QUOTES, 'UTF-8');
$safe_page_path = htmlspecialchars($page_path, ENT_QUOTES, 'UTF-8');
$safe_page_title = htmlspecialchars($page_title, ENT_QUOTES, 'UTF-8');
$safe_reply_to = htmlspecialchars($reply_to, ENT_QUOTES, 'UTF-8');
$safe_ip = htmlspecialchars($ip, ENT_QUOTES, 'UTF-8');

$multiline_keys = ['message', 'reason', 'details', 'description', 'experience', 'comments', 'notes', 'specs', 'information'];

$rows_html = '';
foreach ($clean_fields as $k => $v) {
    $safe_k = htmlspecialchars($k, ENT_QUOTES, 'UTF-8');
    $safe_v = nl2br(htmlspecialchars($v, ENT_QUOTES, 'UTF-8'));
    $is_long = in_array(strtolower($k), $multiline_keys, true) || mb_strlen($v) > 120 || strpos($v, "\n") !== false;

    if ($is_long) {
        $rows_html .= "
        <tr>
            <td colspan=\"2\" style=\"padding: 14px 16px; background-color: #ffffff; border-bottom: 1px solid #e2e8f0;\">
                <div style=\"font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 6px;\">{$safe_k}</div>
                <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 3px solid #0284c7; border-radius: 6px; padding: 12px 14px; color: #0f172a; font-size: 14px; line-height: 1.6;\">{$safe_v}</div>
            </td>
        </tr>
        ";
    } else {
        $rows_html .= "
        <tr>
            <td style=\"padding: 10px 16px; font-weight: 600; color: #475569; width: 32%; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.4px; vertical-align: top;\">{$safe_k}</td>
            <td style=\"padding: 10px 16px; color: #0f172a; background-color: #ffffff; border-bottom: 1px solid #e2e8f0; font-size: 14px; font-weight: 500; vertical-align: top;\">{$safe_v}</td>
        </tr>
        ";
    }
}

$reply_to_block = '';
if (!empty($reply_to)) {
    $reply_to_block = "
        <div style=\"margin-top: 6px; font-size: 13px; color: #334155;\">
            <strong style=\"color: #0f172a;\">Reply-To:</strong>
            <a href=\"mailto:{$safe_reply_to}\" style=\"color: #0284c7; text-decoration: none; font-weight: 600;\">{$safe_reply_to}</a>
        </div>
    ";
}

$page_title_span = !empty($page_title) ? "<span style=\"color: #64748b; font-size: 12px; font-weight: normal;\"> &middot; {$safe_page_title}</span>" : "";

$html_body = "
<!DOCTYPE html>
<html lang=\"en\">
<head>
<meta charset=\"UTF-8\">
<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
<title>{$safe_subject}</title>
</head>
<body style=\"margin: 0; padding: 28px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a;\">
<div style=\"max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07); border: 1px solid #e2e8f0;\">
    <div style=\"height: 4px; background: #0284c7;\"></div>
    <div style=\"padding: 24px 28px 20px 28px; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;\">
        <div style=\"display: flex; align-items: center; justify-content: space-between;\">
            <span style=\"font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;\">Nation<span style=\"color: #0284c7;\">CHAT</span></span>
            <span style=\"display: inline-block; background-color: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;\">Website Form</span>
        </div>
        <h1 style=\"margin: 14px 0 0 0; color: #0f172a; font-size: 19px; font-weight: 700; line-height: 1.3;\">{$safe_subject}</h1>
    </div>

    <div style=\"margin: 18px 24px 0 24px; padding: 14px 18px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;\">
        <div style=\"font-size: 13px; color: #334155;\">
            <strong style=\"color: #0f172a;\">Submitted From:</strong>
            <a href=\"{$safe_page_url}\" style=\"color: #0284c7; text-decoration: underline; font-weight: 600; word-break: break-all;\">{$safe_page_path}</a>
            {$page_title_span}
        </div>
        {$reply_to_block}
        <div style=\"margin-top: 6px; font-size: 12px; color: #64748b;\">
            <strong>Time:</strong> {$date_str} &bull; <strong>IP:</strong> {$safe_ip}
        </div>
    </div>

    <div style=\"padding: 18px 24px 24px 24px;\">
        <table style=\"width: 100%; border-collapse: separate; border-spacing: 0; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;\">
            <tbody>
                {$rows_html}
            </tbody>
        </table>
    </div>

    <div style=\"padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.5;\">
        <div>This is an automated notification from the <a href=\"https://nationchat.org\" style=\"color: #0284c7; text-decoration: none; font-weight: 600;\">NationCHAT Network</a> website.</div>
        <div style=\"margin-top: 4px; font-size: 11px; color: #94a3b8;\">Client: {$client_ua}</div>
    </div>
</div>
</body>
</html>
";

try {
    nc_send_email($config, $config['to_emails'], $subject, $text_body, $html_body, $reply_to);
    echo json_encode([
        'success' => true,
        'message' => 'Your message has been sent successfully.',
    ]);
} catch (Exception $e) {
    error_log("NationCHAT Form Mailer Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to send your request right now. Please try again or reach out to help@nationchat.org.',
    ]);
}
