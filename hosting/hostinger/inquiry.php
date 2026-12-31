<?php
/**
 * MedihubX — inquiry form handler for Hostinger (static site + PHP).
 *
 * Receives the JSON posted by the website's Contact / Supply Partners form,
 * validates it with the same rules as the website (src/lib/inquiry.ts),
 * applies spam protection, and emails it to INQUIRY_TO.
 *
 * Responses (the form relies on these):
 *   200 {"ok":true}                         email accepted by the mail server
 *   400 {"message":..., "errors":{...}}     validation errors (shown per field)
 *   400 {"message":...}                     rejected as spam
 *   405/413/429/500 {"message":...}         other errors (form shows the message)
 *
 * The form only shows "sent" on a 200 response.
 *
 * Private folder: PRIVATE_DIR sits next to public_html, so it has no web address.
 *   mail-config.php         login of the sending account (see hosting/mail-config.example.php).
 *                           Without it, PHP's basic mail() is used.
 *   enquiries-YYYY-MM.csv   backup copy of every valid enquiry, saved before the email is sent
 *   send-errors.log         reference and reason for each email that could not be sent
 * Rate-limit counters (hashed IPs) are kept briefly in the system temp dir.
 *
 * Requires PHP 7.4+ (Hostinger default is PHP 8.x).
 */

// ------------------------------------------------------------------------
// CONFIGURATION — edit before uploading if needed
// ------------------------------------------------------------------------
const INQUIRY_TO   = 'info@medihubx.com';            // Where inquiries are delivered
const INQUIRY_FROM = 'no-reply@medihubx.com';        // Must be an address on your own domain
const FROM_NAME    = 'MedihubX Website';
const SITE_HOSTS   = ['medihubx.com', 'www.medihubx.com']; // Allowed form origins
const RATE_LIMIT   = 5;                              // Max submissions per IP…
const RATE_WINDOW  = 600;                            // …per this many seconds
const PRIVATE_DIR  = __DIR__ . '/../medihubx-private'; // Outside the public website folder
const MIN_FILL_MS  = 2500;                           // Faster submissions are treated as bots
const MAX_BODY     = 20000;                          // Bytes

// Must match src/lib/inquiry.ts
const INQUIRY_TYPES = [
  'pharmaceutical-supply' => 'Pharmaceutical supply',
  'medical-supplies' => 'Medical supplies',
  'hospital-procurement' => 'Hospital procurement',
  'pharmacy-supply' => 'Pharmacy supply',
  'warehouse-inventory' => 'Warehouse / inventory solutions',
  'technology-platform' => 'Technology platform',
  'partnership' => 'Supply partnership',
  'general' => 'General inquiry',
];
const ORGANIZATION_TYPES = [
  'hospital' => 'Hospital',
  'pharmacy' => 'Pharmacy',
  'healthcare-institution' => 'Healthcare institution',
  'distributor' => 'Pharmaceutical distributor',
  'manufacturer-supplier' => 'Manufacturer / supplier',
  'other' => 'Other',
];

// ------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function str_len(string $s): int
{
    return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

/** Creates the private folder if needed. Returns false if it cannot be used. */
function private_dir_ready(): bool
{
    return is_dir(PRIVATE_DIR) || @mkdir(PRIVATE_DIR, 0700) || is_dir(PRIVATE_DIR);
}

/** Appends one enquiry to this month's CSV backup. */
function save_backup(array $row): bool
{
    if (!private_dir_ready()) return false;
    $file = PRIVATE_DIR . '/enquiries-' . gmdate('Y-m') . '.csv';
    $fh = @fopen($file, 'ab');
    if (!$fh) return false;
    @chmod($file, 0600);
    flock($fh, LOCK_EX);
    // Excel runs cells starting with = + - @ as formulas; a leading ' keeps them as text.
    $safe = array_map(static function (string $v): string {
        return preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v;
    }, $row);
    $ok = true;
    if (fstat($fh)['size'] === 0) {
        $ok = fwrite($fh, "\xEF\xBB\xBF") !== false && fputcsv($fh, array_keys($row), ',', '"', '') !== false;
    }
    $ok = $ok && fputcsv($fh, array_values($safe), ',', '"', '') !== false && fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    return $ok;
}

/** Sends one message through a logged-in SMTP account over verified TLS. Throws on any failure. */
function smtp_send(array $cfg, string $to, array $headers, string $body): void
{
    $host = (string) $cfg['host'];
    $port = (int) $cfg['port'];
    $user = (string) $cfg['username'];
    $fp = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port, $no, $err, 10);
    if (!$fp) throw new RuntimeException("cannot connect to $host:$port ($err)");
    stream_set_timeout($fp, 15);

    // Sends a command and checks the reply code. $label is used in errors so the login is never logged.
    $cmd = static function (?string $line, int $expect, string $label) use ($fp): void {
        if ($line !== null && fwrite($fp, $line . "\r\n") === false) {
            throw new RuntimeException("$label: connection lost");
        }
        do {
            $reply = fgets($fp, 1024);
            if ($reply === false) throw new RuntimeException("$label: no reply");
        } while (isset($reply[3]) && $reply[3] === '-');
        if ((int) substr($reply, 0, 3) !== $expect) {
            throw new RuntimeException("$label: " . trim($reply));
        }
    };

    try {
        $cmd(null, 220, 'greeting');
        $cmd('EHLO ' . SITE_HOSTS[0], 250, 'EHLO');
        if ($port !== 465) {
            $cmd('STARTTLS', 220, 'STARTTLS');
            if (@stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) {
                throw new RuntimeException('secure connection failed');
            }
            $cmd('EHLO ' . SITE_HOSTS[0], 250, 'EHLO');
        }
        $cmd('AUTH LOGIN', 334, 'login');
        $cmd(base64_encode($user), 334, 'login username');
        $cmd(base64_encode((string) $cfg['password']), 235, 'login password');
        $cmd("MAIL FROM:<$user>", 250, 'sender');
        $cmd("RCPT TO:<$to>", 250, 'recipient');
        $cmd('DATA', 354, 'DATA');
        // The body is base64, so no line can start with a dot.
        $cmd(implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body))) . "\r\n.", 250, 'message');
        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['message' => 'Method not allowed.']);
}

