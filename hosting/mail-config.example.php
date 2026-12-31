<?php
/**
 * MedihubX — login for the email account that sends website enquiries.
 *
 * On Hostinger, save a copy as  mail-config.php  in the folder  medihubx-private,
 * which sits NEXT TO public_html (never inside it). Type the password there only:
 * never put the real password in this example file, in git, or in an email or chat.
 *
 * Gmail:         host smtp.gmail.com,     port 587, and an "App password" (needs 2-Step Verification)
 * Microsoft 365: host smtp.office365.com, port 587; an admin must first allow
 *                "Authenticated SMTP" for the mailbox (off by default)
 */
return [
    'host'     => 'smtp.gmail.com',
    'port'     => 587, // 587 = STARTTLS, 465 = TLS from the start
    'username' => 'sending-account@example.com',
    'password' => '',
];
