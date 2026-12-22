const HTML_PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>PAIN AUTH</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="PAIN EXTERNAL PREMIUM PANEL — NEW DUMPER PRO: premium Il2Cpp dumper, AOB scanner and memory tools for Free Fire. HWID locked, auto-updating, protected by PAIN AUTH. Join our Discord community!">
<meta property="og:title" content="PAIN EXTERNAL PREMIUM PANEL — NEW DUMPER PRO 💎">
<meta property="og:description" content="Premium Free Fire reverse-engineering toolkit — HWID locked, auto-updating, 24/7 Discord support. Download now!">
<meta property="og:type" content="website">
<meta property="og:url" content="https://painxtools.dpdns.org/">
<meta property="og:image" content="https://painxtools.dpdns.org/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7c4dff">
<link rel="icon" type="image/png" href="data:image/png;base64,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">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0d0d13;color:#c8cdd8;font-family:'Segoe UI',Arial,sans-serif}
.bar{background:rgba(17,17,26,.72);border-bottom:1px solid rgba(170,140,255,.35);padding:14px 22px;display:flex;align-items:center;gap:14px;backdrop-filter:blur(16px) saturate(1.4);position:sticky;top:0;z-index:9;box-shadow:0 8px 32px rgba(0,0,0,.45)}
.bar h1{color:#5ac8ff;font-size:19px;letter-spacing:1px}
.bar .tag{background:#aa8cff;color:#0d0d13;font-weight:bold;font-size:11px;padding:3px 10px;border-radius:10px}
.wrap{max-width:1100px;margin:22px auto;padding:0 16px}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.tabs button{background:#1a1a24;color:#a8b0c0;border:0;padding:10px 20px;cursor:pointer;font-weight:bold;border-radius:4px}
.tabs button.on{background:#262632;color:#fff}
.card{background:#14141c;border:1px solid #26262f;border-radius:8px;padding:16px}
.grid{display:grid;grid-template-columns:220px 1fr;gap:16px}
input,select{background:#1e1e28;color:#fff;border:1px solid #33333f;padding:8px;border-radius:4px;font-family:Consolas,monospace;width:100%}
button.act{background:#262636;color:#aa8cff;border:1px solid #aa8cff;padding:9px 16px;cursor:pointer;font-weight:bold;border-radius:4px}
button.act:hover{background:#aa8cff;color:#0d0d13}
button.grn{border-color:#5adc78;color:#5adc78}button.grn:hover{background:#5adc78;color:#0d0d13}
button.red{border-color:#e25a5a;color:#e25a5a}button.red:hover{background:#e25a5a;color:#fff}
table{width:100%;border-collapse:collapse;font-size:13px}
th{color:#aa8cff;text-align:left;padding:8px;border-bottom:1px solid #33333f}
td{padding:8px;border-bottom:1px solid #1f1f28;font-family:Consolas,monospace}
.ok{color:#5adc78}.bad{color:#e25a5a}.mut{color:#6a7183}
.k{color:#5ac8ff}
h3{color:#aa8cff;margin:14px 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:1px}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
.row label{color:#8a92a3;font-size:12px;min-width:70px}
.flash{padding:10px;margin-bottom:12px;border-radius:4px;display:none}
.flash.ok{display:block;background:#0f2013;border:1px solid #5adc78;color:#5adc78}
.flash.bad{display:block;background:#201010;border:1px solid #e25a5a;color:#e25a5a}
#login{max-width:360px;margin:15vh auto}
#login input{margin:10px 0}
/* ===== PAIN GLASS ADMIN MAKEOVER ===== */
body{background:radial-gradient(circle at 20% -10%,rgba(124,77,255,.18),transparent 55%),radial-gradient(circle at 85% 60%,rgba(0,230,140,.08),transparent 50%),#0b0b13}
.bar{background:rgba(14,14,22,.62)!important;border-bottom:1px solid rgba(255,255,255,.1)!important;backdrop-filter:blur(20px) saturate(1.5)!important;-webkit-backdrop-filter:blur(20px) saturate(1.5)!important;box-shadow:0 10px 34px rgba(0,0,0,.5)!important}
.card{background:linear-gradient(145deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:20px!important;backdrop-filter:blur(24px) saturate(1.5)!important;-webkit-backdrop-filter:blur(24px) saturate(1.5)!important;box-shadow:0 16px 46px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.16)!important}
.card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)}
input{background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:10px!important;backdrop-filter:blur(8px)!important}
input:focus{border-color:rgba(170,140,255,.65)!important;box-shadow:0 0 0 3px rgba(170,140,255,.14),0 0 18px rgba(170,140,255,.2)!important}
button{background:linear-gradient(145deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border:1px solid rgba(170,140,255,.5)!important;border-radius:10px!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14)!important}
button:hover{transform:translateY(-2px)!important;box-shadow:0 8px 24px rgba(170,140,255,.3),inset 0 1px 0 rgba(255,255,255,.2)!important}
button.grn{border-color:rgba(90,220,120,.55)!important}
.tabs button{border-radius:12px!important}
.tabs button.on{background:linear-gradient(135deg,#aa8cff,#5ac8ff)!important;border:0!important;box-shadow:0 0 16px rgba(170,140,255,.4)!important}
table{border-collapse:collapse;width:100%}
table th{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.12)!important;color:#dcd9ee!important;backdrop-filter:blur(8px)!important;padding:8px!important;border-radius:6px}
table td{border:1px solid rgba(255,255,255,.08)!important;color:#aab0c0!important;padding:8px!important}
table tr:hover td{background:rgba(170,140,255,.06)!important}
.cred{background:rgba(255,255,255,.04)!important;border:1px dashed rgba(170,140,255,.45)!important;border-radius:12px!important;backdrop-filter:blur(10px)!important}
.msg.ok{background:rgba(90,220,120,.08)!important;border:1px solid rgba(90,220,120,.5)!important;border-radius:10px!important;backdrop-filter:blur(8px)!important}
.msg.bad{background:rgba(226,90,90,.08)!important;border:1px solid rgba(226,90,90,.5)!important;border-radius:10px!important;backdrop-filter:blur(8px)!important}
select{background:rgba(20,20,30,.9)!important;color:#dcd9ee!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:10px!important}
.bar a,.bk{background:rgba(255,255,255,.06)!important;border:1px solid rgba(170,140,255,.5)!important;border-radius:10px!important;backdrop-filter:blur(8px)!important;transition:.25s!important}
.bar a:hover,.bk:hover{background:rgba(170,140,255,.18)!important}
h3{color:#c9b8ff!important}
.card{position:relative}
@media(max-width:760px){#healp,#pbridge{position:static!important;width:auto!important;max-width:none!important;margin:14px!important}#pbbody{max-height:none!important}.card{overflow-x:auto}}
</style></head><body>`;

const LOGIN_HTML = HTML_PAGE + `<div class="bar" style="background:#16161e;border-bottom:2px solid #aa8cff;padding:12px 22px;display:flex;align-items:center;gap:14px"><a href="/" style="text-decoration:none"><h1 style="color:#5ac8ff;font-size:19px;letter-spacing:1px;cursor:pointer">PAIN AUTH</h1></a><span class="tag" style="background:#aa8cff;color:#0d0d13;font-weight:bold;font-size:11px;padding:3px 10px;border-radius:10px">PREMIUM</span><a href="/" style="margin-left:auto;background:#1a1a24;border:1px solid #aa8cff;color:#aa8cff;padding:8px 18px;border-radius:5px;text-decoration:none;font-weight:bold;font-size:12px">← BACK TO HOME</a></div><div id="login"><div class="card">
<h3 style="margin-top:0">ADMIN LOGIN</h3>
<input type="password" id="pw" placeholder="admin password">
<button class="act" style="width:100%;margin-top:10px" onclick="doLogin()">LOGIN</button>
<div id="fl" class="flash"></div>
<script>async function doLogin(){
 const r=await fetch('/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pw:document.getElementById('pw').value})});
 const j=await r.json(); if(j.ok){location.reload();} else {const f=document.getElementById('fl');f.className='flash bad';f.textContent=j.msg||'wrong password';}
}</script></div></body></html>`;

const DASH_HTML = HTML_PAGE + `<div class="bar"><a href="/" style="text-decoration:none"><h1 style="cursor:pointer">PAIN AUTH</h1></a><span class="tag">PREMIUM</span>
<span style="flex:1"></span><a href="/" style="background:#1a1a24;border:1px solid #aa8cff;color:#aa8cff;padding:8px 18px;border-radius:5px;text-decoration:none;font-weight:bold;font-size:12px;margin-right:10px">← HOME</a><button class="act red" onclick="logout()">LOGOUT</button></div>
<div class="wrap">
<div class="tabs">
<button id="t0" class="on" onclick="tab(0)">KEYS</button>
<button id="t1" onclick="tab(1)">USERS (USER + PASSWORD)</button>
<button id="t2" onclick="tab(2)">LOGS</button>
<button id="t3" onclick="tab(3)">EMAIL (PREMIUM)</button>
<button id="t4" onclick="tab(4)">DOWNLOADS (UPDATE)</button>
</div>
<style>.astats{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:0 0 4px}.astat{background:rgba(255,255,255,.05);border:1px solid rgba(0,180,255,.25);border-radius:12px;padding:12px 8px;text-align:center;backdrop-filter:blur(10px);transition:.25s}.astat:hover{transform:translateY(-2px);border-color:rgba(0,180,255,.55)}.astat b{display:block;color:#7de8ff;font-size:22px;font-weight:900}.astat span{color:#8a92a3;font-size:9.5px;letter-spacing:1.2px;text-transform:uppercase}.astat.warn b{color:#ffc44d}.astat.bad b{color:#e25a5a}.astat.grn b{color:#5adc78}</style><div id="flash" class="flash"></div>

<div id="panalytics">
<div class="card"><h3>📊 LIVE ANALYTICS — LAST 14 DAYS</h3><div id="astats2" class="astats" style="margin-top:8px"></div>
<div id="achart" style="margin-top:14px"></div>
<div id="abyevent" style="margin-top:14px"></div>
<div id="atop" style="margin-top:14px"></div>
</div>
<div class="card" style="margin-top:14px"><h3>🚫 RATE-LIMIT WATCH — top IPs &amp; buckets (this hour)</h3>
<div class="mut" style="font-size:11px;margin-bottom:6px">bucket format: hour|kind|ip — lf=login fails, ai=AI, kc=keycheck, cm=comments. High cnt = attacker.</div>
<div id="arl"></div></div>
<div class="card" style="margin-top:14px"><h3>📢 BROADCAST — one-time toast for every user</h3><div class="row"><input id="abcmsg" placeholder="message e.g. NEW DUMPER PRO v25 released!" style="flex:1"><button class="act grn" id="abcsend">SEND</button></div><div id="abcst" class="mut" style="font-size:11px;margin-top:6px"></div><script>document.getElementById('abcsend').onclick=function(){var m2=document.getElementById('abcmsg').value.trim();if(!m2)return;document.getElementById('abcst').textContent='sending…';fetch('/api/broadcast',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({msg:m2})}).then(function(r){return r.json()}).then(function(j){document.getElementById('abcst').textContent=j.ok?'✅ broadcast delivered!':'❌ '+(j.msg||'fail');if(j.ok)document.getElementById('abcmsg').value='';});};</script></div>
<div class="card" style="margin-top:14px"><h3>🗳 CREATE POLL — users vote on the dashboard</h3><div class="row"><input id="apq" placeholder="question e.g. next feature?" style="flex:1"><input id="apo" placeholder="options (comma separated)" style="width:280px"><button class="act grn" id="apgo">LAUNCH</button></div><div id="apst" class="mut" style="font-size:11px;margin-top:6px"></div></div>
<script>document.getElementById('apgo').onclick=function(){var q=document.getElementById('apq').value.trim();var o=document.getElementById('apo').value.split(',').map(function(x){return x.trim();}).filter(Boolean);if(!q||o.length<2){document.getElementById('apst').textContent='need question + 2 options';return;}document.getElementById('apst').textContent='launching…';fetch('/api/poll/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:q,opts:o})}).then(function(r){return r.json()}).then(function(j){document.getElementById('apst').textContent=j.ok?'✅ poll live — users can vote now!':'❌ '+(j.msg||'fail');});};</script>
<div class="card" style="margin-top:14px"><h3>📁 FILE MANAGER — free files live on the site</h3>
<div class="row"><input id="afname" placeholder="file name e.g. libil2cpp.so" style="width:190px"><input id="afsize" placeholder="size e.g. 176 MB" style="width:110px"><input id="afurl" placeholder="https://huggingface.co/datasets/... resolve link" style="width:320px"><button class="act grn" onclick="afAdd()">＋ ADD FILE</button></div>
<div id="aflist" style="margin-top:10px"></div>
<div class="mut" style="font-size:10.5px;margin-top:8px">files show up in the FREE FILES section instantly — direct download links.</div></div>
<div class="card" style="margin-top:14px"><h3>🤖 RELEASE NOTES GENERATOR (AI)</h3>
<div class="row"><input id="rnver" value="v3.3.0" style="width:90px"><button class="act grn" onclick="rnGen()">✨ GENERATE</button><span id="rnst" class="mut" style="font-size:11px;margin-left:8px"></span></div>
<div class="row" style="display:block"><textarea id="rnraw" placeholder="paste raw changes, one per line:&#10;fixed hwid crash&#10;faster dump engine&#10;new key checker" style="width:100%;min-height:74px;background:#101018;color:#cfd3da;border:1px solid #2a2a33;border-radius:8px;padding:8px;font-size:12px;box-sizing:border-box"></textarea></div>
<div id="rnout" style="margin-top:10px;display:none;background:#0b0d13;border:1px solid rgba(0,180,255,.3);border-radius:10px;padding:12px;white-space:pre-wrap;font-size:12.5px;line-height:1.7"></div>
<button id="rncopy" class="act" style="display:none;margin-top:8px" onclick="rnCopy()">📋 COPY NOTES</button></div>
<div class="card" style="margin-top:14px"><h3>🎟️ RAFFLE — monthly lucky draw</h3>
<div class="row"><button class="act grn" onclick="rafDraw()">🎰 DRAW WINNER (+500 XP)</button><span id="rafst" class="mut" style="font-size:11px;margin-left:8px"></span></div>
<div id="rafout" class="mut" style="margin-top:8px;font-size:11px">users who joined with 50 XP are in the pool — draw picks one random winner.</div></div>
</div>
<div id="p0">
<div class="card"><h3>CREATE KEY</h3>
<div class="row"><label>Expiry:</label><select id="kexp">
<option value="">Lifetime</option><option value="1">1 Day</option><option value="7">1 Week</option>
<option value="30" selected>1 Month</option><option value="90">3 Months</option><option value="365">1 Year</option></select>
<label>Note:</label><input id="knote" style="width:160px" placeholder="user name"></div>
<div class="row"><button class="act grn" onclick="makeKey()">＋ GENERATE KEY</button></div></div>
<div class="card" style="margin-top:14px"><h3>ALL KEYS</h3><div id="keys"></div></div>
</div>

<div id="p1" style="display:none">
<div class="card"><h3>CREATE USER (USERNAME + PASSWORD)</h3>
<div class="row"><label>Username:</label><input id="uuser" style="width:160px" placeholder="username">
<label>Password:</label><input id="upass" style="width:160px" placeholder="password"></div>
<div class="row"><label>Expiry:</label><select id="uexp">
<option value="">Lifetime</option><option value="1">1 Day</option><option value="7">1 Week</option>
<option value="30" selected>1 Month</option><option value="90">3 Months</option><option value="365">1 Year</option></select>
<button class="act grn" onclick="makeUser()">＋ CREATE USER</button></div></div>
<div class="row" style="margin-top:10px">
<button class="act" id="regbtn" onclick="toggleReg()">REGISTRATION: …</button>
<label style="color:#8a92a3;font-size:12px">New account expiry:</label>
<select id="regexp"><option value="0" selected>Lifetime</option><option value="1">1 Day</option><option value="7">1 Week</option><option value="30">1 Month</option><option value="365">1 Year</option></select>
</div>
<div class="card" style="margin-top:14px"><h3>ALL USERS</h3><div id="users"></div></div>
</div>

<div id="p2" style="display:none">
<div class="card"><h3>TOOL LICENSES — PER-TOOL EXPIRY (one username, many tools)</h3>
<div class="row"><input id="tluser" placeholder="username" style="width:140px"><select id="tlapp" style="width:170px;padding:6px;background:#18181f;color:#cfd3da;border:1px solid #2a2a33;border-radius:6px"><option>PAIN BASIC PANEL</option><option>NEW DUMPER PRO</option></select><input id="tldays" placeholder="days (0=lifetime)" style="width:130px"><button class="act grn" onclick="grantTool()">➕ GRANT / UPDATE TOOL</button></div>
<div id="tools" style="margin-top:10px"></div></div>
<div class="card" style="margin-top:14px"><h3>DEVICES — WHICH DEVICE USED WHICH USER (live)</h3><div id="devices"></div></div>
<div class="card" style="margin-top:14px"><h3>AUTH LOGS (latest 100)</h3><div id="logs"></div></div>
</div>

<div id="p3" style="display:none">
<div class="card"><h3>EMAIL SERVICE (BREVO — FREE 300/DAY)</h3>
<div class="row"><label>Send test to:</label><input id="mtest" style="width:240px" placeholder="your@gmail.com">
<button class="act grn" onclick="mailTest()">SEND TEST EMAIL</button></div>
<div class="mut" style="font-size:12px;line-height:1.7">Setup: 1) brevo.com → free account → Senders → verify your Gmail<br>
2) SMTP &amp; API → API Keys → create key 3) Worker → Settings → Variables → add MAIL_API_KEY + MAIL_FROM (your Gmail)</div></div>
<div class="card" style="margin-top:14px"><h3>PENDING VERIFICATION / RESET CODES</h3><div id="pend"></div></div>
</div>

<div id="p4" style="display:none">
<div class="card"><h3>UPLOAD / UPDATE TOOLS (exe / rar / zip — max 20MB each)</h3>
<form method="POST" action="/admin/upload" enctype="multipart/form-data">
<div class="row"><label>Tool ID:</label><input name="app" style="width:150px" placeholder="NEWDUMPERPRO">
<span class="mut">same ID = update that tool • new ID = add a new tool</span></div>
<div class="row"><label>File:</label><input type="file" name="file" style="width:260px" required>
<label>Version:</label><input name="version" style="width:90px" placeholder="3.2.0" required></div>
<div class="row"><label>Notes:</label><input name="notes" style="width:400px" placeholder="what's new">
<button type="submit" class="act grn">⬆ UPLOAD RELEASE</button></div>
</form>
</div>
<div class="card" style="margin-top:14px"><h3>CURRENT RELEASE</h3><div id="relbox" class="mut">loading…</div></div>
</div>

</div>
<script>
let mode=0;
function tab(n){mode=n;for(let i=0;i<5;i++){document.getElementById('p'+i).style.display=i==n?'block':'none';document.getElementById('t'+i).className=i==n?'on':'';}load();}
function flash(ok,msg){const f=document.getElementById('flash');f.className='flash '+(ok?'ok':'bad');f.textContent=msg;setTimeout(()=>{f.className='flash';},3500);}
(function(){
 function barRow(label,val,mx,color){label=esc(label);var pct=Math.max(3,Math.round(val/mx*100));return '<div style="display:flex;align-items:center;gap:10px;margin:4px 0"><span style="min-width:150px;font-size:11px;color:#c8cdd8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+label+'</span><div style="flex:1;height:14px;background:rgba(255,255,255,.05);border-radius:8px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+(color||'linear-gradient(90deg,#aa8cff,#7c4dff)')+'"></div></div><b style="min-width:40px;text-align:right;font-size:11px;color:#7de8ff">'+val+'</b></div>';}
 async function loadAnalytics(){
  try{
   const r=await fetch('/admin/stats');if(r.status===401)return;
   const j=await r.json();if(!j.ok)return;
   const t=j.totals||{};
   document.getElementById('astats2').innerHTML='<div class="astat"><b>'+(t.users||0)+'</b><span>USERS</span></div><div class="astat"><b>'+(t.keys||0)+'</b><span>KEYS</span></div><div class="astat"><b>'+(t.devices||0)+'</b><span>DEVICES</span></div><div class="astat"><b>'+(t.comments||0)+'</b><span>COMMENTS</span></div>';
   const daily=(j.daily||[]);const mx=Math.max(1,...daily.map(d=>d.n));
   let ch='<div style="display:flex;align-items:flex-end;gap:5px;height:90px">';
   daily.forEach(d=>{const h=Math.max(4,Math.round(d.n/mx*80));ch+='<div title="'+d.d+': '+d.n+' events" style="flex:1;background:linear-gradient(180deg,#aa8cff,#7c4dff);border-radius:4px 4px 0 0;height:'+h+'px"></div>';});
   ch+='</div><div style="display:flex;gap:5px;margin-top:3px">';
   daily.forEach(d=>{ch+='<span style="flex:1;font-size:8.5px;color:#6a7183;text-align:center">'+d.d.slice(5)+'</span>';});
   ch+='</div>';
   document.getElementById('achart').innerHTML='<b style="color:#7de8ff;font-size:12px">EVENTS PER DAY</b>'+ch;
   const be=(j.byEvent||[]);const mx2=Math.max(1,...be.map(d=>d.n));
   document.getElementById('abyevent').innerHTML='<b style="color:#7de8ff;font-size:12px">BY EVENT (7 days)</b>'+be.map(d=>barRow(d.event,d.n,mx2)).join('');
   const tu=(j.topUsers||[]);const mx3=Math.max(1,...tu.map(d=>d.n));
   document.getElementById('atop').innerHTML='<b style="color:#7de8ff;font-size:12px">TOP USERS (7 days)</b>'+(tu.length?tu.map(d=>barRow(d.u||'?',d.n,mx3,'linear-gradient(90deg,#5adc78,#38b6ff)')).join(''):'<span class="mut" style="font-size:11px">none yet</span>');
   const rl=(j.rl||[]);
   document.getElementById('arl').innerHTML=(rl.length?rl.map(x=>{const p=x.key.split('|');const ip=p[2]||'?';return barRow('['+(p[1]||'?')+'] '+ip,x.cnt,Math.max(...rl.map(y=>y.cnt)),x.cnt>=15?'linear-gradient(90deg,#e25a5a,#ff8a5a)':undefined);}).join(''):'<span class="mut" style="font-size:11px">all quiet — no rate-limit pressure</span>');
  }catch(e){}
 }
 loadAnalytics();setInterval(loadAnalytics,60000);
})();
function expDate(days){if(!days)return null;const d=new Date();d.setDate(d.getDate()+parseInt(days));return d.toISOString().slice(0,10);}
async function makeKey(){const r=await fetch('/admin/key/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expires:expDate(document.getElementById('kexp').value),note:document.getElementById('knote').value})});const j=await r.json();flash(j.ok,'KEY CREATED: '+j.key);load();}
async function makeUser(){const r=await fetch('/admin/user/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:document.getElementById('uuser').value,password:document.getElementById('upass').value,expires:expDate(document.getElementById('uexp').value)})});const j=await r.json();flash(j.ok,j.ok?'USER CREATED':j.msg);load();}
function rowBtn(label,cls,fn){return '<button class="act '+cls+'" style="padding:4px 10px;font-size:11px" onclick="'+fn+'">'+label+'</button>';}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){if(c===String.fromCharCode(34))return "&quot;";return {"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;"}[c]||c;});}
async function load(){
 const r=await fetch('/admin/data');if(r.status==401){location.reload();return;}
 const j=await r.json();
 const ks=(j.keys||[]),us=(j.users||[]);
 const act=ks.filter(k=>!k.banned).length,bn=ks.filter(k=>k.banned).length,cr=us.reduce((a,x)=>a+(x.cracks||0),0);
 const as=document.getElementById('astats');
 if(as)as.innerHTML='<div class="astat grn"><b>'+us.length+'</b><span>TOTAL USERS</span></div><div class="astat"><b>'+ks.length+'</b><span>TOTAL KEYS</span></div><div class="astat grn"><b>'+act+'</b><span>ACTIVE KEYS</span></div><div class="astat'+(bn?' bad':'')+'"><b>'+bn+'</b><span>BANNED</span></div><div class="astat'+(cr?' warn':'')+'"><b style="color:'+(cr?'#ffc44d':'#7de8ff')+'">'+cr+'</b><span>CRACK TRIES</span></div>';
 document.getElementById('keys').innerHTML='<table><tr><th>KEY</th><th>EXPIRES</th><th>HWID</th><th>NOTE</th><th>SEEN</th><th>STATE</th><th></th></tr>'+
  j.keys.map(k=>'<tr><td class="k">'+k.key+'</td><td>'+(esc(k.expires)||'lifetime')+'</td><td>'+(esc(k.hwid)?'<span class="mut">'+esc(k.hwid).slice(0,10)+'…</span>':'open')+'</td><td>'+esc(k.note)+'</td><td>'+(esc(k.last_seen)||'-')+'</td><td>'+(k.banned?'<span class="bad">BANNED</span>':'<span class="ok">OK</span>')+'</td><td>'+
  rowBtn('COPY','','copyKey(\\''+k.key+'\\')')+' '+(k.banned?rowBtn('UNBAN','grn','banKey('+k.id+',false)'):rowBtn('BAN','red','banKey('+k.id+',true)'))+' '+
  (esc(k.hwid)?rowBtn('UNLOCK HWID','','unlockKey('+k.id+')'):'')+' '+rowBtn('DELETE','red','delKey('+k.id+')')+'</td></tr>').join('')+'</table>';
 document.getElementById('users').innerHTML='<table><tr><th>USERNAME</th><th>EMAIL</th><th>USAGE</th><th>EXPIRES</th><th>HWID</th><th>SEEN</th><th>STATE</th><th></th></tr>'+
  j.users.map(u=>'<tr><td class="k">'+esc(u.username)+'</td><td class="mut">'+(esc(u.email)||'-')+'</td><td class="mut">'+(esc(u.app)?esc(u.app)+' v'+(esc(u.version)||'1.0')+' • '+(u.days||1)+'d'+(u.cracks?' <span class="bad">CRACK ×'+u.cracks+'</span>':''):'-')+'</td><td>'+(esc(u.expires)||'lifetime')+'</td><td>'+(esc(u.hwid)?'<span class="mut">'+esc(u.hwid).slice(0,10)+'…</span>':'open')+'</td><td>'+(esc(u.last_seen)||'-')+'</td><td>'+(u.banned?'<span class="bad">BANNED</span>':'<span class="ok">OK</span>')+'</td><td>'+
  (u.banned?rowBtn('UNBAN','grn','banUser('+u.id+',false)'):rowBtn('BAN','red','banUser('+u.id+',true)'))+' '+
  (esc(u.hwid)?rowBtn('UNLOCK HWID','','unlockUser('+u.id+')'):'')+' '+rowBtn('SET PASS','','setPass('+u.id+')')+' '+rowBtn('DELETE','red','delUser('+u.id+')')+'</td></tr>').join('')+'</table>';
 document.getElementById('tools').innerHTML='<table><tr><th>USERNAME</th><th>TOOL</th><th>EXPIRES</th><th>USED</th><th>LAST SEEN</th><th></th></tr>'+
  (j.tools&&j.tools.length?j.tools.map(t=>'<tr><td class="k">'+esc(t.username)+'</td><td>'+(esc(t.app)||'-')+'</td><td>'+((esc(t.expires)&&(esc(t.expires)<new Date().toISOString().slice(0,10)))?'<span class="bad">'+esc(t.expires)+' EXPIRED</span>':(esc(t.expires)||'lifetime'))+'</td><td class="mut">'+(t.days_used||1)+'d</td><td class="mut">'+(esc(t.last_seen)||'-')+'</td><td>'+
  rowBtn("SET DAYS","","setTool('"+esc(t.username).replace(/'/g,"")+"','"+(esc(t.app)||"").replace(/'/g,"")+"')")+' '+rowBtn('REMOVE','red','delTool('+t.id+')')+'</td></tr>').join(''):'<tr><td colspan="6" class="mut">no tool licenses yet — tools auto-register here on first login</td></tr>')+'</table>';
 document.getElementById('devices').innerHTML='<table><tr><th>USERNAME</th><th>DEVICE NAME</th><th>APP</th><th>HWID</th><th>IP</th><th>LAST SEEN</th><th></th></tr>'+
  (j.devices&&j.devices.length?j.devices.map(d=>'<tr><td class="k">'+esc(d.username)+'</td><td>'+(esc(d.device)||'-')+'</td><td class="mut">'+(esc(d.app)||'-')+'</td><td class="mut">'+(esc(d.hwid)?esc(d.hwid).slice(0,12)+'…':'-')+'</td><td class="mut">'+(esc(d.ip)||'-')+'</td><td class="mut">'+(esc(d.last_seen)||'-')+'</td><td>'+
  rowBtn('UNLINK','red','delDevice('+d.id+')')+'</td></tr>').join(''):'<tr><td colspan="7" class="mut">no devices yet — will fill as users login from tools</td></tr>')+'</table>';
 document.getElementById('logs').innerHTML='<table><tr><th>TIME</th><th>EVENT</th><th>DETAIL</th><th>IP</th></tr>'+
  j.logs.map(l=>'<tr><td class="mut">'+esc(l.ts)+'</td><td class="'+(esc(l.event).includes('OK')||esc(l.event).includes('CREATE')||esc(l.event).includes('SENT')?'ok':'bad')+'">'+esc(l.event)+'</td><td>'+esc(l.detail)+'</td><td class="mut">'+(esc(l.ip)||'-')+'</td></tr>').join('')+'</table>';
 document.getElementById('pend').innerHTML = j.pending ? ('<table><tr><th>EMAIL</th><th>PURPOSE</th><th>CODE</th><th>EXPIRES</th><th>TRY</th><th></th></tr>'+
  j.pending.map(p=>'<tr><td>'+esc(p.email)+'</td><td class="mut">'+esc(p.purpose)+'</td><td class="k">'+esc(p.code)+'</td><td class="mut">'+(esc(p.expires_at)||'')+'</td><td>'+(p.attempts||0)+'</td><td>'+rowBtn('DELETE','red','delPend('+p.id+')')+'</td></tr>').join('')+'</table>') : '<span class="mut">no pending codes — D1 migration needed? (schema.sql v3)</span>';
}
function delPend(id){post('/admin/pending/delete',{id:id});}
async function mailTest(){const r=await fetch('/admin/mail/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to:document.getElementById('mtest').value})});const j=await r.json();flash(j.ok,j.msg);}
function copyKey(k){navigator.clipboard.writeText(k);flash(true,'copied: '+k);}
async function post(url,body){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json();flash(j.ok,j.msg||(j.ok?'OK':'failed'));load();return j;}
function banKey(id,on){post('/admin/key/ban',{id:id,on:on});}
function unlockKey(id){post('/admin/key/unlock',{id:id});}
function delKey(id){if(confirm('delete this key?'))post('/admin/key/delete',{id:id});}
function banUser(id,on){post('/admin/user/ban',{id:id,on:on});}
function unlockUser(id){post('/admin/user/unlock',{id:id});}
function setPass(id){const p=prompt('new password for this user (6+ chars):');if(p)post('/admin/user/setpass',{id:id,password:p});}
function delUser(id){if(confirm('delete this user?'))post('/admin/user/delete',{id:id});}
function delDevice(id){post('/admin/device/del',{id:id});}
function grantTool(){post('/admin/tool/set',{username:document.getElementById('tluser').value.trim(),app:document.getElementById('tlapp').value,days:parseInt(document.getElementById('tldays').value)||0});}
function setTool(u,a){const d=prompt('how many days for '+a+' of '+u+'? (0 = lifetime)');if(d!==null)post('/admin/tool/set',{username:u,app:a,days:parseInt(d)||0});}
function delTool(id){if(confirm('remove this tool license?'))post('/admin/tool/del',{id:id});}
async function logout(){await fetch('/admin/logout',{method:'POST'});location.reload();}
async function uplRel(){
 const f=document.getElementById('rfile').files[0];
 if(!f){flash(false,'Please select a file first');return;}
 const ver=document.getElementById('rver').value.trim();
 if(!ver){flash(false,'Please enter the version first');return;}
 const notes=document.getElementById('rnotes').value||'';
 const btn=document.querySelector('#p4 .grn');
 if(btn)btn.disabled=true;
 const fl=document.getElementById('flash');
 fl.className='flash ok';
 try{
  const buf=await f.arrayBuffer();
  const CH=64*1024;
  const total=Math.ceil(buf.byteLength/CH);
  for(let i=0;i<total;i++){
   fl.textContent='⬆ uploading part '+(i+1)+'/'+total+' …';
   const part=new Uint8Array(buf.slice(i*CH,(i+1)*CH));
   let bin='';const STEP=0x8000;
   for(let k=0;k<part.length;k+=STEP){bin+=String.fromCharCode.apply(null,part.subarray(k,k+STEP));}
   const b64=btoa(bin);
   const r=await fetch('/admin/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.name,ver:ver,notes:notes,part:i,total:total,size:f.size,data:b64})});
   const txt=await r.text();let j={};
   try{j=JSON.parse(txt);}catch(e){throw new Error('server blocked: '+txt.slice(0,60));}
   if(!j.ok)throw new Error(j.msg||'part failed');
  }
  fl.className='flash ok';
  fl.textContent='✅ RELEASE UPLOADED: v'+ver+' — the DOWNLOAD NOW button on your website is now LIVE!';
  setTimeout(()=>{fl.className='flash';},8000);
 }catch(e){
  fl.className='flash bad';
  fl.textContent='❌ UPLOAD FAILED: '+e.message+' — please click UPLOAD RELEASE again';
 }
 if(btn)btn.disabled=false;
 load();
}
async function relDelete(app){if(!confirm('delete release: '+app+' ?'))return;await post('/admin/release/delete',{app:app});renderRel();}
function renderRel(j){
 const b=document.getElementById('relbox'); if(!b)return;
 fetch('/admin/releases').then(r=>r.json()).then(j2=>{
  if(!j2.releases||!j2.releases.length){b.innerHTML='<span class="bad">no release uploaded yet</span>';return;}
  b.innerHTML='<table><tr><th>TOOL</th><th>FILE</th><th>VERSION</th><th>SIZE</th><th>UPLOADED</th><th></th></tr>'+
   j2.releases.map(x=>'<tr><td class="k">'+x.app+'</td><td>'+x.name+'</td><td>v'+x.version+'</td><td>'+x.sizeMb+' MB</td><td class="mut">'+x.date+'</td><td>'+
   '<a class="act" style="text-decoration:none;padding:4px 10px;font-size:11px" href="/download?app='+x.app+'" download>\u2b07 DOWNLOAD</a> '+
   '<a class="act" style="text-decoration:none;padding:4px 10px;font-size:11px" href="/api/update?app='+x.app+'" target="_blank">🔗 UPDATE LINK</a> '+
   rowBtn('DELETE','red','relDelete(\\''+x.app+'\\')')+'</td></tr>').join('')+'</table>'+
   '<div class="mut" style="margin-top:8px">Auto-update link for each tool: <span class="k">'+location.origin+'/api/update?app=TOOLID</span> — put this link in the tool, it will auto-update whenever you upload a new version with the same Tool ID.</div>';
 }).catch(function(){b.innerHTML='<span class="bad">failed to load releases</span>';});
}
let regOpen="1", regDays="0";
async function toggleReg(){regOpen = regOpen==="1" ? "0" : "1"; await post('/admin/setting',{name:'regOpen',value:regOpen}); paintReg();}
function paintReg(){const b=document.getElementById('regbtn');if(!b)return;b.textContent='REGISTRATION: '+(regOpen==="1"?'ON ✓':'OFF ✗');b.className='act '+(regOpen==="1"?'grn':'red');}
document.addEventListener('change',async e=>{if(e.target&&e.target.id==='regexp'){regDays=e.target.value;await post('/admin/setting',{name:'regDays',value:regDays});}});
function afList(){fetch('/admin/files').then(r=>r.json()).then(j=>{var h='';(j.items||[]).forEach(function(it){h+='<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #1d2230;font-size:12px"><b style="color:#7de8ff">'+esc(it.name)+'</b><span class="mut">'+esc(it.size||'')+'</span><a href="'+it.url+'" target="_blank" rel="noopener" style="color:#8a93a8;font-size:10.5px;margin-left:auto">open link</a><button class="act" data-id="'+it.id+'" onclick="afDel(this.dataset.id)" style="padding:4px 10px;font-size:10px;color:#e25a5a;border-color:#3a2222">DEL</button></div>';});document.getElementById('aflist').innerHTML=h||'<div class="mut" style="font-size:11px">no extra files yet — add one above</div>';}).catch(function(){});}
function rafDraw(){fetch('/admin/raffle',{method:'POST'}).then(r=>r.json()).then(j=>{var st=document.getElementById('rafst'),o=document.getElementById('rafout');if(!j.ok){st.textContent=j.msg||'failed';return;}st.textContent='drawn ✓';o.innerHTML='🏆 WINNER: <b style="color:#5adc78">'+esc(j.winner)+'</b> — pool had '+j.entries+' users, pool cleared';}).catch(function(){document.getElementById('rafst').textContent='failed';});}
function afAdd(){var n=document.getElementById('afname').value.trim(),s=document.getElementById('afsize').value.trim(),u=document.getElementById('afurl').value.trim();
 fetch('/admin/files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,size:s,url:u})}).then(r=>r.json()).then(j=>{flash(j.ok,j.msg||'');if(j.ok){document.getElementById('afname').value='';document.getElementById('afsize').value='';document.getElementById('afurl').value='';afList();}}).catch(function(){});}
function afDel(id){fetch('/admin/files/del',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})}).then(r=>r.json()).then(j=>{flash(j.ok,j.msg||'');afList();}).catch(function(){});}
function rnGen(){var v=document.getElementById('rnver').value.trim(),raw=document.getElementById('rnraw').value,st=document.getElementById('rnst');
 if(!raw.trim()){flash(false,'paste the raw changes first');return;}
 st.textContent='thinking&hellip;';st.innerHTML='thinking&hellip;';
 fetch('/admin/notes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ver:v,raw:raw})}).then(r=>r.json()).then(j=>{var o=document.getElementById('rnout');if(!j.ok){st.textContent=j.msg||'failed';return;}st.textContent='done ✓';o.style.display='block';o.textContent=j.notes;document.getElementById('rncopy').style.display='inline-block';}).catch(function(){st.textContent='failed';});}
function rnCopy(){var o=document.getElementById('rnout');if(!o)return;try{navigator.clipboard.writeText(o.textContent);flash(true,'release notes copied');}catch(e){}}
afList();
const _origLoad=load;
load=async function(){const r=await fetch('/admin/data');if(r.status==401){location.reload();return;}const j=await r.json();
 if(j.settings){regOpen=j.settings.regOpen;regDays=j.settings.regDays;}
 paintReg();const se=document.getElementById('regexp');if(se)se.value=regDays;
 if(typeof renderRel==='function')renderRel(j);
 await _origLoad();}
load();
</script></body></html>`;