// Same-origin check (browsers send Origin on POST requests).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $ownHost = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
    if ($originHost !== $ownHost && !in_array($originHost, SITE_HOSTS, true)) {
        respond(403, ['message' => 'Request not allowed.']);
    }
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) {
    respond(413, ['message' => 'Your inquiry is too long.']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['message' => 'Invalid request.']);
}

$s = static function (string $key) use ($data): string {
    return isset($data[$key]) && is_string($data[$key]) ? trim($data[$key]) : '';
};
$quick = ($data['formType'] ?? '') === 'quick';
$in = [
    'name' => $s('name'),
    'organization' => $s('organization'),
    'email' => $s('email'),
    'phone' => $s('phone'),
    'organizationType' => $s('organizationType'),
    'inquiryType' => $s('inquiryType'),
    'interest' => $s('interest'),
    'message' => $s('message'),
    'consent' => ($data['consent'] ?? false) === true,
    'website' => $s('website'),
    'fillMs' => is_numeric($data['fillMs'] ?? null) ? (float) $data['fillMs'] : 0,
];

// Spam protection: honeypot + minimum time spent filling in the form.
if ($in['website'] !== '' || $in['fillMs'] < MIN_FILL_MS) {
    respond(400, ['message' => 'Your inquiry could not be accepted. Please try again, or contact us by email.']);
}

// Rate limit per IP (hashed; counters expire after RATE_WINDOW).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'medihubx_rl_' . hash('sha256', $ip . __FILE__);
$hits = [];
if (is_readable($rlFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) @file_get_contents($rlFile))),
        static function ($t) { return $t > time() - RATE_WINDOW; }
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['message' => 'Too many inquiries were sent from your connection. Please wait a few minutes, or email us directly.']);
}

// Validation (mirrors src/lib/inquiry.ts).
$e = [];
if ($in['name'] === '') $e['name'] = 'Enter your full name.';
elseif (str_len($in['name']) > 120) $e['name'] = 'Name must be 120 characters or fewer.';

if ($in['organization'] === '') { if (!$quick) $e['organization'] = "Enter your organization's name."; }
elseif (str_len($in['organization']) > 160) $e['organization'] = 'Organization must be 160 characters or fewer.';

if ($in['email'] === '') { if (!$quick) $e['email'] = 'Enter your business email address.'; }
elseif (strlen($in['email']) > 254 || !filter_var($in['email'], FILTER_VALIDATE_EMAIL)) $e['email'] = 'Enter an email address in the format name@organization.com.';

if ($in['phone'] === '') { if ($quick) $e['phone'] = 'Enter a contact number so our team can call you back.'; }
elseif (strlen($in['phone']) > 40 || !preg_match('/^[+()\d\s.-]{6,}$/', $in['phone'])) $e['phone'] = $quick ? 'Enter a valid contact number, e.g. +91 98765 43210.' : 'Enter a valid phone number, or leave this field empty.';

if ($in['organizationType'] === '' ? !$quick : !array_key_exists($in['organizationType'], ORGANIZATION_TYPES)) $e['organizationType'] = 'Select your type of organization.';
if (!array_key_exists($in['inquiryType'], INQUIRY_TYPES)) $e['inquiryType'] = 'Select an inquiry category.';

if (str_len($in['interest']) > 200) $e['interest'] = 'Keep this to 200 characters or fewer.';

if (str_len($in['message']) > 5000) $e['message'] = 'Message must be 5000 characters or fewer.';

if (!$in['consent']) $e['consent'] = 'Confirm that MedihubX may use these details to respond to your inquiry.';

