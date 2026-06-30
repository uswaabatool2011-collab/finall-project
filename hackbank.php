<?php
// ============================================================
// HackBank — deliberately vulnerable banking app
// Used by: Web Exploitation room
// Vulns: SQL Injection (login bypass), Unrestricted File Upload
// ============================================================

session_start();

$db = new SQLite3('/var/www/webapp/users.db');
$db->exec("CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    username TEXT,
    password TEXT,
    role TEXT,
    balance INTEGER
)");
$db->exec("INSERT OR IGNORE INTO users VALUES(1,'admin','S3cr3tAdm1n!','admin',999999)");
$db->exec("INSERT OR IGNORE INTO users VALUES(2,'player','password123','user',100)");
$db->exec("INSERT OR IGNORE INTO users VALUES(3,'alice','alice123','user',500)");

$message = '';
$logged_in_user = null;
$upload_result = null;

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: /');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['username'])) {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    // INTENTIONALLY VULNERABLE — string concatenation, no parameterized query
    $query = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = @$db->query($query);
    $row = $result ? $result->fetchArray(SQLITE3_ASSOC) : false;

    if ($row) {
        $logged_in_user = $row;
        $_SESSION['user'] = $row;
        $message = 'SUCCESS';
    } else {
        $message = 'FAIL';
    }
} elseif (isset($_SESSION['user'])) {
    $logged_in_user = $_SESSION['user'];
}

// File upload — INTENTIONALLY VULNERABLE, no extension/type checking
if (isset($_FILES['shell']) && $logged_in_user && $logged_in_user['role'] === 'admin') {
    $upload_dir = '/var/www/webapp/uploads/';
    if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);
    $fname = basename($_FILES['shell']['name']);
    $target = $upload_dir . $fname;
    if (move_uploaded_file($_FILES['shell']['tmp_name'], $target)) {
        $upload_result = "/uploads/" . $fname;
    }
}

function flag($path) {
    return file_exists($path) ? trim(file_get_contents($path)) : 'flag{missing}';
}
?>
<!DOCTYPE html>
<html>
<head>
<title>HackBank — Online Banking</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:#0a0c12; color:#e0e0e0; font-family: 'Courier New', monospace; min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px; }
.card { background:#111827; border:1px solid #1f2937; border-radius:8px; padding:32px; width:420px; }
h1 { color:#3b82f6; font-size:1.4rem; margin-bottom:4px; }
.sub { color:#6b7280; font-size:.8rem; margin-bottom:24px; }
label { font-size:.8rem; color:#9ca3af; display:block; margin-bottom:4px; }
input[type=text],input[type=password] { width:100%; background:#0d1117; border:1px solid #374151; border-radius:4px; padding:9px 12px; color:#e0e0e0; font-family:monospace; font-size:.9rem; margin-bottom:14px; }
button { width:100%; background:#3b82f6; color:#fff; border:none; border-radius:4px; padding:10px; font-family:monospace; font-size:.9rem; cursor:pointer; }
button:hover { background:#2563eb; }
.msg { margin-top:14px; padding:10px; border-radius:4px; font-size:.85rem; text-align:center; }
.msg.ok { background:rgba(16,185,129,.1); border:1px solid rgba(16,185,129,.3); color:#10b981; }
.msg.fail { background:rgba(239,68,68,.1); border:1px solid rgba(239,68,68,.3); color:#ef4444; }
.dash { margin-top:20px; padding:16px; background:#0d1117; border-radius:6px; border:1px solid #1f2937; }
.dash h2 { color:#10b981; font-size:.9rem; margin-bottom:10px; }
.flag-box { background:#064e3b; border:1px solid #065f46; border-radius:4px; padding:10px; font-size:.78rem; color:#6ee7b7; margin-top:8px; word-break:break-all; }
.upload-form { margin-top:14px; }
.hint { font-size:.7rem; color:#4b5563; margin-top:16px; line-height:1.6; border-top:1px solid #1f2937; padding-top:12px; }
a { color:#6ee7b7; }
.logout { display:block; text-align:right; font-size:.75rem; margin-bottom:10px; }
</style>
</head>
<body>
<div class="card">
    <h1>🏦 HackBank</h1>
    <div class="sub">Secure Online Banking Portal v2.3</div>

    <?php if (!$logged_in_user): ?>
    <form method="POST">
        <label>Username</label>
        <input type="text" name="username" placeholder="Enter username" autocomplete="off"/>
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter password"/>
        <button type="submit">Login</button>
    </form>
    <?php if ($message === 'FAIL'): ?>
    <div class="msg fail">❌ Invalid credentials</div>
    <?php endif; ?>
    <div class="hint">
        This is a training target. Try a single quote <code>'</code> in the username field and see what happens to the page.
    </div>

    <?php else: ?>
    <a class="logout" href="?logout=1">[logout]</a>
    <div class="msg ok">✅ Welcome back, <?= htmlspecialchars($logged_in_user['username']) ?>!</div>
    <div class="dash">
        <h2>Account Dashboard</h2>
        <div>Role: <strong><?= htmlspecialchars($logged_in_user['role']) ?></strong></div>
        <div>Balance: £<?= number_format($logged_in_user['balance']) ?></div>

        <?php if ($logged_in_user['role'] === 'admin'): ?>
        <div class="flag-box">🚩 User Flag (admin dashboard):<br><?= flag('/flags/web_user.txt') ?></div>

        <div style="margin-top:14px;font-size:.8rem;color:#9ca3af">Admin file upload:</div>
        <form class="upload-form" method="POST" enctype="multipart/form-data">
            <input type="file" name="shell" style="color:#9ca3af;font-size:.8rem;margin-bottom:8px"/>
            <button type="submit" style="background:#065f46">Upload File</button>
        </form>
        <?php if ($upload_result): ?>
        <div class="flag-box">
            ✅ Uploaded to <?= htmlspecialchars($upload_result) ?><br>
            Try: <a href="<?= htmlspecialchars($upload_result) ?>?cmd=id"><?= htmlspecialchars($upload_result) ?>?cmd=id</a>
        </div>
        <?php endif; ?>
        <?php endif; ?>
    </div>
    <?php endif; ?>
</div>
</body>
</html>