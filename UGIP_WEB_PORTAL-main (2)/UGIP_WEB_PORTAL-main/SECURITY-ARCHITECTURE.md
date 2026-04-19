# Security Architecture — Zero-PHP Static Serving

## Request Flow (After This Update)

```
Visitor hits /          → Apache reads pages/.home-slug → serves pages/{slug}/index.html DIRECTLY (zero PHP)
Visitor hits /about     → Apache checks pages/about/index.html → serves it DIRECTLY (zero PHP)
Visitor hits /admin     → PHP/Laravel handles (requires auth session)
Visitor hits /admin/x   → PHP/Laravel handles (requires auth session)
Anything else           → 404

BLOCKED at Apache level (403/404, no PHP, no directory listing):
  /core/          /system/       /data/
  /.env           /composer.*    /.git
  /pages/         (direct folder listing)
  /media/*.php
```

## Why This Is Secure

1. PHP never executes for public visitors — even if index.php were compromised, it never runs
2. pages/ directory is jail-restricted — visitors can only access their own page's subfolder
3. All sensitive folders (core/, system/, data/) return 403 at the Apache layer, never reaching PHP
4. Admin panel only accessible via /admin prefix, fully behind Laravel auth middleware
