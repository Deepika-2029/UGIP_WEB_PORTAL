<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, nofollow, noarchive" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Admin Login — {{ config('app.name','College CMS') }}</title>
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%235a67d8' rx='20' width='100' height='100'/%3E%3C/svg%3E" />

    {{--
        Login page styles are inline — this page is unauthenticated so we
        cannot use the authenticated /admin/assets/* asset route.
        DO NOT link to any public CSS file here.
    --}}
    <style>
    @import url('/assets/css/fonts.css');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --accent:   #5a67d8;
      --accent-h: #434aad;
      --accent-l: #667eea;
    }
    body {
      min-height: 100vh;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-size: 14px;
      -webkit-font-smoothing: antialiased;
      display: grid;
      place-items: center;
      background: #0d1117;
      background-image:
        radial-gradient(ellipse 80% 60% at 20% 10%, rgba(90,103,216,.18) 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 90%, rgba(102,126,234,.12) 0%, transparent 60%);
      padding: 1.5rem;
    }

    .login-wrap {
      width: 100%;
      max-width: 400px;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    /* Brand above card */
    .login-brand {
      display: flex;
      align-items: center;
      gap: .75rem;
      justify-content: center;
    }
    .login-brand .logo {
      width: 42px; height: 42px;
      background: linear-gradient(135deg, var(--accent-l), var(--accent));
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; color: white; font-size: 1.15rem;
      box-shadow: 0 4px 20px rgba(90,103,216,.4);
      flex-shrink: 0;
    }
    .login-brand-text h1 { font-size: 1.1rem; font-weight: 800; color: #eef0f8; letter-spacing: -.02em; }
    .login-brand-text p  { font-size: .78rem; color: #6b7bad; margin-top: .05rem; }

    /* Card */
    .login-card {
      background: #141824;
      border: 1px solid #1f2740;
      border-radius: 18px;
      padding: 2rem;
      box-shadow: 0 32px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.03);
    }

    .login-heading {
      font-size: 1.05rem;
      font-weight: 700;
      color: #cdd3f5;
      margin-bottom: 1.5rem;
      letter-spacing: -.02em;
    }

    /* Alerts */
    .alert {
      padding: .75rem 1rem;
      border-radius: 10px;
      font-size: .84rem;
      margin-bottom: 1.25rem;
      display: flex; align-items: flex-start; gap: .6rem;
      font-weight: 500;
    }
    .alert-error   { background: rgba(220,38,38,.12); border: 1px solid rgba(220,38,38,.3); color: #fca5a5; }
    .alert-success { background: rgba(13,146,118,.12); border: 1px solid rgba(13,146,118,.3); color: #6ee7b7; }

    /* Form */
    .form-group { margin-bottom: 1.1rem; }
    label {
      display: block;
      font-size: .8rem;
      font-weight: 600;
      color: #8890b8;
      margin-bottom: .35rem;
      text-transform: uppercase;
      letter-spacing: .06em;
    }
    input[type="email"],
    input[type="password"],
    input[type="text"] {
      width: 100%;
      padding: .68rem .9rem;
      background: #0e1320;
      border: 1.5px solid #1f2a44;
      border-radius: 10px;
      font-size: .95rem;
      font-family: inherit;
      color: #d6daf5;
      transition: border-color .15s, box-shadow .15s;
      outline: none;
    }
    input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(90,103,216,.2);
    }
    input::placeholder { color: #3a4168; }
    input.is-invalid { border-color: #dc2626; }
    .error-msg { font-size: .78rem; color: #fca5a5; margin-top: .3rem; }

    .pw-wrap { position: relative; }
    .pw-wrap input { padding-right: 2.75rem; }
    .pw-toggle {
      position: absolute; right: .75rem; top: 50%;
      transform: translateY(-50%);
      background: none; border: none; cursor: pointer;
      color: #3a4168; padding: 0;
      display: flex; align-items: center;
      transition: color .12s;
    }
    .pw-toggle:hover { color: #667eea; }

    .remember-row {
      display: flex; align-items: center; gap: .5rem;
      margin-bottom: 1.25rem;
      font-size: .85rem; color: #6b7bad; cursor: pointer;
    }
    .remember-row input {
      width: 15px; height: 15px;
      accent-color: var(--accent);
      cursor: pointer;
      background: transparent;
      border: 1px solid #1f2a44;
    }

    .btn-login {
      width: 100%;
      padding: .8rem;
      background: linear-gradient(135deg, var(--accent-l), var(--accent));
      color: white;
      border: none;
      border-radius: 10px;
      font-size: .95rem;
      font-weight: 700;
      cursor: pointer;
      transition: opacity .15s, transform .12s, box-shadow .15s;
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      letter-spacing: -.01em;
      box-shadow: 0 4px 20px rgba(90,103,216,.35);
      font-family: inherit;
    }
    .btn-login:hover { opacity: .9; transform: translateY(-1px); box-shadow: 0 8px 28px rgba(90,103,216,.45); }
    .btn-login:active { transform: translateY(0); }
    .btn-login:disabled { opacity: .55; cursor: not-allowed; transform: none; }

    /* Divider */
    .login-footer-note {
      text-align: center;
      font-size: .72rem;
      color: #373f5e;
      padding-top: 1.25rem;
      border-top: 1px solid #1a2038;
      margin-top: 1.5rem;
      display: flex; align-items: center; justify-content: center; gap: .4rem;
    }
    .login-footer-note i { opacity: .6; }

    @keyframes spin { to { transform: rotate(360deg); } }
    </style>
</head>
<body>

<div class="login-wrap">
    <div class="login-brand">
        <div class="logo">{{ strtoupper(substr(config('app.name','C'),0,1)) }}</div>
        <div class="login-brand-text">
            <h1>{{ config('app.name','College CMS') }}</h1>
            <p>Administration</p>
        </div>
    </div>

    <div class="login-card">
        <div class="login-heading">Sign in to your account</div>

        @if($errors->any())
        <div class="alert alert-error">
            <div>{{ $errors->first() }}</div>
        </div>
        @endif

        @if(session('success'))
        <div class="alert alert-success">
            <div>{{ session('success') }}</div>
        </div>
        @endif

        @if(session('error'))
        <div class="alert alert-error">
            <div>{{ session('error') }}</div>
        </div>
        @endif

        @if(request('setup') === 'done')
        <div class="alert alert-success">
            <div><strong>Setup complete!</strong> Log in with your configured credentials.</div>
        </div>
        @endif

        <form action="{{ route('admin.login') }}" method="POST" id="login-form">
            @csrf

            {{-- Honeypot — bots fill this, humans don't see it --}}
            <div style="position:absolute;left:-9999px;top:-9999px;height:0;overflow:hidden;" aria-hidden="true">
                <input type="text" name="website" tabindex="-1" autocomplete="off" value="" aria-hidden="true" />
            </div>

            <div class="form-group">
                <label for="email">Email Address</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    class="{{ $errors->has('email') ? 'is-invalid' : '' }}"
                    value="{{ old('email') }}"
                    required
                    autocomplete="email"
                    autofocus
                    placeholder="you@college.edu"
                />
                @error('email')<div class="error-msg">{{ $message }}</div>@enderror
            </div>

            <div class="form-group">
                <label for="password">Password</label>
                <div class="pw-wrap">
                    <input
                        type="password"
                        name="password"
                        id="password"
                        class="{{ $errors->has('password') ? 'is-invalid' : '' }}"
                        required
                        autocomplete="current-password"
                        placeholder="••••••••••••"
                    />
                    <button type="button" class="pw-toggle" title="Toggle password visibility">
                        <span id="pw-eye" class="pw-eye-icon">
                            <svg id="icon-eye" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            <svg id="icon-eye-slash" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                        </span>
                    </button>
                </div>
                @error('password')<div class="error-msg">{{ $message }}</div>@enderror
            </div>

            <label class="remember-row">
                <input type="checkbox" name="remember" id="remember" />
                Keep me signed in
            </label>

            <button type="submit" class="btn-login" id="login-btn">
                <span>Sign In</span>
            </button>

            <div class="login-footer-note">
                Protected by rate limiting &amp; IP monitoring
            </div>
        </form>
    </div>
</div>

<style>
.spin-icon{display:inline-flex;animation:spin .7s linear infinite;margin-right:6px}
@keyframes spin{to{transform:rotate(360deg)}}
.pw-eye-icon{display:inline-flex;align-items:center;color:inherit}
</style>
<script>
(function() {
    const pwBtn       = document.querySelector('.pw-toggle');
    const pwInp       = document.getElementById('password');
    const iconEye     = document.getElementById('icon-eye');
    const iconSlash   = document.getElementById('icon-eye-slash');
    if (pwBtn && pwInp) {
        pwBtn.addEventListener('click', function() {
            const isPass = pwInp.type === 'password';
            pwInp.type = isPass ? 'text' : 'password';
            if (iconEye)   iconEye.style.display   = isPass ? 'none' : '';
            if (iconSlash) iconSlash.style.display = isPass ? ''     : 'none';
        });
    }
    const form = document.getElementById('login-form');
    const btn  = document.getElementById('login-btn');
    if (form && btn) {
        form.addEventListener('submit', function() {
            btn.disabled = true;
            btn.innerHTML = '<span class="spin-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg></span><span>Signing in…</span>';
        });
    }
})();
</script>
</body>
</html>
