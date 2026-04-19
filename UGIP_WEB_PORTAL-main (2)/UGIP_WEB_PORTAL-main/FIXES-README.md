# College CMS v3.1 — Fix Package

## What Was Fixed

### 🔴 ROOT CAUSE: "headers already sent" on Termux

PHP's built-in server (`php -S`) runs with `display_errors=On` by default.
The old `entry.php` called `error_reporting(E_ALL)` and then ran `mkdir()` and
`flock()` probes — these printed PHP warnings to the browser **before**
`http_response_code(503)` was called. Once output is sent, PHP cannot set
headers → "Cannot modify header information" warnings cascade.

**Fix:** `ob_start()` at the very top of `entry.php` buffers all output.
Any stray warnings get captured and discarded (or logged). Headers can now
always be sent cleanly.

---

## Files Changed

| File | Action | Why |
|------|--------|-----|
| `core/bootstrap/entry.php` | **REPLACE** | Fix headers-already-sent bug (ob_start, display_errors Off) |
| `system/setup.php` | **REPLACE** | Termux auto-detect, chmod lock+env, passthru for real-time output |
| `system/start-termux.sh` | **REPLACE** | Auto-setup prompt, composer check, cache clear |
| `public_html/.htaccess` | **REPLACE** | Fix invalid DirectoryMatch → RewriteRule |
| `public_html/data/.htaccess` | **REPLACE** | Add ExecCGI, extended script block, AllowOverride None |
| `public_html/media/.htaccess` | **REPLACE** | Add X-Content-Type-Options on images |

---

## Deployment Instructions

### On Termux (Android)

```bash
# 1. Copy project to your phone storage
# e.g. /storage/emulated/0/Download/cms-refactor/

# 2. Open Termux and install PHP + MySQL
pkg update && pkg install php mariadb

# 3. Start MariaDB
mysqld_safe --datadir=$PREFIX/var/lib/mysql &

# 4. Create database
mysql -u root -e "CREATE DATABASE college_cms;"
mysql -u root -e "CREATE USER 'cms_user'@'localhost' IDENTIFIED BY 'yourpassword';"
mysql -u root -e "GRANT ALL ON college_cms.* TO 'cms_user'@'localhost';"

# 5. Install composer dependencies (one time)
cd /storage/emulated/0/Download/cms-refactor/core
composer install --no-dev

# 6. Replace the 6 files in this package into your project

# 7. Run setup
cd /storage/emulated/0/Download/cms-refactor
php system/setup.php

# 8. Start server
bash system/start-termux.sh

# 9. Visit http://localhost:8080/admin
```

### On cPanel (Shared Hosting)

```bash
# 1. Upload entire project ABOVE public_html/ via File Manager or FTP
# 2. Set domain document root to: /home/youraccount/cms-refactor/public_html
# 3. SSH into your server:
cd ~/cms-refactor
composer install --no-dev --working-dir=core
php system/setup.php
# 4. Visit https://yourdomain.com/admin
```

---

## Common Errors & Solutions

### "headers already sent" (your screenshot)
→ Replace `core/bootstrap/entry.php` with the fixed version in this package.

### "Not Installed" page keeps showing
→ Run `php system/setup.php` — it creates `system/install.lock`.

### Sessions not working on Termux
→ Make sure `system/termux.dev` exists (setup.php creates it automatically).
   Or: `touch /path/to/cms-refactor/system/termux.dev`

### 404 on /admin routes (Termux)
→ The fixed `entry.php` handles SCRIPT_NAME. No router.php needed.

### "vendor not found"
→ Run: `cd core && composer install --no-dev`

### Blank page / 500 error
→ Check: `tail -50 core/storage/logs/laravel.log`
