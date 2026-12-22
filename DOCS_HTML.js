<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PAIN EXTERNAL PREMIUM PANEL — API REFERENCE</title><meta name="description" content="Public API reference for PAIN EXTERNAL PREMIUM PANEL: utilities, auth, keys, profile, fun endpoints, health and status."><meta property="og:title" content="PAIN EXTERNAL PREMIUM PANEL — API Reference"><meta property="og:description" content="Public REST API for PAIN EXTERNAL PREMIUM PANEL. 1461 utilities, auth, keys, leaderboard, health and more."><meta property="og:image" content="https://painxtools.dpdns.org/og.png"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#04060c"><style>
:root{--bg:#04060c;--panel:#0b1220;--line:rgba(0,180,255,.22);--text:#dce8f5;--mut:#8a9bb0;--cyan:#7de8ff;--green:#5adc78;--blue:#38b6ff}
*{box-sizing:border-box}body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial;background:radial-gradient(1200px 500px at 50% -10%,rgba(0,140,255,.12),transparent 60%),var(--bg);color:var(--text);padding:28px 16px 60px}
.wrap{max-width:980px;margin:0 auto}.hero{padding:28px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));box-shadow:0 20px 60px rgba(0,0,0,.35)}
.kicker{font:700 11px/1 Consolas,monospace;letter-spacing:3px;color:var(--cyan)}h1{margin:10px 0 8px;font-size:clamp(28px,5vw,44px);letter-spacing:1px}h1 span{color:var(--cyan)}p{margin:0;color:var(--mut);line-height:1.7}
.base{margin-top:18px;display:inline-flex;gap:10px;align-items:center;padding:10px 14px;border-radius:12px;background:rgba(0,180,255,.08);border:1px solid rgba(0,180,255,.25);font:700 12px/1 Consolas,monospace;color:var(--cyan);word-break:break-all}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:18px 0 8px}.stat{padding:14px;border:1px solid rgba(255,255,255,.08);border-radius:14px;background:rgba(255,255,255,.02)}.stat b{display:block;color:#fff;font-size:18px;margin-bottom:4px}.stat span{font-size:12px;color:var(--mut)}
.sec{margin-top:28px}.sec h2{margin:0 0 10px;font-size:14px;letter-spacing:2px;color:var(--cyan);font-family:Consolas,monospace}.sec h2:before{content:"// ";color:#5f86a0}
.card{border:1px solid rgba(255,255,255,.08);border-radius:16px;overflow:hidden;background:rgba(255,255,255,.02)}table{width:100%;border-collapse:collapse;font-size:12px}th,td{padding:11px 12px;border-bottom:1px solid rgba(255,255,255,.06);vertical-align:top;text-align:left}th{font:700 10px/1 Consolas,monospace;letter-spacing:1.5px;color:#93a7bc;background:rgba(255,255,255,.02)}tr:last-child td{border-bottom:0}
.m{font:700 11px/1 Consolas,monospace;color:var(--green);white-space:nowrap}.u{font:700 11px/1.5 Consolas,monospace;color:var(--cyan);word-break:break-word}.d{color:#c7d5e3;line-height:1.6}
.note{margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid rgba(90,220,120,.28);background:rgba(90,220,120,.06);color:#bfe9ca;font-size:12px;line-height:1.7}
code,pre{font-family:Consolas,monospace}pre{margin:12px 0 0;padding:14px;border-radius:14px;background:#08101b;border:1px solid rgba(255,255,255,.07);overflow:auto;color:#d7e7f7;font-size:12px;line-height:1.7}
a.btn{display:inline-flex;align-items:center;gap:8px;margin-top:22px;padding:11px 18px;border-radius:999px;background:linear-gradient(135deg,var(--blue),#00e5ff);color:#04121e;text-decoration:none;font-weight:800;font-size:12px;letter-spacing:1px}
.footer{margin-top:28px;padding-top:18px;border-top:1px solid rgba(255,255,255,.08);font-size:12px;color:#7f90a5;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}
@media (max-width:640px){.base{font-size:11px}}
</style></head><body><div class="wrap">
  <div class="hero">
    <div class="kicker">PAIN EXTERNAL PREMIUM PANEL // DEVELOPER API</div>
    <h1>PUBLIC <span>API REFERENCE</span></h1>
    <p>Simple REST endpoints for utilities, auth, key validation, profile, leaderboard, fun, and system health. Public endpoints need no key; personal endpoints use your logged-in session cookie.</p>
    <div class="base">BASE URL&nbsp;&nbsp;https://painxtools.dpdns.org</div>
    <div class="grid">
      <div class="stat"><b>1461+</b><span>Text/utility transforms</span></div>
      <div class="stat"><b>JSON</b><span>Default response format</span></div>
      <div class="stat"><b>Session</b><span>Personal endpoints via cookie</span></div>
      <div class="stat"><b>Live</b><span>Health, pulse, status endpoints</span></div>
    </div>
  </div>

  <div class="sec"><h2>QUICK EXAMPLE</h2>
    <pre>curl "https://painxtools.dpdns.org/api/util/reverse?t=hello"
# {"ok":true,"name":"reverse","input":"hello","out":"olleh"}

curl "https://painxtools.dpdns.org/api/healthcheck"
# {"ok":true,"db":true,"kv":true,"uptimeDays":8,...}</pre>
  </div>

  <div class="sec"><h2>TEXT UTILITIES</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">GET</td><td class="u">/api/util/list</td><td class="d">Returns all available utility names (<code>count</code>, <code>items[]</code>).</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/util/&lt;name&gt;?t=text</td><td class="d">Run a utility. Response: <code>{ok,name,input,out}</code>. Examples: upper, lower, reverse, slug, title, rot13, uuid, md5.</td></tr>
  </table></div><div class="note">1461+ tools available. Same utility engine powers the MULTITOOL panel on the homepage. No API key required.</div></div>

  <div class="sec"><h2>PUBLIC / SYSTEM</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">GET</td><td class="u">/api/healthcheck</td><td class="d">Service health: DB, KV, uptime, downloads, time.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/status-lite</td><td class="d">Lightweight status JSON (same core health fields).</td></tr>
    <tr><td class="m">GET</td><td class="u">/pulse</td><td class="d">Simple pulse/health endpoint for monitors.</td></tr>
    <tr><td class="m">GET</td><td class="u">/og.png</td><td class="d">Social preview image (1200×630).</td></tr>
  </table></div></div>

  <div class="sec"><h2>AUTH &amp; SESSION</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">POST</td><td class="u">/api/register</td><td class="d">Create account. Body: <code>{username,password,email}</code>.</td></tr>
    <tr><td class="m">POST</td><td class="u">/api/login</td><td class="d">Login. Body: <code>{username,password}</code>. Sets session cookie.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/session</td><td class="d">Current logged-in session info.</td></tr>
    <tr><td class="m">POST</td><td class="u">/api/logout</td><td class="d">End current session.</td></tr>
  </table></div></div>

  <div class="sec"><h2>KEYS / LICENSE / FILES</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">POST</td><td class="u">/api/validate</td><td class="d">Tool license validation. Body: <code>{key,hwid,app}</code>.</td></tr>
    <tr><td class="m">POST</td><td class="u">/api/keycheck</td><td class="d">Quick key lookup/check. Body: <code>{key}</code>.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/freefile/meta</td><td class="d">Free file metadata (version/size/sha256/parts).</td></tr>
  </table></div></div>

  <div class="sec"><h2>PERSONAL (SESSION REQUIRED)</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">GET/POST</td><td class="u">/api/my/profile</td><td class="d">Read/update profile (color, title, bio, ghost, etc.).</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/my/badges</td><td class="d">Badge shop / owned badges.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/my/export</td><td class="d">Export your account data as JSON.</td></tr>
    <tr><td class="m">GET/POST</td><td class="u">/api/my/apikey</td><td class="d">Get/create or rotate personal API key.</td></tr>
    <tr><td class="m">POST</td><td class="u">/api/my/apikey/verify</td><td class="d">Verify an API key. Body: <code>{key}</code>.</td></tr>
    <tr><td class="m">GET/POST</td><td class="u">/api/my/webhook</td><td class="d">Configure personal webhook (fires on login events).</td></tr>
  </table></div></div>

  <div class="sec"><h2>FUN / PUBLIC DATA</h2><div class="card"><table>
    <tr><th>METHOD</th><th>ENDPOINT</th><th>DESCRIPTION</th></tr>
    <tr><td class="m">GET</td><td class="u">/api/leaderboard</td><td class="d">XP leaderboard.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/fortune</td><td class="d">Random fortune.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/coinflip</td><td class="d">Heads or tails.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/dice</td><td class="d">Random dice roll (1-6).</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/quotes</td><td class="d">Quotes list.</td></tr>
    <tr><td class="m">GET</td><td class="u">/api/crypto</td><td class="d">Live crypto prices (BTC/ETH/USDT).</td></tr>
  </table></div></div>

  <div class="note"><b>Notes:</b> Responses are JSON unless noted. Admin/internal endpoints are not listed here. For uptime monitors, use <code>/api/healthcheck</code> or <code>/pulse</code>.</div>
  <a class="btn" href="/">← BACK TO PAIN EXTERNAL PREMIUM PANEL</a>
  <div class="footer"><span>PAIN EXTERNAL PREMIUM PANEL API</span><span>Developed by RAHASIN AHMED</span></div>
</div></body></html>