if ($e) {
    respond(400, ['message' => 'Please correct the highlighted fields.', 'errors' => $e]);
}

// Build the email. Strip line breaks from anything used in headers.
$clean = static function (string $v): string {
    return trim(preg_replace('/[\r\n\t]+/', ' ', $v));
};
$typeLabel = INQUIRY_TYPES[$in['inquiryType']];
$orgLabel = ORGANIZATION_TYPES[$in['organizationType']] ?? '—';
$who = $in['organization'] !== '' ? $in['organization'] : $in['name'];
$subject = ($quick ? 'Website quick enquiry: ' : 'Website inquiry: ') . $typeLabel . ' — ' . $clean($who);

$ref = gmdate('ymd-His') . '-' . bin2hex(random_bytes(2));

$lines = [
    'New inquiry from the MedihubX website',
    str_repeat('=', 40),
    'Form:              ' . ($quick ? 'Quick enquiry (Get a Quote pop-up)' : 'Full inquiry form'),
    'Name:              ' . $in['name'],
    'Organization:      ' . ($in['organization'] !== '' ? $in['organization'] : '—'),
    'Organization type: ' . $orgLabel,
    'Email:             ' . ($in['email'] !== '' ? $in['email'] : '—'),
    'Phone:             ' . ($in['phone'] !== '' ? $in['phone'] : '—'),
    'Inquiry category:  ' . $typeLabel,
    'Interest:          ' . ($in['interest'] !== '' ? $in['interest'] : '—'),
    '',
    'Message:',
    $in['message'] !== '' ? $in['message'] : '—',
    '',
    str_repeat('-', 40),
    'Consent to be contacted: yes',
    'Reference: ' . $ref,
    'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    $in['email'] !== '' ? 'Reply to this email to respond to the sender.' : 'No email given: call the sender on the number above.',
];
$body = implode("\r\n", $lines);

// Save the backup first, so an enquiry survives even if the email fails.
$saved = save_backup([
    'Reference' => $ref,
    'Submitted (UTC)' => gmdate('Y-m-d H:i:s'),
    'Form' => $quick ? 'Quick enquiry' : 'Full form',
    'Name' => $in['name'],
    'Organization' => $in['organization'],
    'Organization type' => $orgLabel,
    'Email' => $in['email'],
    'Phone' => $in['phone'],
    'Category' => $typeLabel,
    'Interest' => $in['interest'],
    'Message' => $in['message'],
]);
if (!$saved) error_log('MedihubX enquiry ' . $ref . ': backup copy could not be saved');

// Use the logged-in account if it is set up; otherwise PHP's basic mail().
$cfgFile = PRIVATE_DIR . '/mail-config.php';
$smtp = is_file($cfgFile) ? include $cfgFile : null;
$from = is_array($smtp) ? $clean((string) ($smtp['username'] ?? '')) : INQUIRY_FROM;

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: ' . (is_array($smtp) ? 'base64' : '8bit'),
    'From: =?UTF-8?B?' . base64_encode(FROM_NAME) . '?= <' . $from . '>',
    'X-Mailer: MedihubX-Website',
];
if ($in['email'] !== '') {
    $headers[] = 'Reply-To: ' . $clean($in['email']);
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$reason = '';
if ($smtp === null) {
    $sent = @mail(INQUIRY_TO, $encodedSubject, $body, implode("\r\n", $headers), '-f' . INQUIRY_FROM);
    if (!$sent) $reason = 'PHP mail() refused the message';
} else {
    try {
        foreach (['host', 'port', 'username', 'password'] as $k) {
            if (empty($smtp[$k])) throw new RuntimeException("mail-config.php: '$k' is missing");
        }
        $extra = [
            'Date: ' . gmdate('r'),
            'Message-ID: <' . $ref . '.' . bin2hex(random_bytes(6)) . '@' . SITE_HOSTS[0] . '>',
            'To: ' . INQUIRY_TO,
            'Subject: ' . $encodedSubject,
        ];
        $smtp['username'] = $from;
        smtp_send($smtp, INQUIRY_TO, array_merge($extra, $headers), $body);
        $sent = true;
    } catch (Throwable $ex) {
        $sent = false;
        $reason = $ex->getMessage();
    }
}

if (!$sent) {
    $note = gmdate('Y-m-d H:i:s') . " UTC  $ref  $reason\n";
    if (!private_dir_ready() || @file_put_contents(PRIVATE_DIR . '/send-errors.log', $note, FILE_APPEND | LOCK_EX) === false) {
        error_log('MedihubX enquiry email failed: ' . trim($note));
    }
    respond(500, ['message' => 'Your inquiry could not be sent because of a server problem. Please email ' . INQUIRY_TO . ' directly.']);
}

// Record the hit only for accepted submissions.
$hits[] = time();
@file_put_contents($rlFile, implode(',', $hits), LOCK_EX);

respond(200, ['ok' => true]);
