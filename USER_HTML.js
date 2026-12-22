const USER_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>PAIN EXTERNAL PREMIUM PANEL — USER HUB</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0b0b12;color:#c8cdd8;font-family:'Segoe UI',Arial,sans-serif;min-height:100vh;overflow-x:hidden}
body::before{content:'';position:fixed;left:-140px;top:-160px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(0,140,255,.16),transparent 70%);filter:blur(50px);animation:orb1 22s ease-in-out infinite alternate;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;right:-180px;top:340px;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(0,230,140,.10),transparent 70%);filter:blur(60px);animation:orb2 26s ease-in-out infinite alternate;pointer-events:none;z-index:0}
@keyframes orb1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(120px,80px) scale(1.18)}100%{transform:translate(40px,180px) scale(.94)}}
@keyframes orb2{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-140px,-70px) scale(1.12)}100%{transform:translate(-50px,-170px) scale(1.25)}}
.bar{background:#16161e;border-bottom:2px solid #38b6ff;padding:14px 22px;display:flex;align-items:center;gap:14px}
.bar h1{color:#5ac8ff;font-size:19px;letter-spacing:1px}
.bar .tag{background:#38b6ff;color:#0d0d13;font-weight:bold;font-size:11px;padding:3px 10px;border-radius:10px}
.card{background:linear-gradient(150deg,rgba(26,26,38,.85),rgba(16,16,24,.92));border:1px solid rgba(0,180,255,.22);border-radius:16px;padding:24px;width:100%;max-width:420px;margin:40px auto;backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.5),0 0 30px rgba(0,180,255,.12);position:relative;z-index:1}
h3{color:#38b6ff;margin-bottom:12px;font-size:14px;text-transform:uppercase;letter-spacing:1px}
input{background:rgba(24,24,34,.9);color:#fff;border:1px solid rgba(0,180,255,.2);padding:10px;border-radius:8px;font-family:Consolas,monospace;width:100%;margin:6px 0;transition:.25s;outline:none}
input:focus{border-color:#38b6ff;box-shadow:0 0 0 3px rgba(0,180,255,.15),0 0 18px rgba(0,180,255,.18)}
button{background:linear-gradient(150deg,rgba(38,38,54,.9),rgba(24,24,34,.95));color:#7de8ff;border:1px solid rgba(0,180,255,.5);padding:11px 16px;cursor:pointer;font-weight:bold;border-radius:8px;width:100%;margin:8px 0;transition:.25s;letter-spacing:.5px}
button:hover{background:linear-gradient(150deg,#38b6ff,#00e5ff);color:#0d0d13;transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,180,255,.35)}
button.grn{border-color:#5adc78;color:#5adc78}button.grn:hover{background:#5adc78;color:#0d0d13}
.tabs{display:flex;gap:8px;margin-bottom:16px}
.tabs button{width:auto;flex:1;margin:0;padding:9px 4px;font-size:11px}
.tabs button.on{background:#38b6ff;color:#0d0d13}
.msg{padding:10px;border-radius:5px;display:none;margin:8px 0;font-size:13px}
.msg.ok{display:block;background:#0f2013;border:1px solid #5adc78;color:#5adc78}
.msg.bad{display:block;background:#201010;border:1px solid #e25a5a;color:#e25a5a}
.cred{background:#101018;border:1px dashed #38b6ff;border-radius:6px;padding:14px;margin:10px 0;font-family:Consolas,monospace;font-size:14px;display:none;line-height:1.9}
.cred .k{color:#5ac8ff;font-weight:bold}
.mut{color:#6a7183;font-size:12px;line-height:1.7}
.step{display:none}.step.on{display:block;animation:fadeUp .5s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.bar{background:#16161e;border-bottom:2px solid #38b6ff;padding:12px 22px;display:flex;align-items:center;gap:14px}
.bar h1{color:#5ac8ff;font-size:19px;letter-spacing:1px}
.bk{margin-left:auto;background:#1a1a24;border:1px solid #38b6ff;color:#38b6ff;padding:8px 18px;border-radius:5px;text-decoration:none;font-weight:bold;font-size:12px}
.bk:hover{background:#38b6ff;color:#0d0d13}
#fx{position:fixed;inset:0;pointer-events:none;z-index:2}
.ripple{position:fixed;width:16px;height:16px;border-radius:50%;border:2px solid rgba(0,200,255,.55);box-shadow:0 0 18px rgba(0,200,255,.5);pointer-events:none;z-index:98;transform:translate(-50%,-50%) scale(0);animation:rip .9s ease-out forwards}
@keyframes rip{to{transform:translate(-50%,-50%) scale(15);opacity:0}}
.pwrap{background:rgba(255,255,255,.03);border:1px solid rgba(0,180,255,.25);border-radius:14px;padding:16px;margin:10px 0;display:none;backdrop-filter:blur(10px);box-shadow:0 14px 40px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.08)}
.phead{display:flex;align-items:center;gap:14px;margin-bottom:12px}
.pav{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#5adc78);color:#04060c;font-weight:900;font-size:27px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 26px rgba(0,180,255,.55);flex:none}
.pmeta{min-width:0}
.pname{color:#fff;font-weight:900;font-size:20px;letter-spacing:1px;word-break:break-all}
.pbadge{display:inline-block;font-size:9.5px;font-weight:bold;padding:4px 10px;border-radius:10px;letter-spacing:1px;margin-top:5px}
.pbadge.ok{background:rgba(90,220,120,.14);border:1px solid #5adc78;color:#5adc78}
.pbadge.bad{background:rgba(226,90,90,.14);border:1px solid #e25a5a;color:#e25a5a}
.pbar{height:9px;background:rgba(255,255,255,.08);border-radius:6px;overflow:hidden;margin:12px 0 4px}
.pfill{height:100%;width:0;background:linear-gradient(90deg,#38b6ff,#5adc78);border-radius:6px;box-shadow:0 0 14px rgba(0,180,255,.65);transition:width 1.2s ease}
.ptiles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:14px}
.pt{background:rgba(255,255,255,.05);border:1px solid rgba(0,180,255,.2);border-radius:10px;padding:10px 6px;text-align:center;transition:.25s}
.pt:hover{border-color:rgba(0,180,255,.55);background:rgba(0,180,255,.07);transform:translateY(-2px)}
.pt b{display:block;color:#7de8ff;font-size:13.5px;font-weight:900;word-break:break-all}
.pt span{color:#6a7183;font-size:9px;letter-spacing:1px;text-transform:uppercase}
@media(min-width:480px){.ptiles{grid-template-columns:repeat(3,1fr)}}
input:focus,textarea:focus,select:focus{border-color:#38b6ff!important;box-shadow:0 0 0 3px rgba(0,180,255,.2),0 0 22px rgba(0,180,255,.3)!important;outline:none!important;background:rgba(0,140,255,.06)!important;transition:box-shadow .2s,border-color .2s,background .2s}
/* ===== premium user hub ===== */
body{background:#08090d;background-image:linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px);background-size:52px 52px}
.bar{position:sticky;top:0;z-index:40;background:rgba(8,11,18,.84);backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);border-bottom:1px solid rgba(0,180,255,.16);box-shadow:0 10px 30px rgba(0,0,0,.4);position:relative}
.bar:after{content:'';position:absolute;left:0;bottom:-1px;height:2px;width:100%;background:linear-gradient(90deg,transparent,#38b6ff,#7de8ff,transparent);opacity:.7}
.bar h1{font-size:17px;letter-spacing:2px;background:linear-gradient(100deg,#fff,#7de8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.bsp{flex:1}
.bar .ticons{display:flex;align-items:center;gap:8px}
.bar .ticons .tico{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#a8b0c2;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:.2s;flex:none;padding:0}
.bar .ticons .tico:hover{color:#fff;border-color:rgba(0,180,255,.55);background:rgba(0,180,255,.12);box-shadow:0 0 14px rgba(0,180,255,.2)}
@media(max-width:400px){.bar h1{font-size:12px;letter-spacing:1px}.bar .ticons{display:none}.bar{padding:10px 12px;gap:8px}.bar .bk{font-size:10px;padding:8px 12px;white-space:nowrap}}
.bk{background:rgba(0,180,255,.08);border:1px solid rgba(0,180,255,.4);color:#7de8ff;border-radius:22px;padding:9px 18px;font-size:11.5px;letter-spacing:1px;transition:.2s;font-weight:800}
.bk:hover{background:rgba(0,180,255,.18);box-shadow:0 0 18px rgba(0,180,255,.25)}
.card{max-width:960px;padding:28px;border-radius:20px;border-color:rgba(0,180,255,.28);background:linear-gradient(160deg,rgba(20,28,44,.72),rgba(10,14,22,.9));box-shadow:0 30px 90px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.07);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.tabs{gap:6px;background:rgba(255,255,255,.03);padding:5px;border-radius:14px;border:1px solid rgba(255,255,255,.06)}
.tabs button{flex:1;background:transparent;border:none;color:#8a93a8;font-weight:800;font-size:11px;letter-spacing:1.2px;padding:10px 8px;border-radius:10px;cursor:pointer;transition:.2s;font-family:inherit;white-space:nowrap}
.tabs button.on{background:linear-gradient(135deg,rgba(0,140,255,.22),rgba(0,180,255,.12));color:#fff;box-shadow:inset 0 0 0 1px rgba(0,180,255,.45)}
.pwrap{background:linear-gradient(155deg,rgba(0,140,255,.1),rgba(255,255,255,.02) 55%),rgba(10,14,22,.6);border-radius:18px;padding:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.ptiles{grid-template-columns:repeat(3,1fr);gap:10px}
.pt{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px 10px;transition:.2s}
.pt:hover{border-color:rgba(0,180,255,.45);background:rgba(0,140,255,.08);transform:translateY(-2px)}
.pt b{font-size:17px;background:linear-gradient(120deg,#fff,#7de8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.pt span{font-size:8.5px;letter-spacing:1.4px;color:#8a93a8}
.pbar{height:8px;border-radius:8px}
.pfill{background:linear-gradient(90deg,#38b6ff,#5adc78);box-shadow:0 0 12px rgba(56,182,255,.6);transition:width .8s cubic-bezier(.2,.8,.3,1)}
.grn{border-radius:11px;font-weight:800;letter-spacing:1px;cursor:pointer;transition:.2s}
.grn:hover{filter:brightness(1.12);box-shadow:0 10px 30px rgba(90,220,120,.25)}
.v27grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;text-align:left}
.v27card{background:linear-gradient(160deg,rgba(0,140,255,.07),rgba(255,255,255,.02));border:1px solid rgba(0,180,255,.22);border-radius:14px;padding:14px;transition:.2s}
.v27card:hover{border-color:rgba(0,180,255,.45);box-shadow:0 10px 30px rgba(0,80,160,.15)}
.v27card h4{margin:0 0 8px;font-size:10.5px;letter-spacing:1.6px;color:#7de8ff}
.v27card .qa{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.v27card .qa a,.v27card .qa button{display:flex;align-items:center;gap:7px;justify-content:flex-start;padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#cfe0ef;font-size:11.5px;font-weight:700;text-decoration:none;cursor:pointer;transition:.2s;font-family:inherit;text-align:left}
.v27card .qa a:hover,.v27card .qa button:hover{border-color:rgba(0,180,255,.5);color:#fff;background:rgba(0,140,255,.12)}
.v27list{margin:0;padding:0;list-style:none;color:#a8b0c0;font-size:11.5px;line-height:1.9}
.v27list li:before{content:'\\2713';color:#5adc78;font-weight:900;margin-right:7px}
.v27badge{display:inline-block;font-size:9px;letter-spacing:1.2px;padding:3px 9px;border-radius:8px;font-weight:800}
.v27cta{display:inline-block;margin-top:10px;padding:9px 16px;border-radius:10px;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:800;font-size:11px;letter-spacing:1px;text-decoration:none;box-shadow:0 8px 24px rgba(0,180,255,.3)}
@media(max-width:640px){.v27grid{grid-template-columns:1fr}.ptiles{grid-template-columns:repeat(2,1fr)}.card{padding:18px}}
</style></head><body>
<canvas id="fx"></canvas><div class="bar"><a href="/" style="text-decoration:none"><h1 style="cursor:pointer">PAIN EXTERNAL PREMIUM PANEL</h1></a><span class="tag" style="background:#38b6ff;color:#0d0d13;font-weight:bold;font-size:11px;padding:3px 10px;border-radius:10px">PREMIUM</span><span class="bsp"></span><div class="ticons"></div><a class="bk" href="/">← BACK TO HOME</a></div>
<div class="card">
<div class="tabs">
<button id="bt0" class="on" onclick="stab(0)">CREATE ACCOUNT</button>
<button id="bt1" onclick="stab(1)">LOGIN</button>
<button id="bt2" onclick="stab(2)">FORGOT PASSWORD</button>
</div>
<div id="msg" class="msg"></div>

<div id="s0" class="step on">
  <h3>Register with Gmail</h3>
  <input id="remail" placeholder="your@gmail.com">
  <input id="ruser" placeholder="choose a username (3+ chars)" oninput="v25ustat(this)">
  <input id="rpass" type="password" placeholder="choose a password (6+ chars)" oninput="v25pwbar(this)"> <button type="button" id="rdice" title="generate strong password" style="font-size:9px;padding:6px 10px;border-radius:8px;border:1px solid rgba(167,139,250,.5);background:rgba(167,139,250,.08);color:#c4b5fd;font-weight:800;cursor:pointer">GEN</button>
  <script>(function(){var t=setInterval(function(){var d=document.getElementById('rdice');if(!d)return;clearInterval(t);d.onclick=function(){var cs='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%&*';var p='';for(var i=0;i<12;i++)p+=cs[Math.floor(Math.random()*cs.length)];var r=document.getElementById('rpass');r.type='text';r.value=p;r.dispatchEvent(new Event('input'));};},1200);})();</script>
  <button onclick="sendCode()">GET VERIFICATION CODE</button>
  <input id="rcode" placeholder="6-digit code from your email">
  <button class="grn" onclick="verifyCode()">VERIFY &amp; CREATE ACCOUNT</button>
  <div id="cred" class="cred"></div>
  <div class="mut">Same username &amp; password works in the tool and on this website.<br>One Gmail = one account.</div>
</div>

<div id="s1" class="step">
  <h3>Login</h3>
  <div id="lbox">
  <input id="luser" placeholder="username">
  <input id="lpass" type="password" placeholder="password">
  <button onclick="dologin()">LOGIN</button>
  <a class="dcbtn" href="https://discord.com/oauth2/authorize?client_id=1572905382760816750&response_type=code&redirect_uri=https://pain-auth.ahmedrahasin.workers.dev/api/oauth&scope=identify" style="display:flex;align-items:center;justify-content:center;gap:9px;margin-top:10px;background:rgba(88,101,242,.15);border:1px solid rgba(88,101,242,.55);color:#aab2ff;font-weight:800;letter-spacing:1px;font-size:12.5px;padding:12px;border-radius:10px;text-decoration:none;transition:.25s" onmouseover="this.style.background='rgba(88,101,242,.3)'" onmouseout="this.style.background='rgba(88,101,242,.15)'"><svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.9 3l-.2.5a13.4 13.4 0 0 1 4 2A17.6 17.6 0 0 0 12 3.8c-2.8 0-5.4.6-7.7 1.7a13.4 13.4 0 0 1 4-2L8.1 3a19.8 19.8 0 0 0-4.4 1.4C1.3 8.6.7 12.6 1 16.6a20 20 0 0 0 6 3l.8-1.3a12.8 12.8 0 0 1-2.2-1l.5-.4a14.2 14.2 0 0 0 11.8 0l.5.4a12.8 12.8 0 0 1-2.2 1l.8 1.3a20 20 0 0 0 6-3c.4-4.6-.7-8.6-2.7-12.2zM8.7 14.2c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm6.6 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/></svg>LOGIN WITH DISCORD</a>
  <div class="mut">Use the username &amp; password from your registration email.</div>
  </div>
  <div id="udash" style="display:none">
    <div id="uinfo" class="cred"></div>
    <div id="utools" class="cred"></div>
    <h3>Change password</h3>
    <input id="cnew" type="password" placeholder="new password (6+ chars)">
    <button class="grn" onclick="dochpass()">CHANGE PASSWORD</button>
    <button style="border-color:#e25a5a;color:#e25a5a" onclick="ulogout()">LOGOUT</button>
  </div>
</div>

<div id="s2" class="step">
  <h3>Reset password</h3>
  <input id="fuser" placeholder="username">
  <button onclick="sendReset()">SEND RESET CODE TO MY GMAIL</button>
  <input id="fcode" placeholder="reset code from your email">
  <input id="fnew" type="password" placeholder="new password (6+ chars)">
  <button class="grn" onclick="doReset()">SET NEW PASSWORD</button>
  <div class="mut">Max 3 reset attempts per day.</div>
</div>
</div>
<div class="mut" style="text-align:center;margin:0 auto 30px">PAIN AUTH — secured self-hosted authentication<br>Developed by <b style="color:#7de8ff">RAHASIN AHMED</b></div>
<script>
function stab(n){for(let i=0;i<3;i++){document.getElementById('s'+i).className='step'+(i==n?' on':'');document.getElementById('bt'+i).className=i==n?'on':'';}}
(function(){
 var rp=document.getElementById('rpass');if(!rp)return;
 var bar=document.createElement('div');bar.style.cssText='height:6px;border-radius:6px;background:rgba(255,255,255,.08);margin-top:6px;overflow:hidden;display:none';
 var fill=document.createElement('div');fill.style.cssText='height:100%;width:0;transition:.3s;background:#e25a5a';bar.appendChild(fill);
 var txt=document.createElement('div');txt.style.cssText='font-size:9.5px;letter-spacing:1px;color:#8a93a8;margin-top:3px;text-align:left';
 rp.parentNode.insertBefore(bar,rp.nextSibling);rp.parentNode.insertBefore(txt,bar.nextSibling);
 rp.addEventListener('input',function(){var v=rp.value;var s=0;
  if(v.length>=6)s++;if(v.length>=10)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
  var pct=s*20;var col=s<3?'#e25a5a':(s<4?'#ffc46e':'#5adc78');var lbl=s<3?'WEAK':(s<4?'GOOD':'ELITE');
  if(!v){bar.style.display='none';txt.textContent='';return;}
  bar.style.display='block';fill.style.width=pct+'%';fill.style.background=col;txt.textContent='PASSWORD: '+lbl;txt.style.color=col;});
})();
function show(ok,m){const f=document.getElementById('msg');f.className='msg '+(ok?'ok':'bad');f.style.display='block';f.textContent=m;}
async function post(url,body){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});return await r.json();}
async function sendCode(){const em=document.getElementById('remail').value.trim();if(!em){show(false,'enter your gmail first');return;}show(true,'sending code to '+em+' …');const j=await post('/api/reg/email',{email:em});show(j.ok,j.msg);}
function v25ustat(ic){var un=(ic.value||'').trim();var st=document.getElementById('v25ustat');if(!st){st=document.createElement('div');st.id='v25ustat';st.style.cssText='font-size:10px;margin-top:4px;letter-spacing:1px;font-family:JetBrains Mono,monospace';ic.parentNode.insertBefore(st,ic.nextSibling);}
 if(!un){st.textContent='';return;}
 if(!/^[a-zA-Z0-9_]{3,20}$/.test(un)){st.textContent='✗ 3-20 chars, letters/numbers/_ only';st.style.color='#ff6b6b';return;}
 st.textContent='checking…';st.style.color='#8a93a8';
 clearTimeout(st._t);st._t=setTimeout(function(){fetch('/api/checkuser?u='+encodeURIComponent(un)).then(function(r){return r.json()}).then(function(j){if(!j.valid){st.textContent='✗ 3-20 chars, letters/numbers/_ only';st.style.color='#ff6b6b';}else if(j.taken){st.textContent='✗ username already taken';st.style.color='#ff6b6b';}else{st.textContent='✓ username available!';st.style.color='#5adc78';}}).catch(function(){st.textContent='';});},500);}
function v25pwbar(ic){var pw=ic.value||'';var bar=document.getElementById('v25pwbar');if(!bar){bar=document.createElement('div');bar.id='v25pwbar';bar.style.cssText='margin-top:6px';ic.parentNode.insertBefore(bar,ic.nextSibling);}
 var sc=0;if(pw.length>=6)sc++;if(pw.length>=10)sc++;if(/[A-Z]/.test(pw))sc++;if(/[0-9]/.test(pw))sc++;if(/[^a-zA-Z0-9]/.test(pw))sc++;
 var nm=['VERY WEAK','WEAK','OK','GOOD','STRONG','FORTRESS'][sc];
 var cl=['#ff6b6b','#ff6b6b','#ffc46e','#ffc46e','#5adc78','#5adc78'][sc];
 bar.innerHTML=pw?'<div style="display:flex;gap:4px">'+[0,1,2,3,4].map(function(i){return '<div style="flex:1;height:4px;border-radius:3px;background:'+(i<sc?cl:'rgba(255,255,255,.08)')+'"></div>';}).join('')+'</div><div style="font-size:9px;letter-spacing:1px;color:'+cl+';margin-top:3px;font-family:JetBrains Mono,monospace">'+nm+'</div>':'';}
function v25egg(e){var s=String.fromCharCode(112,97,105,110);v25egg._b=(v25egg._b||'')+e.key;if(v25egg._b.length>4)v25egg._b=v25egg._b.slice(-4);
 if(v25egg._b===s){v25egg._b='';toastMsg('💀 PAIN CODE ACTIVATED!');for(var i=0;i<40;i++){(function(k){var d=document.createElement('div');d.textContent=['💀','🔥','⚡','💎','👻','🎵'][k%6];d.style.cssText='position:fixed;z-index:999999;font-size:'+(14+Math.random()*18)+'px;left:'+(Math.random()*100)+'vw;top:-40px;pointer-events:none;transition:all '+(2+Math.random()*2)+'s linear';document.body.appendChild(d);setTimeout(function(){d.style.top='110vh';d.style.transform='rotate('+(Math.random()*720-360)+'deg)';d.style.opacity='0';},30);setTimeout(function(){d.remove();},4200);})(i);}}}
document.addEventListener('keydown',v25egg);
async function verifyCode(){const j=await post('/api/reg/verify',{email:document.getElementById('remail').value.trim(),code:document.getElementById('rcode').value.trim(),username:document.getElementById('ruser').value.trim(),password:document.getElementById('rpass').value.trim()});
 if(j.ok){show(true,'Account created! Confirmation sent to your email.');const c=document.getElementById('cred');c.style.display='block';c.innerHTML='USERNAME: <span class="k">'+j.username+'</span><br><span class="mut">Now login with this username &amp; password — in the tool and here.</span>';document.getElementById('luser').value=j.username;}
 else show(false,j.msg);}
let curUser="",curPass="";
function renderDash(j){var u=j.username||curUser;var ui=document.getElementById('uinfo');ui.className='pwrap';ui.style.display='block';
var exp=(j.expires||'lifetime'),left=null;
if(exp!=='lifetime'){left=Math.max(0,Math.ceil((new Date(exp+'T00:00:00Z').getTime()-Date.now())/86400000));}
var valid=(left===null||left>0);var upd=(j.version&&!String(j.version).startsWith('3.2')&&!String(j.version).startsWith('3.3')&&j.app);
var pct=(left===null)?100:Math.min(100,Math.max(3,Math.round(left/(j.days||1)*100)));
var last=(j.last_seen||'-'),created=(j.created_at||'-'),cracks=(j.cracks||0);
ui.innerHTML=(upd?'<div class="cred" style="border-color:#ffc46e;color:#ffc46e;font-size:11px">&#11014; UPDATE AVAILABLE &mdash; latest build is v3.2.x &mdash; get it from Discord!</div>':'')+'<div class="phead"><div class="pav">'+u.charAt(0).toUpperCase()+'</div><div class="pmeta"><div class="pname">'+u+'</div><span class="pbadge '+(valid?'ok':'bad')+'">'+(valid?'&#10004; VALID LICENSE':'&#10008; EXPIRED')+'</span></div></div>'
+'<div class="pbar"><div class="pfill" id="pfill"></div></div><div class="mut" style="text-align:center">'+(left===null?'&#9854; LIFETIME &mdash; never expires':'&#9200; '+left+' day'+(left==1?'':'s')+' remaining &mdash; renew from Discord!')+'</div>'
+'<div class="ptiles">'
+'<div class="pt"><b>'+(left===null?'&#8734;':left)+'</b><span>'+(left===null?'LIFETIME':'DAYS LEFT')+'</span></div>'
+'<div class="pt"><b>'+(j.app||'-')+'</b><span>APP</span></div>'
+'<div class="pt"><b>v'+(j.version||'1.0')+'</b><span>VERSION</span></div>'
+'<div class="pt"><b>'+last+'</b><span>LAST USED</span></div>'
+'<div class="pt"><b>'+created+'</b><span>MEMBER SINCE</span></div>'
+'<div class="pt'+(cracks?'':' ')+'"><b style="color:'+(cracks?'#e25a5a':'#7de8ff')+'">'+cracks+'</b><span>CRACK TRIES</span></div>'
+'</div>'+(cracks?'<div class="mut" style="margin-top:8px;color:#e25a5a">&#9888; Crack attempts were detected on this account &mdash; protect your password!</div>':'');
setTimeout(function(){var pf=document.getElementById('pfill');if(pf)pf.style.width=pct+'%';},80);
 document.getElementById('utools').innerHTML='<div style="margin-top:14px;padding-top:12px;border-top:1px solid #2a2a33"><b style="color:#5adc78">USING TOOLS:</b>'+(j.tools&&j.tools.length?('<table style="margin-top:8px;width:100%"><tr><th>TOOL</th><th>MAYAD (EXPIRES)</th><th>USED</th></tr>'+j.tools.map(t=>'<tr><td class="k">'+(t.app||'-')+'</td><td>'+(t.expired?'<span class="bad">'+(t.eff||'')+' EXPIRED</span>':(t.eff?'<span class="ok">'+t.eff+'</span> — '+Math.max(0,Math.ceil((new Date(t.eff+'T00:00:00Z').getTime()-Date.now())/86400000))+'d left'+(t.expires?'':' <span class="mut">(account default)</span>'):'<span class="ok">lifetime</span>'))+'</td><td class="mut">'+(t.days_used||1)+'d</td></tr>').join('')+'</table>'):'<div class="mut" style="margin-top:6px">no tools used yet — login from the tool to register</div>')+'</div>';}
var _rd24=renderDash;
renderDash=function(j){try{_rd24(j);}catch(e){} try{v24d(j);}catch(e){}};
// v26 bridge cards: tickets + drop alerts
  function v26d(j){
    var host=document.getElementById('udash'); if(!host) return; if(document.getElementById('v26cards')) return;
    var xp=document.getElementById('xpw');
    var wrap=document.createElement('div'); wrap.style.cssText='margin-top:10px;display:flex;flex-direction:column;gap:8px;text-align:left';
    var tcard=document.createElement('div'); tcard.style.cssText='border:1px solid rgba(0,180,255,.3);border-radius:11px;padding:9px 11px;background:rgba(0,180,255,.05);font-size:11px';
    tcard.innerHTML='<b style="color:#7de8ff;font-size:10px;letter-spacing:1.2px">🎫 MY DISCORD TICKETS</b><div id="tkrow" style="margin-top:5px;color:#8fa0b6">checking…</div>';
    var acard=document.createElement('div'); acard.style.cssText='border:1px solid rgba(255,196,110,.28);border-radius:11px;padding:9px 11px;background:rgba(255,196,110,.05);font-size:11px';
    acard.innerHTML='<b style="color:#ffc46e;font-size:10px;letter-spacing:1.2px">🔔 DROP ALERTS (per app)</b><div id="subrow" style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;color:#8fa0b6">loading…</div><button id="subsave" style="margin-top:7px;font-size:9px;letter-spacing:1px;padding:4px 10px;border-radius:8px;border:1px solid rgba(255,196,110,.5);background:rgba(255,196,110,.1);color:#ffc46e;font-weight:800;cursor:pointer">SAVE ALERTS</button>';
    wrap.id='v26cards'; wrap.appendChild(tcard); wrap.appendChild(acard); if(xp&&xp.parentNode)xp.parentNode.insertBefore(wrap,xp.nextSibling); else host.appendChild(wrap);
    fetch('/api/tickets').then(function(r){return r.json()}).then(function(j){
      var row=document.getElementById('tkrow'); if(!row)return;
      if(!j.ok){row.textContent='login required';return;}
      if(!(j.items||[]).length){row.innerHTML='no ticket yet — open one in <b style="color:#7de8ff">#create-ticket</b> on Discord and it appears here automatically.';return;}
      row.innerHTML=j.items.map(function(t){
        var st=t.status==='open'?'<span style="color:#5adc78">● open</span>':'<span style="color:#8a93a8">archived</span>';
        return '<div style="padding:4px 0;border-top:1px solid rgba(255,255,255,.06)">'+st+' <b style="color:#cfe6ff">#'+String(t.name||'').replace(/[<>&]/g,'')+'</b> <span style="color:#6b7a90">'+String(t.last_ts||'').slice(0,16)+'</span><div style="color:#8fa0b6">'+String(t.preview||'').replace(/[<>&]/g,'')+'</div></div>';
      }).join('');
    }).catch(function(){});
    var APPS=['OB55','PAIN','DUMPER','AI','ALL'];
    fetch('/api/subs').then(function(r){return r.json()}).then(function(j){
      var row=document.getElementById('subrow'); if(!row)return;
      var have=(j&&j.apps)||[];
      row.innerHTML=APPS.map(function(a){return '<label style="display:flex;align-items:center;gap:4px;padding:3px 7px;border:1px solid rgba(255,255,255,.12);border-radius:8px;cursor:pointer;font-size:10px"><input type="checkbox" data-app="'+a+'" '+(have.indexOf(a)>=0?'checked':'')+'>'+a+'</label>';}).join('');
      var sb=document.getElementById('subsave');
      if(sb)sb.onclick=function(){
        var on=[];row.querySelectorAll('input[data-app]').forEach(function(c){if(c.checked)on.push(c.getAttribute('data-app'));});
        fetch('/api/subs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({apps:on})}).then(function(r){return r.json()}).then(function(o){sb.textContent=o.ok?'SAVED ✓':'ERR';setTimeout(function(){sb.textContent='SAVE ALERTS';},1600);}).catch(function(){});
      };
    }).catch(function(){});
  }
  var _rd26=renderDash;
  renderDash=function(j){try{_rd26(j);}catch(e){} try{v26d(j);}catch(e){}}
  var _rd27=renderDash;
  renderDash=function(j){try{_rd27(j);}catch(e){} try{v27d(j);}catch(e){}};
  function v27d(j){
    var host=document.getElementById('udash'); if(!host||document.getElementById('v27cards')) return;
    var exp=(j.expires||'lifetime'),left=(exp==='lifetime')?null:Math.max(0,Math.ceil((new Date(exp+'T00:00:00Z').getTime()-Date.now())/86400000));
    var cracks=j.cracks||0;
    var since=String(j.created_at||'-');
    var sinceDays='';
    if(since&&since!=='-'){var dt=new Date(since.replace(' ','T')+'Z').getTime();if(isFinite(dt)){var dd=Math.max(1,Math.floor((Date.now()-dt)/86400000));sinceDays=dd+' days strong';}}
    var upd=(j.version&&!String(j.version).startsWith('3.2')&&!String(j.version).startsWith('3.3')&&j.app);
    var last=String(j.last_seen||'-').replace('T',' ').slice(0,16);
    var wrap=document.createElement('div');wrap.id='v27cards';wrap.style.cssText='margin-top:10px';
    var c1='<div class="v27card"><h4>\ud83d\ude80 QUICK ACTIONS</h4><div class="qa">'
      +'<a href="/download">\u2b07 Download Tool</a>'
      +'<a href="/#freefiles">\ud83c\udf81 Free Files</a>'
      +'<a href="/changelog">\ud83d\udcdc Changelog</a>'
      +'<a href="/status">\ud83d\udfe2 Server Status</a>'
      +'<a href="/faq">\u2753 FAQ</a>'
      +'<a href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">\ud83d\udcac Join Discord</a>'
      +'<button type="button" id="v27copy">\ud83d\udccb Copy Invite</button>'
      +'<a href="/docs">\ud83e\udd16 API Docs</a>'
      +'</div></div>';
    var c2='<div class="v27card"><h4>\ud83d\udee1\ufe0f ACCOUNT SECURITY</h4>'
      +(cracks?'<span class="v27badge" style="background:rgba(226,90,90,.12);border:1px solid rgba(226,90,90,.4);color:#ff8a8a">\u26a0 '+cracks+' CRACK ATTEMPT'+(cracks===1?'':'S')+' LOGGED</span>':'<span class="v27badge" style="background:rgba(90,220,120,.1);border:1px solid rgba(90,220,120,.35);color:#7dff9e">\u2714 NO CRACK ATTEMPTS — SAFE</span>')
      +'<ul class="v27list" style="margin-top:8px">'
      +'<li>HWID lock — license works on one PC only</li>'
      +'<li>2FA email OTP supported at login for extra protection</li>'
      +'<li>Never share your password — staff never asks for it</li>'
      +'<li>Every crack attempt is logged with IP + timestamp</li>'
      +'</ul></div>';
    var c3='<div class="v27card"><h4>\ud83d\udcc8 MEMBERSHIP SNAPSHOT</h4><ul class="v27list">'
      +'<li>Plan: <b style="color:#7de8ff">'+(left===null?'LIFETIME (never expires)':left+' days remaining')+'</b></li>'
      +'<li>Member since: <b style="color:#7de8ff">'+since.replace('T',' ').slice(0,16)+'</b>'+(sinceDays?' — '+sinceDays:'')+'</li>'
      +'<li>Tool version: <b style="color:#7de8ff">v'+(j.version||'1.0.0')+'</b>'+(upd?' — <span style="color:#ffc46e">update available in Discord!</span>':' — latest build')+'</li>'
      +'<li>Last activity: <b style="color:#7de8ff">'+last+'</b></li>'
      +'</ul></div>';
    var c4='<div class="v27card"><h4>\ud83d\udcac COMMUNITY &amp; SUPPORT</h4><ul class="v27list">'
      +'<li>24/7 staff support — open a ticket in #create-ticket</li>'
      +'<li>Drops + announcements hit the site bell instantly</li>'
      +'<li>AI assistant answers setup questions in #ai-chat</li>'
      +'<li>Giveaways, XP economy and VIP ranks</li>'
      +'</ul><a class="v27cta" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">OPEN DISCORD \u2192</a></div>';
    wrap.innerHTML='<div class="v27grid">'+c1+c2+c3+c4+'</div>';
    host.appendChild(wrap);
    var cb=document.getElementById('v27copy');
    if(cb)cb.onclick=function(){var done=function(){cb.textContent='COPIED \u2713';setTimeout(function(){cb.textContent='\ud83d\udccb Copy Invite';},1600);};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText('https://discord.gg/FrgXuJdxzB').then(done).catch(done);else done();};
  }

var _tcode="";
async function dologin(){const u=document.getElementById('luser').value.trim();const p=document.getElementById('lpass').value.trim();const tc=document.getElementById('tcode');const j=await post('/api/user/info',{username:u,password:p,code:tc?tc.value.trim():''});
 if(j.twofa){var lb=document.getElementById('lbox');
  if(!document.getElementById('tcode')){var ib=document.createElement('input');ib.id='tcode';ib.placeholder='6-digit code from your email';ib.style.marginTop='8px';ib.maxLength='6';lb.insertBefore(ib,lb.children[2]);}
  show(false,j.msg);return;}
 if(document.getElementById('tcode'))document.getElementById('tcode').remove();
 if(j.ok){curUser=u;curPass=p;show(true,j.msg);document.getElementById('lbox').style.display='none';var tbx=document.querySelector('.card .tabs');if(tbx)tbx.style.display='none';var m0=document.getElementById('msg');if(m0)m0.style.display='none';[].forEach.call(document.querySelectorAll('#s0 h3,#s1 h3,#s2 h3'),function(x){x.style.display='none';});document.getElementById('udash').style.display='block';renderDash(j);}
 else show(false,j.msg);}
async function dochpass(){const np=document.getElementById('cnew').value.trim();const j=await post('/api/pass/change',{username:curUser,oldpass:curPass,newpass:np});if(j.ok){curPass=np;document.getElementById('cnew').value='';}toastMsg(j.msg||(j.ok?'password changed ✓':'failed'));}
function ulogout(){try{fetch('/api/logout',{method:'POST'}).catch(function(){});}catch(e){}curUser="";curPass="";document.getElementById('udash').style.display='none';document.getElementById('uinfo').style.display='none';document.getElementById('utools').innerHTML='';document.getElementById('lbox').style.display='block';document.getElementById('cnew').value='';show(true,'logged out');}
async function sendReset(){const j=await post('/api/pass/forgot',{username:document.getElementById('fuser').value.trim()});show(j.ok,j.msg);}
async function doReset(){const j=await post('/api/pass/reset',{username:document.getElementById('fuser').value.trim(),code:document.getElementById('fcode').value.trim(),newpass:document.getElementById('fnew').value.trim()});
 if(j.ok){show(true,j.msg+' — go to the LOGIN tab and sign in with your new password');stab(1);}else show(false,j.msg);}
function v24d(j){
 var tgt=document.getElementById('udash'); if(!tgt)return;
 if(document.getElementById('xpw'))document.getElementById('xpw').remove();
 var x=document.createElement('div');x.id='xpw';
 x.innerHTML='<div class="cred" id="xpw1">loading&hellip;</div><div class="cred" id="xpw2" style="text-align:center">loading&hellip;</div><div class="cred" id="xpw3" style="text-align:center">loading&hellip;</div>';
 var ut=document.getElementById('utools'); if(ut)ut.parentNode.insertBefore(x,ut.nextSibling); else tgt.appendChild(x);
 var xp=j.xp||0, lvl=Math.floor(xp/100)+1, into=xp%100;
 var st=(j.streak&&j.streak.count)||0;
 var badges=[];
 if(xp>=50)badges.push(['&#129352;','ROOKIE']);
 if(xp>=200)badges.push(['&#127941;','HUNTER']);
 if(st>=7)badges.push(['&#128293;','7-DAY STREAK']);
 if(st>=3)badges.push(['&#9889;','3-DAY STREAK']);
 var vers=String(j.version||'1.0');
 if(vers.indexOf('3.2')===0||vers.indexOf('3.3')===0)badges.push(['&#128081;','LATEST BUILD']);
 var hx='<div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><div class="pav" style="width:40px;height:40px;font-size:15px;box-shadow:none">'+lvl+'</div><div style="flex:1;text-align:left"><b style="color:#7de8ff;font-size:12px">LEVEL '+lvl+' HUNTER</b><div class="mut" style="font-size:10.5px">'+xp+' XP &mdash; '+(100-into)+' XP to level '+(lvl+1)+'</div></div><div style="text-align:center"><b style="color:#ffc46e;font-size:16px">&#128293; '+st+'</b><br><span class="mut" style="font-size:9px">DAY STREAK</span></div></div>'
 +'<div class="pbar"><div class="pfill" style="width:'+Math.min(100,into)+'%;background:linear-gradient(90deg,#ffc46e,#ff9a3d)"></div></div>';
 if(badges.length){hx+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">';
 for(var i=0;i<badges.length;i++)hx+='<span style="font-size:9.5px;letter-spacing:1px;padding:4px 10px;border-radius:10px;background:rgba(0,180,255,.1);border:1px solid rgba(0,180,255,.35);color:#7de8ff;font-weight:800">'+badges[i][0]+' '+badges[i][1]+'</span>';
 hx+='</div>';}
 hx+='<div class="mut" style="text-align:left;margin-top:10px;font-size:10.5px">SECURITY SCORE: <b style="color:'+((j.cracks>0)?'#e25a5a':'#5adc78')+'">'+((j.cracks>0)?55:90)+'/100</b>'+((j.cracks>0)?' &mdash; crack attempts detected, change your password!':' &mdash; all good')+'</div>';
 // referral link (#13)
 if(curUser){hx+='<div class="cred" style="margin-top:10px;text-align:left;font-size:10.5px"><b style="color:#7de8ff;letter-spacing:1px">YOUR INVITE LINK</b><div style="display:flex;gap:8px;margin-top:6px"><input id="refbox" readonly value="'+location.origin+'/?ref='+curUser+'" style="flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:#dfe5ee;padding:8px 10px;font-size:10.5px;font-family:monospace;outline:none"><button onclick="v24copyRef()" style="background:rgba(0,180,255,.15);border:1px solid rgba(0,180,255,.45);color:#7de8ff;font-size:10px;font-weight:800;padding:8px 12px;border-radius:8px;cursor:pointer">COPY</button></div><div class="mut" style="font-size:9.5px;margin-top:4px">friend registers from your link = you get +30 XP automatically!</div></div>';}
 // download trophies (#15)
 var dlCnt=j.downloads||0;
  var troph=[];
 if((j.tools||[]).length>=1)troph.push('&#127942; TOOL USER');
 if(vers.indexOf('3.2')===0||vers.indexOf('3.3')===0)troph.push('&#128666; LATEST BUILD USER');
 if(xp>=100)troph.push('&#128142; 100XP CLUB');
 if(xp>=500)troph.push('&#128081; 500XP CLUB');
 if(troph.length)hx+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">'+troph.map(function(t){return '<span style="font-size:9px;letter-spacing:1px;padding:3px 9px;border-radius:9px;background:rgba(90,220,120,.1);border:1px solid rgba(90,220,120,.35);color:#5adc78;font-weight:800">'+t+'</span>';}).join('')+'</div>';
  try{fetch('/api/my/profile').then(function(r){return r.json()}).then(function(pj){
  if(!pj.ok)return;var P=pj.profile||{};
  if(P.color){var av=document.querySelector('#uinfo .pav');if(av)av.style.background=P.color;}
  if(P.title){var pb2=document.querySelector('#uinfo .pbadge');if(pb2)pb2.insertAdjacentHTML('afterend','<span style="font-size:9px;letter-spacing:1.5px;padding:3px 9px;border-radius:9px;background:rgba(255,196,110,.13);border:1px solid rgba(255,196,110,.45);color:#ffc46e;font-weight:800;margin-left:6px">'+esc(P.title)+'</span>');}
  if(P.bio){hx+='<div class="mut" style="text-align:left;margin-top:8px;font-size:11px;font-style:italic">&ldquo;'+esc(P.bio)+'&rdquo;</div>';}
  document.getElementById('xpw1').innerHTML=hx;
  fetch('/api/my/badges').then(function(r){return r.json()}).then(function(bj){
    if(!bj.ok)return;
    var CAT={};(bj.cat||[]).forEach(function(c){CAT[c.id]=c;});
    var bx='';
    if((bj.badges||[]).length){bx='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">'+bj.badges.map(function(id){var c=CAT[id]||{ic:'&#128168;',name:id};return '<span style="font-size:9px;letter-spacing:1px;padding:3px 9px;border-radius:9px;background:rgba(0,180,255,.1);border:1px solid rgba(0,180,255,.35);color:#7de8ff;font-weight:800">'+c.ic+' '+c.name+'</span>';}).join('')+'</div>';}
    bx+='<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button onclick="v25shop()" style="font-size:9px;letter-spacing:1px;padding:5px 12px;border-radius:9px;border:1px solid rgba(255,196,110,.5);background:rgba(255,196,110,.08);color:#ffc46e;font-weight:800;cursor:pointer">&#128168; BADGE SHOP</button><button id="v25ghost" onclick="v25ghost()" style="font-size:9px;letter-spacing:1px;padding:5px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05);color:#8a93a8;font-weight:800;cursor:pointer">&#128123; GHOST MODE</button></div>';
    var d=document.createElement('div');d.id='v25shoprow';d.innerHTML=bx;
    var pw1=document.getElementById('xpw1');if(pw1)pw1.appendChild(d);
    var gb=document.getElementById('v25ghost');
    if(gb&&bj.hide){v25gh=true;gb.innerHTML='&#128123; GHOST ON';gb.style.color='#7de8ff';gb.style.borderColor='rgba(0,180,255,.5)';}
  }).catch(function(){});
 }).catch(function(){});}catch(e){}
 document.getElementById('xpw1').innerHTML=hx;
 fetch('/api/my/logs').then(function(r){return r.json()}).then(function(lj){
  if(!lj.ok){document.getElementById('xpw2').innerHTML='<span class="mut">login history unavailable</span>';return;}
  var days={};for(var i=0;i<14;i++){var d=new Date(Date.now()-i*86400000).toISOString().slice(0,10);days[d]=0;}
  var rows=(lj.items||[]);
  for(var i=0;i<rows.length;i++){var d2=String(rows[i].ts||'').slice(0,10);if(d2 in days)days[d2]++;}
  var bars='';var mx=1;for(var d3 in days)if(days[d3]>mx)mx=days[d3];
  var dk=Object.keys(days).reverse();
  for(var i2=0;i2<dk.length;i2++){var hg=Math.max(3,Math.round(days[dk[i2]]/mx*36));bars+='<div title="'+dk[i2]+': '+days[dk[i2]]+' events" style="width:9px;background:'+(days[dk[i2]]?'linear-gradient(180deg,#38b6ff,#00e5ff)':'rgba(255,255,255,.08)')+';border-radius:3px;height:'+hg+'px"></div>';}
  var rowsHtml='<table style="width:100%;font-size:10.5px">';
  for(var i3=0;i3<Math.min(8,rows.length);i3++){var ev=rows[i3].event;var cls=(ev.indexOf('OK')>-1||ev.indexOf('SESSION')>-1)?'ok':'mut';
   rowsHtml+='<tr><td class="mut" style="padding:2px 0;white-space:nowrap">'+String(rows[i3].ts||'').slice(0,16)+'</td><td class="'+cls+'">'+ev+'</td><td class="mut" style="max-width:90px;overflow:hidden;text-overflow:ellipsis">'+(rows[i3].ip||'-')+'</td></tr>';}
  rowsHtml+='</table>';
  document.getElementById('xpw2').innerHTML='<b style="color:#5adc78;font-size:11px;letter-spacing:1px">ACTIVITY &mdash; LAST 14 DAYS</b><div style="display:flex;align-items:flex-end;gap:3px;height:40px;margin:8px 0 10px;justify-content:center">'+bars+'</div><b style="color:#5adc78;font-size:11px;letter-spacing:1px">LOGIN HISTORY</b>'+rowsHtml;
  if((lj.items||[]).length>8){var mb=document.createElement('button');mb.textContent='▼ SHOW ALL ('+lj.items.length+')';mb.style.cssText='margin-top:6px;font-size:9px;letter-spacing:1px;padding:4px 10px;border-radius:9px;border:1px solid rgba(0,180,255,.4);background:rgba(0,180,255,.08);color:#7de8ff;cursor:pointer';var open25=false;
   mb.onclick=function(){open25=!open25;var n=open25?lj.items.length:8;var rh='<table style="width:100%;font-size:10.5px">';for(var q=0;q<Math.min(n,lj.items.length);q++){var evq=lj.items[q].event;var clq=(evq.indexOf('OK')>-1||evq.indexOf('SESSION')>-1)?'ok':'mut';rh+='<tr><td class="mut" style="padding:2px 0;white-space:nowrap">'+String(lj.items[q].ts||'').slice(0,16)+'</td><td class="'+clq+'">'+evq+'</td><td class="mut" style="max-width:90px;overflow:hidden;text-overflow:ellipsis">'+(lj.items[q].ip||'-')+'</td></tr>';}rh+='</table>';
   var tb2=document.getElementById('xpw2').querySelector('table');if(tb2)tb2.outerHTML=rh;mb.textContent=open25?'▲ SHOW LESS':'▼ SHOW ALL ('+lj.items.length+')';};
   document.getElementById('xpw2').appendChild(mb);}
  fetch('/api/my/recap').then(function(r){return r.json()}).then(function(rc){
    if(!rc.ok)return;
    var div=document.createElement('div');
    div.id='v25recap';
    div.style.cssText='margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08);text-align:left';
    div.innerHTML='<b style="color:#ffc46e;font-size:11px;letter-spacing:1px">THIS WEEK</b> <span class="mut" style="font-size:10px">'+rc.logins+' logins &middot; '+rc.comments+' comments &middot; '+rc.total+' actions</span>';
    document.getElementById('xpw2').appendChild(div);
  }).catch(function(){});
  fetch('/api/my/bonus').then(function(r){return r.json()}).then(function(bs){if(bs.ok&&bs.msg)toastMsg(bs.msg);}).catch(function(){});
  // greeting by time of day
  var hr=new Date().getHours();var gr=hr<5?'🌙 late night reverse engineering vai!':(hr<12?'☀️ GOOD MORNING':(hr<17?'🌤 GOOD AFTERNOON':(hr<21?'🌆 GOOD EVENING':'🌙 GOOD NIGHT')));
  if(curUser){var gd=document.createElement('div');gd.style.cssText='margin-top:8px;font-size:11px;letter-spacing:2px;color:#ffc46e;font-weight:800';gd.textContent=gr+' vai!';var xg=document.getElementById('xpw1');if(xg)xg.insertBefore(gd,xg.firstChild);document.title=curUser+' — PAIN EXTERNAL PREMIUM PANEL';}
  if(!window.v25confetti){window.v25confetti=function(n2){n2=n2||24;for(var i6=0;i6<n2;i6++){(function(k){var d6=document.createElement('div');d6.textContent=['⚡','💎','🔥','⭐'][k%4];d6.style.cssText='position:fixed;z-index:999999;font-size:15px;left:'+(15+Math.random()*70)+'vw;top:30vh;pointer-events:none;transition:all 1.9s ease';document.body.appendChild(d6);setTimeout(function(){d6.style.top='110vh';d6.style.opacity='0';},30);setTimeout(function(){d6.remove();},2400);})(i6);}};}
  if(!window.v25sessTimer){window.v25sessTimer=1;var st0=Date.now();var chip=document.createElement('span');chip.style.cssText='position:fixed;left:14px;bottom:12px;z-index:5;font-size:9px;pointer-events:none;opacity:.85;letter-spacing:1px;padding:3px 9px;border-radius:9px;background:rgba(0,180,255,.08);border:1px solid rgba(0,180,255,.25);color:#7de8ff';document.body.appendChild(chip);setInterval(function(){var s=Math.floor((Date.now()-st0)/1000);chip.textContent='⏱ session '+(s<60?s+'s':Math.floor(s/60)+'m '+(s%60)+'s');},1000);}
  // live online counter
  (function(){var el=document.getElementById('onl');if(!el)return;function up(){fetch('/api/online?cb='+Date.now()).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&typeof j.online==='number'){el.textContent='\u25CF '+j.online+' ONLINE';el.style.color=j.online>0?'#5adc78':'#8a93a8';}}).catch(function(){});}up();setInterval(up,45000);})();
  // profile completion %
  fetch('/api/my/profile').then(function(r){return r.json()}).then(function(pj){if(!pj.ok)return;var P=pj.profile||{};var pc=0;if(P.color)pc++;if(P.title)pc++;if(P.bio)pc++;var pct=Math.round((pc+0)/3*100);var pf=document.createElement('div');pf.style.cssText='margin-top:8px';
   pf.innerHTML='<div style="display:flex;justify-content:space-between;font-size:9px;letter-spacing:1px"><span class="mut">PROFILE COMPLETION</span><b style="color:#7de8ff">'+pct+'%</b></div><div style="height:5px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,#38b6ff,#00e5ff);border-radius:4px"></div></div>'+(pct<100?'<div class="mut" style="font-size:9px;margin-top:3px">add color/title/bio in PROFILE section for 100%</div>':'');
   var xg=document.getElementById('xpw1');if(xg)xg.appendChild(pf);}).catch(function(){});
    // account age + last login ip
  fetch('/api/my/age').then(function(r){return r.json()}).then(function(aj){if(!aj.ok)return;var ag=document.createElement('span');ag.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:6px;letter-spacing:1px';ag.innerHTML='&#127380; member for <b style="color:#7de8ff">'+aj.days+'</b> days';var xg=document.getElementById('xpw1');if(xg)xg.appendChild(ag);}).catch(function(){});
  fetch('/api/my/lastip').then(function(r){return r.json()}).then(function(lj){if(!lj.ok||!lj.ip)return;var li=document.createElement('span');li.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';li.innerHTML='&#128225; last login IP: <b style="color:#7de8ff">'+lj.ip+'</b> <span class="mut">'+String(lj.ts||'').slice(0,16)+'</span>';var xg=document.getElementById('xpw1');if(xg)xg.appendChild(li);}).catch(function(){});
  // leaderboard rank
  fetch('/api/leaderboard').then(function(r){return r.json()}).then(function(lb){if(!lb.ok)return;var rk=-1;(lb.items||[]).forEach(function(it,i){if(it.u===curUser)rk=i+1;});if(rk<0)return;var rr=document.createElement('span');rr.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';rr.innerHTML='&#127942; leaderboard rank: <b style="color:#ffc46e">#'+rk+'</b>';var xg=document.getElementById('xpw2');if(xg)xg.appendChild(rr);}).catch(function(){});
  // next streak milestone hint
  fetch('/api/my/freeze').then(function(r){return r.json()}).then(function(fz2){if(!fz2.ok)return;var st=fz2.streak||0;var nxt=st<7?7:(st<14?14:(st<30?30:0));if(!nxt)return;var nh=document.createElement('span');nh.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';nh.innerHTML='&#128293; '+(nxt-st)+' more day(s) → <b style="color:#5adc78">+'+(nxt===7?50:(nxt===14?100:300))+' XP bonus</b>';var xg=document.getElementById('xpw2');if(xg)xg.appendChild(nh);}).catch(function(){});
  // share profile copy
  var sh=document.createElement('button');sh.textContent='🔗 SHARE MY PROFILE';sh.style.cssText='margin-top:8px;font-size:9px;letter-spacing:1px;padding:5px 12px;border-radius:9px;border:1px solid rgba(90,220,120,.5);background:rgba(90,220,120,.08);color:#5adc78;font-weight:800;cursor:pointer';
  sh.onclick=function(){var txt='PAIN EXTERNAL PREMIUM PANEL profile: '+curUser+' — join me: https://painxtools.dpdns.org';try{navigator.clipboard.writeText(txt).then(function(){toastMsg('profile link copied ✓');}).catch(function(){toastMsg('copy failed');});}catch(e){}};
  var xg=document.getElementById('xpw1');if(xg)xg.appendChild(sh);
  // confetti on XP gain
  var xpNow=0;fetch('/api/my/badges').then(function(r){return r.json()}).then(function(bx2){if(!bx2.ok)return;xpNow=bx2.xp||0;var prev=parseInt(localStorage.getItem('pain_xp')||'-1',10);localStorage.setItem('pain_xp',String(xpNow));if(prev>=0&&xpNow>prev){toastMsg('⚡ XP UP! +'+(xpNow-prev));for(var i5=0;i5<24;i5++){(function(k){var d5=document.createElement('div');d5.textContent=['⚡','💎','🔥'][k%3];d5.style.cssText='position:fixed;z-index:999999;font-size:16px;left:'+(20+Math.random()*60)+'vw;top:40vh;pointer-events:none;transition:all 1.8s ease';document.body.appendChild(d5);setTimeout(function(){d5.style.top='110vh';d5.style.opacity='0';},30);setTimeout(function(){d5.remove();},2200);})(i5);}}}).catch(function(){});
  fetch('/api/freefile/dlcount').then(function(r){return r.json()}).then(function(dc){if(!dc.ok)return;var pl=document.getElementById('popline');if(pl&&!document.getElementById('v25dlc')){var d=document.createElement('div');d.id='v25dlc';d.style.cssText='margin-top:6px;font-size:11px;color:#7de8ff;letter-spacing:1px';d.innerHTML='&#11015; <b>'+dc.downloads+'</b> total downloads &middot; checksum + resume supported';pl.parentNode.insertBefore(d,pl);}}).catch(function(){});
  var lv=localStorage.getItem('pain_lastvisit');
  var now=new Date().toISOString().slice(0,10);
  if(lv&&lv!==now&&curUser){var wb=document.createElement('div');wb.style.cssText='margin-top:10px;padding:9px 13px;border:1px solid rgba(0,180,255,.35);background:rgba(0,180,255,.07);border-radius:11px;font-size:10.5px;color:#7de8ff;letter-spacing:1px';wb.innerHTML='&#128075; WELCOME BACK! last visit: '+lv+' &middot; streak bonus milestones: 7/14/30 days';var x21=document.getElementById('xpw1');if(x21)x21.insertBefore(wb,x21.firstChild);}
  localStorage.setItem('pain_lastvisit',now);
  fetch('/api/my/freeze').then(function(r){return r.json()}).then(function(fz){
    if(!fz.ok)return;
    var div=document.createElement('div');
    div.id='v25freeze';
    div.style.cssText='margin-top:8px;text-align:left';
    div.innerHTML='<span style="font-size:10.5px;color:#c9d1e0">&#129481; STREAK FREEZES: <b style="color:#7de8ff">'+fz.freezes+'/3</b></span> <button onclick="v25freeze()" style="border-color:#7de8ff;color:#7de8ff;font-size:9px;padding:4px 10px;background:rgba(0,180,255,.08)">BUY 100 XP</button> <span class="mut" style="font-size:9px">protects streak on a missed day</span>';
    document.getElementById('xpw2').appendChild(div);
    fetch('/api/my/raffle').then(function(r){return r.json()}).then(function(rj){
      if(!rj.ok)return;
      var d=document.createElement('div');
      d.id='v25rafrow';
      d.style.cssText='margin-top:8px;text-align:left';
      d.innerHTML='<span style="font-size:10.5px;color:#c9d1e0">&#127914; RAFFLE: <b style="color:#ffc46e">'+rj.entries+' entered</b></span> '+(rj.entered?'<span class="mut" style="font-size:9px">you are in — good luck!</span>':'<button onclick="v25raffle()" style="border-color:#ffc46e;color:#ffc46e;font-size:9px;padding:4px 10px;background:rgba(255,196,110,.08)">JOIN 50 XP</button>')+' <span class="mut" style="font-size:9px">winner +500 XP</span>';
      document.getElementById('xpw2').appendChild(d);
    }).catch(function(){});
  }).catch(function(){});
 }).catch(function(){document.getElementById('xpw2').innerHTML='<span class="mut">history failed</span>';});
 fetch('/api/my/devices').then(function(r){return r.json()}).then(function(dj){
  var rows=(dj.items||[]);
  var out='<b style="color:#7de8ff;font-size:11px;letter-spacing:1px">DEVICES ('+rows.length+')</b>';
  if(rows.length&&rows[0].last_seen){var lms=Date.now()-new Date(String(rows[0].last_seen).slice(0,19).replace(' ','T')+'Z').getTime();var lm=Math.floor(lms/60000);var ltxt=lm<1?'just now':(lm<60?lm+' min ago':(lm<1440?Math.floor(lm/60)+'h ago':Math.floor(lm/1440)+'d ago'));out+='<span class="mut" style="display:block;font-size:9px;margin-top:2px">most recent activity: '+ltxt+'</span>';}
  if(!rows.length)out+='<div class="mut" style="margin-top:6px">no devices bound &mdash; login from the tool to bind one</div>';
  else{out+='<table style="width:100%;font-size:10.5px;margin-top:6px">';
   for(var i=0;i<rows.length;i++){out+='<tr><td style="color:#dfe5ee">'+(rows[i].device||'unknown device')+'</td><td class="mut">'+(rows[i].app||'-')+'</td><td class="mut" style="white-space:nowrap">'+String(rows[i].last_seen||'').slice(0,10)+'</td><td><span onclick="v24killDev('+rows[i].id+')" style="color:#e25a5a;cursor:pointer;font-size:9px;font-weight:900">KILL</span></td></tr>';}
   out+='</table>';}
  out+='<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button onclick="v24revoke()" style="border-color:#ffc46e;color:#ffc46e;font-size:10px;padding:8px 12px">UNBIND ALL</button><button onclick="v24panic()" style="border-color:#e25a5a;color:#e25a5a;font-size:10px;padding:8px 12px">PANIC</button><button onclick="v24export()" style="border-color:#5adc78;color:#5adc78;font-size:10px;padding:8px 12px">EXPORT MY DATA</button></div>';
  out+='<div style="margin-top:12px;border-top:1px solid rgba(255,255,255,.08);padding-top:10px;text-align:left"><b style="color:#7de8ff;font-size:11px;letter-spacing:1px">CUSTOMIZE PROFILE</b>';
  out+='<div style="display:flex;gap:6px;margin-top:6px;align-items:center"><span class="mut" style="font-size:10px">COLOR:</span>';
  ['#38b6ff','#5adc78','#ffc46e','#ff6b9d','#aa8cff','#e25a5a'].forEach(function(c){out+='<span onclick="v24pColor(\\''+c+'\\') style="width:18px;height:18px;border-radius:50%;background:'+c+';cursor:pointer;display:inline-block;border:2px solid rgba(255,255,255,.2)"></span>';});
  out+='</div>';
  out+='<div style="display:flex;gap:6px;margin-top:6px"><input id="pftitle" maxlength="24" placeholder="TITLE (e.g. REVERSE ENGINEER)" style="flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:#fff;padding:7px 10px;font-size:10.5px;outline:none;font-family:inherit"><input id="pfbio" maxlength="100" placeholder="short bio..." style="flex:1.4;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:#fff;padding:7px 10px;font-size:10.5px;outline:none;font-family:inherit"></div>';
  out+='<button onclick="v24pSave()" style="margin-top:8px;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;border:none;font-weight:900;font-size:10px;letter-spacing:1px;padding:9px 18px;border-radius:9px;cursor:pointer">SAVE PROFILE</button></div>';
  // #17 2FA toggle row
  out+='<div style="margin-top:12px;border-top:1px solid rgba(255,255,255,.08);padding-top:10px;text-align:left"><b style="color:#7de8ff;font-size:11px;letter-spacing:1px">2FA — EMAIL LOGIN CODE</b><div id="tfarow" class="mut" style="font-size:10px;margin-top:4px">checking&hellip;</div><button id="tfabtn" onclick="v24tfaBtn()" style="margin-top:6px;border-color:#ffc46e;color:#ffc46e;font-size:10px;padding:7px 12px;border-radius:9px;cursor:pointer">CHECKING&hellip;</button><div id="tfain" style="display:none;margin-top:6px"><input id="tfacode" maxLength="6" placeholder="code from email" style="width:130px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:#fff;padding:7px 10px;font-size:10.5px;outline:none;font-family:inherit"><button onclick="v24tfaConfirm()" style="margin-left:6px;background:rgba(0,180,255,.15);border:1px solid rgba(0,180,255,.45);color:#7de8ff;font-size:10px;font-weight:800;padding:7px 12px;border-radius:8px;cursor:pointer">CONFIRM</button></div></div>';
  document.getElementById('xpw3').innerHTML=out;
  try{v24tfa();}catch(e){}
 }).catch(function(){document.getElementById('xpw3').innerHTML='<span class="mut">devices failed</span>';});
}
function v24tfa(){
 fetch('/api/my/2fa').then(function(r){return r.json()}).then(function(j){
  if(!j.ok){document.getElementById('tfarow').textContent='not available';return;}
  var row=document.getElementById('tfarow'),btn=document.getElementById('tfabtn'),inf=document.getElementById('tfain');
  if(j.on){row.innerHTML='ON &mdash; every web login asks for an email code';btn.textContent='TURN OFF';btn.setAttribute('data-on','1');inf.style.display='none';}
  else{row.innerHTML='OFF &mdash; turn on for extra security (needs your account email)';btn.textContent='ENABLE 2FA';btn.removeAttribute('data-on');inf.style.display='none';}
 }).catch(function(){});
}
function v24tfaBtn(){
 var btn=document.getElementById('tfabtn');if(!btn)return;
 if(btn.getAttribute('data-on')){fetch('/api/my/2fa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'off'})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'');v24tfa();});}
 else{fetch('/api/my/2fa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'start'})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||(j.ok?'code sent to your email':'failed'));if(j.ok)document.getElementById('tfain').style.display='block';});}
}
function v24tfaConfirm(){
 var c=document.getElementById('tfacode');
 fetch('/api/my/2fa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'confirm',code:c?c.value.trim():''})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'');if(j.ok)v24tfa();});
}
function v24pColor(c){var t=document.getElementById('pftitle'),b=document.getElementById('pfbio');
 fetch('/api/my/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({color:c,title:t?t.value:undefined,bio:b?b.value:undefined})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.ok?'color saved ✓':'failed');});}
function v24pSave(){var t=document.getElementById('pftitle'),b=document.getElementById('pfbio');
 fetch('/api/my/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:t?t.value:'',bio:b?b.value:''})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.ok?'profile saved ✓':'failed');});}
function v24copyRef(){var el=document.getElementById('refbox');if(!el)return;el.select();
 try{navigator.clipboard.writeText(el.value).then(function(){toastMsg('Invite link copied ✓');}).catch(function(){toastMsg('copy failed — select and copy the link');});}catch(e){document.execCommand('copy');toastMsg('Invite link copied ✓');}}
function v24copy(){var u=curUser||document.getElementById('cpname').textContent;
 try{navigator.clipboard.writeText(u).then(function(){toastMsg('Username copied ✓');}).catch(function(){toastMsg('copy failed');});}catch(e){toastMsg('copy failed');}}
function toastMsg(t){var d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:40px;transform:translateX(-50%);z-index:260;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;letter-spacing:1px;padding:12px 22px;border-radius:24px;box-shadow:0 14px 44px rgba(0,180,255,.5)';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},2200);}
function v24revoke(){if(!confirm('Unbind ALL devices from your account?'))return;
 fetch('/api/my/devices',{method:'POST'}).then(function(r){return r.json()}).then(function(j){alert(j.msg||'done');}).catch(function(){});}
function v24panic(){if(!confirm('PANIC: unbind all devices and logout everywhere?'))return;
 fetch('/api/my/devices',{method:'POST'}).then(function(){try{fetch('/api/logout',{method:'POST'}).catch(function(){});}catch(e){}
 document.cookie='pain_session=; Path=/; Max-Age=0';
 location.reload();}).catch(function(){});}
function v24killDev(id){fetch('/api/my/devices',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'done');try{renderDash({ok:true,username:curUser});}catch(e){}}).catch(function(){});}
var v25gh=false,v25shopOpen=false;
function v25raffle(){fetch('/api/my/raffle',{method:'POST'}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'');if(j.ok){try{renderDash({ok:true,username:curUser});}catch(e){}}}).catch(function(){});}
function v25ghost(){v25gh=!v25gh;fetch('/api/my/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({hide:v25gh})}).then(function(r){return r.json()}).then(function(j){if(!j.ok){v25gh=!v25gh;toastMsg('failed');return;}toastMsg(v25gh?'👻 ghost mode ON — hidden from the leaderboard':'ghost mode OFF — back on the leaderboard ✓');var gb=document.getElementById('v25ghost');if(gb){gb.innerHTML=v25gh?'&#128123; GHOST ON':'&#128123; GHOST MODE';gb.style.color=v25gh?'#7de8ff':'#8a93a8';gb.style.borderColor=v25gh?'rgba(0,180,255,.5)':'rgba(255,255,255,.2)';}}).catch(function(){v25gh=!v25gh;});}
function v25shop(){if(v25shopOpen)return;v25shopOpen=true;var q25=String.fromCharCode(39);
 fetch('/api/my/badges').then(function(r){return r.json()}).then(function(bj){
  if(!bj.ok){v25shopOpen=false;return;}
  var items=(bj.cat||[]).map(function(c){var own=(bj.badges||[]).indexOf(c.id)>-1;
   return '<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:11px;margin-bottom:6px"><span style="font-size:18px">'+c.ic+'</span><div style="flex:1"><b style="color:#dfe5ee;font-size:12px">'+c.name+'</b><div class="mut" style="font-size:9px">shows on your profile card</div></div>'+(own?'<span style="color:#5adc78;font-size:9px;letter-spacing:1px;font-weight:800">OWNED ✓</span>':'<button onclick="v25shopBuy('+q25+c.id+q25+')" style="border-color:#7de8ff;color:#7de8ff;font-size:9px;padding:5px 12px;background:rgba(0,180,255,.08);cursor:pointer;font-weight:800">'+c.xp+' XP</button>')+'</div>';}).join('');
  var o=document.createElement('div');
  o.id='v25shopm';
  o.style.cssText='position:fixed;inset:0;background:rgba(2,4,10,.82);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center';
  o.innerHTML='<div style="background:#0a0e18;border:1px solid rgba(0,180,255,.3);border-radius:16px;padding:20px;width:min(400px,92vw);max-height:80vh;overflow:auto"><div style="display:flex;align-items:center"><b style="color:#ffc46e;letter-spacing:1.5px;font-size:13px">&#128168; BADGE SHOP</b><span style="margin-left:auto;font-family:JetBrains Mono,monospace;color:#7de8ff;font-size:11px">'+bj.xp+' XP</span><button onclick="this.closest('+q25+'#v25shopm'+q25+').remove();v25shopOpen=false" style="margin-left:10px;border-color:#ff6b6b;color:#ff6b6b;font-size:9px;padding:4px 10px;background:transparent;cursor:pointer">✕</button></div><div style="margin-top:14px">'+items+'</div></div>';
  document.body.appendChild(o);
 }).catch(function(){v25shopOpen=false;});}
function v25shopBuy(id){fetch('/api/my/badges',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({badge:id})}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'');if(j.ok){try{v25confetti(36);}catch(e){}var m=document.getElementById('v25shopm');if(m){m.remove();v25shopOpen=false;}try{renderDash({ok:true,username:curUser});}catch(e){}}});}
function v25freeze(){fetch('/api/my/freeze',{method:'POST'}).then(function(r){return r.json()}).then(function(j){toastMsg(j.msg||'');if(j.ok){try{renderDash({ok:true,username:curUser});}catch(e){}}}).catch(function(){});}
function v24export(){toastMsg('preparing export...');fetch('/api/my/export').then(function(r){return r.blob()}).then(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='painxtools-my-data.json';a.click();toastMsg('data exported ✓');}).catch(function(){toastMsg('export failed');});}
window.onload=function(){stab(1);if(location.hash==='#reg'||location.pathname==='/register'||location.pathname==='/signup')stab(0);
try{fetch('/api/session').then(function(r){return r.json()}).then(function(j){if(j&&j.ok){curUser=j.username;document.getElementById('lbox').style.display='none';document.getElementById('udash').style.display='block';renderDash(j);var tbx=document.querySelector('.card .tabs');if(tbx)tbx.style.display='none';var m0=document.getElementById('msg');if(m0)m0.style.display='none';[].forEach.call(document.querySelectorAll('#s0 h3,#s1 h3,#s2 h3'),function(x){x.style.display='none';});}}).catch(function(){});}catch(e){}};
</script>
<script>
(function(){
var c=document.getElementById('fx');if(!c)return;
var x=c.getContext('2d'),P=[],FL=[],BL=[],SB=[],FX=[],W,hgt;
function rs(){W=c.width=innerWidth;hgt=c.height=innerHeight;}
addEventListener('resize',rs);rs();
var N=Math.min(55,Math.floor(W/26));
var hues=[188,150,205];
for(var i=0;i<N;i++){P.push({x:Math.random()*W,y:Math.random()*hgt,r:1+Math.random()*2.6,s:.15+Math.random()*.45,d:Math.random()*6.28,t:Math.random()*6.28,h:hues[i%3]});}
var lmx=-99,lmy=-99,MP=[];
addEventListener('mousemove',function(e){
var dx=e.clientX-lmx,dy=e.clientY-lmy;if(dx*dx+dy*dy<120)return;lmx=e.clientX;lmy=e.clientY;
if(MP.length>200)MP.splice(0,MP.length-200);
var dd=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/dd,uy=dy/dd;
var n2=2+Math.floor(Math.random()*3);
for(var h2=0;h2<n2;h2++){var sprd=(Math.random()-.5)*.85,cs=Math.cos(sprd),sn=Math.sin(sprd);
var sp2=2.8+Math.random()*5+dd*.03;
MP.push({x:e.clientX,y:e.clientY,vx:(ux*cs-uy*sn)*sp2,vy:(ux*sn+uy*cs)*sp2,g:.02+Math.random()*.04,r:Math.atan2(uy,ux),vr:(Math.random()-.5)*.2,s:2+Math.random()*4,life:1,dl:.012+Math.random()*.015,tp:Math.floor(Math.random()*4),co:[188,150,48,0][Math.floor(Math.random()*4)]});}
},true);
function f(){
x.clearRect(0,0,W,hgt);
var now=performance.now()/1000;
var i,p;

for(i=0;i<P.length;i++){p=P[i];p.y-=p.s;p.x+=Math.sin(p.t+=.012)*.35;
if(p.y<-12){p.y=hgt+12;p.x=Math.random()*W;}
var a=.2+.4*Math.abs(Math.sin(p.t*2+p.d));
x.beginPath();x.arc(p.x,p.y,p.r,0,6.29);
x.fillStyle='hsla('+p.h+',90%,65%,'+a.toFixed(2)+')';
x.shadowColor='hsla('+p.h+',90%,60%,.8)';x.shadowBlur=10;x.fill();x.shadowBlur=0;}
for(i=MP.length-1;i>=0;i--){var m2=MP[i];m2.x+=m2.vx;m2.y+=m2.vy;m2.vy+=m2.g;m2.r+=m2.vr;m2.life-=m2.dl;
if(m2.life<=0){MP.splice(i,1);continue;}
x.save();x.translate(m2.x,m2.y);x.rotate(m2.r);x.globalAlpha=Math.max(0,m2.life);
x.fillStyle=m2.co===48?'hsla(48,92%,60%,.95)':m2.co===0?'hsla(0,0%,86%,.95)':'hsla('+m2.co+',90%,62%,.95)';
var s2=m2.s;
if(m2.tp===0){x.fillRect(-s2/2,-s2/2,s2,s2);}
else if(m2.tp===1){x.beginPath();x.moveTo(0,-s2);x.lineTo(s2,s2*.8);x.lineTo(-s2,s2*.8);x.closePath();x.fill();}
else if(m2.tp===2){x.beginPath();x.moveTo(0,-s2*1.4);x.lineTo(s2*.5,0);x.lineTo(0,s2*1.4);x.lineTo(-s2*.5,0);x.closePath();x.fill();}
else{x.beginPath();x.moveTo(-s2*2.4,0);x.lineTo(s2*2.4,0);x.strokeStyle=x.fillStyle;x.lineWidth=1.6;x.stroke();}
x.restore();x.globalAlpha=1;}
for(i=FL.length-1;i>=0;i--){var fl=FL[i];var ft=now-fl.b;
if(ft>7){FL.splice(i,1);continue;}
var fade=ft>6?(1-(ft-6)).toFixed(2):'1';var sc=fl.s;
var sg=Math.min(ft/2,1);
if(sg>0){x.strokeStyle='rgba(120,220,150,'+(.75*fade)+')';x.lineWidth=3.2*sc;
x.beginPath();x.moveTo(fl.x,fl.y);
x.quadraticCurveTo(fl.x+9*sc,fl.y+80*sc*sg,fl.x,fl.y+150*sc*sg);x.stroke();}
var pt=ft-.2;
if(pt>0){var rot=pt*1.2;
for(var p2=0;p2<8;p2++){var pg=Math.min(Math.max(pt-p2*.1,0)/.5,1);if(pg<=0)continue;
var bounce=pg<1?Math.sin(pg*3.14159*.8)*1.2:1;
var ang=rot+p2*3.14159/4;var pd=9*sc*bounce;
var cx=fl.x+Math.cos(ang)*pd,cy=fl.y+Math.sin(ang)*pd;
var sx=14*sc*bounce,sy=6*sc*bounce;
x.save();x.translate(cx,cy);x.rotate(ang);
x.beginPath();x.ellipse(0,0,sx,sy,0,0,6.29);
x.fillStyle='hsla('+fl.hu+',95%,58%,'+(.85*fade)+')';
x.shadowColor='hsla('+fl.hu+',95%,70%,'+(.8*fade)+')';x.shadowBlur=14;x.fill();x.shadowBlur=0;
x.strokeStyle='hsla('+fl.hu+',95%,74%,'+(.9*fade)+')';x.lineWidth=1.5;x.stroke();
x.restore();}}
var cg=Math.min(ft/.5,1);
if(cg>0){x.beginPath();x.arc(fl.x,fl.y,7*sc*cg,0,6.29);x.fillStyle='rgba(255,228,160,'+fade+')';x.fill();
x.beginPath();x.arc(fl.x,fl.y,13*sc*cg,0,6.29);x.fillStyle='rgba(255,216,95,'+(.35*fade)+')';x.fill();}
}
for(i=BL.length-1;i>=0;i--){var b2=BL[i];var age=now-b2.b;
if(age>10){BL.splice(i,1);continue;}
var fade2=age>8.5?1-(age-8.5)/1.5:1;if(fade2<=0)continue;
var gr=x.createRadialGradient(b2.x,b2.y,3*b2.s,b2.x,b2.y,17*b2.s);
gr.addColorStop(0,'rgba(0,0,0,'+(.6*fade2).toFixed(2)+')');gr.addColorStop(1,'rgba(0,0,0,0)');
x.fillStyle=gr;x.beginPath();x.arc(b2.x,b2.y,17*b2.s,0,6.29);x.fill();
for(var c2=0;c2<b2.cr.length;c2++){var cr2=b2.cr[c2];
x.beginPath();x.moveTo(b2.x,b2.y);
x.quadraticCurveTo(b2.x+cr2.p1[0],b2.y+cr2.p1[1],b2.x+cr2.p2[0],b2.y+cr2.p2[1]);
x.strokeStyle='rgba(4,4,9,'+(.95*fade2).toFixed(2)+')';x.lineWidth=2.4;x.stroke();
x.beginPath();x.moveTo(b2.x+1,b2.y+1);
x.quadraticCurveTo(b2.x+cr2.p1[0]+1,b2.y+cr2.p1[1]+1,b2.x+cr2.p2[0]+1,b2.y+cr2.p2[1]+1);
x.strokeStyle='rgba(150,160,190,'+(.4*fade2).toFixed(2)+')';x.lineWidth=1;x.stroke();}
x.beginPath();x.arc(b2.x,b2.y,9*b2.s,0,6.29);
x.fillStyle='rgba(3,3,7,'+(.98*fade2).toFixed(2)+')';x.fill();
x.beginPath();x.arc(b2.x,b2.y,9*b2.s,0,6.29);
x.strokeStyle='rgba(190,200,220,'+(.8*fade2).toFixed(2)+')';x.lineWidth=2.2;x.stroke();
x.beginPath();x.arc(b2.x-2.5*b2.s,b2.y-2.5*b2.s,4.5*b2.s,0,6.29);
x.fillStyle='rgba(0,0,0,'+(.9*fade2).toFixed(2)+')';x.fill();
x.beginPath();x.arc(b2.x,b2.y,6.5*b2.s,-2.4,-.6);
x.strokeStyle='rgba(130,140,170,'+(.55*fade2).toFixed(2)+')';x.lineWidth=1.5;x.stroke();}
for(i=SB.length-1;i>=0;i--){var s2=SB[i];s2.x+=s2.vx*.016;s2.y+=s2.vy*.016;s2.vy+=280*.016;s2.vx*=.985;s2.life-=.016;
if(s2.life<=0){SB.splice(i,1);continue;}
var lp2=s2.life/s2.max;
x.beginPath();x.moveTo(s2.x,s2.y);x.lineTo(s2.x-s2.vx*.03,s2.y-s2.vy*.03);
x.strokeStyle='hsla('+s2.hu+',100%,62%,'+lp2.toFixed(2)+')';x.lineWidth=2;
x.shadowColor='hsla('+s2.hu+',100%,60%,.9)';x.shadowBlur=9;x.stroke();x.shadowBlur=0;}
for(i=FX.length-1;i>=0;i--){var f2=FX[i];var fa=now-f2.b;
if(fa>.3){FX.splice(i,1);continue;}
var fp=fa/.3;
x.beginPath();x.arc(f2.x,f2.y,6+70*fp,0,6.29);
x.strokeStyle='rgba(255,220,120,'+((1-fp)*.7).toFixed(2)+')';x.lineWidth=2.5;x.stroke();}
requestAnimationFrame(f);}
f();
addEventListener('click',function(e){
var tn=(e.target.tagName||'').toLowerCase();
if(tn==='input'||tn==='textarea'||tn==='select'||tn==='button'){return;}
var cl=e.target.closest?e.target.closest('a,button,input,textarea,select,.tabs,.kcin,.dcb'):null;if(cl){return;}
var r=document.createElement('span');r.className='ripple';
r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
document.body.appendChild(r);
setTimeout(function(){r.remove();},950);
var roll=Math.random();
if(roll<.34){FL.push({x:e.clientX,y:e.clientY-8,b:performance.now()/1000,s:.5+Math.random(),hu:Math.random()*360});
if(FL.length>14)FL.shift();}
else if(roll<.67){var crs=[],q,n2=5+(Math.random()*4|0);
for(q=0;q<n2;q++){var a2=Math.random()*6.29,l1=10+Math.random()*14,l2=l1+8+Math.random()*14;
crs.push({a:a2,p1:[Math.cos(a2)*l1+(Math.random()*6-3),Math.sin(a2)*l1+(Math.random()*6-3)],p2:[Math.cos(a2)*l2,Math.sin(a2)*l2]});}
BL.push({x:e.clientX,y:e.clientY,b:performance.now()/1000,s:.7+Math.random()*.5,cr:crs});
for(var q2=0;q2<7;q2++){var a4=Math.random()*6.29,sp4=60+Math.random()*150;
SB.push({x:e.clientX,y:e.clientY,vx:Math.cos(a4)*sp4,vy:Math.sin(a4)*sp4,life:.3+Math.random()*.25,max:.55,hu:45});}
FX.push({x:e.clientX,y:e.clientY,b:performance.now()/1000});
if(BL.length>16)BL.shift();}
else{for(var q3=0;q3<15;q3++){var a3=Math.random()*6.29,sp3=120+Math.random()*220;
SB.push({x:e.clientX,y:e.clientY,vx:Math.cos(a3)*sp3,vy:Math.sin(a3)*sp3-70,life:.5+Math.random()*.4,max:.9,hu:[18,42,8,55][(Math.random()*4)|0]});}
FX.push({x:e.clientX,y:e.clientY,b:performance.now()/1000});}},true);
})();
(function(){
try{
 if(document.getElementById('musbtn'))return;
 var btn=document.createElement('button');btn.className='tico';btn.id='musbtn';btn.title='Ghost ambient music (PAIN EXTERNAL PREMIUM PANEL)';
 var noteSvg='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
 btn.innerHTML=noteSvg;
 var tc2=document.querySelector('.ticons');
 if(tc2)tc2.insertBefore(btn,tc2.firstChild);
 else{var bar2=document.querySelector('.bar');if(bar2){btn.style.cssText='margin-left:auto;width:36px;height:36px;flex:0 0 36px;min-width:36px';bar2.insertBefore(btn,bar2.children[bar2.children.length-1]);}else document.body.appendChild(btn);}
 var st=document.createElement('style');st.textContent='@keyframes musP{0%,100%{color:#7de8ff;box-shadow:0 0 6px rgba(0,180,255,.25)}50%{color:#00e5ff;box-shadow:0 0 14px rgba(0,180,255,.6)}}#musbtn.on{color:#7de8ff;animation:musP 3.4s ease-in-out infinite}';
 document.head.appendChild(st);
 var ac=null,bus=null,timer=null,playing=false;
 function vnote(){
  try{
   var t=ac.currentTime;
   var scale=[0,3,5,7,10,12];
   var base=(Math.random()<0.5?110:220);
   var n=1+Math.floor(Math.random()*2);
   for(var i=0;i<n;i++){
    var o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
    o.type='sine';
    var semis=scale[Math.floor(Math.random()*scale.length)]+(Math.random()<0.25?12:0);
    o.frequency.value=base*Math.pow(2,semis/12);
    o.detune.value=(Math.random()*14-7);
    f.type='lowpass';f.frequency.value=1300;
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(0.05+Math.random()*0.035,t+1.7);
    g.gain.exponentialRampToValueAtTime(0.0001,t+5.5+Math.random()*3);
    o.connect(f);f.connect(g);g.connect(bus);
    o.start(t+Math.random()*0.7);o.stop(t+10);
   }
  }catch(e){}
 }
 function startM(){
  try{
   if(playing)return;
   ac=new (window.AudioContext||window.webkitAudioContext)();
   bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination);
   var rv=ac.createConvolver();
   var len=Math.floor(ac.sampleRate*3),ir=ac.createBuffer(2,len,ac.sampleRate);
   for(var c=0;c<2;c++){var d=ir.getChannelData(c);for(var i2=0;i2<len;i2++)d[i2]=(Math.random()*2-1)*Math.pow(1-i2/len,2.5);}
   rv.buffer=ir;var rg=ac.createGain();rg.gain.value=0.7;rv.connect(rg);rg.connect(ac.destination);bus.connect(rv);
   var nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),nd=nb.getChannelData(0);
   for(var i3=0;i3<nd.length;i3++)nd[i3]=Math.random()*2-1;
   var ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;
   var nf=ac.createBiquadFilter();nf.type='bandpass';nf.frequency.value=300;nf.Q.value=0.6;
   var ng=ac.createGain();ng.gain.value=0.013;
   ns.connect(nf);nf.connect(ng);ng.connect(ac.destination);
   var lfo=ac.createOscillator();lfo.frequency.value=0.07;var lg=ac.createGain();lg.gain.value=160;
   lfo.connect(lg);lg.connect(nf.frequency);lfo.start();ns.start();
   var d1=ac.createOscillator(),d2=ac.createOscillator(),dg=ac.createGain();
   d1.type='sine';d2.type='sine';d1.frequency.value=55;d2.frequency.value=55.6;dg.gain.value=0.03;
   d1.connect(dg);d2.connect(dg);dg.connect(bus);d1.start();d2.start();
   bus.gain.setTargetAtTime(0.9,ac.currentTime,1.5);
   vnote();timer=setInterval(vnote,3400);
   playing=true;btn.classList.add('on');localStorage.setItem('pain_mus','1');
  }catch(e){}
 }
 function stopM(){
  try{clearInterval(timer);}catch(e){}
  try{bus.gain.setTargetAtTime(0,ac.currentTime,0.4);}catch(e){}
  setTimeout(function(){try{ac.close();ac=null;bus=null;}catch(e){}},1600);
  playing=false;btn.classList.remove('on');localStorage.setItem('pain_mus','0');
  toastMsg('music off');
 }
 btn.onclick=function(){if(playing)stopM();else{startM();toastMsg('👻 ghost music on — halka dark ambient (0KB, no file)');}};
 if(localStorage.getItem('pain_mus')!=='0'&&!playing){
  var once=function(){if(!playing){startM();toastMsg('👻 ghost music on — press 🎵 button to stop');}document.removeEventListener('click',once);document.removeEventListener('keydown',once);};
  document.addEventListener('click',once);document.addEventListener('keydown',once);
 }
}catch(e){}

// ---- MEGA BATCH v25c (user) ----
try{
// E key → export data
document.addEventListener('keydown',function(e){if((e.key==='e'||e.key==='E')&&!e.ctrlKey&&!e.metaKey){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(curUser)v24export();}});
// D key → scroll devices
document.addEventListener('keydown',function(e){if((e.key==='d'||e.key==='D')&&!e.ctrlKey&&!e.metaKey){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;var dv=document.getElementById('xpw3');if(dv)dv.scrollIntoView({behavior:'smooth'});}});
// copy username chip
var cn=document.getElementById('cpname');
if(cn){var cu=document.createElement('button');cu.textContent='📋';cu.title='copy username';cu.style.cssText='margin-left:6px;font-size:9px;padding:3px 8px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:rgba(0,180,255,.08);color:#7de8ff;cursor:pointer';
 cu.onclick=function(){try{navigator.clipboard.writeText(curUser||cn.textContent).then(function(){toastMsg('username copied ✓');}).catch(function(){toastMsg('copy failed');});}catch(e){}};
 cn.parentNode.appendChild(cu);}
// card hover glow CSS
var hs=document.createElement('style');hs.textContent='.cred:hover{border-color:rgba(0,180,255,.45)!important;box-shadow:0 8px 30px rgba(0,180,255,.12)}';
document.head.appendChild(hs);
}catch(e){}
// ---- MEGA BATCH v25d (user) ----
try{
function v25retry(fn,n2){var t=setInterval(function(){try{fn();}catch(e){clearInterval(t);}},1300);}
// 28. weekly goal ring
v25retry(function(){if(!document.getElementById('xpw2'))return false;if(document.getElementById('v25goal'))return true;
 fetch('/api/my/recap').then(function(r){return r.json()}).then(function(rc){if(!rc.ok)return;var goal=Math.min(100,Math.round(rc.total/25*100));
 if(document.getElementById('v25goal'))return;var rg=document.createElement('div');rg.id='v25goal';rg.style.cssText='display:flex;align-items:center;gap:10px;margin-top:10px';
 rg.innerHTML='<svg width="44" height="44" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="3.5"/><circle cx="18" cy="18" r="15.5" fill="none" stroke="url(#gg)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="'+(goal/100*97.4)+' 97.4" transform="rotate(-90 18 18)"/><defs><linearGradient id="gg"><stop offset="0%" stop-color="#38b6ff"/><stop offset="100%" stop-color="#00e5ff"/></linearGradient></defs><text x="18" y="21" text-anchor="middle" fill="#7de8ff" font-size="9" font-weight="800">'+goal+'%</text></svg><div><b style="color:#7de8ff;font-size:10px;letter-spacing:1px">WEEKLY GOAL</b><div class="mut" style="font-size:9.5px">'+rc.total+' actions — goal 25. '+(goal>=100?'DONE! \u2713':(25-rc.total)+' more to go')+'</div></div>';
 var xg=document.getElementById('xpw2');if(xg)xg.appendChild(rg);}).catch(function(){});
},10);
// 29. badge progress hint
v25retry(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25bh'))return true;
 fetch('/api/my/badges').then(function(r){return r.json()}).then(function(bj){if(!bj.ok)return;var nxt=null;(bj.cat||[]).forEach(function(c){if(nxt===null&&bj.badges.indexOf(c.id)<0&&c.xp>bj.xp)nxt=c;});
 if(nxt&&!document.getElementById('v25bh')){var bh=document.createElement('span');bh.id='v25bh';bh.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';bh.innerHTML='\U0001F4A0 next badge '+nxt.ic+' '+nxt.name+': <b style="color:#ffc46e">'+(nxt.xp-bj.xp)+' XP to go</b>';var xg=document.getElementById('xpw1');if(xg)xg.appendChild(bh);}}).catch(function(){});
},10);
// 30. invite link QR
v25retry(function(){var refbox=document.getElementById('refbox');if(!refbox)return false;if(document.getElementById('v25refqr'))return true;
 var qimg=document.createElement('img');qimg.id='v25refqr';qimg.alt='invite QR';qimg.src='https://api.qrserver.com/v1/create-qr-code/?size=110x110&data='+encodeURIComponent(refbox.value||('https://painxtools.dpdns.org/user'));qimg.style.cssText='display:block;margin:8px auto 0;width:110px;height:110px;border-radius:10px;border:1px solid rgba(0,180,255,.35);background:#fff';
 refbox.parentNode.appendChild(qimg);},12);
// 31. achievements chips row
fetch('/api/my/achievements').then(function(r){return r.json()}).then(function(aj){if(!aj.ok)return;var got=aj.items.filter(function(a){return a.got;});
 var row=document.createElement('div');row.style.cssText='margin-top:10px';
 row.innerHTML='<b style="color:#5adc78;font-size:11px;letter-spacing:1px">ACHIEVEMENTS '+got.length+'/'+aj.items.length+'</b><div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">'+aj.items.map(function(a){return '<span title="'+a.hint+'" style="font-size:10px;padding:4px 9px;border-radius:9px;'+(a.got?'background:rgba(90,220,120,.12);border:1px solid rgba(90,220,120,.4);color:#5adc78':'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);color:#5a6273;filter:grayscale(1)')+'">'+a.ic+' '+a.name+'</span>';}).join('')+'</div>';
 var xg=document.getElementById('xpw1');if(xg)xg.appendChild(row);}).catch(function(){});
// 32. ? key → dashboard shortcuts overlay
document.addEventListener('keydown',function(e){if(e.key==='?'&&!e.ctrlKey&&!e.metaKey){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if(document.getElementById('v25keys'))return;var o=document.createElement('div');o.id='v25keys';o.style.cssText='position:fixed;inset:0;background:rgba(2,4,10,.85);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center';
 o.innerHTML='<div style="background:#0a0e18;border:1px solid rgba(0,180,255,.3);border-radius:16px;padding:22px;width:min(340px,90vw)"><b style="color:#7de8ff;letter-spacing:2px;font-size:12px">\u2328 DASHBOARD KEYS</b><div style="margin-top:12px;font-size:11px;line-height:2">'+[['E','export my data'],['D','jump to devices'],['M','music on/off'],['Esc','close overlays'],['p-a-i-n','\uD83D\uDC80 surprise']].map(function(k){return '<div style="display:flex;justify-content:space-between"><span style="color:#8a93a8">'+k[1]+'</span><b style="color:#7de8ff;font-family:JetBrains Mono,monospace">'+k[0]+'</b></div>';}).join('')+'</div><button onclick="var p=this;while(p&&p.id!==\`v25keys\`)p=p.parentNode;if(p)p.remove()" style="margin-top:14px;width:100%;border-color:#ff6b6b;color:#ff6b6b;font-size:10px;padding:7px;background:transparent;cursor:pointer;border-radius:9px">CLOSE</button></div>';
 document.body.appendChild(o);var kc=document.getElementById('v25keysc');if(kc)kc.onclick=function(){o.remove();};}});
// 33. Esc closes overlays
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var ks=document.getElementById('v25keys');if(ks)ks.remove();var sm2=document.getElementById('v25shopm');if(sm2){sm2.remove();v25shopOpen=false;}}});
}catch(e){}
// ---- MEGA BATCH v25e (user) ----
try{
// 39. referral count chip
v25retryU(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25refc'))return true;
 fetch('/api/my/refcount').then(function(r){return r.json()}).then(function(rj){if(!rj.ok)return;if(document.getElementById('v25refc'))return;
  var d=document.createElement('div');d.id='v25refc';d.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';
  d.innerHTML='🤝 referrals: <b style="color:#5adc78">'+rj.referrals+'</b> (+'+rj.perRef+' XP each)';
  var xg=document.getElementById('xpw1');if(xg)xg.appendChild(d);}).catch(function(){});
},12);
function v25retryU(fn,n2){var t=setInterval(function(){try{fn();}catch(e){clearInterval(t);}},1300);}
// 40. random color button (next to profile palette)
v25retryU(function(){var row=[...document.querySelectorAll('#uinfo span, .pav')];var pal=document.querySelector('#uinfo');
 if(!pal)return false;if(document.getElementById('v25randc'))return true;
 var rc=document.createElement('button');rc.id='v25randc';rc.textContent='🎲 RANDOM';rc.title='random profile color';
 rc.style.cssText='margin-left:8px;font-size:9px;letter-spacing:1px;padding:4px 10px;border-radius:9px;border:1px solid rgba(255,196,110,.5);background:rgba(255,196,110,.08);color:#ffc46e;font-weight:800;cursor:pointer';
 rc.onclick=function(){fetch('/api/randomcolor').then(function(r){return r.json()}).then(function(j){if(!j.ok)return;try{v24pColor(j.hex);}catch(e){}toastMsg('🎲 random color: '+j.name+' — click SAVE to keep it');});};
 var av=document.querySelector('#uinfo .pav');if(av)av.parentNode.appendChild(rc);return true;},12);
// 41. onboarding checklist
v25retryU(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25check'))return true;
 Promise.all([fetch('/api/my/profile').then(function(r){return r.json()}),fetch('/api/my/badges').then(function(r){return r.json()})]).then(function(rs){
  if(document.getElementById('v25check'))return;var P=(rs[0].ok&&rs[0].profile)||{};var bj2=rs[1];
  var items=[
   {t:'set profile color',ok:!!P.color},
   {t:'set a title',ok:!!P.title},
   {t:'write a bio',ok:!!P.bio},
   {t:'buy a badge',ok:bj2.ok&&(bj2.badges||[]).length>0},
   {t:'7 day streak',ok:false}
  ];
  fetch('/api/session').then(function(r){return r.json()}).then(function(ss){if(ss.ok&&ss.streak>=7)items[4].ok=true;
   var done=items.filter(function(i2){return i2.ok;}).length;
   var d=document.createElement('div');d.id='v25check';d.style.cssText='margin-top:10px;padding:10px 12px;border:1px solid rgba(90,220,120,.3);border-radius:11px;background:rgba(90,220,120,.05)';
   d.innerHTML='<b style="color:#5adc78;font-size:10px;letter-spacing:1px">GETTING STARTED '+done+'/'+items.length+'</b>'+items.map(function(i2){return '<div style="font-size:10px;margin-top:4px;color:'+(i2.ok?'#5adc78':'#5a6273')+'">'+(i2.ok?'✓':'○')+' '+i2.t+'</div>';}).join('');
   var xg=document.getElementById('xpw1');if(xg)xg.appendChild(d);}).catch(function(){});
 }).catch(function(){});
},14);
// 42. CSV export button
v25retryU(function(){var ex=[...document.querySelectorAll('button')].find(function(b){return /EXPORT MY DATA/.test(b.textContent);});
 if(!ex)return false;if(document.getElementById('v25csvbtn'))return true;
 var cb=document.createElement('button');cb.id='v25csvbtn';cb.textContent='CSV';cb.title='export as CSV';
 cb.style.cssText='margin-left:6px;font-size:9px;padding:4px 10px;border-radius:9px;border:1px solid rgba(0,180,255,.4);background:rgba(0,180,255,.08);color:#7de8ff;cursor:pointer';
 cb.onclick=function(){var a=document.createElement('a');a.href='/api/my/export.csv';a.download='painxtools-data.csv';document.body.appendChild(a);a.click();a.remove();toastMsg('CSV exported ✓');};
 ex.parentNode.appendChild(cb);return true;},12);
// 43. mini leaderboard (top 3)
v25retryU(function(){if(!document.getElementById('xpw2'))return false;if(document.getElementById('v25mini'))return true;
 fetch('/api/leaderboard').then(function(r){return r.json()}).then(function(lb){if(!lb.ok)return;if(document.getElementById('v25mini'))return;
  var top=(lb.items||[]).slice(0,3);if(!top.length)return;
  var d=document.createElement('div');d.id='v25mini';d.style.cssText='margin-top:8px';
  d.innerHTML='<b style="color:#ffc46e;font-size:10px;letter-spacing:1px">TOP HUNTERS</b>'+top.map(function(it,i){var md=['🥇','🥈','🥉'][i];return '<div style="display:flex;font-size:10px;margin-top:3px"><span>'+md+'</span><b style="color:#dfe5ee;margin-left:6px">'+it.u+'</b><span style="margin-left:auto;color:#7de8ff;font-family:JetBrains Mono,monospace">'+it.xp+' XP</span></div>';}).join('');
  var xg=document.getElementById('xpw2');if(xg)xg.appendChild(d);}).catch(function(){});
},12);
}catch(e){}
// ---- MEGA BATCH v25f (user) ----
try{
function v25retryF(fn,n2){var t=setInterval(function(){try{fn();}catch(e){clearInterval(t);}},1300);}
// 50. profile views counter
v25retryF(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25views'))return true;
 fetch('/api/my/profile').then(function(r){return r.json()}).then(function(pj){if(!pj.ok)return;
  var pv=pj.views!==undefined?pj.views:'?';
  var d=document.createElement('div');d.id='v25views';d.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';
  d.innerHTML='👁 profile views: <b style="color:#7de8ff">'+pv+'</b>';
  var xg=document.getElementById('xpw1');if(xg)xg.appendChild(d);}).catch(function(){});
},12);
// 51. 30-day streak strip
v25retryF(function(){if(!document.getElementById('xpw2'))return false;if(document.getElementById('v25strip30'))return true;
 fetch('/api/my/logs').then(function(r){return r.json()}).then(function(lj){if(!lj.ok)return;if(document.getElementById('v25strip30'))return;
  var days={};for(var i=0;i<30;i++){var d=new Date(Date.now()-i*86400000).toISOString().slice(0,10);days[d]=0;}
  (lj.items||[]).forEach(function(it){var d2=String(it.ts||'').slice(0,10);if(d2 in days)days[d2]++;});
  var bar='';var dk2=Object.keys(days).reverse();
  for(var i2=0;i2<dk2.length;i2++){bar+='<div title="'+dk2[i2]+': '+days[dk2[i2]]+'" style="width:6px;height:'+(8+Math.min(18,days[dk2[i2]]*4))+'px;border-radius:2px;background:'+(days[dk2[i2]]?'linear-gradient(180deg,#5adc78,#38b6ff)':'rgba(255,255,255,.08)')+'"></div>';}
  var d=document.createElement('div');d.id='v25strip30';d.style.cssText='margin-top:8px';
  d.innerHTML='<b style="color:#7de8ff;font-size:10px;letter-spacing:1px">30-DAY ACTIVITY</b><div style="display:flex;gap:2px;align-items:flex-end;margin-top:5px">'+bar+'</div>';
  var xg=document.getElementById('xpw2');if(xg)xg.appendChild(d);}).catch(function(){});
},12);
// 52. my recent comments
v25retryF(function(){if(!document.getElementById('xpw2'))return false;if(document.getElementById('v25cmts'))return true;
 fetch('/api/my/logs').then(function(r){return r.json()}).then(function(lj){if(!lj.ok)return;
  var cs=(lj.items||[]).filter(function(it){return it.event==='COMMENT';}).slice(0,3);
  if(!cs.length)return;if(document.getElementById('v25cmts'))return;
  var d=document.createElement('div');d.id='v25cmts';d.style.cssText='margin-top:8px;font-size:10px;color:#8a93a8';
  d.innerHTML='<b style="color:#5adc78;font-size:10px;letter-spacing:1px">MY RECENT COMMENTS</b><div style="margin-top:3px">'+cs.map(function(c){return '💬 '+String(c.ts||'').slice(0,10);}).join('<br>')+'</div>';
  var xg=document.getElementById('xpw2');if(xg)xg.appendChild(d);}).catch(function(){});
},12);
// 53. join discord button
v25retryF(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25dcbtn'))return true;
 var b=document.createElement('button');b.id='v25dcbtn';b.textContent='💬 JOIN DISCORD';b.style.cssText='margin-top:8px;font-size:9px;letter-spacing:1px;padding:6px 14px;border-radius:20px;border:1px solid rgba(88,101,242,.6);background:rgba(88,101,242,.12);color:#aab3ff;font-weight:800;cursor:pointer';
 b.onclick=function(){open('https://discord.gg/FrgXuJdxzB','_blank');};
 var xg=document.getElementById('xpw1');if(xg)xg.appendChild(b);},12);
// 54. daily lucky number
v25retryF(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25lucky'))return true;
 var day=String(Math.floor(Date.now()/86400000));var h2=0;for(var i=0;i<day.length;i++)h2=(h2*31+day.charCodeAt(i))%100;
 var d=document.createElement('div');d.id='v25lucky';d.style.cssText='display:block;font-size:9.5px;color:#8a93a8;margin-top:4px;letter-spacing:1px';
 d.innerHTML='🍀 today lucky number: <b style="color:#ffc46e">'+(1+h2%99)+'</b>';
 var xg=document.getElementById('xpw1');if(xg)xg.appendChild(d);},12);
// 55. TXT export button
v25retryF(function(){var cb=document.getElementById('v25csvbtn');if(!cb)return false;if(document.getElementById('v25txtbtn'))return true;
 var tb=document.createElement('button');tb.id='v25txtbtn';tb.textContent='TXT';tb.title='export text card';
 tb.style.cssText='margin-left:4px;font-size:9px;padding:4px 10px;border-radius:9px;border:1px solid rgba(90,220,120,.4);background:rgba(90,220,120,.08);color:#5adc78;cursor:pointer';
 tb.onclick=function(){var a=document.createElement('a');a.href='/api/my/export.txt';a.download='painxtools-card.txt';document.body.appendChild(a);a.click();a.remove();toastMsg('TXT exported ✓');};
 cb.parentNode.appendChild(tb);return true;},12);
}catch(e){}
}());
</script>
<script>(function(){
// ---- MULTITOOL: 25 mini tools ----
try{
var QT=[
['🔠','UPPER',function(v){ return v.toUpperCase(); }],
['🔡','LOWER',function(v){ return v.toLowerCase(); }],
['🔤','TITLE',function(v){ return v.replace(/\\w\\S*/g,function(w){return w[0].toUpperCase()+w.slice(1).toLowerCase();}); }],
['🅰️','SENTENCE',function(v){ return v.toLowerCase().replace(/(^\\s*\\w|[.!?]\\s*\\w)/g,function(c){return c.toUpperCase();}); }],
['🔄','SWAP CASE',function(v){ return v.split("").map(function(c){return c===c.toUpperCase()?c.toLowerCase():c.toUpperCase();}).join(""); }],
['⏪','REVERSE',function(v){ return v.split("").reverse().join(""); }],
['🔀','REVERSE WORDS',function(v){ return v.split(/\\s+/).reverse().join(" "); }],
['🔤','SORT CHARS',function(v){ return v.split("").sort().join(""); }],
['🎲','SHUFFLE CHARS',function(v){ return v.split("").sort(function(){return Math.random()-.5;}).join(""); }],
['✂️','TRIM',function(v){ return v.trim(); }],
['🧹','COLLAPSE SPACES',function(v){ return v.replace(/\\s+/g," ").trim(); }],
['🚫','NO SPACES',function(v){ return v.replace(/\\s+/g,""); }],
['❌','NO PUNCT',function(v){ return v.replace(/[^\\w\\s]/g,""); }],
['🔢','KEEP DIGITS',function(v){ return v.replace(/\\D/g,""); }],
['🔡','KEEP LETTERS',function(v){ return v.replace(/[^A-Za-z]/g,""); }],
['🐍','SNAKE CASE',function(v){ return v.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""); }],
['🍢','KEBAB CASE',function(v){ return v.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }],
['🐪','CAMEL CASE',function(v){ return v.toLowerCase().replace(/[^a-z0-9]+(.)/g,function(m,c){return c.toUpperCase();}); }],
['🏛','PASCAL CASE',function(v){ return v.toLowerCase().replace(/(^|[^a-z0-9]+)(.)/g,function(m,a,c){return c.toUpperCase();}); }],
['🔗','SLUG',function(v){ return v.toLowerCase().normalize("NFKD").replace(/[^\\w\\s-]/g,"").trim().replace(/[\\s_]+/g,"-"); }],
['🔠','CAPS EACH',function(v){ return v.replace(/\\b\\w/g,function(c){return c.toUpperCase();}); }],
['🎭','ALTERNATE',function(v){ return v.split("").map(function(c,i){return i%2?c.toLowerCase():c.toUpperCase();}).join(""); }],
['🪞','MIRROR',function(v){ return v+" | "+v.split("").reverse().join(""); }],
['📏','LENGTH',function(v){ return v.length; }],
['🔤','WORD COUNT',function(v){ return v.trim().split(/\\s+/).filter(Boolean).length; }],
['🧮','CHAR COUNT',function(v){ return v.replace(/\\s/g,"").length; }],
['📄','LINE COUNT',function(v){ return v.split("\\n").length; }],
['🔤','SENTENCES',function(v){ return (v.match(/[.!?]+/g)||[]).length; }],
['🅰️','VOWELS',function(v){ return (v.match(/[aeiou]/gi)||[]).length; }],
['🔤','CONSONANTS',function(v){ return (v.match(/[bcdfghjklmnpqrstvwxyz]/gi)||[]).length; }],
['📝','LONGEST WORD',function(v){ return v.split(/\\s+/).reduce(function(a,b){return b.length>a.length?b:a;},""); }],
['📝','SHORTEST WORD',function(v){ var w=v.split(/\\s+/).filter(Boolean);if(!w.length)return "";return w.reduce(function(a,b){return b.length<a.length?b:a;}); }],
['1️⃣','FIRST WORD',function(v){ return (v.trim().split(/\\s+/)[0]||""); }],
['🔚','LAST WORD',function(v){ return (v.trim().split(/\\s+/).slice(-1)[0]||""); }],
['🔤','ACRONYM',function(v){ return v.split(/\\s+/).map(function(w){return w[0]||"";}).join("").toUpperCase(); }],
['🅰️','INITIALS',function(v){ return v.split(/\\s+/).map(function(w){return w[0]||"";}).join(".").toUpperCase(); }],
['🔁','REPEAT 3X',function(v){ return (v+" ").repeat(3).trim(); }],
['✂️','TRUNCATE 50',function(v){ return v.length>50?v.slice(0,50)+"…":v; }],
['⬅️','PAD LEFT',function(v){ return v.padStart(20,"."); }],
['➡️','PAD RIGHT',function(v){ return v.padEnd(20,"."); }],
['❝','QUOTE',function(v){ return String.fromCharCode(34)+v+String.fromCharCode(34); }],
['❞','UNQUOTE',function(v){ return v.replace(/^[\\"']|[\\"']$/g,""); }],
['📊','CSV TO LINES',function(v){ return v.split(",").map(function(s){return s.trim();}).join("\\n"); }],
['📊','LINES TO CSV',function(v){ return v.split("\\n").map(function(s){return s.trim();}).filter(Boolean).join(", "); }],
['🔢','ADD COMMAS',function(v){ return (Number(v.replace(/[^\\d.]/g,""))||0).toLocaleString("en-US"); }],
['🔢','REMOVE COMMAS',function(v){ return v.replace(/,/g,""); }],
['🔐','URL ENCODE',function(v){ return encodeURIComponent(v); }],
['🔓','URL DECODE',function(v){ return decodeURIComponent(v); }],
['🏷','HTML ESCAPE',function(v){ return v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }],
['🏷','HTML UNESCAPE',function(v){ return v.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,String.fromCharCode(34)).replace(/&amp;/g,"&"); }],
['🔁','ROT13',function(v){ return v.replace(/[a-z]/gi,function(c){var x=c.charCodeAt(0)+13;return String.fromCharCode(x>122?x-26:(x>90&&c<="Z"?x-26:x));}); }],
['🔄','ROT47',function(v){ return v.replace(/[!-~]/g,function(c){return String.fromCharCode(33+((c.charCodeAt(0)-33+47)%94));}); }],
['🙃','LEET SPEAK',function(v){ return v.replace(/[aeiost]/gi,function(c){return ({a:"4",e:"3",i:"1",o:"0",s:"5",t:"7"})[c.toLowerCase()]||c;}); }],
['🔀','REVERSE LINES',function(v){ return v.split("\\n").map(function(l){return l.split("").reverse().join("");}).join("\\n"); }],
['🔤','VOWELS OUT',function(v){ return v.replace(/[aeiou]/gi,""); }],
['👯','DUPE CHARS',function(v){ return v.split("").map(function(c){return c+c;}).join(""); }],
['📑','TABS TO SPACES',function(v){ return v.replace(/\\t/g,"    "); }],
['➡️','SPACES TO TAB',function(v){ return v.replace(/ {4}/g,"\\t"); }],
['↩','NEWLINE TO SPACE',function(v){ return v.replace(/\\n+/g," "); }],
['↵','SPACE TO NEWLINE',function(v){ return v.trim().split(/\\s+/).join("\\n"); }],
['📌','SEMI TO NEWLINE',function(v){ return v.split(";").map(function(s){return s.trim();}).filter(Boolean).join("\\n"); }],
['📌','PIPE TO NEWLINE',function(v){ return v.split("|").map(function(s){return s.trim();}).filter(Boolean).join("\\n"); }],
['🔤','SORT LINES',function(v){ return v.split("\\n").sort().join("\\n"); }],
['🧹','DEDUPE LINES',function(v){ var a=[];v.split("\\n").forEach(function(x){if(a.indexOf(x)<0)a.push(x);});return a.join("\\n"); }],
['🎲','SHUFFLE LINES',function(v){ return v.split("\\n").sort(function(){return Math.random()-.5;}).join("\\n"); }],
['🔢','NUMBER LINES',function(v){ return v.split("\\n").map(function(l,i){return (i+1)+". "+l;}).join("\\n"); }],
['🗑','EMPTY LINES OUT',function(v){ return v.split("\\n").filter(function(l){return l.trim();}).join("\\n"); }],
['🔗','JOIN COMMA',function(v){ return v.split("\\n").map(function(s){return s.trim();}).filter(Boolean).join(", "); }],
['↪','INDENT',function(v){ return v.split("\\n").map(function(l){return "    "+l;}).join("\\n"); }],
['⬅','UNINDENT',function(v){ return v.split("\\n").map(function(l){return l.replace(/^ {1,4}/,"");}).join("\\n"); }],
['✂','TRIM LINES',function(v){ return v.split("\\n").map(function(l){return l.trim();}).join("\\n"); }],
['🔠','UPPER LINES',function(v){ return v.split("\\n").map(function(l){return l.toUpperCase();}).join("\\n"); }],
['🔡','LOWER LINES',function(v){ return v.split("\\n").map(function(l){return l.toLowerCase();}).join("\\n"); }],
['🅰','FIRST LETTERS',function(v){ return v.split("\\n").map(function(l){return l[0]||"";}).join(""); }],
['🏷','STRIP HTML',function(v){ return v.replace(/<[^>]*>/g,""); }],
['🔗','EXTRACT URLS',function(v){ var m=v.match(/https?:\\/\\/[^\\s]+/g);return m?m.join("\\n"):"none"; }],
['✉','EXTRACT EMAILS',function(v){ var m=v.match(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g);return m?m.join("\\n"):"none"; }],
['🔢','EXTRACT NUMBERS',function(v){ var m=v.match(/-?\\d+(\\.\\d+)?/g);return m?m.join(" "):"none"; }],
['🔁','PALINDROME',function(v){ var s=v.toLowerCase().replace(/[^a-z0-9]/g,"");return s===s.split("").reverse().join("")?"YES — palindrome":"NO — not a palindrome"; }],
['🔐','CAESAR PLUS3',function(v){ return v.replace(/[a-z]/gi,function(c){var x=c.charCodeAt(0)+3;return String.fromCharCode(x>(c<="Z"?90:122)?x-26:x);}); }],
['🔓','CAESAR MINUS3',function(v){ return v.replace(/[a-z]/gi,function(c){var x=c.charCodeAt(0)-3;return String.fromCharCode(x<(c<="Z"?65:97)?x+26:x);}); }],
['🔢','TEXT TO HEX',function(v){ return v.split("").map(function(c){return ("0"+c.charCodeAt(0).toString(16)).slice(-2);}).join(""); }],
['🔢','HEX TO TEXT',function(v){ var m=v.replace(/\\s/g,"").match(/../g)||[];return m.map(function(h){return String.fromCharCode(parseInt(h,16));}).join(""); }],
['0️⃣','DEC TO HEX',function(v){ return (parseInt(v,10)||0).toString(16).toUpperCase(); }],
['1️⃣','HEX TO DEC',function(v){ return parseInt(v,16); }],
['0️⃣','DEC TO BIN',function(v){ return (parseInt(v,10)||0).toString(2); }],
['1️⃣','BIN TO DEC',function(v){ return parseInt(v,2); }],
['0️⃣','DEC TO OCT',function(v){ return (parseInt(v,10)||0).toString(8); }],
['1️⃣','OCT TO DEC',function(v){ return parseInt(v,8); }],
['🔢','ONES IN BIN',function(v){ return (parseInt(v,10)||0).toString(2).split("1").length-1; }],
['🏛','TO ROMAN',function(v){ var n=parseInt(v,10)||0;if(n<1||n>3999)return "1-3999 only";var a=[["M",1000],["CM",900],["D",500],["CD",400],["C",100],["XC",90],["L",50],["XL",40],["X",10],["IX",9],["V",5],["IV",4],["I",1]],o="";a.forEach(function(p){while(n>=p[1]){o+=p[0];n-=p[1];}});return o; }],
['🏛','FROM ROMAN',function(v){ var m={I:1,V:5,X:10,L:50,C:100,D:500,M:1000},n=0;v=v.toUpperCase();for(var i=0;i<v.length;i++){var c=m[v[i]]||0,x=m[v[i+1]]||0;n+=c<x?-c:c;}return n; }],
['🥇','ORDINAL',function(v){ var n=parseInt(v,10)||0,s=["th","st","nd","rd"],x=n%100;return n+(s[(x-20)%10]||s[x]||s[0]); }],
['🤝','GCD (a|b)',function(v){ var p=v.split("|"),a=Math.abs(parseInt(p[0],10)||0),b=Math.abs(parseInt(p[1],10)||0);while(b){var t=b;b=a%b;a=t;}return a; }],
['🤝','LCM (a|b)',function(v){ var p=v.split("|"),a=Math.abs(parseInt(p[0],10)||0),b=Math.abs(parseInt(p[1],10)||0);function g(x,y){return y?g(y,x%y):x;}return a&&b?a*b/g(a,b):0; }],
['🔢','FACTORIAL',function(v){ var n=parseInt(v,10)||0;if(n>170)return "too big";var o=1;for(var i=2;i<=n;i++)o*=i;return o; }],
['🔍','PRIME CHECK',function(v){ var n=parseInt(v,10)||0;if(n<2)return "NO";for(var i=2;i*i<=n;i++)if(n%i===0)return "NO";return "YES"; }],
['🌀','FIBONACCI',function(v){ var n=parseInt(v,10)||0,a=0,b=1,o=[];for(var i=0;i<n&&i<40;i++){o.push(a);var t=a+b;a=b;b=t;}return o.join(", "); }],
['➕','SUM DIGITS',function(v){ return String(v).replace(/\\D/g,"").split("").reduce(function(a,c){return a+parseInt(c,10);},0); }],
['🔄','REVERSE NUMBER',function(v){ return String(v).replace(/\\D/g,"").split("").reverse().join(""); }],
['🔢','DIGIT COUNT',function(v){ return String(v).replace(/\\D/g,"").length; }],
['⚖','EVEN OR ODD',function(v){ return (parseInt(v,10)||0)%2===0?"EVEN":"ODD"; }],
['🟦','SQUARE',function(v){ return Math.pow(parseFloat(v)||0,2); }],
['🧊','CUBE',function(v){ return Math.pow(parseFloat(v)||0,3); }],
['√','SQRT',function(v){ return Math.sqrt(parseFloat(v)||0); }],
['^','POWER (a|b)',function(v){ var p=v.split("|");return Math.pow(parseFloat(p[0])||0,parseFloat(p[1])||0); }],
['%','PERCENT (a|b)',function(v){ var p=v.split("|");return ((parseFloat(p[0])||0)*(parseFloat(p[1])||0)/100); }],
['📊','AVERAGE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?(a.reduce(function(x,y){return x+y;},0)/a.length):0; }],
['📊','MEDIAN',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}).sort(function(x,y){return x-y;});if(!a.length)return 0;var m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2; }],
['📈','MIN AND MAX',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?Math.min.apply(null,a)+" | "+Math.max.apply(null,a):"none"; }],
['🎨','RANDOM COLOR',function(v){ return "#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0"); }],
['🔑','RANDOM PASS 16',function(v){ var c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$",o="";for(var i=0;i<16;i++)o+=c[Math.floor(Math.random()*c.length)];return o; }],
['🎲','RANDOM STRING 12',function(v){ var c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",o="";for(var i=0;i<12;i++)o+=c[Math.floor(Math.random()*c.length)];return o; }],
['📝','LOREM 20',function(v){ var w="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore".split(" "),o=[];for(var i=0;i<20;i++)o.push(w[Math.floor(Math.random()*w.length)]);return o.join(" "); }],
['🆔','SHORT ID',function(v){ var u="";for(var i=0;i<8;i++)u+="0123456789abcdef"[Math.floor(Math.random()*16)];return u; }],
['⏱','TIMESTAMP',function(v){ return String(Math.floor(Date.now()/1000)); }],
['📅','ISO DATE',function(v){ return new Date().toISOString(); }],
['📅','DAY OF WEEK',function(v){ return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date(v||Date.now()).getDay()]||"invalid date"; }],
['📆','DAYS UNTIL',function(v){ var d=new Date(v),n=new Date();return Math.ceil((d-n)/86400000); }],
['🎂','AGE FROM YEAR',function(v){ return new Date().getFullYear()-(parseInt(v,10)||0); }],
['🧾','TOP WORDS',function(v){ var c={};v.toLowerCase().split(/\\s+/).forEach(function(w){if(w)c[w]=(c[w]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,3).map(function(w){return w+" x"+c[w];}).join(", "); }]
];;
var QT2=[
['🔡','BASE32 ENCODE',function(v){ var a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",o="",bits=0,val=0;for(var i=0;i<v.length;i++){val=(val<<8)|v.charCodeAt(i);bits+=8;while(bits>=5){o+=a[(val>>>(bits-5))&31];bits-=5;}}if(bits>0)o+=a[(val<<(5-bits))&31];while(o.length%8)o+="=";return o; }],
['🔓','BASE32 DECODE',function(v){ var a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",o="",bits=0,val=0;v=v.toUpperCase().replace(/=+$/,"");for(var i=0;i<v.length;i++){var idx=a.indexOf(v[i]);if(idx<0)continue;val=(val<<5)|idx;bits+=5;if(bits>=8){o+=String.fromCharCode((val>>>(bits-8))&255);bits-=8;}}return o; }],
['📡','MORSE ENCODE',function(v){ var m={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."};return v.toUpperCase().split("").map(function(c){return m[c]||(c===" "?"/":c);}).join(" "); }],
['📻','MORSE DECODE',function(v){ var m={".-":"A","-...":"B","-.-.":"C","-..":"D",".":"E","..-.":"F","--.":"G","....":"H","..":"I",".---":"J","-.-":"K",".-..":"L","--":"M","-.":"N","---":"O",".--.":"P","--.-":"Q",".-.":"R","...":"S","-":"T","..-":"U","...-":"V",".--":"W","-..-":"X","-.--":"Y","--..":"Z"};return v.trim().split(/\\s+/).map(function(c){return c==="/"?" ":m[c]||"?";}).join(""); }],
['0️⃣','TEXT TO BINARY',function(v){ return v.split("").map(function(c){return c.charCodeAt(0).toString(2).padStart(8,"0");}).join(" "); }],
['🔠','BINARY TO TEXT',function(v){ return v.trim().split(/\\s+/).map(function(b){return String.fromCharCode(parseInt(b,2));}).join(""); }],
['🔢','ASCII CODES',function(v){ return v.split("").map(function(c){return c.charCodeAt(0);}).join(" "); }],
['🔤','ASCII TO TEXT',function(v){ return v.trim().split(/\\s+/).map(function(n){return String.fromCharCode(parseInt(n,10));}).join(""); }],
['🧬','UNICODE CODES',function(v){ return v.split("").map(function(c){return "\\\\u"+("000"+c.charCodeAt(0).toString(16)).slice(-4);}).join(""); }],
['🔤','FROM UNICODE',function(v){ return v.replace(/\\\\u([0-9a-f]{4})/gi,function(m,h){return String.fromCharCode(parseInt(h,16));}); }],
['🔐','VIGENERE ENCODE',function(v){ var p=v.split("|"),t=p[0]||"",k=(p[1]||"key").toUpperCase().replace(/[^A-Z]/g,"")||"KEY",o="",j=0;for(var i=0;i<t.length;i++){var c=t[i].toUpperCase();if(c>="A"&&c<="Z"){o+=String.fromCharCode((c.charCodeAt(0)-65+k.charCodeAt(j%k.length)-65)%26+65);j++;}else o+=t[i];}return o; }],
['🔓','VIGENERE DECODE',function(v){ var p=v.split("|"),t=p[0]||"",k=(p[1]||"key").toUpperCase().replace(/[^A-Z]/g,"")||"KEY",o="",j=0;for(var i=0;i<t.length;i++){var c=t[i].toUpperCase();if(c>="A"&&c<="Z"){o+=String.fromCharCode(((c.charCodeAt(0)-65-(k.charCodeAt(j%k.length)-65))+26)%26+65);j++;}else o+=t[i];}return o; }],
['🚂','RAIL FENCE',function(v){ var p=v.split("|"),t=p[0]||"",n=Math.max(2,parseInt(p[1],10)||3),rows=[];for(var i=0;i<n;i++)rows.push("");var r=0,d=1;for(var i=0;i<t.length;i++){rows[r]+=t[i];r+=d;if(r===0||r===n-1)d=-d;}return rows.join(""); }],
['🧾','JSON PRETTY',function(v){ try{return JSON.stringify(JSON.parse(v),null,2)}catch(e){return "invalid JSON"} }],
['📦','JSON MINIFY',function(v){ try{return JSON.stringify(JSON.parse(v))}catch(e){return "invalid JSON"} }],
['🔑','JSON KEYS',function(v){ try{var o=JSON.parse(v);return Object.keys(o).join(", ")}catch(e){return "invalid JSON"} }],
['🔎','JSON TYPE',function(v){ try{var o=JSON.parse(v);return Array.isArray(o)?"array":(o===null?"null":typeof o)}catch(e){return "invalid JSON"} }],
['📊','CSV ROWS',function(v){ return v.trim().split("\\n").length; }],
['📊','CSV COLS',function(v){ return (v.split("\\n")[0]||"").split(",").length; }],
['➖','ABS',function(v){ return Math.abs(parseFloat(v)||0); }],
['🔵','ROUND',function(v){ return Math.round(parseFloat(v)||0); }],
['⬇️','FLOOR',function(v){ return Math.floor(parseFloat(v)||0); }],
['⬆️','CEIL',function(v){ return Math.ceil(parseFloat(v)||0); }],
['➗','MOD (a|b)',function(v){ var p=v.split("|");return (parseFloat(p[0])||0)%(parseFloat(p[1])||1); }],
['🎯','RANDOM INT',function(v){ var p=v.split("|"),a=parseInt(p[0],10)||0,b=parseInt(p[1],10)||100;return Math.floor(Math.random()*(b-a+1))+a; }],
['➕','SUM LIST',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x)});return a.reduce(function(x,y){return x+y},0); }],
['✖️','PRODUCT LIST',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x)});return a.length?a.reduce(function(x,y){return x*y},1):0; }],
['🔢','COUNT LIST',function(v){ return v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x)}).length; }],
['📈','PERCENT CHANGE',function(v){ var p=v.split("|"),a=parseFloat(p[0])||0,b=parseFloat(p[1])||0;return a?((b-a)/a*100).toFixed(2)+"%":"0%"; }],
['⚖️','SIMPLIFY RATIO',function(v){ var p=v.split("|"),a=Math.abs(parseInt(p[0],10)||0),b=Math.abs(parseInt(p[1],10)||0);if(!a||!b)return "0:0";function g(x,y){return y?g(y,x%y):x;}var d=g(a,b);return (a/d)+":"+(b/d); }],
['✅','IS INTEGER',function(v){ return /^-?\\d+$/.test(v.trim())?"YES":"NO"; }],
['⚖️','KG TO LB',function(v){ return (parseFloat(v)||0)*2.2046226218; }],
['⚖️','LB TO KG',function(v){ return (parseFloat(v)||0)/2.2046226218; }],
['🛣️','KM TO MI',function(v){ return (parseFloat(v)||0)*0.621371192; }],
['🛣️','MI TO KM',function(v){ return (parseFloat(v)||0)/0.621371192; }],
['🌡️','C TO F',function(v){ return (parseFloat(v)||0)*9/5+32; }],
['🌡️','F TO C',function(v){ return ((parseFloat(v)||0)-32)*5/9; }],
['📏','M TO FT',function(v){ return (parseFloat(v)||0)*3.280839895; }],
['📏','FT TO M',function(v){ return (parseFloat(v)||0)/3.280839895; }],
['🧴','L TO GAL',function(v){ return (parseFloat(v)||0)*0.264172052; }],
['🧴','GAL TO L',function(v){ return (parseFloat(v)||0)/0.264172052; }],
['💾','BYTES HUMAN',function(v){ var n=parseFloat(v)||0,u=["B","KB","MB","GB","TB"],i=0;while(n>=1024&&i<4){n/=1024;i++;}return n.toFixed(2)+" "+u[i]; }],
['⏱','SECONDS TO HMS',function(v){ var s=Math.round(parseFloat(v)||0);return Math.floor(s/3600)+"h "+Math.floor(s%3600/60)+"m "+s%60+"s"; }],
['⏱','HMS TO SECONDS',function(v){ var m=v.match(/(\\d+)/g)||[];return (parseInt(m[0]||0,10)*3600)+(parseInt(m[1]||0,10)*60)+(parseInt(m[2]||0,10)); }],
['🕐','MIN TO HOURS',function(v){ return ((parseFloat(v)||0)/60).toFixed(2)+" h"; }],
['📅','DAYS TO WEEKS',function(v){ return ((parseFloat(v)||0)/7).toFixed(2)+" weeks"; }],
['📅','WEEKS TO DAYS',function(v){ return (parseFloat(v)||0)*7; }],
['📅','LEAP YEAR',function(v){ var y=parseInt(v,10)||0;return ((y%4===0&&y%100!==0)||y%400===0)?"YES":"NO"; }],
['📅','DAYS IN MONTH',function(v){ var p=v.split("|"),y=parseInt(p[0],10)||2000,m=parseInt(p[1],10)||1;return new Date(y,m,0).getDate(); }],
['📅','WEEK NUMBER',function(v){ var d=new Date(v||Date.now());var t=new Date(d.getFullYear(),0,1);return Math.ceil(((d-t)/86400000+t.getDay()+1)/7); }],
['📅','DAY OF YEAR',function(v){ var d=new Date(v||Date.now()),s=new Date(d.getFullYear(),0,0);return Math.floor((d-s)/86400000); }],
['📅','DATE PLUS 7',function(v){ var d=new Date(v||Date.now());d.setDate(d.getDate()+7);return d.toISOString().slice(0,10); }],
['📅','DATE DIFF',function(v){ var p=v.split("|"),a=new Date(p[0]),b=new Date(p[1]);return Math.round((b-a)/86400000)+" days"; }],
['📅','UNIX TO DATE',function(v){ return new Date((parseInt(v,10)||0)*1000).toISOString(); }],
['📅','DATE TO UNIX',function(v){ return String(Math.floor(new Date(v||Date.now()).getTime()/1000)); }],
['📅','MONTH NAME',function(v){ var m=parseInt(v,10)||1;return ["January","February","March","April","May","June","July","August","September","October","November","December"][m-1]||"invalid"; }],
['♈','ZODIAC',function(v){ var p=v.split("|"),m=parseInt(p[0],10)||1,d=parseInt(p[1],10)||1,z=["Capricorn","Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"],c=[20,19,21,20,21,21,23,23,23,23,22,22];return z[(d<c[m-1]?m-1:m)%12]; }],
['🅰️','COUNT UPPER',function(v){ return (v.match(/[A-Z]/g)||[]).length; }],
['🔡','COUNT LOWER',function(v){ return (v.match(/[a-z]/g)||[]).length; }],
['🔢','COUNT DIGITS',function(v){ return (v.match(/\\d/g)||[]).length; }],
['␣','COUNT SPACES',function(v){ return (v.match(/\\s/g)||[]).length; }],
['🔣','COUNT SYMBOLS',function(v){ return (v.match(/[^A-Za-z0-9\\s]/g)||[]).length; }],
['🏆','MOST COMMON CHAR',function(v){ var c={},best="",bn=0;v.split("").forEach(function(x){if(/\\s/.test(x))return;c[x]=(c[x]||0)+1;if(c[x]>bn){bn=c[x];best=x;}});return best+" x"+bn; }],
['🔁','REPEAT N (text|n)',function(v){ var p=v.split("|"),n=parseInt(p[1],10)||3;return (p[0]+" ").repeat(Math.min(n,50)).trim(); }],
['🔃','REVERSE SENTENCES',function(v){ return v.split(". ").reverse().join(". "); }],
['📢','SHOUT',function(v){ return v.toUpperCase()+"!!!"; }],
['🤫','WHISPER',function(v){ return v.toLowerCase()+"..."; }],
['🧽','SPONGEBOB',function(v){ return v.split("").map(function(c,i){return i%2?c.toLowerCase():c.toUpperCase();}).join(""); }],
['📄','WRAP 60',function(v){ var w=v.split(/\\s+/),o="",l="";w.forEach(function(x){if((l+" "+x).trim().length>60){o+=(o?"\\n":"")+l.trim();l=x;}else l+=" "+x;});return o+(o?"\\n":"")+l.trim(); }],
['🎯','CENTER 40',function(v){ return v.padStart((v.length+40)/2|0,".").padEnd(40,"."); }],
['•','BULLET LIST',function(v){ return v.split("\\n").map(function(l){return "• "+l;}).join("\\n"); }],
['1️⃣','NUMBERED LIST',function(v){ return v.split("\\n").map(function(l,i){return (i+1)+". "+l;}).join("\\n"); }],
['☑️','CHECKLIST',function(v){ return v.split("\\n").map(function(l){return "- [ ] "+l;}).join("\\n"); }],
['❝','QUOTE LINES',function(v){ return v.split("\\n").map(function(l){return "> "+l;}).join("\\n"); }],
['🧱','CODE BLOCK',function(v){ return String.fromCharCode(96,96,96)+String.fromCharCode(10)+v+String.fromCharCode(10)+String.fromCharCode(96,96,96); }],
['🔗','MD LINK (text|url)',function(v){ var p=v.split("|");return "["+(p[0]||"link")+"]("+(p[1]||"https://")+")"; }],
['🔗','HTML LINK (text|url)',function(v){ var p=v.split("|");return "<a href=\\""+(p[1]||"#")+"\\">"+(p[0]||"link")+"</a>"; }],
['🗄️','SQL IN LIST',function(v){ return v.split("\\n").map(function(s){return "'"+s.replace(/'/g,"''")+"'";}).join(", "); }],
['📦','LINES TO JSON ARRAY',function(v){ return JSON.stringify(v.split("\\n").filter(Boolean)); }],
['📦','LINES TO JSON QUOTED',function(v){ return v.split("\\n").filter(Boolean).map(function(s){return JSON.stringify(s);}).join(", "); }],
['📊','CSV ESCAPE',function(v){ return v.split("\\n").map(function(s){return String.fromCharCode(34)+s.replace(/"/g,String.fromCharCode(34,34))+String.fromCharCode(34);}).join(","); }],
['🔑','PASSWORD STRENGTH',function(v){ var s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(/[A-Z]/.test(v))s++;if(/[a-z]/.test(v))s++;if(/\\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;return s+" / 6 — "+(s<=2?"weak":s<=4?"ok":"strong"); }],
['🎲','ENTROPY BITS',function(v){ var cs=0;if(/[a-z]/.test(v))cs+=26;if(/[A-Z]/.test(v))cs+=26;if(/\\d/.test(v))cs+=10;if(/[^A-Za-z0-9]/.test(v))cs+=32;return cs?Math.round(v.length*Math.log2(cs)):"0"; }],
['🧮','DJB2 HASH',function(v){ var h=5381;for(var i=0;i<v.length;i++)h=((h<<5)+h+v.charCodeAt(i))>>>0;return h.toString(16); }],
['💳','LUHN CHECK',function(v){ var s=0,d=v.replace(/\\D/g,"").split("").reverse();if(d.length<12)return "too short";for(var i=0;i<d.length;i++){var n=parseInt(d[i],10);if(i%2){n*=2;if(n>9)n-=9;}s+=n;}return s%10===0?"VALID":"INVALID"; }],
['🔠','UNIQUE WORDS',function(v){ var w=v.toLowerCase().split(/\\s+/).filter(Boolean),u=[];w.forEach(function(x){if(u.indexOf(x)<0)u.push(x);});return u.length+" unique / "+w.length+" total"; }],
['🔤','STRIP ACCENTS',function(v){ return v.normalize("NFD").replace(/[\\u0300-\\u036f]/g,""); }],
['🧼','SMART TRIM',function(v){ return v.replace(/^[\\s\\u00a0]+|[\\s\\u00a0]+$/g,""); }]
];
var QT3=[
['🔠','TITLE SENTENCE',function(v){ return v.toLowerCase().replace(/(^|[.!?]\\s+)([a-z])/g,function(m,a,c){return a+c.toUpperCase();}); }],
['➖','DASH TO SPACE',function(v){ return v.replace(/-/g," "); }],
['➖','SPACE TO DASH',function(v){ return v.trim().replace(/\\s+/g,"-"); }],
['_','UNDERSCORE TO SPACE',function(v){ return v.replace(/_/g," "); }],
['➡️','COMMA TO NEWLINE',function(v){ return v.split(",").map(function(s){return s.trim();}).filter(Boolean).join("\\n"); }],
['➡️','DOT TO NEWLINE',function(v){ return v.split(".").map(function(s){return s.trim();}).filter(Boolean).join("\\n"); }],
['↩','NEWLINE TO COMMA',function(v){ return v.split("\\n").map(function(s){return s.trim();}).filter(Boolean).join(", "); }],
['📊','CSV TO JSON',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",");}),h=r[0]||[],o=r.slice(1).map(function(row){var x={};h.forEach(function(k,i){x[k.trim()]=row[i]?row[i].trim():"";});return x;});return JSON.stringify(o,null,2); }],
['📊','JSON TO CSV',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a)||!a.length)return "need array of objects";var k=Object.keys(a[0]),o=[k.join(",")];a.forEach(function(x){o.push(k.map(function(y){return x[y];}).join(","));});return o.join("\\n");}catch(e){return "invalid JSON"} }],
['📦','JSON TO LINES',function(v){ try{return JSON.parse(v).join("\\n")}catch(e){return "invalid JSON array"} }],
['#','MD HEADING',function(v){ return "# "+v; }],
['✒️','MD BOLD',function(v){ return "**"+v+"**"; }],
['✒️','MD ITALIC',function(v){ return "*"+v+"*"; }],
['✒️','MD STRIKE',function(v){ return "~~"+v+"~~"; }],
['✒️','INLINE CODE',function(v){ return String.fromCharCode(96)+v+String.fromCharCode(96); }],
['📋','TABLE ROW',function(v){ return "| "+v.split(/\\s*\\|\\s*|\\n/).join(" | ")+" |"; }],
['📋','YAML LIST',function(v){ return v.split("\\n").map(function(l){return "- "+l;}).join("\\n"); }],
['📋','ENV LINES',function(v){ var i=0;return v.split("\\n").map(function(l){i++;return "VAR_"+i+"="+l;}).join("\\n"); }],
['🔗','LINES TO QUERY',function(v){ return v.split("\\n").map(function(l){var p=l.split("=");return encodeURIComponent((p[0]||"").trim())+"="+encodeURIComponent((p[1]||"").trim());}).filter(function(x){return x!=="=";}).join("&"); }],
['🔗','QUERY TO LINES',function(v){ return v.replace(/^\\?/,"").split("&").map(function(p){var i=p.indexOf("=");return (i<0?p:p.slice(0,i))+" = "+(i<0?"":decodeURIComponent(p.slice(i+1)));}).join("\\n"); }],
['🔗','URL PATH PARTS',function(v){ try{return new URL(v).pathname.split("/").filter(Boolean).join("\\n")||"/"}catch(e){return "invalid URL"} }],
['🔗','URL HOST',function(v){ try{return new URL(v).host}catch(e){return "invalid URL"} }],
['🕵️','MASK EMAIL',function(v){ var p=v.split("@");if(p.length<2)return v;var n=p[0];return n.slice(0,2)+"***@"+p[1]; }],
['🕵️','MASK PHONE',function(v){ return v.replace(/\\d(?=\\d{3})/g,"*"); }],
['🕵️','MASK MIDDLE',function(v){ return v.length<6?v:"*".repeat(v.length-4)+v.slice(-4); }],
['🕵️','MASK ALL BUT LAST4',function(v){ return v.length<5?v:"*".repeat(v.length-4)+v.slice(-4); }],
['🙈','STRIP EMOJI',function(v){ return v.replace(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu,"").replace(/\\s+/g," ").trim(); }],
['🙈','COUNT EMOJI',function(v){ return (v.match(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu)||[]).length; }],
['🔤','ASCII ONLY',function(v){ return v.replace(/[^\\x00-\\x7F]/g,""); }],
['🔤','NON-ASCII',function(v){ return v.replace(/[\\x00-\\x7F]/g,""); }],
['🔗','COUNT URLS',function(v){ return (v.match(/https?:\\/\\/[^\\s]+/g)||[]).length; }],
['✉','COUNT EMAILS',function(v){ return (v.match(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g)||[]).length; }],
['📄','COUNT PARAGRAPHS',function(v){ return v.split(/\\n\\s*\\n/).filter(function(s){return s.trim();}).length; }],
['📏','AVG WORD LEN',function(v){ var w=v.trim().split(/\\s+/).filter(Boolean);return w.length?(w.join("").length/w.length).toFixed(2):0; }],
['📏','LONGEST LINE',function(v){ return v.split("\\n").reduce(function(a,b){return b.length>a.length?b:a;},""); }],
['📏','SHORTEST LINE',function(v){ var w=v.split("\\n").filter(Boolean);if(!w.length)return "";return w.reduce(function(a,b){return b.length<a.length?b:a;}); }],
['📏','LINE LENGTHS',function(v){ return v.split("\\n").map(function(l,i){return (i+1)+": "+l.length;}).join("\\n"); }],
['🔢','ZERO PAD 5',function(v){ return v.padStart(5,"0"); }],
['⬅','LEFT TRIM',function(v){ return v.replace(/^\\s+/,""); }],
['➡','RIGHT TRIM',function(v){ return v.replace(/\\s+$/,""); }],
['🧼','STRIP ZERO WIDTH',function(v){ return v.replace(/[\\u200B-\\u200D\\uFEFF]/g,""); }],
['🔁','NORMALIZE SPACES',function(v){ return v.replace(/[\\t ]+/g," ").trim(); }],
['🔀','SWAP FIRST LAST',function(v){ var w=v.trim().split(/\\s+/);if(w.length<2)return v;var t=w[0];w[0]=w[w.length-1];w[w.length-1]=t;return w.join(" "); }],
['🔀','REVERSE WORDS PER LINE',function(v){ return v.split("\\n").map(function(l){return l.split(/\\s+/).reverse().join(" ");}).join("\\n"); }],
['🔠','SNAKE LINES',function(v){ return v.split("\\n").map(function(l){return l.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");}).join("\\n"); }],
['🐪','CAMEL LINES',function(v){ return v.split("\\n").map(function(l){return l.toLowerCase().replace(/[^a-z0-9]+(.)/g,function(m,c){return c.toUpperCase();});}).join("\\n"); }],
['🔤','NUMERIC SORT LINES',function(v){ return v.split("\\n").sort(function(a,b){return (parseFloat(a)||0)-(parseFloat(b)||0);}).join("\\n"); }],
['🔤','REVERSE SORT LINES',function(v){ return v.split("\\n").sort().reverse().join("\\n"); }],
['🔤','CASE-INSENSITIVE SORT',function(v){ return v.split("\\n").sort(function(a,b){return a.toLowerCase()<b.toLowerCase()?-1:1;}).join("\\n"); }],
['🧹','UNIQUE SORT LINES',function(v){ var a=v.split("\\n").filter(Boolean),u=[];a.forEach(function(x){if(u.indexOf(x)<0)u.push(x);});return u.sort().join("\\n"); }],
['🔁','FIND DUPLICATES',function(v){ var c={},d=[];v.split("\\n").forEach(function(l){c[l]=(c[l]||0)+1;});Object.keys(c).forEach(function(k){if(c[k]>1)d.push(k+" x"+c[k]);});return d.length?d.join("\\n"):"no duplicates"; }],
['🔢','STRIP LINE NUMBERS',function(v){ return v.split("\\n").map(function(l){return l.replace(/^\\s*\\d+[.)]\\s*/,"");}).join("\\n"); }],
['•','STRIP BULLETS',function(v){ return v.split("\\n").map(function(l){return l.replace(/^\\s*[•*-]\\s+/,"");}).join("\\n"); }],
['❝','STRIP QUOTES',function(v){ return v.split("\\n").map(function(l){return l.replace(/^\\s*>\\s?/,"");}).join("\\n"); }],
['📝','STRIP MARKDOWN',function(v){ return v.replace(/[*_~#>]/g,"").split(String.fromCharCode(96)).join("").replace(/\\[(.*?)\\]\\((.*?)\\)/g,"$1"); }],
['🏷','EXTRACT TAGS',function(v){ var m=v.match(/<\\/?([a-z0-9]+)[^>]*>/gi)||[];return m.length?m.join("\\n"):"none"; }],
['🏷','COUNT TAGS',function(v){ return (v.match(/<\\/?[a-z0-9]+[^>]*>/gi)||[]).length; }],
['🎲','RANDOM HEX 16',function(v){ var o="";for(var i=0;i<16;i++)o+="0123456789abcdef"[Math.floor(Math.random()*16)];return o; }],
['🔑','RANDOM BASE64',function(v){ var o="";for(var i=0;i<24;i++)o+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[Math.floor(Math.random()*64)];return o; }],
['🎲','DICE 6',function(v){ return 1+Math.floor(Math.random()*6); }],
['🎲','DICE 20',function(v){ return 1+Math.floor(Math.random()*20); }],
['🪙','COIN FLIP',function(v){ return Math.random()<0.5?"HEADS":"TAILS"; }],
['🎯','PICK ONE',function(v){ var a=v.split(/\\n|,/).map(function(s){return s.trim();}).filter(Boolean);return a.length?a[Math.floor(Math.random()*a.length)]:"nothing"; }],
['🎰','LOTTERY 6/49',function(v){ var p=[],n;while(p.length<6){n=1+Math.floor(Math.random()*49);if(p.indexOf(n)<0)p.push(n);}return p.sort(function(a,b){return a-b;}).join(", "); }],
['🔢','RANDOM PIN 6',function(v){ var o="";for(var i=0;i<6;i++)o+=Math.floor(Math.random()*10);return o; }],
['💵','TIP CALC (bill|pct)',function(v){ var p=v.split("|"),b=parseFloat(p[0])||0,t=parseFloat(p[1])||10;return "tip "+(b*t/100).toFixed(2)+" — total "+(b+b*t/100).toFixed(2); }],
['💵','SPLIT BILL (bill|ppl)',function(v){ var p=v.split("|"),b=parseFloat(p[0])||0,n=Math.max(1,parseInt(p[1],10)||1);return (b/n).toFixed(2)+" each"; }],
['⚖️','BMI (kg|m)',function(v){ var p=v.split("|"),w=parseFloat(p[0])||0,h=parseFloat(p[1])||0;if(!h)return "need kg|m";var b=w/(h*h);return b.toFixed(1)+" — "+(b<18.5?"under":b<25?"normal":b<30?"over":"obese"); }],
['💵','SIMPLE INTEREST (p|r|y)',function(v){ var p=v.split("|"),a=parseFloat(p[0])||0,r=parseFloat(p[1])||0,y=parseFloat(p[2])||0;return (a*r*y/100).toFixed(2); }],
['💵','DISCOUNT PRICE (p|%)',function(v){ var p=v.split("|"),a=parseFloat(p[0])||0,d=parseFloat(p[1])||0;return (a-a*d/100).toFixed(2); }],
['💵','ADD TAX (p|%)',function(v){ var p=v.split("|"),a=parseFloat(p[0])||0,d=parseFloat(p[1])||0;return (a+a*d/100).toFixed(2); }],
['🎓','GRADE (score)',function(v){ var n=parseFloat(v)||0;return n>=80?"A+":n>=70?"A":n>=60?"B":n>=50?"C":n>=40?"D":"F"; }],
['🔐','JWT PAYLOAD',function(v){ try{var p=v.split(".");if(p.length<2)return "not a JWT";return atob(p[1].replace(/-/g,"+").replace(/_/g,"/"))}catch(e){return "bad token"} }],
['🔐','JWT HEADER',function(v){ try{var p=v.split(".");if(p.length<2)return "not a JWT";return atob(p[0].replace(/-/g,"+").replace(/_/g,"/"))}catch(e){return "bad token"} }],
['🔐','BASIC AUTH (u|p)',function(v){ var p=v.split("|");return "Basic "+btoa((p[0]||"user")+":"+(p[1]||"pass")); }],
['🔐','BEARER HEADER',function(v){ return "Bearer "+v.trim(); }],
['🌐','IP VALID',function(v){ return /^(\\d{1,3}\\.){3}\\d{1,3}$/.test(v.trim())&&v.split(".").every(function(x){return parseInt(x,10)<256;})?"VALID":"INVALID"; }],
['🌐','MAC VALID',function(v){ return /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/.test(v.trim())?"VALID":"INVALID"; }],
['🎨','HEX COLOR VALID',function(v){ return /^#?[0-9A-Fa-f]{6}$/.test(v.trim())?"VALID":"INVALID"; }],
['🎨','HEX TO RGB',function(v){ var h=v.replace("#","");if(h.length!==6)return "need 6 hex digits";return parseInt(h.slice(0,2),16)+", "+parseInt(h.slice(2,4),16)+", "+parseInt(h.slice(4),16); }],
['🎨','RGB TO HEX',function(v){ var p=v.split(/[,\\s]+/).map(Number);if(p.length<3)return "need r,g,b";return "#"+p.slice(0,3).map(function(n){return ("0"+Math.max(0,Math.min(255,n)).toString(16)).slice(-2);}).join(""); }],
['🎨','COLOR LUMINANCE',function(v){ var h=v.replace("#","");if(h.length!==6)return "need hex";var r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4),16)/255;return (0.2126*r+0.7152*g+0.0722*b).toFixed(3); }],
['✅','BOOL PARSE',function(v){ return /^(true|1|yes|y|on)$/i.test(v.trim())?"true":"false"; }],
['📁','SAFE FILENAME',function(v){ return v.replace(/[^\\w.\\- ]/g,"_").replace(/\\s+/g,"_").slice(0,80); }],
['📁','FILE EXTENSION',function(v){ var m=v.match(/\\.([a-z0-9]+)$/i);return m?m[1].toLowerCase():"none"; }],
['📁','BASENAME',function(v){ return v.split(/[\\\\/]/).pop(); }],
['📁','FILENAME NO EXT',function(v){ return v.replace(/\\.[^.]+$/,""); }],
['📁','PATH EXT',function(v){ var m=v.match(/\\.([a-z0-9]+)$/i);return m?m[0]:"none"; }],
['🏷','SEMVER PARTS',function(v){ var m=v.trim().match(/^(\\d+)\\.(\\d+)\\.(\\d+)/);return m?"major "+m[1]+" · minor "+m[2]+" · patch "+m[3]:"invalid semver"; }],
['🏷','SEMVER BUMP',function(v){ var m=v.trim().match(/^(\\d+)\\.(\\d+)\\.(\\d+)/);return m?m[1]+"."+m[2]+"."+(parseInt(m[3],10)+1):"invalid semver"; }],
['⏰','24H TO 12H',function(v){ var m=v.trim().match(/^(\\d{1,2}):(\\d{2})/);if(!m)return "use HH:MM";var h=parseInt(m[1],10),a=h>=12?"PM":"AM";h=h%12||12;return h+":"+m[2]+" "+a; }],
['⏰','12H TO 24H',function(v){ var m=v.trim().match(/^(\\d{1,2}):(\\d{2})\\s*(am|pm)?/i);if(!m)return "use HH:MM";var h=parseInt(m[1],10),p=(m[3]||"").toLowerCase();if(p==="pm"&&h<12)h+=12;if(p==="am"&&h===12)h=0;return ("0"+h).slice(-2)+":"+m[2]; }],
['📅','WEEKDAY SHORT',function(v){ return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(v||Date.now()).getDay()]||"invalid"; }]
];
var QT4=[
['📄','LOREM 3 SENTENCES',function(v){ var w="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");var o=[];for(var s=0;s<3;s++){var n=[];for(var i=0;i<10;i++)n.push(w[Math.floor(Math.random()*w.length)]);n[0]=n[0].charAt(0).toUpperCase()+n[0].slice(1);o.push(n.join(" ")+".");}return o.join(" "); }],
['🧑','RANDOM NAME',function(v){ var f=["Aria","Kai","Nova","Ravi","Mira","Zane","Luna","Omar","Iris","Neo"],l=["Stone","Vale","Reed","Frost","Skye","Wolf","Hart","Cruz","Ash","Bay"];return f[Math.floor(Math.random()*f.length)]+" "+l[Math.floor(Math.random()*l.length)]; }],
['🔑','PASSWORD 16',function(v){ var c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*",o="";for(var i=0;i<16;i++)o+=c[Math.floor(Math.random()*c.length)];return o; }],
['🔑','PASSPHRASE 4',function(v){ var w=["amber","bison","cobalt","delta","ember","falcon","glacier","harbor","island","jungle","kettle","lantern","meadow","nectar","orbit","pepper","quartz","ripple","summit","tundra","umber","velvet","willow","xenon","yonder","zephyr"],o=[];for(var i=0;i<4;i++)o.push(w[Math.floor(Math.random()*w.length)]);return o.join("-")+"-"+Math.floor(Math.random()*90+10); }],
['🆔','NANOID',function(v){ var a="useandom26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",o="";for(var i=0;i<21;i++)o+=a[Math.floor(Math.random()*a.length)];return o; }],
['📅','ULID STYLE',function(v){ var a="0123456789ABCDEFGHJKMNPQRSTVWXYZ",t=Date.now(),o="";for(var i=9;i>=0;i--){o=a[(t/Math.pow(32,i))%32|0]+o;}var r="";for(var j=0;j<16;j++)r+=a[Math.floor(Math.random()*32)];return o+r; }],
['#️⃣','HASHTAGS',function(v){ var u=[];v.toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(w&&w.length>1&&u.indexOf("#"+w)<0)u.push("#"+w);});return u.slice(0,12).join(" "); }],
['🗄️','SQL INSERT (table|cols)',function(v){ var p=v.split("|"),t=(p[0]||"users").trim(),c=(p[1]||"name,email").split(",").map(function(x){return x.trim();});return "INSERT INTO "+t+" ("+c.join(", ")+") VALUES ("+c.map(function(){return "?";}).join(", ")+");"; }],
['🗄️','SQL SELECT (cols|table)',function(v){ var p=v.split("|");return "SELECT "+(p[0]||"*").trim()+" FROM "+(p[1]||"users").trim()+" LIMIT 100;"; }],
['🗄️','SQL UPDATE (table|col)',function(v){ var p=v.split("|");return "UPDATE "+(p[0]||"users").trim()+" SET "+(p[1]||"name").trim()+" = ? WHERE id = ?;"; }],
['📃','HTML LIST',function(v){ return "<ul>"+v.split("\\n").filter(Boolean).map(function(l){return "<li>"+l+"</li>";}).join("")+"</ul>"; }],
['📊','CSV TO MD TABLE',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",");});if(!r.length)return "";var h=r[0],o=["| "+h.join(" | ")+" |","| "+h.map(function(){return "---";}).join(" | ")+" |"];r.slice(1).forEach(function(x){o.push("| "+x.join(" | ")+" |");});return o.join("\\n"); }],
['📊','MD TABLE TO CSV',function(v){ return v.split("\\n").filter(function(l){return l.indexOf("|")>=0&&!/^[\\s|:-]+$/.test(l);}).map(function(l){return l.replace(/^\\s*\\||\\|\\s*$/g,"").split("|").map(function(c){return c.trim();}).join(",");}).join("\\n"); }],
['🔑','JSON SORT KEYS',function(v){ function srt(o){if(Array.isArray(o))return o.map(srt);if(o&&typeof o==="object"){var r={};Object.keys(o).sort().forEach(function(k){r[k]=srt(o[k]);});return r;}return o;}try{return JSON.stringify(srt(JSON.parse(v)),null,2)}catch(e){return "invalid JSON"} }],
['🧱','JSON FLATTEN',function(v){ try{var o=JSON.parse(v),r={};function f(x,p){if(x&&typeof x==="object"&&!Array.isArray(x)){Object.keys(x).forEach(function(k){f(x[k],p?p+"."+k:k);});}else r[p]=x;}f(o,"");return JSON.stringify(r,null,2)}catch(e){return "invalid JSON"} }],
['📏','JSON DEPTH',function(v){ try{function d(x){if(x&&typeof x==="object"){var m=0;Object.keys(x).forEach(function(k){m=Math.max(m,d(x[k]));});return m+1;}return 0;}return d(JSON.parse(v))}catch(e){return "invalid JSON"} }],
['🔢','JSON LENGTH',function(v){ try{var o=JSON.parse(v);return Array.isArray(o)?"array · "+o.length+" items":"object · "+Object.keys(o).length+" keys"}catch(e){return "invalid JSON"} }],
['🔗','BASE64URL ENCODE',function(v){ return btoa(unescape(encodeURIComponent(v))).replace(/\\+/g,"-").replace(/\\//g,"_").replace(/=+$/,""); }],
['🔗','BASE64URL DECODE',function(v){ try{var s=v.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return decodeURIComponent(escape(atob(s)))}catch(e){return "bad base64url"} }],
['0️⃣','HEX TO TEXT',function(v){ return v.replace(/[^0-9a-f]/gi,"").match(/.{1,2}/g).map(function(h){return String.fromCharCode(parseInt(h,16));}).join(""); }],
['0️⃣','TEXT TO HEX',function(v){ return v.split("").map(function(c){return ("0"+c.charCodeAt(0).toString(16)).slice(-2);}).join(" "); }],
['📦','BYTE COUNT',function(v){ return "bytes " + new TextEncoder().encode(v).length + " · chars " + v.length; }],
['🔁','ROT13',function(v){ return v.replace(/[a-zA-Z]/g,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b);}); }],
['🔁','ROT47',function(v){ return v.replace(/[!-~]/g,function(c){return String.fromCharCode(33+((c.charCodeAt(0)-33+47)%94));}); }],
['🔁','ATBASH',function(v){ return v.replace(/[a-zA-Z]/g,function(c){var u=c===c.toUpperCase();return String.fromCharCode((u?90:122)-(c.toUpperCase().charCodeAt(0)-(u?65:97)));}); }],
['🔐','CAESAR ENCODE (text|n)',function(v){ var p=v.split("|"),n=parseInt(p[1],10);if(isNaN(n))n=3;return (p[0]||"").replace(/[a-z]/gi,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b+n%26+26)%26+b);}); }],
['🔓','CAESAR DECODE (text|n)',function(v){ var p=v.split("|"),n=parseInt(p[1],10);if(isNaN(n))n=3;return (p[0]||"").replace(/[a-z]/gi,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b-n%26+26)%26+b);}); }],
['🌐','IP TO INT',function(v){ var p=v.trim().split(".");if(p.length!==4)return "need IPv4";return p.reduce(function(a,b){return (a*256)+(parseInt(b,10)||0);},0)>>>0; }],
['🌐','INT TO IP',function(v){ var n=parseInt(v,10)>>>0;return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join("."); }],
['🌐','CIDR MASK',function(v){ var p=v.split("|"),ip=(p[0]||"").trim().split("."),b=Math.max(0,Math.min(32,parseInt(p[1],10)||24));if(ip.length!==4)return "need ip|bits";var n=0;ip.forEach(function(x){n=(n<<8)|(parseInt(x,10)||0);});var m=b===0?0:(0xFFFFFFFF<<(32-b))>>>0;var s=(n&m)>>>0;return [s>>>24,(s>>>16)&255,(s>>>8)&255,s&255].join(".")+"/"+b; }],
['🌐','IP CLASS',function(v){ var a=parseInt((v||"").split(".")[0],10);if(isNaN(a))return "invalid";return a<128?"A":a<192?"B":a<224?"C":a<240?"D":"E"; }],
['🔌','PORT VALID',function(v){ var n=parseInt(v,10);return (n>0&&n<65536)?"VALID":"INVALID"; }],
['🌐','DOMAIN VALID',function(v){ return /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z]{2,}$/i.test(v.trim())?"VALID":"INVALID"; }],
['✉','EMAIL VALID',function(v){ return /^[\\w.+-]+@[\\w-]+\\.[\\w.-]{2,}$/.test(v.trim())?"VALID":"INVALID"; }],
['🔗','URL VALID',function(v){ try{var u=new URL(v);return u.protocol==="http:"||u.protocol==="https:"?"VALID":"INVALID"}catch(e){return "INVALID"} }],
['🏷','SLUG VALID',function(v){ return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.trim())?"VALID":"INVALID"; }],
['👤','USERNAME VALID',function(v){ return /^[a-zA-Z0-9_.]{3,20}$/.test(v.trim())?"VALID":"INVALID"; }],
['📅','ISO DATE',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid date":d.toISOString(); }],
['🎂','AGE FROM DOB',function(v){ var d=new Date(v);if(isNaN(d))return "invalid date";var n=new Date(),a=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth();if(m<0||(m===0&&n.getDate()<d.getDate()))a--;return a+" years"; }],
['⏳','DAYS UNTIL',function(v){ var d=new Date(v);if(isNaN(d))return "invalid date";return Math.ceil((d-new Date())/86400000)+" days"; }],
['📅','WEEKDAY FULL',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()]; }],
['📅','MONTH SHORT',function(v){ var m=parseInt(v,10)||1;return ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][m-1]||"invalid"; }],
['📅','QUARTER',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":"Q"+(Math.floor(d.getMonth()/3)+1); }],
['🕰','TIME AGO',function(v){ var d=new Date(v);if(isNaN(d))return "invalid date";var s=Math.floor((Date.now()-d.getTime())/1000);if(s<60)return s+"s ago";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"h ago";if(s<2592000)return Math.floor(s/86400)+"d ago";return Math.floor(s/2592000)+"mo ago"; }],
['🔢','SUM DIGITS',function(v){ return (v.match(/\\d/g)||[]).reduce(function(a,b){return a+parseInt(b,10);},0); }],
['🔢','DIGITAL ROOT',function(v){ var n=v.replace(/\\D/g,"");if(!n)return 0;while(n.length>1){n=String(n.split("").reduce(function(a,b){return a+parseInt(b,10);},0));}return n; }],
['🔢','NEXT PRIME',function(v){ var n=parseInt(v,10)||0;function p(x){if(x<2)return false;for(var i=2;i*i<=x;i++)if(x%i===0)return false;return true;}n++;while(!p(n))n++;return n; }],
['🔢','PRIME FACTORS',function(v){ var n=Math.abs(parseInt(v,10)||0),o=[];if(n<2)return "none";for(var d=2;d*d<=n;d++){while(n%d===0){o.push(d);n/=d;}}if(n>1)o.push(n);return o.join(" x "); }],
['🔢','LCM (a|b)',function(v){ var p=v.split("|"),a=Math.abs(parseInt(p[0],10)||0),b=Math.abs(parseInt(p[1],10)||0);if(!a||!b)return 0;function g(x,y){return y?g(y,x%y):x;}return a/g(a,b)*b; }],
['🔢','FACTORIAL',function(v){ var n=parseInt(v,10)||0;if(n<0||n>170)return "out of range";var r=1;for(var i=2;i<=n;i++)r*=i;return r; }],
['🔢','PERMUTATION (n|r)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||0,r=parseInt(p[1],10)||0,o=1;if(r>n||r<0)return 0;for(var i=0;i<r;i++)o*=(n-i);return o; }],
['🔢','COMBINATION (n|r)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||0,r=parseInt(p[1],10)||0;if(r>n||r<0)return 0;r=Math.min(r,n-r);var o=1;for(var i=1;i<=r;i++)o=o*(n-r+i)/i;return Math.round(o); }],
['💻','BIN TO DEC',function(v){ return v.replace(/[^01]/g,"").length?parseInt(v.replace(/[^01]/g,""),2):"need binary"; }],
['💻','DEC TO BIN',function(v){ return (parseInt(v,10)||0).toString(2); }],
['💻','OCT TO DEC',function(v){ return parseInt(v.trim(),8)||0; }],
['💻','DEC TO OCT',function(v){ return (parseInt(v,10)||0).toString(8); }],
['💻','HEX TO DEC',function(v){ return parseInt(v.trim().replace(/^0x/i,""),16)||0; }],
['💻','DEC TO HEX',function(v){ return (parseInt(v,10)||0).toString(16).toUpperCase(); }],
['💻','BASE CONVERT (n|from|to)',function(v){ var p=v.split("|"),n=parseInt((p[0]||"0").trim(),parseInt(p[1],10)||10),t=parseInt(p[2],10)||16;if(isNaN(n))return "bad number";return n.toString(t).toUpperCase(); }],
['📊','AVERAGE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?(a.reduce(function(x,y){return x+y;},0)/a.length).toFixed(3):0; }],
['📊','MIN MAX',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?"min "+Math.min.apply(null,a)+" · max "+Math.max.apply(null,a):"no numbers"; }],
['📊','RANGE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?Math.max.apply(null,a)-Math.min.apply(null,a):0; }],
['📊','MODE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}),c={},best=null,bn=0;a.forEach(function(x){c[x]=(c[x]||0)+1;if(c[x]>bn){bn=c[x];best=x;}});return best===null?"no numbers":best+" x"+bn; }],
['📐','DEG TO RAD',function(v){ return ((parseFloat(v)||0)*Math.PI/180).toFixed(6); }],
['📐','RAD TO DEG',function(v){ return ((parseFloat(v)||0)*180/Math.PI).toFixed(4); }],
['📐','LOG2',function(v){ var n=parseFloat(v)||0;return n>0?Math.log2(n).toFixed(6):"need > 0"; }],
['📐','POW (a|b)',function(v){ var p=v.split("|");return Math.pow(parseFloat(p[0])||0,parseFloat(p[1])||0); }],
['📐','SQRT',function(v){ var n=parseFloat(v)||0;return n>=0?Math.sqrt(n).toFixed(6):"need >= 0"; }],
['🔤','ACRONYM',function(v){ return v.split(/[\\s-]+/).filter(Boolean).map(function(w){return w.charAt(0).toUpperCase();}).join(""); }],
['🔤','INITIALS',function(v){ return v.split(/\\s+/).filter(Boolean).slice(0,4).map(function(w){return w.charAt(0).toUpperCase();}).join("."); }],
['🅰️','COUNT VOWELS',function(v){ return (v.match(/[aeiou]/gi)||[]).length; }],
['🔡','COUNT CONSONANTS',function(v){ return (v.match(/[bcdfghjklmnpqrstvwxyz]/gi)||[]).length; }],
['🔁','IS PALINDROME',function(v){ var s=v.toLowerCase().replace(/[^a-z0-9]/g,"");return s===s.split("").reverse().join("")?"YES":"NO"; }],
['🔀','IS ANAGRAM (a|b)',function(v){ var p=v.split("|");function k(s){return s.toLowerCase().replace(/[^a-z0-9]/g,"").split("").sort().join("");}return k(p[0]||"")===k(p[1]||"")?"YES":"NO"; }],
['🔤','FIRST LETTERS',function(v){ return v.split(/\\s+/).filter(Boolean).map(function(w){return w.charAt(0);}).join(""); }],
['🔤','LAST LETTERS',function(v){ return v.split(/\\s+/).filter(Boolean).map(function(w){return w.slice(-1);}).join(""); }],
['🔤','MIDDLE CHAR',function(v){ return v.length?v.charAt(Math.floor((v.length-1)/2)):"empty"; }],
['🔢','NTH CHAR (n)',function(v){ var n=parseInt(v.replace(/[^0-9]/g,""),10)||1;var t=v.replace(/^\\s*\\d+\\s*/,"");return t.charAt(Math.min(n-1,t.length-1)); }],
['✂️','TRUNCATE 20',function(v){ return v.length>20?v.slice(0,20)+"…":v; }],
['✂️','ELLIPSIS 30',function(v){ return v.length>30?v.slice(0,30)+"...":v; }],
['📏','PAD RIGHT 30',function(v){ return v.padEnd(30," "); }],
['📏','PAD LEFT 30',function(v){ return v.padStart(30," "); }],
['🏷','STRIP HTML TAGS',function(v){ return v.replace(/<[^>]*>/g,"").replace(/\\s+/g," ").trim(); }],
['🔗','STRIP URLS',function(v){ return v.replace(/https?:\\/\\/\\S+/g,"").replace(/\\s+/g," ").trim(); }],
['🔢','KEEP DIGITS',function(v){ return v.replace(/\\D/g,""); }],
['🔤','KEEP LETTERS',function(v){ return v.replace(/[^a-zA-Z]/g,""); }],
['🔤','KEEP ALNUM',function(v){ return v.replace(/[^a-zA-Z0-9]/g,""); }],
['🔁','UNIQUE CHARS',function(v){ var o="";v.split("").forEach(function(c){if(o.indexOf(c)<0)o+=c;});return o; }],
['🔤','SORT CHARS',function(v){ return v.split("").sort().join(""); }],
['🔀','SHUFFLE CHARS',function(v){ var a=v.split("");for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a.join(""); }],
['📊','CHAR FREQUENCY',function(v){ var c={};v.split("").forEach(function(x){if(x.trim())c[x]=(c[x]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,15).map(function(k){return k+" x"+c[k];}).join("\\n"); }],
['🔠','CASE TOGGLE',function(v){ return v.split("").map(function(c){return c===c.toUpperCase()?c.toLowerCase():c.toUpperCase();}).join(""); }],
['🔤','TOP WORD',function(v){ var c={},best="",bn=0;v.toLowerCase().split(/[^a-z0-9']+/).forEach(function(w){if(!w)return;c[w]=(c[w]||0)+1;if(c[w]>bn){bn=c[w];best=w;}});return best?best+" x"+bn:"no words"; }],
['📏','LONGEST WORD',function(v){ var w=v.split(/\\s+/).filter(Boolean);if(!w.length)return "";return w.reduce(function(a,b){return b.length>a.length?b:a;}); }],
['🗓','DATE STAMP',function(v){ var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }]
];
var QT5=[
['📊','PROGRESS BAR (pct)',function(v){ var n=Math.max(0,Math.min(100,parseFloat(v)||0)),f=Math.round(n/5);return "["+"#".repeat(f)+"-".repeat(20-f)+"] "+Math.round(n)+"%"; }],
['🔢','THOUSANDS SEP',function(v){ var p=String(v).split("."),i=p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g,",");return p[1]?i+"."+p[1]:i; }],
['💵','CURRENCY (n|sym)',function(v){ var p=v.split("|"),n=parseFloat(p[0])||0,s=p[1]||"$";return s+n.toFixed(2).replace(/\\B(?=(\\d{3})+(?!\\d))/g,","); }],
['🔬','SCIENTIFIC',function(v){ var n=parseFloat(v)||0;return n.toExponential(4); }],
['📊','PERCENT FORMAT',function(v){ return (parseFloat(v)||0).toFixed(2)+"%"; }],
['🧱','HEX DUMP',function(v){ var o="";for(var i=0;i<v.length;i+=16){var s=v.slice(i,i+16),h=[];for(var j=0;j<s.length;j++)h.push(("0"+s.charCodeAt(j).toString(16)).slice(-2));o+=(i.toString(16).padStart(4,"0")+"  "+h.join(" ").padEnd(48," ")+"  "+s.replace(/[^\\x20-\\x7e]/g,"."))+"\\n";}return o.trim(); }],
['↹','TAB TO SPACES',function(v){ return v.replace(/\\t/g,"    "); }],
['↹','SPACES TO TAB',function(v){ return v.replace(/ {4}/g,"\\t"); }],
['🔢','WORDS PER LINE',function(v){ return v.split("\\n").map(function(l,i){return (i+1)+": "+l.split(/\\s+/).filter(Boolean).length+" words";}).join("\\n"); }],
['📏','SENTENCE LENGTHS',function(v){ return v.split(/(?<=[.!?])\\s+/).map(function(s,i){return "S"+(i+1)+": "+s.trim().split(/\\s+/).filter(Boolean).length+" words";}).join("\\n"); }],
['📁','DIR NAME',function(v){ var i=v.lastIndexOf("/");return i>0?v.slice(0,i):"."; }],
['📅','WEEK START',function(v){ var d=new Date(v||Date.now());d.setDate(d.getDate()-((d.getDay()+6)%7));return d.toISOString().slice(0,10); }],
['📅','DAYS IN YEAR',function(v){ var y=parseInt(v,10)||new Date().getFullYear();return ((y%4===0&&y%100!==0)||y%400===0)?366:365; }],
['⏱','TIME DIFF (a|b)',function(v){ var p=v.split("|");function m(x){var q=(x||"0:0").trim().split(":");return (parseInt(q[0],10)||0)*60+(parseInt(q[1],10)||0);}var d=Math.abs(m(p[1])-m(p[0]));return Math.floor(d/60)+"h "+d%60+"m"; }],
['🧱','BOX TEXT',function(v){ var l=v.split("\\n"),w=Math.max.apply(null,l.map(function(x){return x.length;})),b="+"+"-".repeat(w+2)+"+";return [b].concat(l.map(function(x){return "| "+x.padEnd(w)+" |";}),[b]).join("\\n"); }],
['[ ]','BRACKET TEXT',function(v){ return "[ "+v+" ]"; }],
['( )','PAREN TEXT',function(v){ return "("+v+")"; }],
['🔢','COMPACT NUMBER',function(v){ var n=parseFloat(v)||0;if(Math.abs(n)>=1e9)return (n/1e9).toFixed(1)+"B";if(Math.abs(n)>=1e6)return (n/1e6).toFixed(1)+"M";if(Math.abs(n)>=1e3)return (n/1e3).toFixed(1)+"K";return String(n); }],
['🔢','COMMA COUNT',function(v){ return (v.match(/,/g)||[]).length; }]
];
var QT6=[
['🔡','CHAR TO CODE',function(v){ return v.split("").map(function(c){return c.charCodeAt(0);}).join(" "); }],
['📟','ASCII TABLE ROW (n)',function(v){ var n=parseInt(v,10)||65;return n+" → "+String.fromCharCode(n)+" · hex "+n.toString(16).toUpperCase(); }],
['💻','BIN TEXT',function(v){ var s=v.replace(/[^01]/g,"");if(!s.length)return "need bits";var o="";for(var i=0;i<s.length;i+=8)o+=String.fromCharCode(parseInt(s.slice(i,i+8),2));return o; }],
['💻','TEXT TO BIN',function(v){ return v.split("").map(function(c){return ("00000000"+c.charCodeAt(0).toString(2)).slice(-8);}).join(" "); }],
['💻','TEXT TO OCT',function(v){ return v.split("").map(function(c){return c.charCodeAt(0).toString(8);}).join(" "); }],
['🔗','URL ENCODE ALL',function(v){ return encodeURIComponent(v).replace(/[!'()*]/g,function(c){return "%"+c.charCodeAt(0).toString(16).toUpperCase();}); }],
['🧩','HTML ENTITIES',function(v){ return v.replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]||("&#"+c.charCodeAt(0)+";");}); }],
['🧩','JS ESCAPE',function(v){ return JSON.stringify(v).slice(1,-1); }],
['🧩','JS UNESCAPE',function(v){ try{return JSON.parse('"'+v.replace(/"/g,'\\\\"')+'"')}catch(e){return "bad escape"} }],
['🧩','JSON ESCAPE',function(v){ return JSON.stringify(v); }],
['🧩','JSON UNESCAPE',function(v){ try{return JSON.parse('"'+v.replace(/"/g,'\\\\"')+'"')}catch(e){return "bad escape"} }],
['🗄️','SQL ESCAPE',function(v){ return "'"+v.replace(/'/g,"''")+"'"; }],
['📊','CSV QUOTE',function(v){ return v.split("\\n").map(function(l){return l.split(",").map(function(c){return /[",\\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}).join(",");}).join("\\n"); }],
['📊','CSV UNQUOTE',function(v){ return v.replace(/"([^"]|"")*"/g,function(m){return m.slice(1,-1).replace(/""/g,'"');}); }],
['💻','SHELL QUOTE',function(v){ return "'"+v.replace(/'/g,"'"+String.fromCharCode(92)+"''")+"'"; }],
['🔍','REGEX ESCAPE',function(v){ var b=String.fromCharCode(92),s=".^$*+?()[]{}|"+b;return v.split("").map(function(c){return s.indexOf(c)>=0?b+c:c;}).join(""); }],
['📁','PATH JOIN (a|b)',function(v){ var p=v.split("|"),a=(p[0]||"").replace(/\\/+$/,""),b=(p[1]||"").replace(/^\\/+/,"");return a+"/"+b; }],
['📁','FILE EXT',function(v){ var i=v.lastIndexOf(".");return i>0?v.slice(i+1).toLowerCase():"none"; }],
['📁','FILE BASE',function(v){ var s=v.split(/[\\/\\\\]/).pop();return s.replace(/\\.[^.]+$/,""); }],
['📁','MIME TYPE',function(v){ var e=v.trim().toLowerCase().replace(/^\\./,""),m={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",pdf:"application/pdf",zip:"application/zip",js:"text/javascript",json:"application/json",css:"text/css",html:"text/html",txt:"text/plain",mp4:"video/mp4",mp3:"audio/mpeg",wav:"audio/wav",webm:"video/webm",ico:"image/x-icon",woff2:"font/woff2"};return m[e]||"application/octet-stream"; }],
['📦','SIZE FORMAT',function(v){ var n=parseFloat(v)||0,u=["B","KB","MB","GB","TB"],i=0;while(n>=1024&&i<4){n/=1024;i++;}return n.toFixed(i?2:0)+" "+u[i]; }],
['📦','SIZE PARSE',function(v){ var m=String(v).trim().match(/^([\\d.]+)\\s*(B|KB|MB|GB|TB)?$/i);if(!m)return "bad size";var n=parseFloat(m[1]),u=(m[2]||"B").toUpperCase(),i=["B","KB","MB","GB","TB"].indexOf(u);return Math.round(n*Math.pow(1024,i))+" bytes"; }],
['🎨','RGB TO HSL',function(v){ var p=v.split("|").map(function(x){return Math.max(0,Math.min(255,parseInt(x,10)||0))/255;}),r=p[0],g=p[1],b=p[2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,h=0,s=0;if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h*=60;}return "hsl("+Math.round(h)+", "+Math.round(s*100)+"%, "+Math.round(l*100)+"%)"; }],
['🎨','HSL TO RGB',function(v){ var m=String(v).match(/([\\d.]+)[,\\s]+([\\d.]+)%?[,\\s]+([\\d.]+)%?/);if(!m)return "need h,s%,l%";var h=+m[1]/360,s=+m[2]/100,l=+m[3]/100;function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;}var q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;return "rgb("+Math.round(f(p,q,h+1/3)*255)+", "+Math.round(f(p,q,h)*255)+", "+Math.round(f(p,q,h-1/3)*255)+")"; }],
['🎨','CONTRAST COLOR',function(v){ var p=v.split(/[,\\s]+/).map(function(x){return parseFloat(x)||0;}),r=p[0]/255,g=p[1]/255,b=p[2]/255;function t(c){return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);}var L=t(r)*0.2126+t(g)*0.7152+t(b)*0.0722;return L>0.4?"use BLACK text":"use WHITE text"; }],
['🎨','HEX SHORTEN',function(v){ var h=v.replace(/^#/,"").toUpperCase();if(h.length===6&&h[0]===h[1]&&h[2]===h[3]&&h[4]===h[5])return "#"+h[0]+h[2]+h[4];return "#"+h; }],
['🎨','HEX EXPAND',function(v){ var h=v.replace(/^#/,"");if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");return "#"+h.toUpperCase(); }],
['🎨','MIX COLORS (a|b)',function(v){ function rgb(h){h=h.replace(/^#/,"");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}var p=v.split("|");if(p.length<2)return "need two hex";var a=rgb(p[0]),b=rgb(p[1]);return "#"+[0,1,2].map(function(i){return ("0"+Math.round((a[i]+b[i])/2).toString(16)).slice(-2);}).join("").toUpperCase(); }],
['🎨','INVERT COLOR',function(v){ var h=v.replace(/^#/,"");if(h.length===3)h=h.replace(/./g,function(c){return c+c;});return "#"+[0,2,4].map(function(i){return ("0"+(255-parseInt(h.slice(i,i+2),16)).toString(16)).slice(-2);}).join("").toUpperCase(); }],
['🎨','GRADIENT CSS (a|b)',function(v){ var p=v.split("|");return "background: linear-gradient(135deg, "+(p[0]||"#7de8ff")+", "+(p[1]||"#b06cff")+");"; }],
['🎨','SHADOW CSS',function(v){ return "box-shadow: 0 8px 24px rgba(0,0,0,.35);"; }],
['🎨','RADIUS CSS',function(v){ var n=parseInt(v,10)||12;return "border-radius: "+n+"px;"; }],
['🎨','FLEX CSS',function(v){ return "display:flex; align-items:center; justify-content:space-between; gap:10px;"; }],
['📊','BAR CHART ASCII',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "";var m=Math.max.apply(null,a);return a.map(function(n,i){return String(i+1).padStart(2,"0")+" "+"#".repeat(Math.round(n/m*20)||0)+" "+n;}).join("\\n"); }],
['📊','SPARKLINE',function(v){ var b="▁▂▃▄▅▆▇█",a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "";var m=Math.max.apply(null,a),n=Math.min.apply(null,a),d=m-n||1;return a.map(function(x){return b[Math.min(7,Math.round((x-n)/d*7))];}).join(""); }],
['📊','HISTOGRAM',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}),c={};a.forEach(function(n){c[n]=(c[n]||0)+1;});return Object.keys(c).sort(function(x,y){return x-y;}).map(function(k){return k+" |"+"#".repeat(c[k])+" "+c[k];}).join("\\n"); }],
['📊','TABLE FROM LINES',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split("|").map(function(c){return c.trim();});});var w=r[0].map(function(_,i){return Math.max.apply(null,r.map(function(x){return (x[i]||"").length;}));});return r.map(function(x){return x.map(function(c,i){return (c||"").padEnd(w[i]);}).join(" | ");}).join("\\n"); }],
['🔤','CENTER PAD (n)',function(v){ var n=parseInt(v,10)||20,t=v.replace(/^\\s*\\d+\\s*/,"");return t.split("\\n").map(function(l){var p=Math.max(0,Math.floor((n-l.length)/2));return " ".repeat(p)+l;}).join("\\n"); }],
['🔤','SENTENCE CASE',function(v){ return v.toLowerCase().replace(/(^|[.!?]\\s+)([a-z])/g,function(m,a,b){return a+b.toUpperCase();}); }],
['🔤','CONSTANT CASE',function(v){ return v.trim().replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"").toUpperCase(); }],
['🔤','DOT CASE',function(v){ return v.trim().replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[^a-zA-Z0-9]+/g,".").replace(/^\\.+|\\.+$/g,"").toLowerCase(); }],
['🔤','PATH CASE',function(v){ return v.trim().replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[^a-zA-Z0-9]+/g,"/").replace(/^\\/+|\\/+$/g,"").toLowerCase(); }],
['🔤','SNAKE UPPER',function(v){ return v.replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"").toUpperCase(); }],
['🔁','ROTATE LINES (n)',function(v){ var p=v.split("|"),n,t;if(p.length>1){n=parseInt(p[0],10)||0;t=p.slice(1).join("|");}else{n=1;t=v;}t=t.split(String.fromCharCode(10));if(!t.length)return "";n=((n%t.length)+t.length)%t.length;return t.slice(n).concat(t.slice(0,n)).join(String.fromCharCode(10)); }],
['📊','SORT LINES DESC',function(v){ return v.split("\\n").sort().reverse().join("\\n"); }],
['📊','SORT LINES LEN',function(v){ return v.split("\\n").sort(function(a,b){return a.length-b.length;}).join("\\n"); }],
['📊','UNIQ LINES COUNT',function(v){ var l=v.split("\\n").filter(Boolean),u={};l.forEach(function(x){u[x]=(u[x]||0)+1;});return Object.keys(u).length+" unique / "+l.length+" lines"; }],
['🔍','REPLACE (a|b|c)',function(v){ var p=v.split("|");if(p.length<3)return "need a|b|text";return p.slice(2).join("|").split(p[0]).join(p[1]); }],
['🔍','COUNT SUBSTR (q)',function(v){ var p=v.split("|"),q=p[0];if(!q)return 0;return p.slice(1).join("|").split(q).length-1; }],
['🔢','PAD NUMBER (n|w)',function(v){ var p=v.split("|"),n=p[0]||"0",w=parseInt(p[1],10)||6;return n.padStart(w,"0"); }],
['🔢','RANGE LIST (a|b)',function(v){ var p=v.split("|"),a=parseInt(p[0],10)||0,b=parseInt(p[1],10)||10,o=[];var st=a<=b?1:-1;for(var i=a;st>0?i<=b:i>=b;i+=st)o.push(i);return o.slice(0,200).join(", "); }],
['📊','STD DEV',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return 0;var m=a.reduce(function(x,y){return x+y;},0)/a.length;return Math.sqrt(a.reduce(function(x,y){return x+(y-m)*(y-m);},0)/a.length).toFixed(4); }],
['🔗','URL QUERY (url|k)',function(v){ var p=v.split("|");try{var u=new URL(p[0]);return u.searchParams.get((p[1]||"").trim())||"(none)"}catch(e){return "bad url"} }],
['🔢','PIN 6',function(v){ var o="";for(var i=0;i<6;i++)o+=Math.floor(Math.random()*10);return o; }],
['🔢','OTP 6',function(v){ var o="";for(var i=0;i<6;i++)o+=Math.floor(Math.random()*10);return o.slice(0,3)+" "+o.slice(3); }],
['🎲','DICE ROLL (n)',function(v){ var n=Math.max(1,Math.min(10,parseInt(v,10)||1)),o=[];for(var i=0;i<n;i++)o.push(Math.floor(Math.random()*6)+1);return o.join(" + ")+" = "+o.reduce(function(a,b){return a+b;},0); }],
['🔐','PASSWORD STRENGTH',function(v){ var s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(v.length>=16)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\\d/.test(v))s++;if(/[^a-zA-Z0-9]/.test(v))s++;return ["very weak","weak","ok","good","strong","very strong","excellent"][Math.min(6,s)]+" ("+s+"/6)"; }],
['🎲','RANDOM PICK (a,b,c)',function(v){ var a=v.split(/[,\\n]+/).map(function(x){return x.trim();}).filter(Boolean);return a.length?a[Math.floor(Math.random()*a.length)]:"empty"; }],
['🔗','HOST FROM URL',function(v){ try{return new URL(v).host}catch(e){return "bad url"} }],
['🌐','IP PRIVATE',function(v){ var p=v.trim().split(".").map(Number);if(p.length!==4)return "invalid";if(p[0]===10||(p[0]===172&&p[1]>=16&&p[1]<=31)||(p[0]===192&&p[1]===168)||p[0]===127)return "PRIVATE";return "PUBLIC"; }],
['🌐','MAC RANDOM',function(v){ var o=[];for(var i=0;i<6;i++)o.push(("0"+Math.floor(Math.random()*256).toString(16)).slice(-2));return o.join(":").toUpperCase(); }],
['🪙','COIN FLIPS (n)',function(v){ var n=Math.max(1,Math.min(20,parseInt(v,10)||5)),h=0,o=[];for(var i=0;i<n;i++){if(Math.random()<0.5){h++;o.push("H");}else o.push("T");}return o.join(" ")+" · heads "+h+"/"+n; }],
['🔗','SEARCH URL (q)',function(v){ return "https://duckduckgo.com/?q="+encodeURIComponent(v.trim()); }]
];
var QT7=[
['🗄️','JSON TO CSV',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a)||!a.length)return "need array of objects";var k=Object.keys(a[0]);return k.join(",")+"\\n"+a.map(function(o){return k.map(function(x){var s=o[x]==null?"":String(o[x]);return /[",\\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}).join(",");}).join("\\n")}catch(e){return "invalid JSON"} }],
['📊','CSV TO JSON',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",");});if(r.length<2)return "need header+row";var h=r[0];return JSON.stringify(r.slice(1).map(function(x){var o={};h.forEach(function(k,i){o[k.trim()]=(x[i]||"").trim();});return o;}),null,2); }],
['🔢','JSON VALUES',function(v){ try{var o=JSON.parse(v);return Object.keys(o).map(function(k){return typeof o[k]==="object"?JSON.stringify(o[k]):o[k];}).join("\\n")}catch(e){return "invalid JSON"} }],
['🧩','JSON MERGE (a|b)',function(v){ var p=v.split("|");try{var a=JSON.parse(p[0]),b=JSON.parse(p.slice(1).join("|"));return JSON.stringify(Object.assign({},a,b),null,2)}catch(e){return "invalid JSON"} }],
['🧩','JSON PICK (json|keys)',function(v){ var i=v.indexOf("|");if(i<0)return "need json|keys";try{var o=JSON.parse(v.slice(0,i)),w=v.slice(i+1).split(",").map(function(x){return x.trim();}),r={};w.forEach(function(k){if(k in o)r[k]=o[k];});return JSON.stringify(r,null,2)}catch(e){return "invalid JSON"} }],
['✅','JSON VALID',function(v){ try{JSON.parse(v);return "VALID"}catch(e){return "INVALID — "+e.message} }],
['🔑','JSON ENTRIES',function(v){ try{var o=JSON.parse(v);return Object.keys(o).map(function(k){return k+"="+(typeof o[k]==="object"?JSON.stringify(o[k]):o[k]);}).join("\\n")}catch(e){return "invalid JSON"} }],
['🔧','JSON TO ENV',function(v){ try{var o=JSON.parse(v);return Object.keys(o).map(function(k){return k.toUpperCase().replace(/[^A-Z0-9]+/g,"_")+"="+o[k];}).join("\\n")}catch(e){return "invalid JSON"} }],
['🔧','ENV TO JSON',function(v){ var o={};v.split("\\n").forEach(function(l){l=l.trim();if(!l||l.charAt(0)==="#")return;var i=l.indexOf("=");if(i<0)return;o[l.slice(0,i).trim()]=l.slice(i+1).trim();});return JSON.stringify(o,null,2); }],
['🔧','INI TO JSON',function(v){ var r={},cur=r;v.split("\\n").forEach(function(l){l=l.trim();if(!l||l.charAt(0)===";"||l.charAt(0)==="#")return;if(l.charAt(0)==="["){var s=l.replace(/[\\[\\]]/g,"");r[s]=r[s]||{};cur=r[s];}else{var i=l.indexOf("=");if(i>0)cur[l.slice(0,i).trim()]=l.slice(i+1).trim();}});return JSON.stringify(r,null,2); }],
['📏','WRAP 40',function(v){ var w=40,o=[],line="";v.split(/\\s+/).forEach(function(x){if((line+" "+x).trim().length>w){o.push(line.trim());line=x;}else line+=" "+x;});if(line.trim())o.push(line.trim());return o.join("\\n"); }],
['📏','WRAP (w|text)',function(v){ var i=v.indexOf("|"),w=parseInt(v.slice(0,i),10)||30,t=v.slice(i+1),o=[],line="";t.split(/\\s+/).forEach(function(x){if((line+" "+x).trim().length>w){o.push(line.trim());line=x;}else line+=" "+x;});if(line.trim())o.push(line.trim());return o.join("\\n"); }],
['↹','INDENT 2',function(v){ return v.split("\\n").map(function(l){return "  "+l;}).join("\\n"); }],
['↹','DEDENT',function(v){ var l=v.split("\\n").filter(function(x){return x.trim();}),m=Math.min.apply(null,l.map(function(x){return x.match(/^ */)[0].length;}));return v.split("\\n").map(function(x){return x.slice(m);}).join("\\n"); }],
['↹','TAB COUNT',function(v){ return (v.match(/\\t/g)||[]).length; }],
['🔢','NUMBER TO WORDS',function(v){ var n=parseInt(String(v).replace(/[^0-9-]/g,""),10);if(isNaN(n))return "need number";if(n===0)return "zero";var one=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],ten=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];function u(x){if(x<20)return one[x];return ten[Math.floor(x/10)]+(x%10?"-"+one[x%10]:"");}function t3(x){var o="";if(x>=100){o+=one[Math.floor(x/100)]+" hundred";x%=100;if(x)o+=" and ";}if(x)o+=u(x);return o;}var neg=n<0;n=Math.abs(n);var p=[];if(n>=1000000){p.push(t3(Math.floor(n/1000000))+" million");n%=1000000;}if(n>=1000){p.push(t3(Math.floor(n/1000))+" thousand");n%=1000;}if(n)p.push(t3(n));return (neg?"minus ":"")+p.join(" "); }],
['🔢','ABS',function(v){ return Math.abs(parseFloat(v)||0); }],
['🔢','SIGN',function(v){ var n=parseFloat(v)||0;return n>0?"+1":n<0?"-1":"0"; }],
['🔢','CLAMP (v|min|max)',function(v){ var p=v.split("|").map(Number),x=p[0]||0,a=p[1]||0,b=p[2]||100;return Math.max(a,Math.min(b,x)); }],
['🔢','LERP (a|b|t)',function(v){ var p=v.split("|").map(Number);return (p[0]||0)+((p[1]||0)-(p[0]||0))*(p[2]||0); }],
['🔢','DIVIDE (a|b)',function(v){ var p=v.split("|").map(Number);return p[1]?(p[0]/p[1]):"div by zero"; }],
['🔢','MULTIPLY (a|b)',function(v){ var p=v.split("|").map(Number);return (p[0]||0)*(p[1]||0); }],
['🔢','ADD (a|b)',function(v){ var p=v.split("|").map(Number);return (p[0]||0)+(p[1]||0); }],
['🔢','SUBTRACT (a|b)',function(v){ var p=v.split("|").map(Number);return (p[0]||0)-(p[1]||0); }],
['📅','DATE ADD DAYS',function(v){ var n=parseInt(v,10)||0,d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10); }],
['📅','WEEKDAY SHORT',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]; }],
['⏱','UNIX NOW',function(v){ return Math.floor(Date.now()/1000); }],
['⏱','UNIX TO ISO',function(v){ var n=parseInt(v,10);if(isNaN(n))return "need epoch";return new Date(n*(String(n).length>10?1:1000)).toISOString(); }],
['⏱','ISO TO UNIX',function(v){ var d=new Date(v);return isNaN(d)?"invalid date":Math.floor(d.getTime()/1000); }],
['✉','MAILTO LINK',function(v){ return "mailto:"+v.trim(); }],
['📞','TEL LINK',function(v){ return "tel:"+v.replace(/[^0-9+]/g,""); }],
['💬','WHATSAPP LINK',function(v){ return "https://wa.me/"+v.replace(/[^0-9]/g,""); }],
['🗺️','MAPS LINK',function(v){ return "https://www.google.com/maps/search/"+encodeURIComponent(v.trim()); }],
['💻','JS VAR NAME',function(v){ var p=v.trim().replace(/[^a-zA-Z0-9]+(.)?/g,function(m,c){return c?c.toUpperCase():"";});return p.charAt(0).toLowerCase()+p.slice(1); }],
['🎨','CSS VAR NAME',function(v){ return "--"+v.trim().replace(/([a-z0-9])([A-Z])/g,"$1-$2").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase(); }],
['📁','SAFE FILENAME',function(v){ return v.trim().replace(/[\\\\/:*?"<>|]/g,"_").replace(/\\s+/g," ").slice(0,120); }],
['😀','EMOJI COUNT',function(v){ var m=v.match(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu);return m?m.length:0; }],
['😀','HAS EMOJI',function(v){ return /[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/u.test(v)?"YES":"NO"; }],
['📃','COUNT SENTENCES',function(v){ return (v.split(/[.!?]+/).filter(function(s){return s.trim();}).length); }],
['📃','COUNT PARAGRAPHS',function(v){ return v.split(/\\n\\s*\\n/).filter(function(s){return s.trim();}).length; }],
['❓','COUNT QUESTIONS',function(v){ return (v.match(/\\?/g)||[]).length; }],
['❗','COUNT EXCLAMATIONS',function(v){ return (v.match(/!/g)||[]).length; }],
['🔤','SYLLABLES',function(v){ var w=v.toLowerCase().replace(/[^a-z]/g," ").split(/\\s+/).filter(Boolean),n=0;w.forEach(function(x){var c=(x.match(/[aeiouy]+/g)||[]).length;if(x.length>2&&x.slice(-1)==="e")c--;n+=Math.max(1,c);});return n; }],
['📖','FLESCH EASE',function(v){ var s=v.split(/[.!?]+/).filter(function(x){return x.trim();}).length||1,w=v.split(/\\s+/).filter(Boolean).length,sy=v.toLowerCase().replace(/[^a-z]/g," ").split(/\\s+/).filter(Boolean).reduce(function(a,x){var c=(x.match(/[aeiouy]+/g)||[]).length;return a+Math.max(1,c);},0);return (206.835-1.015*(w/s)-84.6*(sy/w)).toFixed(1); }],
['🆔','SHORT UUID',function(v){ var h="";for(var i=0;i<12;i++)h+="0123456789abcdef"[Math.floor(Math.random()*16)];return h.slice(0,4)+"-"+h.slice(4,8)+"-"+h.slice(8); }],
['⏱','MS TO HMS',function(v){ var n=parseInt(v,10)||0,s=Math.floor(n/1000);return Math.floor(s/3600)+"h "+Math.floor(s%3600/60)+"m "+s%60+"s"; }],
['⏱','HMS TO MS',function(v){ var p=v.split(":").map(Number);var s=p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:p[0]||0;return Math.round(s*1000)+" ms"; }],
['🎨','RGB TO CMYK',function(v){ var p=v.split("|").map(function(x){return Math.max(0,Math.min(255,parseInt(x,10)||0));}),r=p[0]/255,g=p[1]/255,b=p[2]/255,k=1-Math.max(r,g,b);if(k===1)return "cmyk(0%, 0%, 0%, 100%)";return "cmyk("+Math.round((1-r-k)/(1-k)*100)+"%, "+Math.round((1-g-k)/(1-k)*100)+"%, "+Math.round((1-b-k)/(1-k)*100)+"%, "+Math.round(k*100)+"%)"; }],
['🎨','CMYK TO RGB',function(v){ var p=v.split("|").map(function(x){return (parseFloat(x)||0)/100;}),c=p[0],m=p[1],y=p[2],k=p[3];return "rgb("+Math.round(255*(1-c)*(1-k))+", "+Math.round(255*(1-m)*(1-k))+", "+Math.round(255*(1-y)*(1-k))+")"; }],
['🎨','HEX TO HSV',function(v){ var h=v.replace(/^#/,"");if(h.length===3)h=h.replace(/./g,function(c){return c+c;});if(h.length!==6)return "need hex";var r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h2=0,s=mx?d/mx:0;if(d){h2=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h2*=60;}return "hsv("+Math.round(h2)+", "+Math.round(s*100)+"%, "+Math.round(mx*100)+"%)"; }],
['🌐','SUBNET HOSTS (ip|bits)',function(v){ var p=v.split("|"),b=Math.max(0,Math.min(32,parseInt(p[1],10)||24));if(b>30)return "1 host";return (Math.pow(2,32-b)-2)+" usable hosts"; }],
['🌐','IP RANGE COUNT (a|b)',function(v){ function n(x){var q=x.trim().split(".").map(Number);return ((q[0]<<24)+(q[1]<<16)+(q[2]<<8)+q[3])>>>0;}var p=v.split("|");if(p.length<2)return "need ip|ip";return (n(p[1])-n(p[0])+1)+" addresses"; }],
['📃','FIRST LINE',function(v){ var l=v.split("\\n").filter(function(x){return x.trim();});return l.length?l[0]:""; }],
['📃','LAST LINE',function(v){ var l=v.split("\\n").filter(function(x){return x.trim();});return l.length?l[l.length-1]:""; }],
['📃','LINE AT (n)',function(v){ var n=parseInt(v,10)||1,l=v.split("\\n");return l[Math.max(0,Math.min(l.length-1,n-1))]||""; }],
['📃','REMOVE LINE (n)',function(v){ var n=parseInt(v,10)||1,l=v.split("\\n");if(n<1||n>l.length)return v;l.splice(n-1,1);return l.join("\\n"); }],
['🔢','BASE36 ENCODE',function(v){ return (parseInt(v,10)||0).toString(36); }],
['🔢','BASE36 DECODE',function(v){ return parseInt(v.trim(),36)||0; }],
['💻','BIN ADD (a|b)',function(v){ var p=v.split("|");return (parseInt(p[0],2)+parseInt(p[1],2)).toString(2); }],
['💻','BIT COUNT',function(v){ var n=parseInt(v,10)||0,c=0;while(n){c+=n&1;n>>>=1;}return c; }],
['💻','BIT AND (a|b)',function(v){ var p=v.split("|");return (parseInt(p[0],10)&parseInt(p[1],10)); }],
['💻','BIT OR (a|b)',function(v){ var p=v.split("|");return (parseInt(p[0],10)|parseInt(p[1],10)); }],
['💻','BIT XOR (a|b)',function(v){ var p=v.split("|");return (parseInt(p[0],10)^parseInt(p[1],10)); }],
['💻','BIT SHIFT (n|k)',function(v){ var p=v.split("|");return (parseInt(p[0],10)<<parseInt(p[1],10)); }],
['🔢','HEX PAD (n|w)',function(v){ var p=v.split("|"),n=(parseInt(p[0],10)||0).toString(16).toUpperCase(),w=parseInt(p[1],10)||4;return n.padStart(w,"0"); }],
['🧩','JSON ITEM (i)',function(v){ var i=v.indexOf("|");if(i<0)return "need json|index";try{var o=JSON.parse(v.slice(0,i)),n=parseInt(v.slice(i+1),10)||0;if(!Array.isArray(o))return "not an array";return JSON.stringify(o[n],null,2)}catch(e){return "invalid JSON"} }],
['🧩','JSON PATH (json|a.b)',function(v){ var i=v.indexOf("|");if(i<0)return "need json|a.b";try{var o=JSON.parse(v.slice(0,i)),r=o;v.slice(i+1).split(".").forEach(function(k){r=r==null?r:r[k];});return typeof r==="object"?JSON.stringify(r,null,2):String(r)}catch(e){return "invalid JSON"} }],
['🗜️','JSON PRETTY 4',function(v){ try{return JSON.stringify(JSON.parse(v),null,4)}catch(e){return "invalid JSON"} }],
['📏','LONGEST LINE',function(v){ var l=v.split("\\n");if(!l.length)return "";var m=l.reduce(function(a,b){return b.length>a.length?b:a;});return m.length+" chars: "+m.slice(0,80); }],
['🔢','ORDINAL SUFFIX',function(v){ var n=parseInt(v,10);if(isNaN(n))return "need number";var s=["th","st","nd","rd"],x=n%100;return s[(x-20)%10]||s[x]||s[0]; }],
['📊','PERCENT OF (a|b)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||0;if(!b)return "n/a";return (a/b*100).toFixed(2)+"%"; }],
['📊','SCALE (v|f)',function(v){ var p=v.split("|").map(Number);return (p[0]||0)*(p[1]||1); }],
['📅','DATE ADD MONTHS',function(v){ var n=parseInt(v,10)||0,d=new Date();d.setMonth(d.getMonth()+n);return d.toISOString().slice(0,10); }],
['📅','WEEKDAY NUMBER',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":d.getDay(); }],
['😀','EMOJI LIST',function(v){ var m=v.match(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu);return m?m.slice(0,20).join(" "):"no emoji"; }],
['🎲','RANDOM BYTES',function(v){ var n=Math.max(1,Math.min(32,parseInt(v,10)||16)),o="";for(var i=0;i<n;i++)o+=("0"+Math.floor(Math.random()*256).toString(16)).slice(-2);return o; }],
['🔤','CHARS NO SPACE',function(v){ return v.replace(/\\s/g,"").length; }],
['📃','LINES TO BULLETS',function(v){ return v.split("\\n").filter(Boolean).map(function(l){return "• "+l;}).join("\\n"); }]
];
var QT8=[
['🗄️','SQL DELETE (table)',function(v){ return "DELETE FROM "+(v||"users").trim()+" WHERE id = ?;"; }],
['🗄️','SQL JOIN (a|b)',function(v){ var p=v.split("|");return "SELECT * FROM "+(p[0]||"users").trim()+" JOIN "+(p[1]||"orders").trim()+" ON "+(p[0]||"users").trim()+".id = "+(p[1]||"orders").trim()+".user_id;"; }],
['🗄️','SQL ORDER BY (t|c)',function(v){ var p=v.split("|");return "SELECT * FROM "+(p[0]||"users").trim()+" ORDER BY "+(p[1]||"id").trim()+" DESC;"; }],
['💻','CURL GET',function(v){ return "curl -s '"+(v||"https://example.com").trim()+"'"; }],
['💻','CURL POST (url|data)',function(v){ var p=v.split("|");return "curl -s -X POST '"+(p[0]||"https://example.com").trim()+"' -H 'Content-Type: application/json' -d '"+(p[1]||"{}").trim()+"'"; }],
['💻','GIT CLONE',function(v){ return "git clone "+(v||"https://github.com/user/repo.git").trim(); }],
['💻','DOCKER RUN',function(v){ return "docker run -d --name app -p 8080:80 "+(v||"nginx:latest").trim(); }],
['💻','NPM INSTALL',function(v){ return "npm install "+(v||"express").trim(); }],
['💻','PIP INSTALL',function(v){ return "pip install "+(v||"requests").trim(); }],
['🌐','META TAGS (t|d)',function(v){ var p=v.split("|");return '<meta name="description" content="'+(p[1]||"desc").trim()+'">'+String.fromCharCode(10)+'<title>'+(p[0]||"title").trim()+'</title>'; }],
['🌐','OG TAGS (t|d)',function(v){ var p=v.split("|");return '<meta property="og:title" content="'+(p[0]||"title").trim()+'">'+String.fromCharCode(10)+'<meta property="og:description" content="'+(p[1]||"desc").trim()+'">'; }],
['🌐','ROBOTS TXT',function(v){ return "User-agent: *"+String.fromCharCode(10)+"Allow: /"+String.fromCharCode(10)+"Sitemap: "+(v||"https://example.com").trim()+"/sitemap.xml"; }],
['🌐','SITEMAP XML (url)',function(v){ return '<?xml version="1.0" encoding="UTF-8"?>'+String.fromCharCode(10)+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+String.fromCharCode(10)+'  <url><loc>'+(v||"https://example.com").trim()+'/</loc></url>'+String.fromCharCode(10)+'</urlset>'; }],
['🌐','SCHEMA JSON-LD',function(v){ var p=v.split("|");return JSON.stringify({"@context":"https://schema.org","@type":"WebSite","name":(p[0]||"Site").trim(),"url":(p[1]||"https://example.com").trim()},null,2); }],
['✂️','TRUNCATE WORDS (n)',function(v){ var n=parseInt(v,10)||10,t=v.replace(/^\\s*\\d+\\s*/,"").split(/\\s+/).filter(Boolean);return t.slice(0,n).join(" ")+(t.length>n?"…":""); }],
['🔤','ONLY PUNCTUATION',function(v){ return v.replace(/[\\w\\s]/g,""); }],
['🔢','PUNCT COUNT',function(v){ return (v.match(/[^\\w\\s]/g)||[]).length; }],
['📊','SPLIT CSV LINE',function(v){ var o=[],cur="",q=false;for(var i=0;i<v.length;i++){var c=v.charAt(i);if(c==='"'){q=!q;}else if(c===","&&!q){o.push(cur);cur="";}else cur+=c;}o.push(cur);return o.join(String.fromCharCode(10)); }],
['📊','COLUMN (n)',function(v){ var n=parseInt(v,10)||1,t=v.replace(/^\\s*\\d+\\s*/,"");return t.split("\\n").map(function(l){return l.split(/\\s{2,}|\\t|\\|/)[n-1]||"";}).join("\\n"); }],
['🔤','SORT WORDS',function(v){ return v.split(/\\s+/).filter(Boolean).sort().join(" "); }],
['🔤','SORT WORDS BY LEN',function(v){ return v.split(/\\s+/).filter(Boolean).sort(function(a,b){return a.length-b.length||a.localeCompare(b);}).join(" "); }],
['📏','LONGEST SENTENCE',function(v){ var s=v.split(/(?<=[.!?])\\s+/).filter(Boolean);if(!s.length)return "";var m=s.reduce(function(a,b){return b.length>a.length?b:a;});return m.length+" chars: "+m.slice(0,70); }],
['📊','AVG WORD LEN',function(v){ var w=v.split(/\\s+/).filter(Boolean);if(!w.length)return 0;return (w.reduce(function(a,x){return a+x.length;},0)/w.length).toFixed(2); }],
['📊','AVG SENTENCE LEN',function(v){ var s=v.split(/[.!?]+/).filter(function(x){return x.trim();}),w=v.split(/\\s+/).filter(Boolean);if(!s.length)return 0;return (w.length/s.length).toFixed(1)+" words"; }],
['🔢','ROUND 2',function(v){ return (Math.round((parseFloat(v)||0)*100)/100).toFixed(2); }],
['🔢','FLOOR',function(v){ return Math.floor(parseFloat(v)||0); }],
['🔢','CEIL',function(v){ return Math.ceil(parseFloat(v)||0); }],
['🔢','TRUNC',function(v){ return Math.trunc(parseFloat(v)||0); }],
['📐','SIN',function(v){ return Math.sin(parseFloat(v)||0).toFixed(6); }],
['📐','COS',function(v){ return Math.cos(parseFloat(v)||0).toFixed(6); }],
['📐','TAN',function(v){ return Math.tan(parseFloat(v)||0).toFixed(6); }],
['📐','LOG10',function(v){ var n=parseFloat(v)||0;return n>0?Math.log10(n).toFixed(6):"need > 0"; }],
['📐','HYPOT (a|b)',function(v){ var p=v.split("|").map(Number);return Math.hypot(p[0]||0,p[1]||0).toFixed(4); }],
['📐','SNAP (v|step)',function(v){ var p=v.split("|").map(Number),x=p[0]||0,s=p[1]||1;return Math.round(x/s)*s; }],
['📅','START OF WEEK MON',function(v){ var d=new Date(v||Date.now());d.setDate(d.getDate()-((d.getDay()+6)%7));return d.toISOString().slice(0,10); }],
['📅','END OF MONTH',function(v){ var d=new Date(v||Date.now());d.setMonth(d.getMonth()+1,0);return d.toISOString().slice(0,10); }],
['📅','DATE COMPACT',function(v){ var d=new Date(v||Date.now());if(isNaN(d))return "invalid";return d.getFullYear()+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2); }],
['🔐','BASE32 ENCODE',function(v){ var a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s=v,o="";for(var i=0;i<s.length;i+=5){var n=0,k=0;for(var j=0;j<5&&i+j<s.length;j++){n=(n<<8)|s.charCodeAt(i+j);k+=8;}while(k>0){k-=5;o+=a[(n>>>(k>0?k:0))&31];}}while(o.length%8)o+="=";return o; }],
['🔐','BASE32 DECODE',function(v){ var a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s=v.replace(/=+$/,"").toUpperCase(),o="",n=0,k=0;for(var i=0;i<s.length;i++){var x=a.indexOf(s.charAt(i));if(x<0)continue;n=(n<<5)|x;k+=5;if(k>=8){k-=8;o+=String.fromCharCode((n>>k)&255);}}return o; }],
['🔗','URL DECODE PLUS',function(v){ try{return decodeURIComponent(v.replace(/\\+/g," "))}catch(e){return "bad encoding"} }],
['🔗','STRIP ENTITIES',function(v){ return v.replace(/&[a-z]+;|&#\\d+;/gi,""); }],
['🎨','RGBA CSS (r|g|b|a)',function(v){ var p=v.split("|").map(Number);return "rgba("+(p[0]||0)+", "+(p[1]||0)+", "+(p[2]||0)+", "+(isNaN(p[3])?1:p[3])+")"; }],
['🎨','HEX ALPHA (hex|a)',function(v){ var p=v.split("|"),h=p[0].replace(/^#/,""),a=Math.round((parseFloat(p[1])||1)*255);if(h.length===3)h=h.replace(/./g,function(c){return c+c;});return "#"+(h+a.toString(16).padStart(2,"0")).toUpperCase(); }],
['🎨','CONTRAST RATIO (a|b)',function(v){ function L(h){h=h.replace(/^#/,"");if(h.length===3)h=h.replace(/./g,function(c){return c+c;});var r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255;function t(c){return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);}return t(r)*0.2126+t(g)*0.7152+t(b)*0.0722;}var p=v.split("|");if(p.length<2)return "need two hex";var a=L(p[0]),b=L(p[1]);return ((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)).toFixed(2)+":1"; }],
['🎨','PALETTE FROM HEX',function(v){ var h=v.replace(/^#/,"");if(h.length===3)h=h.replace(/./g,function(c){return c+c;});if(h.length!==6)return "need hex";var r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);function m(d){return "#"+[r,g,b].map(function(x){return ("0"+Math.max(0,Math.min(255,Math.round(x+(d>0?(255-x)*d:x*d)))).toString(16)).slice(-2);}).join("").toUpperCase();}return [m(-0.6),m(-0.3),m(0),m(0.3),m(0.6)].join(" "); }],
['🆔','UUID VALID',function(v){ return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v.trim())?"VALID":"INVALID"; }],
['🔐','JWT SHAPE',function(v){ var p=v.split(".");if(p.length!==3)return "not a JWT (need 3 parts)";try{return "header: "+atob(p[0].replace(/-/g,"+").replace(/_/g,"/"))+"\\npayload: "+atob(p[1].replace(/-/g,"+").replace(/_/g,"/"))}catch(e){return "bad base64url"} }],
['🔐','BASE64 VALID',function(v){ return /^[A-Za-z0-9+/]*={0,2}$/.test(v.replace(/\\s/g,""))&&v.replace(/\\s/g,"").length%4===0?"VALID":"INVALID"; }],
['📊','BYTES TO BITS',function(v){ return (parseFloat(v)||0)*8; }],
['📊','BITS TO BYTES',function(v){ return (parseFloat(v)||0)/8; }],
['🔎','SEO TITLE LEN',function(v){ return v.length+" chars · "+(v.length<=60?"OK (≤60)":"too long — trim "+(v.length-60)); }],
['🔎','SEO DESC LEN',function(v){ return v.length+" chars · "+(v.length<=160?"OK (≤160)":"too long — trim "+(v.length-160)); }],
['🔎','TWEET LEN (280)',function(v){ return v.length+"/280 · "+(v.length<=280?"fits":"over by "+(v.length-280)); }],
['🔎','SMS PARTS',function(v){ var n=v.length;return n+" chars · "+Math.max(1,Math.ceil(n/160))+" SMS part(s)"; }],
['📖','READ TIME',function(v){ var w=v.split(/\\s+/).filter(Boolean).length;return Math.max(1,Math.ceil(w/200))+" min ("+w+" words)"; }],
['🀄','FORTUNE',function(v){ var f=["A big win is closer than you think.","Small steps today, big results tomorrow.","Someone is rooting for you quietly.","Your next idea is worth writing down.","Rest is part of the work.","Say yes to the harder option this week.","The bug is in the last place you look — start there."];return f[Math.floor(Math.random()*f.length)]; }],
['📊','WORD DIVERSITY %',function(v){ var w=v.toLowerCase().split(/[^a-z0-9']+/).filter(Boolean),s={};w.forEach(function(x){s[x]=1;});if(!w.length)return "0%";return (Object.keys(s).length/w.length*100).toFixed(1)+"% unique"; }],
['📅','MONTH FROM DATE',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":["January","February","March","April","May","June","July","August","September","October","November","December"][d.getMonth()]; }],
['🎨','HEX 8 VALID',function(v){ return /^#?[0-9a-f]{8}$/i.test(v.trim())?"VALID (with alpha)":"INVALID"; }],
['🔤','DELETE COMMAS',function(v){ return v.split(",").join(""); }]
];
var QT9=[
['📊','TSV TO CSV',function(v){ return v.split("\\n").map(function(l){return l.split("\\t").map(function(c){return /[",]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}).join(",");}).join("\\n"); }],
['📊','CSV TO TSV',function(v){ return v.split("\\n").map(function(l){return l.split(",").map(function(c){return c.replace(/^"|"$/g,"");}).join("\\t");}).join("\\n"); }],
['📝','MD TO TEXT',function(v){ return v.replace(/^#{1,6}\\s*/gm,"").replace(/\\*\\*(.+?)\\*\\*/g,"$1").replace(/\\*(.+?)\\*/g,"$1").replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g,"$1").replace(/^>\\s?/gm,"").trim(); }],
['📃','LINES TO JSON',function(v){ return JSON.stringify(v.split("\\n").filter(function(x){return x.trim();}),null,2); }],
['📃','JSON ARRAY TO LINES',function(v){ try{var a=JSON.parse(v);return Array.isArray(a)?a.join("\\n"):"not an array"}catch(e){return "invalid JSON"} }],
['🔢','JSON ARRAY SUM',function(v){ try{var a=JSON.parse(v);return Array.isArray(a)?a.reduce(function(x,y){return x+(Number(y)||0);},0):"not an array"}catch(e){return "invalid JSON"} }],
['📊','JSON ARRAY SORT',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a))return "not an array";return JSON.stringify(a.slice().sort(function(x,y){return typeof x==="number"?x-y:String(x).localeCompare(String(y));}),null,2)}catch(e){return "invalid JSON"} }],
['📊','JSON ARRAY REVERSE',function(v){ try{var a=JSON.parse(v);return Array.isArray(a)?JSON.stringify(a.slice().reverse(),null,2):"not an array"}catch(e){return "invalid JSON"} }],
['📊','JSON ARRAY UNIQUE',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a))return "not an array";return JSON.stringify(a.filter(function(x,i){return a.indexOf(x)===i;}),null,2)}catch(e){return "invalid JSON"} }],
['📊','JSON CHUNK (n)',function(v){ var i=v.indexOf("|");if(i<0)return "need json|n";try{var a=JSON.parse(v.slice(0,i)),n=parseInt(v.slice(i+1),10)||2;if(!Array.isArray(a))return "not an array";var o=[];for(var k=0;k<a.length;k+=n)o.push(a.slice(k,k+n));return JSON.stringify(o,null,2)}catch(e){return "invalid JSON"} }],
['🔐','BASE64 TO HEX',function(v){ try{return atob(v.trim()).split("").map(function(c){return ("0"+c.charCodeAt(0).toString(16)).slice(-2);}).join(" ")}catch(e){return "bad base64"} }],
['🔐','HEX TO BASE64',function(v){ try{var s=v.replace(/[^0-9a-f]/gi,"");if(s.length%2)return "odd hex length";var o="";for(var i=0;i<s.length;i+=2)o+=String.fromCharCode(parseInt(s.slice(i,i+2),16));return btoa(o)}catch(e){return "bad hex"} }],
['💻','BIN TO HEX',function(v){ var s=v.replace(/[^01]/g,"");if(!s.length)return "need bits";return parseInt(s,2).toString(16).toUpperCase(); }],
['💻','HEX TO BIN',function(v){ var s=v.replace(/[^0-9a-f]/gi,"");if(!s.length)return "need hex";return parseInt(s,16).toString(2); }],
['💻','OCT TO HEX',function(v){ return (parseInt(v.trim(),8)||0).toString(16).toUpperCase(); }],
['💻','HEX TO OCT',function(v){ return (parseInt(v.trim(),16)||0).toString(8); }],
['🏛','ROMAN TO INT',function(v){ var m={I:1,V:5,X:10,L:50,C:100,D:500,M:1000},s=v.toUpperCase().replace(/[^IVXLCDM]/g,""),n=0;for(var i=0;i<s.length;i++){var a=m[s[i]],b=m[s[i+1]];n+=b>a?-a:a;}return n; }],
['🔤','STRIP DIACRITICS',function(v){ return v.normalize("NFD").replace(/[\\u0300-\\u036f]/g,""); }],
['🔤','REVERSE SENTENCE',function(v){ var s=v.split(/(?<=[.!?])\\s+/).filter(Boolean);return s.reverse().join(" "); }],
['🔤','SORT SENTENCES',function(v){ var s=v.split(/(?<=[.!?])\\s+/).filter(Boolean);return s.sort().join(" "); }],
['🔤','CAPITALIZE SENTENCES',function(v){ return v.replace(/(^|[.!?]\\s+)([a-z])/g,function(m,a,b){return a+b.toUpperCase();}); }],
['⏱','DURATION FORMAT',function(v){ var s=Math.floor((parseInt(v,10)||0)/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return (d?d+"d ":"")+(h?h+"h ":"")+m+"m "+(s%60)+"s"; }],
['⏱','TIME ADD (hh:mm|n)',function(v){ var p=v.split("|"),q=(p[0]||"0:0").trim().split(":"),n=parseInt(p[1],10)||0,t=(parseInt(q[0],10)||0)*60+(parseInt(q[1],10)||0)+n;t=((t%1440)+1440)%1440;return ("0"+Math.floor(t/60)).slice(-2)+":"+("0"+(t%60)).slice(-2); }],
['⏱','12H TO 24H',function(v){ var m=v.trim().match(/(\\d{1,2}):(\\d{2})\\s*(AM|PM)/i);if(!m)return "need h:mm AM/PM";var h=parseInt(m[1],10)%12;if(/pm/i.test(m[3]))h+=12;return ("0"+h).slice(-2)+":"+m[2]; }],
['⏱','24H TO 12H',function(v){ var m=v.trim().match(/(\\d{1,2}):(\\d{2})/);if(!m)return "need hh:mm";var h=parseInt(m[1],10),s=h>=12?"PM":"AM";h=h%12||12;return h+":"+m[2]+" "+s; }],
['📞','PHONE VALID',function(v){ var d=v.replace(/[^0-9]/g,"");return (d.length>=7&&d.length<=15)?"VALID ("+d.length+" digits)":"INVALID"; }],
['🔑','API KEY',function(v){ var h="",c="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";for(var i=0;i<32;i++)h+=c[Math.floor(Math.random()*c.length)];return "pk_"+h; }],
['🔐','SECRET HEX 32',function(v){ var o="";for(var i=0;i<64;i++)o+="0123456789abcdef"[Math.floor(Math.random()*16)];return o; }],
['🔐','JWT-LIKE',function(v){ var h="",c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";for(var i=0;i<24;i++)h+=c[Math.floor(Math.random()*c.length)];return h+"."+h.slice(0,16)+".sig"; }],
['🃏','CARD DRAW',function(v){ var s=["♠","♥","♦","♣"],r=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];return s[Math.floor(Math.random()*4)]+r[Math.floor(Math.random()*13)]; }],
['🎱','MAGIC 8 BALL',function(v){ var a=["It is certain.","Without a doubt.","Yes, definitely.","Most likely.","Ask again later.","Cannot predict now.","Don't count on it.","My reply is no.","Very doubtful."];return a[Math.floor(Math.random()*a.length)]; }],
['💬','COMPLIMENT',function(v){ var a=["Your code reads like poetry.","You debug faster than most people write bugs.","That idea is genuinely sharp.","You have great taste in tools.","You ship like a machine.","Your patience is legendary."];return a[Math.floor(Math.random()*a.length)]; }],
['😄','DEV JOKE',function(v){ var a=["Why do programmers prefer dark mode? Because light attracts bugs.","A SQL query walks into a bar and asks: may I join you?","There are 10 kinds of people: those who read binary and those who don't.","It works on my machine — then we ship your machine.","I would tell you a UDP joke, but you might not get it."];return a[Math.floor(Math.random()*a.length)]; }],
['🎲','DICE NOTATION (2d6)',function(v){ var m=v.trim().match(/^(\\d*)d(\\d+)$/i);if(!m)return "need NdM (e.g. 2d6)";var n=Math.min(20,parseInt(m[1]||"1",10)),f=Math.min(100,parseInt(m[2],10)),o=[];for(var i=0;i<n;i++)o.push(Math.floor(Math.random()*f)+1);return o.join(" + ")+" = "+o.reduce(function(a,b){return a+b;},0); }],
['🔢','COLLATZ STEPS',function(v){ var n=Math.abs(parseInt(v,10)||0);if(n<1)return "need >= 1";var c=0;while(n!==1&&c<1000){n=n%2?3*n+1:n/2;c++;}return c+" steps"; }],
['🔢','PERFECT SQUARE',function(v){ var n=parseInt(v,10);if(isNaN(n)||n<0)return "no";var r=Math.round(Math.sqrt(n));return r*r===n?"YES ("+r+"²)":"NO"; }],
['🔢','DIGIT COUNT',function(v){ return (v.match(/\\d/g)||[]).length; }],
['🔢','SUM OF SQUARES',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.reduce(function(x,y){return x+y*y;},0); }],
['🔢','PRODUCT OF DIGITS',function(v){ return String(v).replace(/\\D/g,"").split("").reduce(function(a,b){return a*parseInt(b,10);},1); }],
['📊','WEIGHTED AVG',function(v){ var p=v.split("|"),a=(p[0]||"").split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}),w=(p[1]||"").split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(a.length!==w.length||!a.length)return "need equal lists";var s=0,t=0;for(var i=0;i<a.length;i++){s+=a[i]*w[i];t+=w[i];}return t?(s/t).toFixed(3):"zero weights"; }],
['📊','PERCENT DIFF (a|b)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||0,m=(a+b)/2;return m?((b-a)/m*100).toFixed(2)+"%":"n/a"; }],
['🔢','CEIL STEP (v|s)',function(v){ var p=v.split("|").map(Number),x=p[0]||0,s=p[1]||1;return Math.ceil(x/s)*s; }],
['🔗','URL ADD PARAM',function(v){ var p=v.split("|"),kv=(p[1]||"").split("=");try{var u=new URL(p[0]);u.searchParams.set(kv[0],kv.slice(1).join("="));return u.toString()}catch(e){return "bad url"} }],
['🔗','URL REMOVE PARAM',function(v){ var p=v.split("|");try{var u=new URL(p[0]);u.searchParams.delete((p[1]||"").trim());return u.toString()}catch(e){return "bad url"} }],
['🔗','QUERY TO JSON',function(v){ var q=v.replace(/^.*\\?/,""),o={};q.split("&").forEach(function(x){if(!x)return;var i=x.indexOf("=");o[decodeURIComponent(i<0?x:x.slice(0,i))]=i<0?"":decodeURIComponent(x.slice(i+1));});return JSON.stringify(o,null,2); }],
['🔗','JSON TO QUERY',function(v){ try{var o=JSON.parse(v);return Object.keys(o).map(function(k){return encodeURIComponent(k)+"="+encodeURIComponent(o[k]);}).join("&")}catch(e){return "invalid JSON"} }],
['🎨','TRANSITION CSS',function(v){ var ms=parseInt(v,10)||200;return "transition: all "+ms+"ms ease;"; }],
['🎨','SPIN CSS',function(v){ return "@keyframes spin{to{transform:rotate(360deg)}} .spin{animation:spin 1s linear infinite}"; }],
['🎨','FONT CLAMP (min|max)',function(v){ var p=v.split("|"),a=parseFloat(p[0])||14,b=parseFloat(p[1])||22;return "font-size: clamp("+a+"px, "+(((a+b)/2)/16).toFixed(2)+"rem, "+b+"px);"; }],
['🎨','MEDIA QUERY (n)',function(v){ var n=parseInt(v,10)||768;return "@media (max-width: "+n+"px) { }"; }],
['📃','PREFIX LINES (p|t)',function(v){ var i=v.indexOf("|"),p=v.slice(0,i),t=v.slice(i+1);return t.split("\\n").map(function(l){return p+l;}).join("\\n"); }],
['📃','SUFFIX LINES (s|t)',function(v){ var i=v.indexOf("|"),p=v.slice(0,i),t=v.slice(i+1);return t.split("\\n").map(function(l){return l+p;}).join("\\n"); }],
['📃','KEEP DUPLICATES',function(v){ var l=v.split("\\n"),c={},o=[];l.forEach(function(x){c[x]=(c[x]||0)+1;});l.forEach(function(x){if(c[x]>1)o.push(x);});return o.join("\\n"); }],
['📃','INTERLEAVE LINES',function(v){ var l=v.split("\\n"),h=Math.ceil(l.length/2),o=[];for(var i=0;i<h;i++){o.push(l[i]);if(l[i+h])o.push(l[i+h]);}return o.join("\\n"); }],
['📃','TRIM LINES',function(v){ return v.split("\\n").map(function(l){return l.trim();}).join("\\n"); }],
['📃','JUSTIFY LEFT (n)',function(v){ var n=parseInt(v,10)||20,t=v.replace(/^\\s*\\d+\\s*/,"");return t.split("\\n").map(function(l){return l.padEnd(n," ").slice(0,n);}).join("\\n"); }],
['📃','JUSTIFY RIGHT (n)',function(v){ var n=parseInt(v,10)||20,t=v.replace(/^\\s*\\d+\\s*/,"");return t.split("\\n").map(function(l){return l.padStart(n," ");}).join("\\n"); }],
['🕵️','REDACT DIGITS',function(v){ return v.replace(/\\d/g,"#"); }],
['🕵️','REDACT EMAILS',function(v){ return v.replace(/[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g,"[email]"); }],
['🔤','COUNT UPPERCASE',function(v){ return (v.match(/[A-Z]/g)||[]).length; }],
['🔤','COUNT LOWERCASE',function(v){ return (v.match(/[a-z]/g)||[]).length; }],
['🔤','COUNT SPACES',function(v){ return (v.match(/ /g)||[]).length; }],
['📊','WORD LENGTH HISTOGRAM',function(v){ var c={},w=v.split(/\\s+/).filter(Boolean);w.forEach(function(x){c[x.length]=(c[x.length]||0)+1;});return Object.keys(c).sort(function(a,b){return a-b;}).map(function(k){return k+" chars: "+"#".repeat(c[k])+" "+c[k];}).join("\\n"); }],
['💳','CARD TYPE',function(v){ var d=v.replace(/\\D/g,"");if(/^4/.test(d))return "VISA";if(/^5[1-5]/.test(d))return "MASTERCARD";if(/^3[47]/.test(d))return "AMEX";if(/^6(?:011|5)/.test(d))return "DISCOVER";return "UNKNOWN"; }],
['🔢','FIB LIST (n)',function(v){ var n=Math.min(40,parseInt(v,10)||10),a=0,b=1,o=[];for(var i=0;i<n;i++){o.push(a);var t=a+b;a=b;b=t;}return o.join(", "); }],
['🔢','IS EVEN',function(v){ var n=parseInt(v,10);return isNaN(n)?"need number":(n%2===0?"YES":"NO"); }],
['🔢','NUMBER PALINDROME',function(v){ var s=String(v).replace(/[^0-9]/g,"");return s&&s===s.split("").reverse().join("")?"YES":"NO"; }],
['🕵️','MASK NAME',function(v){ var p=v.trim().split(/\\s+/);return p.map(function(x){return x.charAt(0)+"***";}).join(" "); }],
['🕵️','MASK CARD',function(v){ var d=v.replace(/\\D/g,"");if(d.length<4)return d;return "**** **** **** "+d.slice(-4); }],
['💬','DAILY QUOTE',function(v){ var a=["Small steps daily beat big steps rarely.","Discipline is choosing what you want most.","Done is better than perfect.","Start where you are, use what you have."];return a[Math.floor(Math.random()*a.length)]; }],
['🔤','KEEP ASCII',function(v){ return v.split("").filter(function(c){return c.charCodeAt(0)<128;}).join(""); }]
];
var QT10=[
['📊','JSON ARRAY AVG',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a)||!a.length)return "need array";var n=a.map(Number).filter(function(x){return !isNaN(x);});return n.length?(n.reduce(function(x,y){return x+y;},0)/n.length).toFixed(3):"no numbers"}catch(e){return "invalid JSON"} }],
['📊','JSON ARRAY MAX',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a))return "not an array";return Math.max.apply(null,a.map(Number).filter(function(x){return !isNaN(x);}))}catch(e){return "invalid JSON"} }],
['📊','JSON ARRAY MIN',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a))return "not an array";return Math.min.apply(null,a.map(Number).filter(function(x){return !isNaN(x);}))}catch(e){return "invalid JSON"} }],
['📊','TABLE COLUMNS',function(v){ var l=v.trim().split("\\n");if(!l.length)return 0;return l[0].split("|").length+" columns"; }],
['📃','LINES COUNT',function(v){ return v.split("\\n").length+" lines"; }],
['📃','COMPRESS BLANK LINES',function(v){ return v.replace(/\\n{3,}/g,"\\n\\n"); }],
['🔤','REVERSE WORD ORDER',function(v){ return v.split(/\\s+/).filter(Boolean).reverse().join(" "); }],
['🔤','SWAP FIRST LAST',function(v){ var s=v.split(/\\s+/).filter(Boolean);if(s.length<2)return v;var t=s[0];s[0]=s[s.length-1];s[s.length-1]=t;return s.join(" "); }],
['🔁','SHIFT CHARS (n)',function(v){ var n=parseInt(v,10)||1,t=v.replace(/^\\s*-?\\d+\\s*/,"");if(!t.length)return "";n=((n%t.length)+t.length)%t.length;return t.slice(n)+t.slice(0,n); }],
['🔁','ROTATE TEXT (n)',function(v){ var n=parseInt(v,10)||1,t=v.replace(/^\\s*-?\\d+\\s*/,"").split(" ");if(!t.length)return "";n=((n%t.length)+t.length)%t.length;return t.slice(n).concat(t.slice(0,n)).join(" "); }],
['🔁','MIRROR TEXT',function(v){ var m={"a":"ɒ","b":"d","c":"ɔ","d":"b","e":"ɘ","f":"Ꮈ","g":"ǫ","h":"ʜ","i":"i","j":"ꞁ","k":"ʞ","l":"l","m":"m","n":"n","o":"o","p":"q","q":"p","r":"ɿ","s":"ꙅ","t":"ƚ","u":"u","v":"v","w":"w","x":"x","y":"y","z":"z"};return v.toLowerCase().split("").reverse().map(function(c){return m[c]||c;}).join(""); }],
['🔁','UPSIDE DOWN',function(v){ var m={"a":"ɐ","b":"q","c":"ɔ","d":"p","e":"ǝ","f":"ɟ","g":"ƃ","h":"ɥ","i":"ᴉ","j":"ɾ","k":"ʞ","l":"l","m":"ɯ","n":"u","o":"o","p":"d","q":"b","r":"ɹ","s":"s","t":"ʇ","u":"n","v":"ʌ","w":"ʍ","x":"x","y":"ʎ","z":"z",".":"˙",",":"'","!":"¡","?":"¿"};return v.toLowerCase().split("").reverse().map(function(c){return m[c]||c;}).join(""); }],
['🔁','LEET SPEAK',function(v){ var m={"a":"4","e":"3","i":"1","o":"0","s":"5","t":"7","b":"8","g":"9"};return v.toLowerCase().split("").map(function(c){return m[c]||c;}).join(""); }],
['🔁','VOWEL REPLACE (c)',function(v){ var p=v.split("|"),c=p[0]||"*",t=p.slice(1).join("|");return t.replace(/[aeiou]/gi,c); }],
['🔁','CAESAR ALL 25',function(v){ var o=[];for(var n=1;n<=25;n++){o.push("["+n+"] "+v.replace(/[a-z]/gi,function(ch){var b=ch<="Z"?65:97;return String.fromCharCode((ch.charCodeAt(0)-b+n)%26+b);}));}return o.join("\\n"); }],
['🔤','NATO ALPHABET',function(v){ var m={a:"Alpha",b:"Bravo",c:"Charlie",d:"Delta",e:"Echo",f:"Foxtrot",g:"Golf",h:"Hotel",i:"India",j:"Juliett",k:"Kilo",l:"Lima",m:"Mike",n:"November",o:"Oscar",p:"Papa",q:"Quebec",r:"Romeo",s:"Sierra",t:"Tango",u:"Uniform",v:"Victor",w:"Whiskey",x:"X-ray",y:"Yankee",z:"Zulu"};return v.toLowerCase().split("").map(function(c){return m[c]||c;}).join(" ").toUpperCase(); }],
['🔤','PHONETIC DIGITS',function(v){ var m=["ZERO","ONE","TWO","THREE","FOUR","FIVE","SIX","SEVEN","EIGHT","NINE"];return String(v).split("").map(function(c){return /\\d/.test(c)?m[+c]:c;}).join(" "); }],
['🔤','ALPHABET POSITION',function(v){ return v.toLowerCase().replace(/[^a-z]/g,"").split("").map(function(c){return c.charCodeAt(0)-96;}).join(" "); }],
['🔤','POSITION TO ALPHA (n)',function(v){ return v.split(/[,\\s]+/).map(function(x){var n=parseInt(x,10);return n>=1&&n<=26?String.fromCharCode(96+n):"?";}).join(""); }],
['🔤','PIG LATIN',function(v){ return v.replace(/[a-z]+/gi,function(w){var m=w.match(/^([^aeiou]+)(.*)$/i);if(!m||!m[2])return w.toLowerCase()+"ay";return m[2]+m[1].toLowerCase()+"ay";}); }],
['📊','HAPAX WORDS',function(v){ var c={},w=v.toLowerCase().split(/[^a-z0-9']+/).filter(Boolean);w.forEach(function(x){c[x]=(c[x]||0)+1;});var o=Object.keys(c).filter(function(k){return c[k]===1;});return o.length+" words appear once"; }],
['📊','LETTER FREQUENCY',function(v){ var c={},s=v.toLowerCase().replace(/[^a-z]/g,"");for(var i=0;i<s.length;i++){var k=s.charAt(i);c[k]=(c[k]||0)+1;}return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).map(function(k){return k+": "+c[k];}).join("\\n"); }],
['📊','DIGIT FREQUENCY',function(v){ var c={},s=v.replace(/\\D/g,"");for(var i=0;i<s.length;i++){var k=s.charAt(i);c[k]=(c[k]||0)+1;}var o=[];for(var d=0;d<10;d++)if(c[d])o.push(d+": "+c[d]);return o.join("\\n"); }],
['🔤','CHAR AT INDEX (i|t)',function(v){ var p=v.split("|"),i=parseInt(p[0],10)||0;return (p.slice(1).join("|")).charAt(i)||"(out of range)"; }],
['🔤','SUBSTRING (a|b|t)',function(v){ var p=v.split("|"),a=parseInt(p[0],10)||0,b=parseInt(p[1],10)||0,t=p.slice(2).join("|");return t.slice(a,b); }],
['🔤','BETWEEN (a|b|t)',function(v){ var p=v.split("|"),a=p[0],b=p[1],t=p.slice(2).join("|"),i=t.indexOf(a),j=t.indexOf(b,i+1);if(i<0||j<0)return "not found";return t.slice(i+a.length,j); }],
['📏','PAD CENTER (n)',function(v){ var n=parseInt(v,10)||20,t=v.replace(/^\\s*\\d+\\s*/,"");return t.split("\\n").map(function(l){var p=Math.max(0,Math.floor((n-l.length)/2));return " ".repeat(p)+l;}).join("\\n"); }],
['📏','FILL (n|c)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||20,c=p[1]||"-";return c.repeat(Math.max(0,n)); }],
['📃','ZIP LINES (a|b)',function(v){ var i=v.indexOf("|");if(i<0)return "need a|b";var a=v.slice(0,i).split("\\n"),b=v.slice(i+1).split("\\n"),o=[];for(var k=0;k<Math.max(a.length,b.length);k++)o.push((a[k]||"")+" "+(b[k]||""));return o.join("\\n"); }],
['📃','FLATTEN LINES',function(v){ return v.split("\\n").map(function(l){return l.trim();}).filter(Boolean).join(" "); }],
['📃','ONE LINE',function(v){ return v.replace(/\\s+/g," ").trim(); }],
['📃','SENTENCE PER LINE',function(v){ return v.split(/(?<=[.!?])\\s+/).filter(Boolean).join("\\n"); }],
['📃','WORD PER LINE',function(v){ return v.split(/\\s+/).filter(Boolean).join("\\n"); }],
['📃','COLUMNS TO ROWS (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||2,t=v.slice(i+1).split(/[\\s,]+/).filter(Boolean),o=[];for(var k=0;k<t.length;k+=n)o.push(t.slice(k,k+n).join("\\t"));return o.join("\\n"); }],
['📃','CSV NTH COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1;return v.slice(i+1).split("\\n").map(function(l){return l.split(",")[n-1]||"";}).join("\\n"); }],
['📃','TSV COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1;return v.slice(i+1).split("\\n").map(function(l){return l.split("\\t")[n-1]||"";}).join("\\n"); }],
['📃','CSV TO HTML TABLE',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",");});if(!r.length)return "";return "<table>"+r.map(function(x,i){return "<tr>"+x.map(function(c){return i?"<td>"+c+"</td>":"<th>"+c+"</th>";}).join("")+"</tr>";}).join("")+"</table>"; }],
['🌐','HTML LINKS LIST (u|t)',function(v){ var p=v.split("|");return '<a href="'+(p[0]||"#")+'" target="_blank" rel="noopener">'+(p[1]||p[0]||"link")+'</a>'; }],
['⏱','TIMESTAMP MS',function(v){ return Date.now(); }],
['⏱','SECONDS TO CLOCK',function(v){ var s=Math.max(0,parseInt(v,10)||0);return ("0"+Math.floor(s/3600)).slice(-2)+":"+("0"+Math.floor(s%3600/60)).slice(-2)+":"+("0"+(s%60)).slice(-2); }],
['⏱','CLOCK TO SECONDS',function(v){ var p=v.split(":").map(Number),s=p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:p[0]||0;return s+" seconds"; }],
['📅','DAYS IN MONTH (m|y)',function(v){ var p=v.split("|"),m=parseInt(p[0],10)||1,y=parseInt(p[1],10)||new Date().getFullYear();return new Date(y,m,0).getDate()+" days"; }],
['📅','HUMAN DATE',function(v){ var d=new Date(v||Date.now());return isNaN(d)?"invalid":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()]+", "+d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getFullYear(); }],
['📊','SUM COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1,a=v.slice(i+1).split("\\n").map(function(l){return Number((l.split(",")[n-1]||"").trim())||0;});return a.reduce(function(x,y){return x+y;},0); }],
['📊','AVG COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1,a=v.slice(i+1).split("\\n").map(function(l){return Number((l.split(",")[n-1]||"").trim())||0;});return a.length?(a.reduce(function(x,y){return x+y;},0)/a.length).toFixed(3):0; }],
['📊','MAX COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1,a=v.slice(i+1).split("\\n").map(function(l){return Number((l.split(",")[n-1]||"").trim())||0;});return Math.max.apply(null,a); }],
['📊','SORT BY COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1,l=v.slice(i+1).split("\\n");return l.sort(function(a,b){return (a.split(",")[n-1]||"").localeCompare(b.split(",")[n-1]||"");}).join("\\n"); }],
['📊','UNIQUE COLUMN (n)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1,l=v.slice(i+1).split("\\n"),s={},o=[];l.forEach(function(x){var c=x.split(",")[n-1]||"";if(!s[c]){s[c]=1;o.push(c);}});return o.join("\\n"); }],
['📊','REVERSE COLUMNS',function(v){ return v.split("\\n").map(function(l){return l.split(",").reverse().join(",");}).join("\\n"); }],
['💻','ENV VAR LINE (k|v)',function(v){ var p=v.split("|");return (p[0]||"KEY").trim().toUpperCase().replace(/[^A-Z0-9]+/g,"_")+"="+(p[1]||"").trim(); }],
['💻','SHEBANG BASH',function(v){ return "#!/usr/bin/env bash"+String.fromCharCode(10)+"set -euo pipefail"+String.fromCharCode(10)+String.fromCharCode(10)+v; }],
['💻','PYTHON MAIN',function(v){ return "def main():"+String.fromCharCode(10)+"    "+v+String.fromCharCode(10)+String.fromCharCode(10)+String.fromCharCode(10)+'if __name__ == "__main__":'+String.fromCharCode(10)+"    main()"; }],
['💻','JS IIFE',function(v){ return "(function(){"+String.fromCharCode(10)+"  "+v+String.fromCharCode(10)+"})();"; }],
['💻','HTML BOILERPLATE',function(v){ return '<!doctype html>'+String.fromCharCode(10)+'<html lang="en">'+String.fromCharCode(10)+'<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(v||"Page")+'</title></head>'+String.fromCharCode(10)+'<body></body>'+String.fromCharCode(10)+'</html>'; }],
['💻','CSS RESET',function(v){ return "*,*::before,*::after{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif}img{max-width:100%;display:block}"; }],
['💻','GIT COMMIT (msg)',function(v){ return 'git commit -m "'+(v||"update").replace(/"/g,"'")+'"'; }],
['📏','REPEAT 2 (n|t)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||1;return (v.slice(i+1)+" ").repeat(Math.max(0,Math.min(100,n))).trim(); }],
['📅','LEAP CHECK',function(v){ var y=parseInt(v,10)||new Date().getFullYear();return new Date(y,1,29).getDate()===29?"LEAP ("+y+")":"NOT LEAP ("+y+")"; }]
];
var QT11=[
['🕹️','SNOWFLAKE TO DATE',function(v){ try{var t=Number(BigInt(v.trim())>>BigInt(22))+1420070400000;return new Date(t).toISOString()}catch(e){return "invalid snowflake"} }],
['🕹️','DATE TO SNOWFLAKE',function(v){ var d=new Date(v||Date.now());if(isNaN(d))return "invalid date";return ((BigInt(d.getTime()-1420070400000))<<BigInt(22)).toString(); }],
['🕹️','DISCORD TIMESTAMP',function(v){ var t=parseInt(v,10)||Math.floor(Date.now()/1000);return ["<t:"+t+">","<t:"+t+":t>","<t:"+t+":T>","<t:"+t+":d>","<t:"+t+":D>","<t:"+t+":f>","<t:"+t+":F>","<t:"+t+":R>"].join(" "); }],
['🕹️','USER MENTION',function(v){ return "<@"+v.replace(/\\D/g,"")+">"; }],
['🕹️','CHANNEL MENTION',function(v){ return "<#"+(v.replace(/\\D/g,"")||"000000000000000000")+">"; }],
['🕹️','ROLE MENTION',function(v){ return "<@&"+(v.replace(/\\D/g,"")||"000000000000000000")+">"; }],
['🕹️','DISCORD BOLD',function(v){ return "**"+v+"**"; }],
['🕹️','DISCORD ITALIC',function(v){ return "*"+v+"*"; }],
['🕹️','DISCORD CODE',function(v){ return "\`"+v+"\`"; }],
['🕹️','DISCORD STRIKE',function(v){ return "~~"+v+"~~"; }],
['🕹️','DISCORD SPOILER',function(v){ return "||"+v+"||"; }],
['🕹️','DISCORD QUOTE',function(v){ return v.split("\\n").map(function(l){return "> "+l;}).join("\\n"); }],
['🕹️','DISCORD LINK (text|url)',function(v){ var p=v.split("|");return "["+(p[0]||"link")+"]("+(p[1]||"https://example.com")+")"; }],
['🕹️','EMBED JSON (t|d)',function(v){ var i=v.indexOf("|"),t=i<0?v:v.slice(0,i),d=i<0?"":v.slice(i+1);return JSON.stringify({embeds:[{title:t.trim(),description:d.trim(),color:7418839}]},null,2); }],
['🕹️','EMBED FIELD JSON (n|v)',function(v){ var i=v.indexOf("|");return JSON.stringify({name:(i<0?v:v.slice(0,i)).trim(),value:(i<0?"":v.slice(i+1)).trim(),inline:false},null,2); }],
['🕹️','BUTTON JSON (l|id)',function(v){ var i=v.indexOf("|");return JSON.stringify({type:1,components:[{type:2,style:1,label:(i<0?v:v.slice(0,i)).trim(),custom_id:(i<0?"btn1":v.slice(i+1)).trim()}]},null,2); }],
['🕹️','SELECT JSON (ph|a,b)',function(v){ var i=v.indexOf("|"),ph=(i<0?v:v.slice(0,i)).trim(),op=(i<0?"a,b":v.slice(i+1)).split(",").map(function(x,n){return {label:x.trim(),value:"opt"+n};});return JSON.stringify({type:1,components:[{type:3,placeholder:ph,min_values:1,max_values:1,options:op}]},null,2); }],
['🕹️','WEBHOOK JSON (content|user)',function(v){ var i=v.indexOf("|");return JSON.stringify({content:(i<0?v:v.slice(0,i)).trim(),username:(i<0?"PAIN":v.slice(i+1)).trim()},null,2); }],
['🕹️','PERMISSION NAMES',function(v){ var n=parseInt(v,10)||0,m=[[1,"CREATE_INSTANT_INVITE"],[2,"KICK_MEMBERS"],[4,"BAN_MEMBERS"],[8,"ADMINISTRATOR"],[16,"MANAGE_CHANNELS"],[32,"MANAGE_GUILD"],[64,"ADD_REACTIONS"],[128,"VIEW_AUDIT_LOG"],[1024,"VIEW_CHANNEL"],[2048,"SEND_MESSAGES"],[4096,"MANAGE_MESSAGES"],[8192,"EMBED_LINKS"],[16384,"ATTACH_FILES"],[32768,"READ_MESSAGE_HISTORY"],[65536,"MENTION_EVERYONE"],[131072,"USE_EXTERNAL_EMOJIS"],[1048576,"CONNECT"],[2097152,"SPEAK"],[4194304,"MUTE_MEMBERS"],[8388608,"DEAFEN_MEMBERS"],[16777216,"MOVE_MEMBERS"],[268435456,"MANAGE_ROLES"],[536870912,"MANAGE_WEBHOOKS"],[2147483648,"MANAGE_SERVER"]];var o=m.filter(function(x){return (n&x[0])!==0;}).map(function(x){return x[1];});return o.length?o.join("\\n"):"no permissions set"; }],
['🕹️','BOT INVITE URL',function(v){ return "https://discord.com/oauth2/authorize?client_id="+(v.replace(/\\D/g,"")||"000000000000000000")+"&scope=bot%20applications.commands&permissions=8"; }],
['🕹️','OAUTH2 URL (id|redirect)',function(v){ var p=v.split("|");return "https://discord.com/oauth2/authorize?client_id="+(p[0]||"").replace(/\\D/g,"")+"&redirect_uri="+encodeURIComponent(p[1]||"https://example.com/callback")+"&response_type=code&scope=identify%20guilds"; }],
['🕹️','SLASH COMMAND JSON',function(v){ var i=v.indexOf("|");return JSON.stringify({name:(i<0?v:v.slice(0,i)).trim().toLowerCase().replace(/[^a-z0-9-]/g,"-").slice(0,32),description:(i<0?"A command":v.slice(i+1)).trim().slice(0,100)},null,2); }],
['🕹️','MODAL JSON (t|id)',function(v){ var i=v.indexOf("|");return JSON.stringify({title:(i<0?v:v.slice(0,i)).trim().slice(0,45),custom_id:(i<0?"modal1":v.slice(i+1)).trim(),components:[{type:1,components:[{type:4,style:1,custom_id:"input1",label:"Input",required:true}]}]},null,2); }],
['🌡','C TO F',function(v){ return ((parseFloat(v)||0)*9/5+32).toFixed(2); }],
['🌡','F TO C',function(v){ return (((parseFloat(v)||0)-32)*5/9).toFixed(2); }],
['📏','KM TO MILES',function(v){ return ((parseFloat(v)||0)*0.621371).toFixed(4); }],
['📏','MILES TO KM',function(v){ return ((parseFloat(v)||0)*1.60934).toFixed(4); }],
['⚖️','KG TO LB',function(v){ return ((parseFloat(v)||0)*2.20462).toFixed(3); }],
['⚖️','LB TO KG',function(v){ return ((parseFloat(v)||0)*0.453592).toFixed(3); }],
['📏','CM TO INCH',function(v){ return ((parseFloat(v)||0)/2.54).toFixed(3); }],
['📏','INCH TO CM',function(v){ return ((parseFloat(v)||0)*2.54).toFixed(3); }],
['⚖️','G TO OZ',function(v){ return ((parseFloat(v)||0)*0.035274).toFixed(3); }],
['📏','SQFT TO SQM',function(v){ return ((parseFloat(v)||0)*0.092903).toFixed(4); }],
['🚗','KMH TO MPH',function(v){ return ((parseFloat(v)||0)*0.621371).toFixed(2); }],
['🚗','MPH TO KMH',function(v){ return ((parseFloat(v)||0)*1.60934).toFixed(2); }],
['⚡','WATTS TO HP',function(v){ return ((parseFloat(v)||0)/745.7).toFixed(3); }],
['📅','DAYS TO WEEKS',function(v){ var n=parseFloat(v)||0;return (n/7).toFixed(2)+" weeks"; }],
['📅','WEEKS TO DAYS',function(v){ return (parseFloat(v)||0)*7; }],
['⏱','HOURS TO DAYS',function(v){ return ((parseFloat(v)||0)/24).toFixed(2)+" days"; }],
['⏱','MIN TO HOURS',function(v){ return ((parseFloat(v)||0)/60).toFixed(2)+" hours"; }],
['✉','EXTRACT EMAILS',function(v){ var m=v.match(/[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g);return m?m.join("\\n"):"none found"; }],
['🔗','EXTRACT URLS',function(v){ var m=v.match(/https?:\\/\\/[^\\s<>"']+/g);return m?m.join("\\n"):"none found"; }],
['🔢','EXTRACT NUMBERS',function(v){ var m=v.match(/-?\\d+(\\.\\d+)?/g);return m?m.join(" "):"none found"; }],
['👤','EXTRACT MENTIONS',function(v){ var m=v.match(/@[\\w.]+/g);return m?m.join(" "):"none found"; }],
['🌐','EXTRACT IPV4',function(v){ var m=v.match(/\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b/g);return m?m.join("\\n"):"none found"; }],
['↩','SPACES TO NEWLINES',function(v){ return v.split(/\\s+/).filter(Boolean).join("\\n"); }],
['↪','NEWLINES TO SPACES',function(v){ return v.split("\\n").map(function(l){return l.trim();}).filter(Boolean).join(" "); }],
['↪','COMMAS TO LINES',function(v){ return v.split(",").map(function(x){return x.trim();}).filter(Boolean).join("\\n"); }],
['↪','LINES TO COMMAS',function(v){ return v.split("\\n").map(function(x){return x.trim();}).filter(Boolean).join(", "); }],
['🏷','WRAP TAG (tag|text)',function(v){ var p=v.split("|");return "<"+(p[0]||"div")+">"+(p[1]||"")+"</"+(p[0]||"div")+">"; }],
['🏷','HTML ATTR (k|v)',function(v){ var p=v.split("|");return (p[0]||"class").trim()+'="'+(p[1]||"").trim()+'"'; }],
['🔤','UNICODE BOLD',function(v){ var o="";for(var i=0;i<v.length;i++){var c=v.charCodeAt(i);if(c>=65&&c<=90)o+=String.fromCodePoint(c+119743);else if(c>=97&&c<=122)o+=String.fromCodePoint(c+119737);else if(c>=48&&c<=57)o+=String.fromCodePoint(c+120734);else o+=v.charAt(i);}return o; }],
['🔤','UNICODE ITALIC',function(v){ var o="";for(var i=0;i<v.length;i++){var c=v.charCodeAt(i);if(c>=65&&c<=90)o+=String.fromCodePoint(c+119795);else if(c>=97&&c<=122)o+=String.fromCodePoint(c+119789);else o+=v.charAt(i);}return o; }],
['🔤','FULLWIDTH TEXT',function(v){ return v.replace(/[!-~]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+65248);}); }],
['🔤','SMALL CAPS',function(v){ var m="ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢ",o="";for(var i=0;i<v.length;i++){var c=v.charAt(i).toLowerCase(),k="abcdefghijklmnopqrstuvwxyz".indexOf(c);o+=k>=0?m.charAt(k):v.charAt(i);}return o; }],
['🔤','SUPERSCRIPT',function(v){ var m="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ",d="0123456789+-=()ni",o="";for(var i=0;i<v.length;i++){var k=d.indexOf(v.charAt(i));o+=k>=0?m.charAt(k):v.charAt(i);}return o; }],
['🔤','SUBSCRIPT',function(v){ var m="₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎",d="0123456789+-=()",o="";for(var i=0;i<v.length;i++){var k=d.indexOf(v.charAt(i));o+=k>=0?m.charAt(k):v.charAt(i);}return o; }],
['🔤','CIRCLED NUMBERS',function(v){ var m="①②③④⑤⑥⑦⑧⑨⑩",n=parseInt(v,10)||0;return (n>=1&&n<=10)?m.charAt(n-1):"need 1-10"; }],
['🔤','BUBBLE TEXT',function(v){ var m="ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ",o="";for(var i=0;i<v.length;i++){var c=v.charAt(i).toLowerCase(),k="abcdefghijklmnopqrstuvwxyz".indexOf(c);o+=k>=0?m.charAt(k):v.charAt(i);}return o; }],
['😵','ZALGO',function(v){ var up=["\\u0300","\\u0301","\\u0302","\\u0303","\\u0304","\\u0306","\\u0307","\\u0308"],dn=["\\u0316","\\u0317","\\u0318","\\u0319","\\u031c","\\u031d"],o="";for(var i=0;i<v.length;i++){var c=v.charAt(i);if(/\\s/.test(c)){o+=c;continue;}o+=c+up[Math.floor(Math.random()*up.length)]+dn[Math.floor(Math.random()*dn.length)];}return o; }],
['⭐','SIGNAL BARS (n)',function(v){ var n=Math.max(0,Math.min(5,parseInt(v,10)||0));return "▂▄▆█▇".split("").map(function(c,i){return i<n?c:"▁";}).join("")+" "+n+"/5"; }],
['⭐','STAR RATING (n)',function(v){ var n=Math.max(0,Math.min(5,parseFloat(v)||0)),f=Math.floor(n),o="";for(var i=0;i<5;i++)o+=i<f?"★":(i===f&&n%1?"⯪":"☆");return o+" "+n.toFixed(1); }],
['🔢','NUMBER LINE (a|b|n)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||10,n=Math.min(30,Math.max(2,p[2]||5)),o=[];for(var i=0;i<n;i++)o.push((a+(b-a)*i/(n-1)).toFixed(2));return o.join(" → "); }],
['✖️','TIMES TABLE (n)',function(v){ var n=parseInt(v,10)||7,o=[];for(var i=1;i<=10;i++)o.push(n+" × "+i+" = "+(n*i));return o.join("\\n"); }],
['✖️','MULT GRID (n)',function(v){ var n=Math.min(12,Math.max(2,parseInt(v,10)||5)),o=[];for(var i=1;i<=n;i++){var r=[];for(var j=1;j<=n;j++)r.push((""+(i*j)).padStart(3," "));o.push(r.join(""));}return o.join("\\n"); }],
['🔢','PRIME LIST (n)',function(v){ var n=Math.min(2000,parseInt(v,10)||50),o=[];for(var k=2;k<=n;k++){var p=true;for(var d=2;d*d<=k;d++)if(k%d===0){p=false;break;}if(p)o.push(k);}return o.join(" "); }],
['🔢','IS PRIME',function(v){ var n=parseInt(v,10);if(isNaN(n)||n<2)return "NO";for(var d=2;d*d<=n;d++)if(n%d===0)return "NO";return "YES"; }],
['🔢','PRIME FACTORS',function(v){ var n=Math.abs(parseInt(v,10)||0);if(n<2)return "need > 1";var o=[],d=2;while(n>1){if(n%d===0){o.push(d);n/=d;}else d++;}return o.join(" × "); }],
['🔢','ARMSTRONG',function(v){ var s=String(Math.abs(parseInt(v,10)||0)),n=s.length,sum=s.split("").reduce(function(a,c){return a+Math.pow(+c,n);},0);return sum===+s?"YES ("+s+")":"NO"; }],
['🔢','PERFECT NUMBER',function(v){ var n=parseInt(v,10)||0,s=0;for(var d=1;d<n;d++)if(n%d===0)s+=d;return s===n&&n>0?"PERFECT":"NOT PERFECT"; }],
['📅','EXTRACT DATES',function(v){ var m=v.match(/\\b\\d{4}-\\d{2}-\\d{2}\\b|\\b\\d{1,2}\\/\\d{1,2}\\/\\d{2,4}\\b/g);return m?m.join("\\n"):"none found"; }],
['🔢','DIVISOR LIST',function(v){ var n=Math.abs(parseInt(v,10)||0),o=[];for(var d=1;d<=n;d++)if(n%d===0)o.push(d);return o.length+" divisors: "+o.slice(0,30).join(", "); }]
];
var QT12=[
['💻','JSON TO TYPESCRIPT',function(v){ try{var o=JSON.parse(v);if(typeof o!=="object"||Array.isArray(o))return "need object";var l=Object.keys(o).map(function(k){var t=typeof o[k];if(t==="object")t=o[k]===null?"null":Array.isArray(o[k])?"any[]":"any";return "  "+k+": "+t+";";});return "export interface Data {"+String.fromCharCode(10)+l.join(String.fromCharCode(10))+String.fromCharCode(10)+"}"}catch(e){return "invalid JSON"} }],
['🗄️','SQL CREATE TABLE (n|cols)',function(v){ var p=v.split("|"),n=(p[0]||"users").trim(),c=(p[1]||"id,name,email").split(",").map(function(x){var f=x.trim().split(":");return "  "+f[0]+" "+(f[1]||"TEXT");});return "CREATE TABLE "+n+" ("+String.fromCharCode(10)+c.join(","+String.fromCharCode(10))+String.fromCharCode(10)+");"; }],
['⏱','CRON EXPLAIN',function(v){ var f=v.trim().split(/\\s+/);if(f.length<5)return "need 5 fields";return "minute="+f[0]+" hour="+f[1]+" day="+f[2]+" month="+f[3]+" weekday="+f[4]; }],
['🔎','REGEX TEST (p|t)',function(v){ var i=v.indexOf("|");if(i<0)return "need pattern|text";try{var r=new RegExp(v.slice(0,i),"g"),t=v.slice(i+1),m=t.match(r);return m?(m.length+" match(es): "+m.slice(0,8).join(", ")):"no match"}catch(e){return "bad regex: "+e.message} }],
['📦','SEMVER COMPARE (a|b)',function(v){ function p(x){return x.replace(/^v/,"").split(".").map(Number);}var q=v.split("|");if(q.length<2)return "need a|b";var a=p(q[0].trim()),b=p(q[1].trim());for(var i=0;i<3;i++){if((a[i]||0)>(b[i]||0))return "A > B";if((a[i]||0)<(b[i]||0))return "A < B";}return "A = B"; }],
['📦','VERSION BUMP (v|major)',function(v){ var i=v.indexOf("|"),s=(v.slice(0,i)||v).replace(/^v/,"").split(".").map(Number),t=(v.slice(i+1)||"patch").trim();while(s.length<3)s.push(0);if(t==="major"){s=[s[0]+1,0,0];}else if(t==="minor"){s=[s[0],s[1]+1,0];}else{s=[s[0],s[1],s[2]+1];}return "v"+s.join("."); }],
['🎲','RANDOM PICK (a,b,c)',function(v){ var a=v.split(/[,\\n]/).map(function(x){return x.trim();}).filter(Boolean);return a.length?a[Math.floor(Math.random()*a.length)]:"need items"; }],
['🔀','SHUFFLE WORDS',function(v){ var a=v.split(/\\s+/).filter(Boolean);for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a.join(" "); }],
['📊','SORT LINES BY LEN',function(v){ return v.split("\\n").sort(function(a,b){return a.length-b.length;}).join("\\n"); }],
['📊','SORT LINES NATURAL',function(v){ return v.split("\\n").sort(function(a,b){return a.localeCompare(b,undefined,{numeric:true});}).join("\\n"); }],
['📊','SORT LINES REVERSE',function(v){ return v.split("\\n").sort().reverse().join("\\n"); }],
['📃','DEDUPE ADJACENT',function(v){ var l=v.split("\\n"),o=[];l.forEach(function(x){if(!o.length||o[o.length-1]!==x)o.push(x);});return o.join("\\n"); }],
['🔎','GREP LINES (p|t)',function(v){ var i=v.indexOf("|");if(i<0)return "need pattern|text";var p=v.slice(0,i);try{return v.slice(i+1).split("\\n").filter(function(l){return l.indexOf(p)>=0;}).join("\\n")}catch(e){return "error"} }],
['🔤','ALTERNATING CASE',function(v){ var o="",u=true;for(var i=0;i<v.length;i++){var c=v.charAt(i);if(/[a-z]/i.test(c)){o+=(u?c.toUpperCase():c.toLowerCase());u=!u;}else o+=c;}return o; }],
['🔤','REMOVE VOWELS',function(v){ return v.replace(/[aeiou]/gi,""); }],
['🔤','ONLY VOWELS',function(v){ return v.replace(/[^aeiou]/gi,""); }],
['🔤','COUNT CHAR (c|t)',function(v){ var i=v.indexOf("|"),c=v.charAt(0)==="|"?v.charAt(1):v.slice(0,i),t=v.slice(i+1);return (t.split(c).length-1)+" occurrence(s)"; }],
['🔤','COUNT WORD (w|t)',function(v){ var i=v.indexOf("|"),w=v.slice(0,i).trim().toLowerCase();if(!w)return "need word|text";var sp=".*+?^$()[]{}|\\\\",esc=w.split("").map(function(c){return sp.indexOf(c)>=0?"\\\\"+c:c;}).join("");var m=v.slice(i+1).toLowerCase().match(new RegExp("\\\\b"+esc+"\\\\b","g"));return m?m.length+" occurrence(s)":"0"; }],
['🔤','STARTS WITH (p|t)',function(v){ var i=v.indexOf("|");return v.slice(i+1).indexOf(v.slice(0,i))===0?"YES":"NO"; }],
['🔤','ENDS WITH (s|t)',function(v){ var i=v.indexOf("|"),t=v.slice(i+1),s=v.slice(0,i);return t.length>=s.length&&t.lastIndexOf(s)===t.length-s.length?"YES":"NO"; }],
['🔤','CONTAINS (n|t)',function(v){ var i=v.indexOf("|");return v.slice(i+1).indexOf(v.slice(0,i))>=0?"YES":"NO"; }],
['📃','PALINDROME LINES',function(v){ return v.split("\\n").map(function(l){var s=l.toLowerCase().replace(/[^a-z0-9]/g,"");return s&&s===s.split("").reverse().join("")?"★ "+l:"  "+l;}).join("\\n"); }],
['📏','LEVENSHTEIN (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";var a=p[0],b=p[1],m=[];for(var i=0;i<=a.length;i++){m[i]=[i];}for(var j=0;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));return m[a.length][b.length]+" edits"; }],
['📏','SIMILARITY % (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";var a=p[0],b=p[1],m=[];for(var i=0;i<=a.length;i++)m[i]=[i];for(var j=0;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));var d=m[a.length][b.length],mx=Math.max(a.length,b.length);return mx?(100-d/mx*100).toFixed(1)+"%":"100%"; }],
['📏','HAMMING (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";if(p[0].length!==p[1].length)return "lengths differ";var c=0;for(var i=0;i<p[0].length;i++)if(p[0].charAt(i)!==p[1].charAt(i))c++;return c+" differences"; }],
['🔐','CRC32',function(v){ var c,t=[],n=0;for(var i=0;i<256;i++){c=i;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c;}var x=0xFFFFFFFF;for(i=0;i<v.length;i++)x=t[(x^v.charCodeAt(i))&255]^(x>>>8);return ((x^0xFFFFFFFF)>>>0).toString(16).toUpperCase(); }],
['🔢','HEX TO DEC',function(v){ return parseInt(v.trim().replace(/^0x/i,""),16); }],
['🔢','DEC TO HEX',function(v){ return (parseInt(v,10)||0).toString(16).toUpperCase(); }],
['🔢','DEC TO BIN',function(v){ return (parseInt(v,10)||0).toString(2); }],
['🔢','BIN TO DEC',function(v){ return parseInt(v.trim().replace(/[^01]/g,""),2)||0; }],
['🔢','DEC TO OCT',function(v){ return (parseInt(v,10)||0).toString(8); }],
['🔢','OCT TO DEC',function(v){ return parseInt(v.trim(),8)||0; }],
['🔗','URL JOIN (base|path)',function(v){ var p=v.split("|");if(p.length<2)return "need base|path";return p[0].replace(/\\/+$/,"")+"/"+p[1].replace(/^\\/+/,""); }],
['🌐','IP TO BINARY',function(v){ var q=v.trim().split(".");if(q.length!==4)return "need ipv4";return q.map(function(x){return ("00000000"+(parseInt(x,10)||0).toString(2)).slice(-8);}).join("."); }],
['🌐','BINARY TO IP',function(v){ var p=v.replace(/[^01.]/g,"").split(".");if(p.length!==4)return "need 4 octets";return p.map(function(x){return parseInt(x,2)||0;}).join("."); }],
['🌐','CIDR RANGE (ip|bits)',function(v){ var p=v.split("|"),ip=(p[0]||"192.168.0.0").trim(),b=Math.max(0,Math.min(32,parseInt(p[1],10)||24));var q=ip.split(".").map(Number);var n=((q[0]<<24)+(q[1]<<16)+(q[2]<<8)+q[3])>>>0;var mask=b===0?0:(0xFFFFFFFF<<(32-b))>>>0;var net=(n&mask)>>>0,bc=(net|(~mask>>>0))>>>0;function f(x){return [x>>>24,(x>>16)&255,(x>>8)&255,x&255].join(".");}return f(net)+" – "+f(bc)+" ("+Math.pow(2,32-b)+" addresses)"; }],
['🌐','IP IN RANGE (ip|cidr)',function(v){ var p=v.split("|");if(p.length<2)return "need ip|cidr";function n(x){var q=x.trim().split(".").map(Number);return ((q[0]<<24)+(q[1]<<16)+(q[2]<<8)+q[3])>>>0;}var c=p[1].trim().split("/"),b=parseInt(c[1],10)||32,mask=b===0?0:(0xFFFFFFFF<<(32-b))>>>0;return ((n(p[0])&mask)>>>0)===((n(c[0])&mask)>>>0)?"INSIDE":"OUTSIDE"; }],
['🌐','PORT HINT (n)',function(v){ var n=parseInt(v,10)||0;if(n<0||n>65535)return "invalid port";if(n<1024)return "system port ("+n+")";if(n<49152)return "registered port ("+n+")";return "dynamic port ("+n+")"; }],
['🌐','HTTP STATUS MEANING (code)',function(v){ var n=parseInt(v,10)||0,m={200:"OK",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",408:"Request Timeout",409:"Conflict",410:"Gone",418:"I'm a teapot",422:"Unprocessable Entity",429:"Too Many Requests",500:"Internal Server Error",501:"Not Implemented",502:"Bad Gateway",503:"Service Unavailable",504:"Gateway Timeout"};return n+" — "+(m[n]||"Unknown status"); }],
['🖥','USER AGENT PARSE',function(v){ var u=v;var b=/Edg/i.test(u)?"Edge":/OPR|Opera/i.test(u)?"Opera":/Chrome/i.test(u)?"Chrome":/Safari/i.test(u)?"Safari":/Firefox/i.test(u)?"Firefox":/curl/i.test(u)?"curl":"Unknown";var o=/Windows/i.test(u)?"Windows":/Android/i.test(u)?"Android":/iPhone|iPad|iOS/i.test(u)?"iOS":/Mac OS/i.test(u)?"macOS":/Linux/i.test(u)?"Linux":"Unknown";return "browser: "+b+" · os: "+o; }],
['🖥','SCREEN SIZE CSS (w|h)',function(v){ var p=v.split("|").map(Number),w=p[0]||1920,h=p[1]||1080;return "@media (max-width: "+w+"px) and (max-height: "+h+"px) { }"; }],
['🖥','ASPECT RATIO (w|h)',function(v){ var p=v.split("|").map(Number),w=p[0]||16,h=p[1]||9;function g(a,b){return b?g(b,a%b):a;}var d=g(w,h);return (w/d)+":"+(h/d)+" ("+(w/h).toFixed(3)+")"; }],
['🖥','SCALE DIMENSIONS (w|h|max)',function(v){ var p=v.split("|").map(Number),w=p[0]||1920,h=p[1]||1080,m=p[2]||640,r=Math.min(1,m/Math.max(w,h));return Math.round(w*r)+" × "+Math.round(h*r); }],
['🖥','PX TO REM (n)',function(v){ return ((parseFloat(v)||0)/16).toFixed(4)+"rem"; }],
['🖥','REM TO PX (n)',function(v){ return ((parseFloat(v)||0)*16).toFixed(2)+"px"; }],
['💵','LOAN PAYMENT (p|rate|yrs)',function(v){ var p=v.split("|").map(Number),P=p[0]||0,r=(p[1]||0)/100/12,n=Math.max(1,(p[2]||1)*12);var m=r?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;return "monthly "+m.toFixed(2)+" · total "+(m*n).toFixed(2); }],
['💵','DISCOUNT PRICE (price|pct)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,d=p[1]||0;return "sale "+(a*(1-d/100)).toFixed(2)+" · saved "+(a*d/100).toFixed(2); }],
['💵','TAX ADD (amt|pct)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,t=p[1]||0;return "with tax "+(a*(1+t/100)).toFixed(2)+" · tax "+(a*t/100).toFixed(2); }],
['💵','COMPOUND (p|r|y)',function(v){ var p=v.split("|").map(Number),P=p[0]||0,r=(p[1]||0)/100,y=p[2]||1;return (P*Math.pow(1+r,y)).toFixed(2); }],
['💵','ROI (in|out)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||0;if(!a)return "n/a";return ((b-a)/a*100).toFixed(2)+"%"; }],
['🔢','PERCENT TO FRACTION',function(v){ var n=parseFloat(v)||0,m=Math.round(n*100),g=function(a,b){return b?g(b,a%b):a;},d=g(m,10000);return (m/d)+"/"+(10000/d); }],
['🔢','FRACTION TO PERCENT (a|b)',function(v){ var p=v.split("|").map(Number);return p[1]?(p[0]/p[1]*100).toFixed(2)+"%":"div by zero"; }],
['🔀','RANDOM LINE',function(v){ var a=v.split("\\n").filter(Boolean);return a.length?a[Math.floor(Math.random()*a.length)]:"empty"; }],
['🔤','ANAGRAM CHECK (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";function k(x){return x.toLowerCase().replace(/[^a-z0-9]/g,"").split("").sort().join("");}return k(p[0])===k(p[1])?"YES — anagram":"NO"; }],
['🔐','CAESAR SHIFT (n|t)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||3;return v.slice(i+1).replace(/[a-z]/gi,function(ch){var b=ch<="Z"?65:97;return String.fromCharCode((ch.charCodeAt(0)-b+n+26*3)%26+b);}); }],
['🩺','BMI METRIC (kg|cm)',function(v){ var p=v.split("|").map(Number),kg=p[0]||0,cm=p[1]||0;if(!cm)return "need kg|cm";var b=kg/Math.pow(cm/100,2);return "BMI "+b.toFixed(1)+" · "+((cm-100)*0.9).toFixed(0)+"kg ideal"; }],
['💵','TIP OPTIONS (bill)',function(v){ var b=parseFloat(v)||0;return [10,15,20,25].map(function(p){return p+"% = "+(b*p/100).toFixed(2);}).join("  ·  "); }],
['💵','SPLIT EVEN (amount|n)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,n=Math.max(1,Math.round(p[1]||1)),each=Math.floor(a/n*100)/100,last=(a-each*(n-1)).toFixed(2);return each.toFixed(2)+" × "+(n-1)+" + "+last; }],
['📐','SIN & COS (deg)',function(v){ var d=(parseFloat(v)||0)*Math.PI/180;return "sin "+Math.sin(d).toFixed(4)+" · cos "+Math.cos(d).toFixed(4); }],
['📐','TAN DEG (deg)',function(v){ var d=(parseFloat(v)||0)*Math.PI/180;return Math.tan(d).toFixed(4); }]
];
var QT13=[
['🖼','SVG CIRCLE (r)',function(v){ var n=parseInt(v,10)||40,c=n+10;return '<svg width="'+c+'" height="'+c+'" viewBox="0 0 '+c+' '+c+'"><circle cx="'+n/2+'" cy="'+n/2+'" r="'+n/2+'" fill="currentColor"/></svg>'; }],
['🖼','SVG RECT (w|h)',function(v){ var p=v.split("|").map(Number),w=p[0]||80,h=p[1]||40;return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="6" fill="currentColor"/></svg>'; }],
['🖼','SVG LINE (x2|y2)',function(v){ var p=v.split("|").map(Number),x=p[0]||100,y=p[1]||40;return '<svg width="'+(x+4)+'" height="'+(y+4)+'" viewBox="0 0 '+(x+4)+' '+(y+4)+'"><path d="M2 '+(y+2)+' L'+(x+2)+' 2" stroke="currentColor" stroke-width="2" fill="none"/></svg>'; }],
['🖼','SVG WAVE',function(v){ return '<svg viewBox="0 0 200 60" width="200" height="60"><path d="M0 30 Q 25 5 50 30 T 100 30 T 150 30 T 200 30" stroke="currentColor" fill="none" stroke-width="2"/></svg>'; }],
['🖼','SVG STAR',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="currentColor"/></svg>'; }],
['🖼','SVG DONUT (pct)',function(v){ var p=Math.max(0,Math.min(100,parseFloat(v)||0)),c=2*Math.PI*15.9,d=(p/100)*c;return '<svg viewBox="0 0 36 36" width="72" height="72"><circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" stroke-width="4"/><circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="'+d.toFixed(2)+' '+c.toFixed(2)+'" transform="rotate(-90 18 18)"/></svg>'; }],
['🖼','SVG BARS (v|max)',function(v){ var p=v.split("|").map(Number),x=p[0]||0,m=p[1]||100,h=Math.max(2,Math.min(60,Math.round(x/m*60)));return '<svg width="60" height="64" viewBox="0 0 60 64"><rect y="'+(64-h)+'" width="60" height="'+h+'" fill="currentColor"/></svg>'; }],
['🖼','SVG SPARKLINE (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(a.length<2)return "need 2+ numbers";var mx=Math.max.apply(null,a),mn=Math.min.apply(null,a),w=200,h=50,r=(mx-mn)||1,pts=a.map(function(n,i){return (i*(w/(a.length-1))).toFixed(1)+","+(h-((n-mn)/r*(h-6))+3).toFixed(1);}).join(" ");return '<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; }],
['📱','AUDIO TAG (src)',function(v){ return '<audio controls src="'+(v||"audio.mp3").trim()+'"></audio>'; }],
['📱','VIDEO TAG (src)',function(v){ return '<video controls width="100%" src="'+(v||"video.mp4").trim()+'"></video>'; }],
['📱','IFRAME EMBED (url)',function(v){ return '<iframe src="'+(v||"https://example.com").trim()+'" width="100%" height="400" style="border:0" loading="lazy" allowfullscreen></iframe>'; }],
['📱','QR CODE URL',function(v){ return "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="+encodeURIComponent(v||"hello"); }],
['🔗','SHARE LINKS (url)',function(v){ var u=encodeURIComponent((v||"https://example.com").trim());return ["twitter https://twitter.com/intent/tweet?url="+u,"facebook https://www.facebook.com/sharer/sharer.php?u="+u,"telegram https://t.me/share/url?url="+u,"whatsapp https://wa.me/?text="+u,"linkedin https://www.linkedin.com/sharing/share-offsite/?url="+u,"reddit https://reddit.com/submit?url="+u].join("\\n"); }],
['🔗','TWITTER INTENT (url|text)',function(v){ var p=v.split("|");return "https://twitter.com/intent/tweet?url="+encodeURIComponent(p[0]||"")+"&text="+encodeURIComponent(p[1]||""); }],
['🔗','FACEBOOK SHARE',function(v){ return "https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent((v||"https://example.com").trim()); }],
['🔗','LINKEDIN SHARE',function(v){ return "https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent((v||"https://example.com").trim()); }],
['🔗','REDDIT SUBMIT (url|title)',function(v){ var p=v.split("|");return "https://reddit.com/submit?url="+encodeURIComponent(p[0]||"")+"&title="+encodeURIComponent(p[1]||""); }],
['🔗','PINTEREST PIN (url|img)',function(v){ var p=v.split("|");return "https://pinterest.com/pin/create/button/?url="+encodeURIComponent(p[0]||"")+"&media="+encodeURIComponent(p[1]||""); }],
['🔗','WHATSAPP TEXT (phone|msg)',function(v){ var p=v.split("|");return "https://wa.me/"+((p[0]||"").replace(/\\D/g,""))+"?text="+encodeURIComponent(p[1]||""); }],
['✉','MAIL SUBJECT (s|b)',function(v){ var p=v.split("|");return "mailto:?subject="+encodeURIComponent(p[0]||"")+"&body="+encodeURIComponent(p[1]||""); }],
['📈','UTM LINK (url|src|med)',function(v){ var p=v.split("|");v=p[0]||"https://example.com";var s=p[1]||"newsletter",m=p[2]||"email";var sep=v.indexOf("?")>=0?"&":"?";return v+sep+"utm_source="+encodeURIComponent(s)+"&utm_medium="+encodeURIComponent(m)+"&utm_campaign=campaign"; }],
['📈','CANONICAL LINK',function(v){ return '<link rel="canonical" href="'+(v||"https://example.com").trim()+'">'; }],
['📈','HREFLANG (lang|url)',function(v){ var p=v.split("|");return '<link rel="alternate" hreflang="'+(p[0]||"en")+'" href="'+(p[1]||"https://example.com")+'">'; }],
['📈','LD BREADCRUMB',function(v){ return JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:(v||"https://example.com").trim()}]},null,2); }],
['📈','OG ARTICLE (title|url)',function(v){ var p=v.split("|");return '<meta property="og:type" content="article">'+String.fromCharCode(10)+'<meta property="og:title" content="'+(p[0]||"")+'">'+String.fromCharCode(10)+'<meta property="og:url" content="'+(p[1]||"")+'">'; }],
['📈','TWITTER CARD (t|d)',function(v){ var p=v.split("|");return '<meta name="twitter:card" content="summary_large_image">'+String.fromCharCode(10)+'<meta name="twitter:title" content="'+(p[0]||"")+'">'+String.fromCharCode(10)+'<meta name="twitter:description" content="'+(p[1]||"")+'">'; }],
['📈','LD PRODUCT (n|price)',function(v){ var p=v.split("|");return JSON.stringify({"@context":"https://schema.org","@type":"Product",name:(p[0]||"Item"),offers:{"@type":"Offer",price:p[1]||"0",priceCurrency:"USD"}},null,2); }],
['📈','LD FAQ (q|a)',function(v){ var i=v.indexOf("|"),q=i<0?v:v.slice(0,i),a=i<0?"":v.slice(i+1);return JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}]},null,2); }],
['📈','NOINDEX META',function(v){ return '<meta name="robots" content="noindex, nofollow">'; }],
['📈','META REFRESH (n|url)',function(v){ var i=v.indexOf("|"),n=parseInt(v.slice(0,i),10)||0,u=v.slice(i+1)||"/";return '<meta http-equiv="refresh" content="'+n+';url='+u+'">'; }],
['🎨','CSS GRID (n)',function(v){ var n=parseInt(v,10)||3;return "display:grid;grid-template-columns:repeat("+n+",1fr);gap:16px;"; }],
['🎨','CSS FLEX CENTER',function(v){ return "display:flex;align-items:center;justify-content:center;"; }],
['🎨','CSS NEON GLOW (color)',function(v){ var c=(v||"#00e5ff").trim();return "box-shadow:0 0 8px "+c+", 0 0 24px "+c+", 0 0 48px "+c+";"; }],
['🎨','CSS GLASS',function(v){ return "background:rgba(255,255,255,.08);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.16);border-radius:16px;"; }],
['🎨','CSS BUTTON (label)',function(v){ return "display:inline-block;padding:10px 18px;border-radius:10px;background:#111;color:#fff;font-weight:600;border:0;cursor:pointer; /* "+(v||"button")+" */"; }],
['🎨','CSS CARD',function(v){ return "background:var(--card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:14px;padding:18px;box-shadow:0 8px 24px rgba(0,0,0,.08);"; }],
['🎨','CSS DARK VARS',function(v){ return ":root{--bg:#0b0d12;--fg:#e6edf7;--muted:#8b95a7;--card:#141922;--border:#222b38;--accent:"+((v||"#4f8cff").trim())+";}"; }],
['🎨','CSS FOCUS RING',function(v){ return "outline:2px solid currentColor;outline-offset:2px;"; }],
['🎨','SR-ONLY CSS',function(v){ return ".sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}"; }],
['🎨','PRINT CSS',function(v){ return "@media print{body{background:#fff;color:#000}a[href]::after{content:' (' attr(href) ')'}}"; }],
['🎨','RESET MARGINS',function(v){ return "body,h1,h2,h3,h4,p,figure,blockquote,dl,dd{margin:0}"; }],
['🎨','CSS VAR SET (k|v)',function(v){ var p=v.split("|");return "--"+(p[0]||"color").replace(/[^a-z0-9-]/gi,"-").toLowerCase()+": "+(p[1]||"#000")+";"; }],
['🎨','FLEX GAP (n)',function(v){ return "display:flex;gap:"+(parseInt(v,10)||12)+"px;"; }],
['🎨','GRID TEMPLATE (n)',function(v){ var n=Math.max(1,Math.min(12,parseInt(v,10)||3));return "grid-template-columns: repeat(auto-fit, minmax("+Math.round(100/n)+"%, 1fr));"; }],
['🎨','FONT STACK',function(v){ return "font-family: system-ui, -apple-system, 'Segoe UI', Roboto, "+(v||"sans-serif")+";"; }],
['🎨','EASING LIST',function(v){ return ["linear","ease","ease-in","ease-out","ease-in-out","cubic-bezier(.4,0,.2,1)","cubic-bezier(.34,1.56,.64,1)"].join("\\n"); }],
['🎨','CSS CALC WIDTH (n)',function(v){ return "width: calc(100% - "+(parseInt(v,10)||16)+"px);"; }],
['🎨','CSS CLAMP (a|b)',function(v){ var p=v.split("|").map(Number),a=p[0]||16,b=p[1]||32;return "clamp("+a+"px, "+((a+b)/2).toFixed(1)+"px, "+b+"px)"; }],
['🎨','DARK MEDIA',function(v){ return "@media (prefers-color-scheme: dark){:root{"+((v||"--bg:#0b0d12;--fg:#e6edf7").trim())+"}}"; }],
['🎨','REDUCED MOTION',function(v){ return "@media (prefers-reduced-motion: reduce){*{animation-duration:.01ms !important;transition-duration:.01ms !important}}"; }],
['📃','MARKDOWN TABLE (csv)',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",");});if(!r.length)return "";var h=r[0];return "| "+h.join(" | ")+" |"+String.fromCharCode(10)+"| "+h.map(function(){return "---";}).join(" | ")+" |"+String.fromCharCode(10)+r.slice(1).map(function(x){return "| "+x.join(" | ")+" |";}).join(String.fromCharCode(10)); }],
['📃','MD CHECKLIST',function(v){ return v.split("\\n").filter(Boolean).map(function(l){return "- [ ] "+l.replace(/^\\s*-?\\s*\\[.?\\]\\s*/,"");}).join("\\n"); }],
['📃','HTML UL LIST',function(v){ return "<ul>"+v.split("\\n").filter(Boolean).map(function(l){return "<li>"+l+"</li>";}).join("")+"</ul>"; }],
['📃','HTML SELECT (a,b)',function(v){ return "<select>"+v.split(",").map(function(x){return '<option value="'+x.trim()+'">'+x.trim()+"</option>";}).join("")+"</select>"; }],
['📃','HTML PROGRESS (pct)',function(v){ var n=Math.max(0,Math.min(100,parseFloat(v)||0));return '<progress max="100" value="'+n+'">'+n+"%</progress>"; }],
['📊','TABLE FROM 2 LISTS',function(v){ var p=v.split("|");if(p.length<2)return "need a,b|c,d";var a=p[0].split(","),b=p[1].split(","),wid=Math.max.apply(null,a.concat(b).map(function(x){return x.trim().length;}));return a.map(function(x,i){return (x.trim()).padEnd(wid," ")+" | "+(b[i]||"").trim();}).join("\\n"); }],
['📊','ARROW LINE (n)',function(v){ return "─".repeat(0)+"--- ".repeat(Math.max(1,Math.min(40,parseInt(v,10)||10))).trim()+" →"; }],
['📊','PROGRESS BLOCKS (pct)',function(v){ var p=Math.max(0,Math.min(100,parseFloat(v)||0)),n=Math.round(p/10);return "█".repeat(n)+"░".repeat(10-n)+" "+p.toFixed(0)+"%"; }],
['📊','BATTERY BAR (pct)',function(v){ var p=Math.max(0,Math.min(100,parseFloat(v)||0)),n=Math.round(p/10);return "["+"▮".repeat(n)+"▯".repeat(10-n)+"] "+p.toFixed(0)+"%"; }],
['📊','HEAT BAR (n|max)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,m=p[1]||100,r=Math.max(0,Math.min(1,a/m));return "🔥".repeat(Math.round(r*5))+"░".repeat(5-Math.round(r*5))+" "+Math.round(r*100)+"%"; }],
['📃','TODO COUNT',function(v){ var t=(v.match(/\\[ \\]/g)||[]).length,d=(v.match(/\\[x\\]/gi)||[]).length;return t+" open · "+d+" done"; }],
['📃','EMOJI BULLETS',function(v){ return v.split("\\n").filter(Boolean).map(function(l){return "✨ "+l;}).join("\\n"); }],
['📃','DIFF LINES (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";var a=p[0].split("\\n"),b=p[1].split("\\n"),o=[];for(var i=0;i<Math.max(a.length,b.length);i++){if((a[i]||"")!==(b[i]||"")){o.push("- "+(a[i]||""));o.push("+ "+(b[i]||""));}}return o.length?o.join("\\n"):"identical"; }],
['📃','LINE MATCH % (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";var a=p[0].split("\\n"),b=p[1].split("\\n"),s=0;for(var i=0;i<Math.max(a.length,b.length);i++)if((a[i]||"")===(b[i]||""))s++;var m=Math.max(a.length,b.length);return m?(s/m*100).toFixed(1)+"%":"100%"; }],
['📃','TASK BOXES (n)',function(v){ var n=Math.min(20,Math.max(1,parseInt(v,10)||3)),o=[];for(var i=0;i<n;i++)o.push("☐ item "+(i+1));return o.join("\\n"); }]
];
var QT14=[
['🔤','HTML ENTITY ENCODE',function(v){ return v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }],
['🗄️','JSON TO SQL INSERT',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a)||!a.length)return "need array of objects";var k=Object.keys(a[0]);return "INSERT INTO table ("+k.join(", ")+") VALUES"+String.fromCharCode(10)+a.map(function(o){return "("+k.map(function(x){var y=o[x];return typeof y==="number"?y:"'"+String(y==null?"":y).replace(/'/g,"''")+"'";}).join(", ")+")";}).join(","+String.fromCharCode(10))+";"}catch(e){return "invalid JSON"} }],
['🗄️','SQL COUNT (t)',function(v){ return "SELECT COUNT(*) AS total FROM "+((v||"users").trim())+";"; }],
['🗄️','SQL LIKE (col|val)',function(v){ var p=v.split("|");return "WHERE "+(p[0]||"name").trim()+" LIKE '%"+((p[1]||"").replace(/'/g,"''"))+"%'"; }],
['🔐','JWT EXPIRY (ts|min)',function(v){ var p=v.split("|"),t=parseInt(p[0],10)||Math.floor(Date.now()/1000),m=parseInt(p[1],10)||60;return "exp "+(t+m)+" · "+new Date((t+m)*1000).toISOString(); }],
['😀','RANDOM EMOJI',function(v){ var a=["😀","🔥","🚀","✨","🎯","💎","⚡","🌈","🍕","🐱","🦊","🎮","📦","🧠","💡","🛠","🌙","☕","🍀","🎉"];return a[Math.floor(Math.random()*a.length)]; }],
['🎨','RANDOM HSL',function(v){ return "hsl("+Math.floor(Math.random()*360)+", "+Math.floor(40+Math.random()*50)+"%, "+Math.floor(30+Math.random()*40)+"%)"; }],
['🎨','RANDOM PASTEL',function(v){ return "hsl("+Math.floor(Math.random()*360)+", 70%, 82%)"; }],
['📅','RANDOM DATE',function(v){ var a=new Date(2020,0,1).getTime(),b=new Date(2030,0,1).getTime();return new Date(a+Math.random()*(b-a)).toISOString().slice(0,10); }],
['👤','RANDOM USERNAME',function(v){ var a=["dark","fast","tiny","neon","lazy","sharp","quiet","bold","zen","pixel"],b=["fox","wolf","crab","owl","byte","node","ray","gem","bug","cat"];return a[Math.floor(Math.random()*a.length)]+"_"+b[Math.floor(Math.random()*b.length)]+Math.floor(Math.random()*99); }],
['📃','RANDOM SENTENCE',function(v){ var a=["The quick brown fox jumps over the lazy dog.","Ship small, ship often.","Every bug is a story.","Design is how it works.","Latency is a feature.","Keep it simple and fast.","Measure twice, deploy once."];return a[Math.floor(Math.random()*a.length)]; }],
['🌐','RANDOM IP',function(v){ return [Math.floor(Math.random()*223)+1,Math.floor(Math.random()*256),Math.floor(Math.random()*256),Math.floor(Math.random()*254)+1].join("."); }],
['🌐','RANDOM PORT',function(v){ return Math.floor(1024+Math.random()*64000); }],
['🎲','D20 ROLL',function(v){ var n=Math.floor(Math.random()*20)+1;return "🎲 d20 → "+n+(n===20?" CRIT!":n===1?" (fumble)":""); }],
['🎲','10 COIN FLIPS',function(v){ var o=[];for(var i=0;i<10;i++)o.push(Math.random()<0.5?"H":"T");return o.join(" ")+" ("+o.filter(function(x){return x==="H";}).length+" heads)"; }],
['🎲','LOTTO NUMBERS (n)',function(v){ var n=Math.min(10,Math.max(1,parseInt(v,10)||6)),s={},o=[];while(o.length<n){var k=Math.floor(Math.random()*49)+1;if(!s[k]){s[k]=1;o.push(k);}}return o.sort(function(a,b){return a-b;}).join(" · "); }],
['🎲','BINGO CARD',function(v){ var s={},o=[];while(o.length<25){var k=Math.floor(Math.random()*75)+1;if(!s[k]){s[k]=1;o.push(k);}}var r=[];for(var i=0;i<5;i++)r.push(o.slice(i*5,i*5+5).map(function(x){return (" "+x).slice(-2);}).join(" | "));return r.join("\\n"); }],
['🎲','CARD DECK',function(v){ var s=["♠","♥","♦","♣"],r=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],o=[];s.forEach(function(x){r.forEach(function(y){o.push(x+y);});});return o.join(" "); }],
['🎲','ROCK PAPER SCISSORS',function(v){ var a=["rock","paper","scissors"],m=a[Math.floor(Math.random()*3)],c=a[Math.floor(Math.random()*3)];var w=m===c?"tie":((m==="rock"&&c==="scissors")||(m==="paper"&&c==="rock")||(m==="scissors"&&c==="paper"))?"you win":"bot wins";return "you: "+m+" · bot: "+c+" → "+w; }],
['🎲','TIC TAC TOE',function(v){ return "   |   |   "+String.fromCharCode(10)+"---+---+---"+String.fromCharCode(10)+"   |   |   "+String.fromCharCode(10)+"---+---+---"+String.fromCharCode(10)+"   |   |   "; }],
['📊','SNAKE LINE (n)',function(v){ var n=Math.max(1,Math.min(60,parseInt(v,10)||20)),o="";for(var i=0;i<n;i++)o+=(i%2?"╲":"╱");return o; }],
['📊','BANNER (text)',function(v){ var t=(v||"PAIN").toUpperCase(),w=t.length+4;return "╔"+"═".repeat(w)+"╗"+String.fromCharCode(10)+"║  "+t+"  ║"+String.fromCharCode(10)+"╚"+"═".repeat(w)+"╝"; }],
['📊','BOX WITH TITLE (t|body)',function(v){ var i=v.indexOf("|"),t=(i<0?v:v.slice(0,i)).trim(),b=i<0?"":v.slice(i+1);var w=Math.max(t.length,20)+2,l=[],k;l.push("┌"+"─".repeat(w)+"┐");l.push("│ "+t.padEnd(w-1," ")+"│");l.push("├"+"─".repeat(w)+"┤");b.split("\\n").forEach(function(x){l.push("│ "+x.padEnd(w-1," ").slice(0,w-1)+"│");});l.push("└"+"─".repeat(w)+"┘");return l.join("\\n"); }],
['📊','SIDEBAR BOX (text)',function(v){ var l=v.split("\\n"),w=Math.max.apply(null,l.map(function(x){return x.length;}))+2,o=["┃"+" ".repeat(w)+"┃"];l.forEach(function(x){o.push("┃ "+x.padEnd(w-1," ")+"┃");});o.push("┃"+" ".repeat(w)+"┃");return o.join("\\n"); }],
['📊','CALLOUT (type|text)',function(v){ var p=v.split("|"),t=(p[0]||"note").toLowerCase(),m=p.slice(1).join("|"),e=t==="warn"?"⚠️":t==="tip"?"💡":t==="danger"?"🚫":"📌";return e+" "+(t.toUpperCase())+": "+m; }],
['📊','ASCII TABLE (csv)',function(v){ var r=v.trim().split("\\n").map(function(l){return l.split(",").map(function(x){return x.trim();});});if(!r.length)return "";var n=r[0].length,w=[];for(var i=0;i<n;i++)w.push(Math.max.apply(null,r.map(function(x){return (x[i]||"").length;})));function line(){return "+"+w.map(function(x){return "-".repeat(x+2);}).join("+")+"+";}function row(x){return "| "+w.map(function(a,i){return (x[i]||"").padEnd(a," ");}).join(" | ")+" |";}return [line(),row(r[0]),line()].concat(r.slice(1).map(row)).concat([line()]).join("\\n"); }],
['📊','PIE ASCII (a|b|c)',function(v){ var a=v.split("|").map(Number).filter(function(x){return x>=0;}),t=a.reduce(function(x,y){return x+y;},0);if(!t)return "need numbers";var syms="█▓▒░";return a.map(function(n,i){var p=n/t*100;return syms.charAt(i%4)+" "+p.toFixed(1)+"% ("+n+")";}).join("\\n"); }],
['🌳','TREE FROM PATHS',function(v){ var l=v.split("\\n").map(function(x){return x.trim();}).filter(Boolean);return l.map(function(p){var d=p.split("/").length-1;return "  ".repeat(Math.max(0,d))+"├─ "+p.split("/").pop();}).join("\\n"); }],
['🌳','TREE INDENT (n)',function(v){ return "  ".repeat(Math.max(0,parseInt(v,10)||1))+"└─ "; }],
['📁','PATH DEPTH',function(v){ return v.replace(/\\/+$/,"").split("/").length+" levels"; }],
['📁','PATH PARENT',function(v){ var p=v.replace(/\\/+$/,"").split("/");p.pop();return p.join("/")||"/"; }],
['📁','PATH STEM',function(v){ var p=v.split("/").pop()||"";var i=p.lastIndexOf(".");return i>0?p.slice(0,i):p; }],
['📁','WINDOWS PATH',function(v){ return v.replace(/\\//g,"\\\\"); }],
['📁','POSIX PATH',function(v){ return v.replace(/\\\\/g,"/"); }],
['📁','STRIP EXTENSION',function(v){ var p=v.trim(),i=p.lastIndexOf(".");return i>0?p.slice(0,i):p; }],
['📁','DIR JOIN (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";return p[0].replace(/[\\/\\\\]+$/,"")+"/"+p[1].replace(/^[\\/\\\\]+/,""); }],
['🎨','GRADIENT ANGLE (deg|a|b)',function(v){ var p=v.split("|");return "background: linear-gradient("+(parseInt(p[0],10)||135)+"deg, "+(p[1]||"#111")+", "+(p[2]||"#333")+");"; }],
['🎨','TRANSFORM CSS (n)',function(v){ var n=parseFloat(v)||0;return "transform: translateY("+n+"px) rotate("+n+"deg) scale(1);"; }],
['🎨','ANIMATION CSS (name|ms)',function(v){ var p=v.split("|");return "animation: "+(p[0]||"fade")+" "+(parseInt(p[1],10)||300)+"ms ease forwards;"; }],
['🎨','CURSOR CSS',function(v){ return "cursor: "+(v||"pointer")+";"; }],
['🎨','SCROLLBAR CSS',function(v){ return "::-webkit-scrollbar{width:10px}::-webkit-scrollbar-thumb{background:#888;border-radius:10px}"; }],
['🎨','PLACEHOLDER CSS (color)',function(v){ return "::placeholder{color:"+(v||"#8b95a7")+";opacity:1}"; }],
['🎨','TEXT ELLIPSIS CSS (n)',function(v){ var n=parseInt(v,10)||2;return n>1?"display:-webkit-box;-webkit-line-clamp:"+n+";-webkit-box-orient:vertical;overflow:hidden;":"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"; }],
['🎨','LINE HEIGHT CSS (n)',function(v){ return "line-height: "+(parseFloat(v)||1.5)+";"; }],
['🎨','BORDER CSS (w|color)',function(v){ var p=v.split("|");return "border: "+(parseInt(p[0],10)||1)+"px solid "+(p[1]||"#e5e7eb")+";"; }],
['🎨','OPACITY CSS (n)',function(v){ return "opacity: "+Math.max(0,Math.min(1,parseFloat(v)||1))+";"; }],
['🎨','Z-INDEX CSS (n)',function(v){ return "z-index: "+(parseInt(v,10)||10)+";"; }],
['🎨','AVATAR CSS (n)',function(v){ var n=parseInt(v,10)||40;return "width:"+n+"px;height:"+n+"px;border-radius:50%;object-fit:cover;border:2px solid var(--border);"; }],
['🎨','BADGE CSS (text)',function(v){ return ".badge{padding:2px 8px;border-radius:999px;background:"+((v||"#4f8cff").trim())+";color:#fff;font-size:12px;font-weight:600}"; }],
['🎨','TAG CSS (text)',function(v){ return ".tag{display:inline-block;padding:2px 8px;border-radius:6px;border:1px solid currentColor;font-size:12px}/* "+(v||"tag")+" */"; }],
['🔢','BINARY FILL (n|w)',function(v){ var p=v.split("|"),n=(parseInt(p[0],10)||0).toString(2),w=parseInt(p[1],10)||8;return n.padStart(w,"0"); }],
['🔢','OCT PAD (n|w)',function(v){ var p=v.split("|"),n=(parseInt(p[0],10)||0).toString(8),w=parseInt(p[1],10)||4;return n.padStart(w,"0"); }],
['🔢','DEC PAD (n|w)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||0,w=parseInt(p[1],10)||4;return String(n).padStart(w,"0"); }],
['🔢','BIN SUM LIST',function(v){ return v.split(/[,\\s]+/).filter(Boolean).reduce(function(a,b){return a+(parseInt(b,2)||0);},0); }],
['📊','COUNT BYTES UTF8',function(v){ return new TextEncoder().encode(v).length+" bytes"; }],
['🗄️','SQL INSERT MANY (t|n)',function(v){ var p=v.split("|"),t=(p[0]||"users").trim(),n=Math.max(1,parseInt(p[1],10)||2),o=[];for(var i=0;i<n;i++)o.push("(?, ?)");return "INSERT INTO "+t+" (a, b) VALUES "+o.join(", ")+";"; }],
['🗄️','SQL UPSERT (t)',function(v){ return "INSERT INTO "+((v||"users").trim())+" (id, name) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name;"; }],
['🗄️','SQL SELECT LIMIT (t|n)',function(v){ var p=v.split("|");return "SELECT * FROM "+((p[0]||"users").trim())+" LIMIT "+(parseInt(p[1],10)||10)+";"; }],
['🎨','RANDOM HEX PAIR',function(v){ function h(){return Math.floor(Math.random()*256).toString(16).padStart(2,"0");}return "#"+h()+h()+h()+" / #"+h()+h()+h(); }],
['👤','RANDOM FULL NAME',function(v){ var f=["Aria","Kai","Nova","Ravi","Mira","Zane","Luna","Omar","Iris","Leo"],m=["J.","K.","S.","R."],l=["Stone","Vale","Reed","Frost","Hart","Lane","Khan","Roy","Bose","Das"];return f[Math.floor(Math.random()*f.length)]+" "+m[Math.floor(Math.random()*m.length)]+" "+l[Math.floor(Math.random()*l.length)]; }],
['🎨','DROP SHADOW (n)',function(v){ var n=parseInt(v,10)||8;return "filter: drop-shadow(0 "+n+"px "+(n*2)+"px rgba(0,0,0,.35));"; }],
['🎨','ROUNDED (n)',function(v){ return "border-radius:"+(parseInt(v,10)||12)+"px;overflow:hidden;"; }]
];
var QT15=[
['🖼','SVG SVGCHECK',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'; }],
['🖼','SVG SVGCLOSE',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>'; }],
['🖼','SVG SVGMENU',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>'; }],
['🖼','SVG SVGSEARCH',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'; }],
['🖼','SVG SVGHEART',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 000-7.8z"/></svg>'; }],
['🖼','SVG SVGPLAY',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l14 9-14 9V3z"/></svg>'; }],
['🖼','SVG SVGDL',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>'; }],
['🖼','SVG SVGMAIL',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>'; }],
['🖼','SVG SVGUSER',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>'; }],
['🖼','SVG SVGGEAR',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>'; }],
['🖼','SVG SVGTRASH',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>'; }],
['🖼','SVG SVGPLUS',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'; }],
['🖼','SVG SVGMINUS',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>'; }],
['🖼','SVG SVGCHEV',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>'; }],
['🖼','SVG SVGHOME',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>'; }],
['🖼','SVG SVGBELL',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>'; }],
['🖼','SVG SVGCLOCK',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>'; }],
['🖼','SVG SVGLOCK',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'; }],
['🖼','SVG SVGCOPY',function(v){ return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>'; }],
['🎨','CSS COLUMNS (n)',function(v){ return "column-count:"+(parseInt(v,10)||2)+";column-gap:24px;"; }],
['🎨','STICKY TOP (n)',function(v){ return "position:sticky;top:"+(parseInt(v,10)||0)+"px;z-index:10;"; }],
['🎨','BLUR FILTER (n)',function(v){ return "filter: blur("+(parseFloat(v)||4)+"px);"; }],
['🎨','CSS MASK FADE',function(v){ return "mask-image:linear-gradient(to bottom, #000 60%, transparent 100%);-webkit-mask-image:linear-gradient(to bottom, #000 60%, transparent 100%);"; }],
['🎨','CLIP CIRCLE (pct)',function(v){ return "clip-path: circle("+(parseFloat(v)||50)+"% at 50% 50%);"; }],
['🎨','GRADIENT TEXT',function(v){ var p=v.split("|");return "background:linear-gradient(90deg,"+(p[0]||"#4f8cff")+","+(p[1]||"#a855f7")+");-webkit-background-clip:text;background-clip:text;color:transparent;"; }],
['🎨','MASONRY CSS',function(v){ return "columns:3;column-gap:16px;break-inside:avoid;"; }],
['🎨','SCROLL SNAP',function(v){ return "display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:16px;>*{scroll-snap-align:start;flex:0 0 auto}"; }],
['🎨','ASPECT RATIO BOX (w|h)',function(v){ var p=v.split("|").map(Number),w=p[0]||16,h=p[1]||9;return "aspect-ratio: "+w+"/"+h+";width:100%;"; }],
['🎨','VISUALLY HIDDEN TEXT',function(v){ return "position:absolute;clip:rect(1px,1px,1px,1px);clip-path:inset(50%);width:1px;height:1px;overflow:hidden;"; }],
['🗄️','JSON SORT KEYS',function(v){ try{var o=JSON.parse(v),r={};Object.keys(o).sort().forEach(function(k){r[k]=o[k];});return JSON.stringify(r,null,2)}catch(e){return "invalid JSON"} }],
['🗄️','JSON STRIP NULLS',function(v){ try{var o=JSON.parse(v),r={};Object.keys(o).forEach(function(k){if(o[k]!==null&&o[k]!=="")r[k]=o[k];});return JSON.stringify(r,null,2)}catch(e){return "invalid JSON"} }],
['🗄️','JSON DEFAULTS (json|k:v)',function(v){ var i=v.indexOf("|");if(i<0)return "need json|k:v";try{var o=JSON.parse(v.slice(0,i)),d=v.slice(i+1).split(",").map(function(x){var q=x.split(":");return [q[0].trim(),q.slice(1).join(":").trim()];});d.forEach(function(q){if(o[q[0]]===undefined)o[q[0]]=q[1];});return JSON.stringify(o,null,2)}catch(e){return "invalid JSON"} }],
['🗄️','JSON COUNT KEYS',function(v){ try{var o=JSON.parse(v);return Array.isArray(o)?o.length+" items":Object.keys(o).length+" keys"}catch(e){return "invalid JSON"} }],
['🗄️','JSON ARRAY FLAT',function(v){ try{var a=JSON.parse(v);return Array.isArray(a)?JSON.stringify(a.flat(Infinity),null,2):"not an array"}catch(e){return "invalid JSON"} }],
['🗄️','JSON ARRAY DIFF (a|b)',function(v){ var i=v.indexOf("|");if(i<0)return "need a|b";try{var a=JSON.parse(v.slice(0,i)),b=JSON.parse(v.slice(i+1));return JSON.stringify(a.filter(function(x){return b.indexOf(x)<0;}))}catch(e){return "invalid arrays"} }],
['🗄️','JSON ARRAY INTERSECT (a|b)',function(v){ var i=v.indexOf("|");if(i<0)return "need a|b";try{var a=JSON.parse(v.slice(0,i)),b=JSON.parse(v.slice(i+1));return JSON.stringify(a.filter(function(x){return b.indexOf(x)>=0;}))}catch(e){return "invalid arrays"} }],
['🗄️','JSON ARRAY UNION (a|b)',function(v){ var i=v.indexOf("|");if(i<0)return "need a|b";try{var a=JSON.parse(v.slice(0,i)),b=JSON.parse(v.slice(i+1));return JSON.stringify(a.concat(b).filter(function(x,k,arr){return arr.indexOf(x)===k;}))}catch(e){return "invalid arrays"} }],
['🔗','PRELOAD LINK (href|as)',function(v){ var p=v.split("|");return '<link rel="preload" href="'+(p[0]||"")+'" as="'+(p[1]||"style")+'">'; }],
['🔗','DNS PREFETCH',function(v){ return '<link rel="dns-prefetch" href=' + String.fromCharCode(34) + '//'+v.replace(/^https?:\\/\\//,"")+'">'; }],
['📱','MANIFEST JSON (name)',function(v){ var n=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return JSON.stringify({name:n,short_name:n.split(" ")[0],start_url:"/",display:"standalone",background_color:"#0b0d12",theme_color:"#4f8cff",icons:[{src:"/app-icon.png",sizes:"192x192",type:"image/png"}]},null,2); }],
['📱','FAVICON LINK (url)',function(v){ return '<link rel="icon" type="image/png" href="'+(v||"/app-icon.png").trim()+'">'; }],
['📱','APPLE TOUCH ICON',function(v){ return '<link rel="apple-touch-icon" href="'+(v||"/app-icon.png").trim()+'">'; }],
['📱','THEME COLOR',function(v){ return '<meta name="theme-color" content="'+(v||"#0b0d12").trim()+'">'; }],
['📱','VIEWPORT META',function(v){ return '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'; }],
['📱','CHARSET META',function(v){ return '<meta charset="utf-8">'; }],
['📱','OG IMAGE (url)',function(v){ return '<meta property="og:image" content="'+(v||"https://example.com/og.png").trim()+'">'; }],
['📱','TWITTER SITE (handle)',function(v){ return '<meta name="twitter:site" content="@'+v.replace(/^@/,"").trim()+'">'; }],
['🔢','NTH ROOT (n|degree)',function(v){ var p=v.split("|").map(Number),n=p[0]||0,d=p[1]||2;return Math.pow(n,1/d).toFixed(6); }],
['🔢','POWER (a|b)',function(v){ var p=v.split("|").map(Number);return Math.pow(p[0]||0,p[1]||0); }],
['🔢','LOG BASE (n|base)',function(v){ var p=v.split("|").map(Number),n=p[0]||0,b=p[1]||10;return n>0&&b>0?Math.log(n)/Math.log(b):"bad input"; }],
['📊','VARIANCE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(a.length<2)return "need 2+ numbers";var m=a.reduce(function(x,y){return x+y;},0)/a.length;return (a.reduce(function(x,y){return x+(y-m)*(y-m);},0)/a.length).toFixed(4); }],
['📊','MODE',function(v){ var a=v.split(/[,\\s]+/).filter(Boolean),c={};a.forEach(function(x){c[x]=(c[x]||0)+1;});var mx=Math.max.apply(null,Object.keys(c).map(function(k){return c[k];}));return Object.keys(c).filter(function(k){return c[k]===mx;}).join(", ")+" (×"+mx+")"; }],
['📊','RANGE',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return 0;return (Math.max.apply(null,a)-Math.min.apply(null,a)); }],
['📊','QUARTILES',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}).sort(function(x,y){return x-y;});if(a.length<4)return "need 4+ numbers";function q(p){var i=(a.length-1)*p,lo=Math.floor(i),hi=Math.ceil(i);return a[lo]+(a[hi]-a[lo])*(i-lo);}return "Q1 "+q(.25).toFixed(2)+" · Q2 "+q(.5).toFixed(2)+" · Q3 "+q(.75).toFixed(2); }],
['📊','Z-SCORE (v|list)',function(v){ var p=v.split("|"),x=parseFloat(p[0]),a=(p[1]||"").split(/[,\\s]+/).map(Number).filter(function(n){return !isNaN(n);});if(isNaN(x)||a.length<2)return "need v|list";var m=a.reduce(function(q,w){return q+w;},0)/a.length,sd=Math.sqrt(a.reduce(function(q,w){return q+(w-m)*(w-m);},0)/a.length);return sd?((x-m)/sd).toFixed(4):"sd=0"; }],
['🔤','SPLIT CAMEL CASE',function(v){ return v.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2").trim(); }],
['🔤','SPLIT KEBAB',function(v){ return v.split(/[-_]+/).filter(Boolean).join(" "); }],
['🔤','SCRAMBLE WORDS',function(v){ return v.replace(/[a-z]{4,}/gi,function(w){var m=w.split("");for(var i=m.length-2;i>0;i--){var j=1+Math.floor(Math.random()*i),t=m[i];m[i]=m[j];m[j]=t;}return m.join("");}); }],
['🔤','INVERT WORD ORDER',function(v){ return v.split("\\n").map(function(l){return l.split(/\\s+/).reverse().join(" ");}).join("\\n"); }],
['🗄️','JSON TO PAIRS',function(v){ try{var o=JSON.parse(v);return Object.keys(o).map(function(k){return k+" :: "+(typeof o[k]==="object"?JSON.stringify(o[k]):o[k]);}).join("\\n")}catch(e){return "invalid JSON"} }],
['🔢','PERMUTATION COUNT (n|r)',function(v){ var p=v.split("|").map(Number),n=p[0]||0,r=p[1]||0;if(r>n||r<0)return 0;var x=1;for(var i=0;i<r;i++)x*=(n-i);return x; }],
['🔢','LCM PAIR (a,b)',function(v){ var p=v.split(/[|,]/).map(Number),a=Math.abs(p[0]||0),b=Math.abs(p[1]||0);function g(x,y){return y?g(y,x%y):x;}return a&&b?(a*b)/g(a,b):0; }],
['🕵️','MASK INNER (t)',function(v){ var n=v.length;if(n<5)return "*".repeat(n);return v.slice(0,2)+"*".repeat(Math.min(12,n-4))+v.slice(-2); }]
];
var QT16=[
['🗄️','SQL DISTINCT (t|c)',function(v){ var p=v.split("|");return "SELECT DISTINCT "+((p[1]||"*").trim())+" FROM "+((p[0]||"users").trim())+";"; }],
['🗄️','SQL DROP TABLE (t)',function(v){ return "DROP TABLE IF EXISTS "+((v||"tmp").trim())+";"; }],
['🗄️','SQL ALTER ADD (t|c)',function(v){ var p=v.split("|");return "ALTER TABLE "+((p[0]||"users").trim())+" ADD COLUMN "+((p[1]||"nick").trim())+" TEXT;"; }],
['🗄️','SQL CREATE INDEX (t|c)',function(v){ var p=v.split("|"),t=(p[0]||"users").trim(),c=(p[1]||"email").trim();return "CREATE INDEX IF NOT EXISTS idx_"+t+"_"+c+" ON "+t+"("+c+");"; }],
['🗄️','SQL GROUP BY (t|c)',function(v){ var p=v.split("|");return "SELECT "+((p[1]||"status").trim())+", COUNT(*) AS n FROM "+((p[0]||"users").trim())+" GROUP BY "+((p[1]||"status").trim())+";"; }],
['🗄️','SQL LIMIT OFFSET (n|o)',function(v){ var p=v.split("|");return "LIMIT "+(parseInt(p[0],10)||10)+" OFFSET "+(parseInt(p[1],10)||0); }],
['🗄️','SQL CREATE VIEW (v)',function(v){ return "CREATE VIEW v_"+((v||"report").trim().replace(/\\W/g,"_"))+" AS SELECT * FROM table;" ; }],
['🌐','CACHE CONTROL (sec)',function(v){ return "Cache-Control: public, max-age="+(parseInt(v,10)||3600); }],
['🌐','CORS HEADER (origin)',function(v){ return "Access-Control-Allow-Origin: "+(v||"*")+String.fromCharCode(10)+"Access-Control-Allow-Methods: GET, POST, OPTIONS"+String.fromCharCode(10)+"Access-Control-Allow-Headers: Content-Type, Authorization"; }],
['🌐','SECURITY HEADERS',function(v){ return ["Strict-Transport-Security: max-age=31536000; includeSubDomains","X-Content-Type-Options: nosniff","X-Frame-Options: DENY","Referrer-Policy: strict-origin-when-cross-origin","Permissions-Policy: geolocation=(), microphone=()"].join(String.fromCharCode(10)); }],
['🌐','CSP HEADER',function(v){ return "Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https:"+String.fromCharCode(10); }],
['🌐','REDIRECT RULE (from|to)',function(v){ var p=v.split("|");return "if (path === \\""+(p[0]||"/old")+"\\") return Response.redirect(\\""+(p[1]||"/new")+"\\", 301);"; }],
['🌐','.ENV TO JSON',function(v){ var o={},l=v.split("\\n");for(var i=0;i<l.length;i++){var t=l[i].trim();if(!t||t.charAt(0)==="#")continue;var k=t.indexOf("=");if(k>0)o[t.slice(0,k).trim()]=t.slice(k+1).trim().replace(/^["']|["']$/g,"");}return JSON.stringify(o,null,2); }],
['📃','WRAP WIDTH (n)',function(v){ var i=v.indexOf("|"),w=Math.max(10,parseInt(i>0?v.slice(0,i):v,10)||60),t=i>0?v.slice(i+1):v;return t.replace(/\\s+/g," ").trim().split(" ").reduce(function(a,wd){if(!a.length)return [wd];var l=a[a.length-1];if((l+" "+wd).length<=w)a[a.length-1]=l+" "+wd;else a.push(wd);return a;},[]).join(String.fromCharCode(10)); }],
['📃','INDENT LINES (n)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||2,t=p.slice(1).join("|")||v;return t.split("\\n").map(function(l){return " ".repeat(n)+l;}).join("\\n"); }],
['📃','COMMENT BLOCK (text)',function(v){ return "/*"+String.fromCharCode(10)+" * "+v.split("\\n").join(String.fromCharCode(10)+" * ")+String.fromCharCode(10)+" */"; }],
['📃','STRIP COMMENTS',function(v){ return v.replace(/\\/\\*[\\s\\S]*?\\*\\//g,"").replace(/^\\s*\\/\\/.*$/gm,"").replace(/\\s+$/,""); }],
['📃','UNCOMMENT LINES',function(v){ return v.split("\\n").map(function(l){return l.replace(/^\\s*\\/\\/\\s?/,"").replace(/^\\s*#\\s?/,"");}).join("\\n"); }],
['📃','NUMBER LINES (start)',function(v){ var s=parseInt(v,10)||1;return v.split("\\n").map(function(l,i){return (s+i)+". "+l;}).join("\\n"); }],
['📃','ALIGN RIGHT (w)',function(v){ var w=Math.max(4,parseInt(v,10)||20);return v.split("\\n").map(function(l){return l.padStart(w," ");}).join("\\n"); }],
['🔤','EXTRACT PHONES',function(v){ var m=v.match(/\\+?\\d[\\d\\s-]{7,}\\d/g);return m?m.map(function(x){return x.trim();}).join("\\n"):"none"; }],
['🔤','EXTRACT HEX COLORS',function(v){ var m=v.match(/#[0-9a-fA-F]{3,8}\\b/g);return m?m.join(" "):"none"; }],
['🔤','EXTRACT CODE BLOCKS',function(v){ var m=v.match(/\\x60{3}[\\s\\S]*?\\x60{3}/g);return m?m.join(String.fromCharCode(10)+String.fromCharCode(10)):"none"; }],
['🔤','EXTRACT MARKDOWN LINKS',function(v){ var m=v.match(/\\[[^\\]]+\\]\\([^)]+\\)/g);return m?m.join("\\n"):"none"; }],
['🔤','EXTRACT JSON BLOCKS',function(v){ var m=v.match(/\\{[\\s\\S]*?\\}/g);return m?m.join(String.fromCharCode(10)+"---"+String.fromCharCode(10)):"none"; }],
['⏱️','COUNTDOWN TO (date)',function(v){ var t=new Date(v.trim()).getTime();if(isNaN(t))return "bad date";var d=t-Date.now();if(d<0)return "past by "+Math.abs(Math.round(d/86400000))+" days";return Math.floor(d/86400000)+"d "+Math.floor(d%86400000/3600000)+"h "+Math.floor(d%3600000/60000)+"m"; }],
['⏱️','WEEK NUMBER (date)',function(v){ var d=v?new Date(v.trim()):new Date();if(isNaN(d.getTime()))return "bad date";var s=new Date(Date.UTC(d.getFullYear(),0,1)),n=Math.ceil(((d-s)/86400000+s.getUTCDay()+1)/7);return "W"+n; }],
['⏱️','UNIX TO RELATIVE',function(v){ var t=parseInt(v,10);if(!t)return "bad ts";var d=Math.round((Date.now()/1000-t)/60),a=Math.abs(d);if(a<60)return a+"m ago";if(a<1440)return Math.round(a/60)+"h ago";return Math.round(a/1440)+"d ago"; }],
['💾','HUMAN TO BYTES (10MB)',function(v){ var m=v.trim().toUpperCase().match(/^([\\d.]+)\\s*(B|KB|MB|GB|TB)?$/);if(!m)return "bad size";var f={B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776}[m[2]||"B"];return Math.round(parseFloat(m[1])*f)+" bytes"; }],
['💾','DOWNLOAD TIME (mb|mbps)',function(v){ var p=v.split("|").map(Number),mb=p[0]||10,sp=p[1]||50;if(!sp)return 0;var s=mb*8/sp;return s<60?Math.round(s)+" s":Math.round(s/60)+" min"; }],
['💾','STORAGE COST (gb|price)',function(v){ var p=v.split("|").map(Number),gb=p[0]||10,pr=p[1]||0.02;return "$"+(gb*pr).toFixed(2)+" / month"; }],
['🔐','PASSWORD ENTROPY (pw)',function(v){ var n=v.length,set=0;if(/[a-z]/.test(v))set+=26;if(/[A-Z]/.test(v))set+=26;if(/[0-9]/.test(v))set+=10;if(/[^a-zA-Z0-9]/.test(v))set+=33;if(!set||!n)return "0 bits";var b=n*Math.log2(set);return b.toFixed(1)+" bits ("+(b<40?"weak":b<60?"ok":b<80?"strong":"very strong")+")"; }],
['🔐','BCRYPT COST TIME (n)',function(v){ var n=parseInt(v,10)||10;return "2^"+n+" rounds ≈ "+((Math.pow(2,n)*0.0001).toFixed(2))+" s"; }],
['🔐','RANDOM TOKEN (n)',function(v){ var n=Math.min(64,Math.max(8,parseInt(v,10)||24)),a="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789",o="";for(var i=0;i<n;i++)o+=a.charAt(Math.floor(Math.random()*a.length));return o; }],
['🔐','CEASAR DECODE (n)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||3,s=p.slice(1).join("|")||v;return s.replace(/[a-z]/gi,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b-n+26)%26+b);}); }],
['🔐','ROT13',function(v){ return v.replace(/[a-z]/gi,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b);}); }],
['🔐','XOR STRING (n)',function(v){ var p=v.split("|"),k=parseInt(p[0],10)||1,s=p.slice(1).join("|")||v,o="";for(var i=0;i<s.length;i++)o+=String.fromCharCode(s.charCodeAt(i)^k);return o; }],
['📊','SUM COLUMN (csv)',function(v){ var p=v.split("|"),c=parseInt(p[0],10)||0,rows=(p.slice(1).join("|")||v).trim().split("\\n"),t=0;rows.forEach(function(r){var x=parseFloat((r.split(",")[c]||"").trim());if(!isNaN(x))t+=x;});return t; }],
['📊','AVG LIST 3 DEC',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.length?(a.reduce(function(x,y){return x+y;},0)/a.length).toFixed(3):"0.000"; }],
['📊','SUM LIST 2 DEC',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.reduce(function(x,y){return x+y;},0).toFixed(2); }],
['📊','PRODUCT LIST',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});return a.reduce(function(x,y){return x*y;},1); }],
['📊','WEIGHTED AVG (v|w)',function(v){ var p=v.split("|");if(p.length<2)return "need values|weights";var a=p[0].split(",").map(Number),w=p[1].split(",").map(Number),t=0,s=0;for(var i=0;i<Math.min(a.length,w.length);i++){t+=a[i]*w[i];s+=w[i];}return s?(t/s).toFixed(3):"0"; }],
['📊','CORRELATION (x|y)',function(v){ var p=v.split("|");if(p.length<2)return "need x|y";var x=p[0].split(",").map(Number),y=p[1].split(",").map(Number),n=Math.min(x.length,y.length);if(n<2)return "need 2 points";function m(a){return a.reduce(function(q,w){return q+w;},0)/a.length;}var mx=m(x),my=m(y),a=0,b=0,c=0;for(var i=0;i<n;i++){a+=(x[i]-mx)*(y[i]-my);b+=(x[i]-mx)*(x[i]-mx);c+=(y[i]-my)*(y[i]-my);}return b&&c?(a/Math.sqrt(b*c)).toFixed(4):"undefined"; }],
['📊','NORMALIZE 0-1 (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "";var mn=Math.min.apply(null,a),mx=Math.max.apply(null,a),r=(mx-mn)||1;return a.map(function(n){return ((n-mn)/r).toFixed(3);}).join(", "); }],
['📊','SCALE TO 100 (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});var mx=Math.max.apply(null,a)||1;return a.map(function(n){return Math.round(n/mx*100);}).join(", "); }],
['📊','RUNNING TOTAL (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}),t=0;return a.map(function(n){t+=n;return t;}).join(", "); }],
['📊','MOVING AVG 3 (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}),o=[];for(var i=0;i<a.length;i++){var s=a.slice(Math.max(0,i-2),i+1);o.push((s.reduce(function(x,y){return x+y;},0)/s.length).toFixed(2));}return o.join(", "); }],
['📊','TOP N FREQ (n|words)',function(v){ var p=v.split("|"),n=parseInt(p[0],10)||5,t=(p.slice(1).join("|")||v).toLowerCase().match(/[a-z0-9']+/g)||[],c={};t.forEach(function(w){c[w]=(c[w]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,n).map(function(w){return w+" "+c[w];}).join("\\n"); }],
['🗄️','SQL LEFT JOIN (a|b|key)',function(v){ var p=v.split("|");return "SELECT a.*, b.* FROM "+((p[0]||"a").trim())+" a LEFT JOIN "+((p[1]||"b").trim())+" b ON a."+((p[2]||"id").trim())+" = b."+((p[2]||"id").trim())+";"; }],
['🌐','FETCH SNIPPET (url)',function(v){ return "const r = await fetch(\\""+((v||"https://example.com").trim())+"\\");"+String.fromCharCode(10)+"if (!r.ok) throw new Error(r.status);"+String.fromCharCode(10)+"console.log(await r.text());"; }],
['📃','LINES TO ARRAY',function(v){ return "["+v.split("\\n").filter(Boolean).map(function(l){return JSON.stringify(l);}).join(", ")+"]"; }],
['📃','DASH LINES',function(v){ return v.split("\\n").filter(Boolean).map(function(l){return "- "+l;}).join("\\n"); }],
['📃','COMPACT LINES',function(v){ return v.split("\\n").map(function(l){return l.trim();}).filter(Boolean).join("\\n"); }],
['⏱️','SECONDS TO CLOCK',function(v){ var s=Math.max(0,parseInt(v,10)||0),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;function p(n){return ("0"+n).slice(-2);}return (h?p(h)+":":"")+p(m)+":"+p(x); }],
['⏱️','DATE PROGRESS (date)',function(v){ var t=new Date(v.trim()).getTime();if(isNaN(t))return "bad date";var now=Date.now(),p=Math.max(0,Math.min(100,Math.round((now-t)/86400000)));return p+" days elapsed"; }],
['💾','MB TO GB (n)',function(v){ var n=parseFloat(v)||0;return (n/1024).toFixed(3)+" GB"; }],
['🔐','RANDOM OTP 6',function(v){ var o="";for(var i=0;i<6;i++)o+=Math.floor(Math.random()*10);return o; }],
['📊','BAR CHART ASCII (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";var mx=Math.max.apply(null,a);return a.map(function(n){return "█".repeat(Math.max(1,Math.round(n/mx*24)))+" "+n;}).join("\\n"); }],
['⚙️','TOKEN BUCKET (rate|burst)',function(v){ var p=v.split("|").map(Number),r=p[0]||10,b=p[1]||20;return "rate "+r+"/s · burst "+b+" · refill 1 every "+(1000/r).toFixed(0)+"ms"; }],
['⚙️','RETRY DELAY (n)',function(v){ var n=Math.min(10,Math.max(1,parseInt(v,10)||3)),o=[];for(var i=1;i<=n;i++)o.push(Math.min(30000,500*Math.pow(2,i))+"ms");return o.join(" → "); }],
['⚙️','BACKOFF LIST (n)',function(v){ var n=Math.min(8,Math.max(1,parseInt(v,10)||5)),t=1000,o=[];for(var i=0;i<n;i++){o.push(t+"ms");t*=2;}return o.join(", "); }],
['⚙️','JITTER (ms|pct)',function(v){ var p=v.split("|").map(Number),ms=p[0]||1000,pc=p[1]||20,j=Math.round(ms*pc/100);return ms+"ms ± "+j+"ms → "+(ms-j)+"–"+(ms+j)+"ms"; }],
['⚙️','P95 LATENCY (list)',function(v){ var a=v.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);}).sort(function(x,y){return x-y;});if(!a.length)return "need numbers";var i=Math.min(a.length-1,Math.ceil(a.length*0.95)-1);return "p95 = "+a[i]+"ms (n="+a.length+")"; }]
];
var QT17=[
['🎮','DISCORD CHANNEL LINK (id)',function(v){ return "https://discord.com/channels/@me/"+(v||"0").trim(); }],
['🎮','DISCORD MESSAGE LINK (g|c|m)',function(v){ var p=v.split("|");return "https://discord.com/channels/"+(p[0]||"0")+"/"+(p[1]||"0")+"/"+(p[2]||"0"); }],
['🎮','DISCORD ROLE COLOR (hex)',function(v){ var h=(v||"#5865F2").replace("#","");return parseInt(h,16)+" ("+h.toUpperCase()+")"; }],
['🎮','DISCORD AVATAR URL (u|hash)',function(v){ var p=v.split("|");return "https://cdn.discordapp.com/avatars/"+(p[0]||"0")+"/"+(p[1]||"hash")+".png?size=256"; }],
['🎮','DISCORD BANNER URL (u|hash)',function(v){ var p=v.split("|");return "https://cdn.discordapp.com/banners/"+(p[0]||"0")+"/"+(p[1]||"hash")+".png?size=1024"; }],
['🎮','DISCORD EMOJI URL (id)',function(v){ return "https://cdn.discordapp.com/emojis/"+(v||"0").trim()+".png"; }],
['🎮','DISCORD INVITE LINK (code)',function(v){ return "https://discord.gg/"+(v||"code").trim(); }],
['🎮','DISCORD TIME FULL (ts)',function(v){ var t=parseInt(v,10)||0;return "<t:"+t+":F> · <t:"+t+":R> · <t:"+t+":d> · <t:"+t+":t>"; }],
['🎮','PERMISSION CHECK (bits|perm)',function(v){ var p=v.split("|"),b=parseInt(p[0],10)||0,m={ADMINISTRATOR:8,SEND_MESSAGES:2048,MANAGE_GUILD:32,KICK_MEMBERS:2,BAN_MEMBERS:4,VIEW_CHANNEL:1024,CONNECT:1048576,SPEAK:2097152};var k=(p[1]||"").toUpperCase().trim();if(!m[k])return "unknown perm";return (b&m[k])?"YES":"NO"; }],
['🎮','DISCORD BUTTON ROW (n)',function(v){ var n=Math.min(5,Math.max(1,parseInt(v,10)||3)),o=[];for(var i=0;i<n;i++)o.push({type:2,style:1,label:"Button "+(i+1),custom_id:"btn_"+i});return JSON.stringify({type:1,components:o},null,2); }],
['🧑‍💻','JS ARROW FN (name)',function(v){ var n=(v||"fn").trim();return "const "+n+" = (x) => {"+String.fromCharCode(10)+"  return x;"+String.fromCharCode(10)+"};"; }],
['🧑‍💻','JS FILTER CHAIN (name)',function(v){ return "const "+(v||"out").trim()+" = items"+String.fromCharCode(10)+"  .map((x) => x)"+String.fromCharCode(10)+"  .filter(Boolean);"; }],
['🧑‍💻','JS ASYNC FN (name)',function(v){ var n=(v||"load").trim();return "async function "+n+"(url) {"+String.fromCharCode(10)+"  const r = await fetch(url);"+String.fromCharCode(10)+"  return r.json();"+String.fromCharCode(10)+"}"; }],
['🧑‍💻','PYTHON DEF (name)',function(v){ var n=(v||"main").trim();return "def "+n+"(x):"+String.fromCharCode(10)+"    return x"; }],
['🧑‍💻','PYTHON CLASS (name)',function(v){ var n=(v||"Thing").trim();return "class "+n+":"+String.fromCharCode(10)+"    def __init__(self):"+String.fromCharCode(10)+"        self.value = None"; }],
['🧑‍💻','PHP ECHO',function(v){ return "<?php echo htmlspecialchars("+JSON.stringify(v||"hello")+"); ?>"; }],
['🧑‍💻','GO FUNC (name)',function(v){ var n=(v||"Run").trim();return "func "+n+"(x int) int {"+String.fromCharCode(10)+"    return x"+String.fromCharCode(10)+"}"; }],
['🧑‍💻','RUST FN (name)',function(v){ var n=(v||"run").trim();return "fn "+n+"(x: i32) -> i32 {"+String.fromCharCode(10)+"    x"+String.fromCharCode(10)+"}"; }],
['🧑‍💻','BASH LOOP (n)',function(v){ return "for i in $(seq 1 "+(parseInt(v,10)||3)+"); do"+String.fromCharCode(10)+"  echo item $i"+String.fromCharCode(10)+"done"; }],
['🧑‍💻','DOCKERFILE (base)',function(v){ return "FROM "+(v||"node:20-alpine").trim()+String.fromCharCode(10)+"WORKDIR /app"+String.fromCharCode(10)+"COPY . ."+String.fromCharCode(10)+"RUN npm ci --omit=dev"+String.fromCharCode(10)+"CMD [\\"node\\", \\"server.js\\"]"; }],
['🧑‍💻','DOCKER COMPOSE (svc)',function(v){ var n=(v||"web").trim().replace(/\\W/g,"-");return "services:"+String.fromCharCode(10)+"  "+n+":"+String.fromCharCode(10)+"    image: "+n+":latest"+String.fromCharCode(10)+"    ports:"+String.fromCharCode(10)+"      - 3000:3000"+String.fromCharCode(10)+"    restart: unless-stopped"; }],
['🧑‍💻','K8S DEPLOY YAML (name)',function(v){ var n=(v||"app").trim().replace(/\\W/g,"-");return "apiVersion: apps/v1"+String.fromCharCode(10)+"kind: Deployment"+String.fromCharCode(10)+"metadata:"+String.fromCharCode(10)+"  name: "+n+String.fromCharCode(10)+"spec:"+String.fromCharCode(10)+"  replicas: 2"; }],
['📃','MD IMAGE (alt|url)',function(v){ var p=v.split("|");return "!["+(p[0]||"alt")+"]("+(p[1]||"https://example.com/a.png")+")"; }],
['📃','MD CODE BLOCK (lang)',function(v){ var l=(v||"js").trim(),f=String.fromCharCode(96);return f+f+f+l+String.fromCharCode(10)+"code here"+String.fromCharCode(10)+f+f+f; }],
['📃','MD QUOTE',function(v){ return v.split("\\n").map(function(l){return "> "+l;}).join("\\n"); }],
['📃','MD TASK DONE',function(v){ return v.split("\\n").filter(Boolean).map(function(l){return "- [x] "+l.replace(/^\\s*-\\s*(\\[[ x]\\]\\s*)?/,"");}).join("\\n"); }],
['📃','MD TABLE FROM JSON',function(v){ try{var a=JSON.parse(v);if(!Array.isArray(a)||!a.length)return "need array";var k=Object.keys(a[0]);return "| "+k.join(" | ")+" |"+String.fromCharCode(10)+"| "+k.map(function(){return "---";}).join(" | ")+" |"+String.fromCharCode(10)+a.map(function(o){return "| "+k.map(function(x){return o[x];}).join(" | ")+" |";}).join(String.fromCharCode(10));}catch(e){return "invalid JSON"} }],
['📃','TERMINAL BLOCK',function(v){ return String.fromCharCode(96)+String.fromCharCode(96)+String.fromCharCode(96)+"bash"+String.fromCharCode(10)+"$ "+v+String.fromCharCode(10)+String.fromCharCode(96)+String.fromCharCode(96)+String.fromCharCode(96); }],
['🔤','URL SAFE SLUG',function(v){ return v.toLowerCase().trim().replace(/[^a-z0-9\\s-]/g,"").replace(/\\s+/g,"-").replace(/-+/g,"-").replace(/-+\./g,".").replace(/^-|-$/g,""); }],
['🔤','TITLE DASH (text)',function(v){ return v.toLowerCase().split(/\\s+/).map(function(w){return w.charAt(0).toUpperCase()+w.slice(1);}).join(" - "); }],
['🔤','INITIALS DOTS',function(v){ return v.split(/\\s+/).filter(Boolean).map(function(w){return w.charAt(0).toUpperCase();}).join(". ")+"."; }],
['🔤','REMOVE EXTRA SPACES',function(v){ return v.replace(/[ \\t]+/g," ").replace(/ *\\n */g,"\\n").trim(); }],
['🔢','ROMAN NUMERAL (n)',function(v){ var n=parseInt(v,10);if(!(n>0&&n<4000))return "1-3999";var m=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],o="";for(var i=0;i<m.length;i++){while(n>=m[i][0]){o+=m[i][1];n-=m[i][0];}}return o; }],
['🔢','ORDINAL SUFFIX (n)',function(v){ var n=parseInt(v,10)||0,s=["th","st","nd","rd"],m=n%100;return n+(s[(m-20)%10]||s[m]||s[0]); }],
['🔢','NUMBER TO WORDS (n)',function(v){ var n=parseInt(v,10);if(isNaN(n)||n<0||n>999999)return "0-999999";var a=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],b=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];function t(x){if(x<20)return a[x];if(x<100)return b[Math.floor(x/10)]+(x%10?" "+a[x%10]:"");return a[Math.floor(x/100)]+" hundred"+(x%100?" "+t(x%100):"");}if(n<1000)return t(n);var th=Math.floor(n/1000),r=n%1000;return t(th)+" thousand"+(r?" "+t(r):""); }],
['🔢','PERCENT OF (a|b)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||0;return b?((a/b)*100).toFixed(2)+"%":"divide by 0"; }],
['🔢','PERCENT CHANGE (a|b)',function(v){ var p=v.split("|").map(Number),a=p[0]||0,b=p[1]||0;if(!a)return "start=0";return (((b-a)/Math.abs(a))*100).toFixed(2)+"%"; }],
['📊','SORT CSV BY COL (c|rows)',function(v){ var p=v.split("|"),c=parseInt(p[0],10)||0,rows=(p.slice(1).join("|")||v).trim().split("\\n").map(function(l){return l.split(",");}),h=rows.shift();rows.sort(function(a,b){var x=a[c]||"",y=b[c]||"",nx=parseFloat(x),ny=parseFloat(y);return (!isNaN(nx)&&!isNaN(ny))?nx-ny:x.localeCompare(y);});return [h.join(",")].concat(rows.map(function(r){return r.join(",");})).join("\\n"); }],
['📊','FILTER CSV (c|val|rows)',function(v){ var p=v.split("|"),c=parseInt(p[0],10)||0,val=(p[1]||"").trim(),rows=(p.slice(2).join("|")||v).trim().split("\\n").map(function(l){return l.split(",");}),h=rows.shift();return [h.join(",")].concat(rows.filter(function(r){return (r[c]||"").trim()===val;}).map(function(r){return r.join(",");})).join("\\n"); }],
['📊','CSV DEDUPE',function(v){ var rows=v.trim().split("\\n"),seen={},o=[];rows.forEach(function(l){if(!seen[l]){seen[l]=1;o.push(l);}});return o.join("\\n"); }],
['📊','CSV SWAP COLUMNS (a|b)',function(v){ var p=v.split("|"),a=parseInt(p[0],10)||0,b=parseInt(p[1],10)||1,rows=(p.slice(2).join("|")||v).trim().split("\\n");return rows.map(function(l){var c=l.split(","),t=c[a];c[a]=c[b];c[b]=t;return c.join(",");}).join("\\n"); }],
['📊','MATRIX TRANSPOSE (csv)',function(v){ var rows=v.trim().split("\\n").map(function(l){return l.split(",");});if(!rows.length)return "";var o=[];for(var i=0;i<rows[0].length;i++){o.push(rows.map(function(r){return (r[i]||"").trim();}).join(","));}return o.join("\\n"); }],
['🎨','HEX TO RGB',function(v){ var h=v.replace("#","").trim();if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");if(h.length!==6)return "bad hex";return "rgb("+parseInt(h.slice(0,2),16)+", "+parseInt(h.slice(2,4),16)+", "+parseInt(h.slice(4,6),16)+")"; }],
['🎨','RGB TO HEX (r,g,b)',function(v){ var p=v.split(/[,\\s|]+/).map(Number);if(p.length<3)return "need r,g,b";function h2(n){return ("0"+Math.max(0,Math.min(255,Math.round(n))).toString(16)).slice(-2);}return ("#"+h2(p[0])+h2(p[1])+h2(p[2])).toUpperCase(); }],
['🎨','LIGHTEN HEX (hex|pct)',function(v){ var p=v.split("|"),h=(p[0]||"#4f8cff").replace("#",""),pc=Math.max(-100,Math.min(100,parseFloat(p[1])||20))/100;if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");function c2(i){var x=parseInt(h.slice(i,i+2),16);x=pc>0?x+(255-x)*pc:x*(1+pc);return ("0"+Math.max(0,Math.min(255,Math.round(x))).toString(16)).slice(-2);}return ("#"+c2(0)+c2(2)+c2(4)).toUpperCase(); }],
['🎨','PALETTE FROM BASE (hex)',function(v){ var h=(v||"#4f8cff").replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");function adj(pc){function c2(i){var x=parseInt(h.slice(i,i+2),16);x=pc>0?x+(255-x)*pc:x*(1+pc);return ("0"+Math.max(0,Math.min(255,Math.round(x))).toString(16)).slice(-2);}return "#"+c2(0)+c2(2)+c2(4);}return ["#"+h.toUpperCase(),adj(0.3),adj(-0.3),adj(0.6),adj(-0.6)].join("  "); }],
['🎨','COLOR TEMP (k)',function(v){ var k=parseInt(v,10)||6500;return (k<3000?"warm":k<5500?"soft":k<7000?"neutral":"cool")+" · "+k+"K"; }],
['🎨','BLEND TWO HEX (a|b|pct)',function(v){ var p=v.split("|"),pc=Math.max(0,Math.min(100,parseFloat(p[2])||50))/100;function rgb(h){h=(h||"#000").replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}var a=rgb(p[0]),b=rgb(p[1]);return ("#"+a.map(function(x,i){return ("0"+Math.round(x*(1-pc)+b[i]*pc).toString(16)).slice(-2);}).join("")).toUpperCase(); }],
['🎨','TINT PCT (hex|pct)',function(v){ var p=v.split("|"),h=(p[0]||"#4f8cff").replace("#",""),pc=Math.max(0,Math.min(100,parseFloat(p[1])||20))/100;if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");return ("#"+h.match(/.{2}/g).map(function(x){return ("0"+Math.round(parseInt(x,16)+(255-parseInt(x,16))*pc).toString(16)).slice(-2);}).join("")).toUpperCase(); }],
['🎨','SHADE PCT (hex|pct)',function(v){ var p=v.split("|"),h=(p[0]||"#4f8cff").replace("#",""),pc=Math.max(0,Math.min(100,parseFloat(p[1])||20))/100;if(h.length===3)h=h.split("").map(function(c){return c+c;}).join("");return ("#"+h.match(/.{2}/g).map(function(x){return ("0"+Math.round(parseInt(x,16)*(1-pc)).toString(16)).slice(-2);}).join("")).toUpperCase(); }],
['🎮','DISCORD EMBED FIELDS (n|v)',function(v){ var p=v.split("|");return JSON.stringify({fields:[{name:p[0]||"Name",value:p.slice(1).join("|")||"Value",inline:true}]},null,2); }],
['🧑‍💻','DOCKER EXEC (ct|cmd)',function(v){ var p=v.split("|");return "docker exec -it "+(p[0]||"app")+" "+(p.slice(1).join("|")||"sh"); }],
['📃','MD H1 TITLE (text)',function(v){ return "# "+v; }],
['📃','MD LINK REF (label|id)',function(v){ var p=v.split("|");return "["+(p[0]||"text")+"]["+((p[1]||"1").trim())+"]"; }],
['📃','MD UNDERLINE (text)',function(v){ return "<u>"+v+"</u>"; }],
['🔤','UPPER FIRST',function(v){ return v.charAt(0).toUpperCase()+v.slice(1); }],
['🔤','NAME MONOGRAM (name)',function(v){ var p=v.trim().split(/\\s+/).filter(Boolean);return p.length>=2?(p[0].charAt(0)+p[p.length-1].charAt(0)).toUpperCase():v.slice(0,2).toUpperCase(); }],
['📊','CSV ROW COUNT',function(v){ var l=v.trim().split("\\n").filter(Boolean);return l.length+" rows (including header) · "+(l[0]||"").split(",").length+" cols"; }],
['🎨','SHORTEN HEX (hex)',function(v){ var h=v.replace("#","").trim();if(h.length===6&&h.charAt(0)===h.charAt(1)&&h.charAt(2)===h.charAt(3)&&h.charAt(4)===h.charAt(5))return "#"+h.charAt(0)+h.charAt(2)+h.charAt(4);return "#"+h; }]
];
var QT18=[
['🔡','HEX TO TEXT',function(v){ var h=v.replace(/[^0-9a-f]/gi,""),o="";for(var i=0;i<h.length;i+=2)o+=String.fromCharCode(parseInt(h.slice(i,i+2),16));return o; }],
['🔡','UNICODE ESCAPE',function(v){ return v.split("").map(function(c){var x=c.charCodeAt(0).toString(16).toUpperCase();return "\\\\u"+("0000"+x).slice(-4);}).join(""); }],
['🔡','UNICODE UNESCAPE',function(v){ return v.replace(/\\\\u([0-9a-fA-F]{4})/g,function(m,h){return String.fromCharCode(parseInt(h,16));}); }],
['🔡','TEXT TO BINARY',function(v){ return v.split("").map(function(c){return ("00000000"+c.charCodeAt(0).toString(2)).slice(-8);}).join(" "); }],
['🔡','BINARY TO TEXT',function(v){ return v.split(/\\s+/).filter(Boolean).map(function(b){return String.fromCharCode(parseInt(b,2));}).join(""); }],
['🗄️','GIT LOG (n)',function(v){ return "git log --oneline --graph -n "+(parseInt(v,10)||10); }],
['🗄️','GIT UNDO LAST',function(v){ return "git reset --soft HEAD~1"; }],
['🗄️','GIT STASH (msg)',function(v){ return "git stash push -m \\""+(v||"wip").trim()+"\\""; }],
['🗄️','GIT REBASE (n)',function(v){ return "git rebase -i HEAD~"+(parseInt(v,10)||3); }],
['🗄️','GIT CHERRY PICK (sha)',function(v){ return "git cherry-pick "+(v||"abc1234").trim(); }],
['🐧','LINUX PS (n)',function(v){ return "ps aux | sort -nrk 3 | head -n "+(parseInt(v,10)||10); }],
['🐧','LINUX DISK',function(v){ return "df -h | sort -k5 -hr"; }],
['🐧','LINUX PORTS',function(v){ return "ss -tulpn | grep -E ':(80|443|3000|5432) '"; }],
['🐧','LINUX FIND (name)',function(v){ return "find . -type f -name \\"*"+(v||"*.log").trim()+"\\" -mtime -7"; }],
['📦','NPM RUN (script)',function(v){ return "npm run "+(v||"dev").trim(); }],
['📦','NPM CI',function(v){ return "npm ci --omit=dev && npm audit --audit-level=high"; }],
['📦','CURL JSON POST (url)',function(v){ return "curl -sS -X POST \\""+(v||"https://api.example.com").trim()+"\\" -H 'Content-Type: application/json' -H 'Authorization: Bearer TOKEN' -d '{\\"key\\":\\"value\\"}'"; }],
['📦','WGET CMD (url)',function(v){ return "wget -q --show-progress -O out.bin \\""+(v||"https://example.com/f.zip").trim()+"\\""; }],
['📦','SSH CMD (user|host)',function(v){ var p=v.split("|");return "ssh -i ~/.ssh/id_ed25519 "+(p[0]||"root")+"@"+(p[1]||"1.2.3.4"); }],
['📦','SCP CMD (src|dst)',function(v){ var p=v.split("|");return "scp -r \\""+(p[0]||"./dist")+"\\" "+(p[1]||"root@1.2.3.4:/var/www"); }],
['⏱️','CRON BUILD (min|hour)',function(v){ var p=v.split("|"),m=(p[0]||"*/5").trim(),h=(p[1]||"*").trim();return m+" "+h+" * * *"; }],
['⏱️','CRON FIELDS (expr)',function(v){ var f=(v||"*/5 * * * *").trim().split(/\\s+/);if(f.length<5)return "need 5 fields";return "min="+f[0]+" hour="+f[1]+" dom="+f[2]+" mon="+f[3]+" dow="+f[4]; }],
['⏱️','CRON NEXT (expr)',function(v){ var f=(v||"*/15 * * * *").trim().split(/\\s+/),step=parseInt((f[0]||"").replace("*/",""),10)||1,now=new Date(),o=[];for(var i=1;i<=3;i++){o.push(new Date(now.getTime()+i*step*60000).toISOString().slice(11,16));}return "next ~ "+o.join(", "); }],
['🌐','STATUS CLASS (code)',function(v){ var c=parseInt(v,10)||200;return c<200?"1xx informational":c<300?"2xx success":c<400?"3xx redirect":c<500?"4xx client error":"5xx server error"; }],
['🌐','MIME IMAGE (ext)',function(v){ var e=(v||"png").replace(".","").toLowerCase(),m={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",avif:"image/avif",ico:"image/x-icon"};return m[e]||"application/octet-stream"; }],
['🌐','MIME VIDEO (ext)',function(v){ var e=(v||"mp4").replace(".","").toLowerCase(),m={mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",mkv:"video/x-matroska"};return m[e]||"application/octet-stream"; }],
['🌐','MIME AUDIO (ext)',function(v){ var e=(v||"mp3").replace(".","").toLowerCase(),m={mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",m4a:"audio/mp4",flac:"audio/flac"};return m[e]||"application/octet-stream"; }],
['🌐','MIME TEXT (ext)',function(v){ var e=(v||"html").replace(".","").toLowerCase(),m={html:"text/html; charset=utf-8",css:"text/css",js:"text/javascript",txt:"text/plain; charset=utf-8",csv:"text/csv",md:"text/markdown; charset=utf-8",xml:"application/xml"};return m[e]||"text/plain; charset=utf-8"; }],
['⌨️','VSCODE SHORTCUTS',function(v){ return ["Ctrl+P quick open","Ctrl+Shift+P command palette","Ctrl+backtick terminal","Ctrl+B sidebar","Ctrl+/ comment","Alt+Up/Down move line","F2 rename"].join(String.fromCharCode(10)); }],
['⌨️','CHROME SHORTCUTS',function(v){ return ["Ctrl+T new tab","Ctrl+W close tab","Ctrl+Shift+T reopen","Ctrl+Shift+N incognito","Ctrl+L address bar","F12 devtools"].join(String.fromCharCode(10)); }],
['⌨️','GIT CHEAT',function(v){ return ["git status","git add -A","git commit -m msg","git push origin main","git pull --rebase","git log --oneline -10","git diff HEAD~1"].join(String.fromCharCode(10)); }],
['📃','REGEX CHEAT',function(v){ return ["^ start","$ end","\\\\d digit","\\\\w word char","\\\\s space","[abc] set","[^abc] not","(a|b) alt","a+ 1+","a* 0+","a? optional","{2,4} range"].join(String.fromCharCode(10)); }],
['📃','SQL CHEAT',function(v){ return ["SELECT cols FROM t WHERE c = ?","INSERT INTO t (a,b) VALUES (?,?)","UPDATE t SET a=? WHERE id=?","DELETE FROM t WHERE id=?","JOIN t2 ON t.id=t2.tid","GROUP BY c HAVING COUNT(*)>1"].join(String.fromCharCode(10)); }],
['📃','JS CHEAT',function(v){ return ["const a = [1,2,3].map(x => x*2)","arr.filter(Boolean)","Object.entries(o)","await fetch(url).then(r=>r.json())","JSON.stringify(o,null,2)"].join(String.fromCharCode(10)); }],
['📃','PY CHEAT',function(v){ return ["[x*2 for x in items]","{k:v for k,v in d.items()}","open(p).read()","json.loads(s)","sorted(items, key=lambda x: x[1])"].join(String.fromCharCode(10)); }],
['🛡️','SHIELDS BADGE (label|msg)',function(v){ var p=v.split("|"),L=encodeURIComponent((p[0]||"status").trim().replace(/-/g,"--")),M=encodeURIComponent((p[1]||"ok").trim().replace(/-/g,"--"));return "https://img.shields.io/badge/"+L+"-"+M+"-brightgreen"; }],
['🛡️','SHIELDS LOGO (l|m|logo)',function(v){ var p=v.split("|");return "https://img.shields.io/badge/"+encodeURIComponent(p[0]||"build")+"-"+encodeURIComponent(p[1]||"pass")+"-blue?logo="+encodeURIComponent(p[2]||"github")+"&logoColor=white"; }],
['🖼️','PROGRESS IMG (pct)',function(v){ var n=Math.max(0,Math.min(100,parseFloat(v)||0));return "https://img.shields.io/badge/progress-"+n+"%25-blue"; }],
['🖼️','PLACEHOLDER IMG (w|h)',function(v){ var p=v.split("|"),w=parseInt(p[0],10)||600,h=parseInt(p[1],10)||400;return "https://placehold.co/"+w+"x"+h+"/0b0d12/e6edf7?text="+w+"x"+h; }],
['🖼️','AVATAR IMG (name)',function(v){ return "https://api.dicebear.com/9.x/initials/svg?seed="+encodeURIComponent(v||"PAIN"); }],
['📅','CALENDAR (yyyy-mm)',function(v){ var s=(v||"").trim(),d=s?new Date(s+"-01"):new Date();if(isNaN(d.getTime()))return "use YYYY-MM";var y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate(),o=["Su Mo Tu We Th Fr Sa"],row=new Array(first+1).join("   ");for(var i=1;i<=days;i++){row+=(i<10?" ":"")+i+" ";if((first+i)%7===0){o.push(row.replace(/\\s+$/,""));row="";}}if(row)o.push(row.replace(/\\s+$/,""));return o.join(String.fromCharCode(10)); }],
['📅','MONTH STARTS (year)',function(v){ var y=parseInt(v,10)||2026,o=[];for(var m=0;m<12;m++){var d=new Date(y,m,1);o.push(d.toLocaleString("en",{month:"short"})+" starts "+d.toLocaleString("en",{weekday:"short"}));}return o.join(String.fromCharCode(10)); }],
['📅','MONTH LENGTH (yyyy-mm)',function(v){ var d=new Date((v||"2026-02").trim()+"-01");if(isNaN(d.getTime()))return "use YYYY-MM";return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()+" days"; }],
['📅','DAYS BETWEEN (a|b)',function(v){ var p=v.split("|");if(p.length<2)return "need a|b";var a=new Date(p[0].trim()),b=new Date(p[1].trim());if(isNaN(a)||isNaN(b))return "bad dates";return Math.round(Math.abs(b-a)/86400000)+" days"; }],
['📅','ISO 8601 (ts)',function(v){ var t=parseInt(v,10);if(!t)return new Date().toISOString();return new Date(t*1000).toISOString(); }],
['📅','RFC 2822 (ts)',function(v){ var t=parseInt(v,10);if(!t)return new Date().toUTCString();return new Date(t*1000).toUTCString(); }],
['🔐','JWT DECODE (token)',function(v){ try{var p=v.split(".");if(p.length<2)return "not a jwt";var h=JSON.parse(atob(p[0].replace(/-/g,"+").replace(/_/g,"/"))),b=JSON.parse(atob(p[1].replace(/-/g,"+").replace(/_/g,"/")));return JSON.stringify({header:h,payload:b},null,2);}catch(e){return "invalid jwt"} }],
['🔐','UUID V4 (n)',function(v){ var n=Math.min(20,Math.max(1,parseInt(v,10)||1)),o=[];for(var k=0;k<n;k++){o.push("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0,x=c==="x"?r:(r&3|8);return x.toString(16);}));}return o.join(String.fromCharCode(10)); }],
['🔤','HUMANIZE (snake)',function(v){ return v.replace(/[_-]+/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\\s+/g," ").trim().replace(/^./,function(c){return c.toUpperCase();}); }],
['🔤','CAMEL CASE',function(v){ return v.toLowerCase().replace(/[^a-z0-9]+(.)/g,function(m,c){return c.toUpperCase();}); }],
['🔤','PASCAL CASE',function(v){ var s=v.toLowerCase().replace(/[^a-z0-9]+(.)/g,function(m,c){return c.toUpperCase();});return s.charAt(0).toUpperCase()+s.slice(1); }],
['🔤','SNAKE CASE',function(v){ return v.replace(/([a-z])([A-Z])/g,"$1_$2").replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_|_$/g,"").toLowerCase(); }],
['🔤','CONSTANT CASE',function(v){ return v.replace(/([a-z])([A-Z])/g,"$1_$2").replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_|_$/g,"").toUpperCase(); }],
['📊','READABILITY (text)',function(v){ var w=(v.match(/[A-Za-z']+/g)||[]).length,s=(v.match(/[.!?]+/g)||[]).length||1;return w+" words · "+s+" sentences · "+(w/s).toFixed(1)+" words/sentence"; }],
['📊','WORD FREQ TOP 8',function(v){ var m=v.toLowerCase().match(/[a-z0-9']{2,}/g)||[],c={};m.forEach(function(w){c[w]=(c[w]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,8).map(function(w){return w+" "+c[w];}).join(" · "); }],
['📊','TEXT STATS',function(v){ var w=(v.match(/\\S+/g)||[]).length,c=v.length,l=v.split("\\n").length;return w+" words · "+c+" chars · "+l+" lines"; }],
['🔡','HEX DUMP ROWS (text)',function(v){ var b=v.split("").map(function(c){return ("0"+c.charCodeAt(0).toString(16)).slice(-2);}),o=[];for(var i=0;i<b.length;i+=16)o.push(("0000"+i.toString(16)).slice(-4)+"  "+b.slice(i,i+16).join(" "));return o.join(String.fromCharCode(10)); }],
['📦','NPM GLOBAL (pkg)',function(v){ return "npm install -g "+(v||"typescript").trim(); }],
['🔤','FILE PATH CASE',function(v){ return v.replace(/([a-z])([A-Z])/g,"$1/$2").replace(/[^a-zA-Z0-9]+/g,"/").replace(/^\\/|\\/$/g,"").toLowerCase(); }],
['🔤','RANDOM CASE',function(v){ return v.split("").map(function(c){return Math.random()<0.5?c.toUpperCase():c.toLowerCase();}).join(""); }],
['🔤','TITLE ACRONYM (text)',function(v){ return v.replace(/[^A-Za-z\\s]/g," ").split(/\\s+/).filter(function(w){return w && ["a","an","the","of","and","to"].indexOf(w.toLowerCase())<0;}).map(function(w){return w.charAt(0).toUpperCase();}).join(""); }],
['📊','GUNNING FOG',function(v){ var w=(v.match(/[A-Za-z']+/g)||[]).length,s=(v.match(/[.!?]+/g)||[]).length||1,cx=(v.match(/\\b\\w{7,}\\b/g)||[]).length;if(!w)return "0";var g=0.4*((w/s)+100*(cx/w));return g.toFixed(1)+" ("+(g<12?"easy":g<16?"ok":"hard")+")"; }]
];
var QT19=[
['🖼️','IMG TAG (url|w)',function(v){ var p=v.split("|");return '<img src="'+(p[0]||"a.png").trim()+'" width="'+(parseInt(p[1],10)||"100%")+'" alt="" loading="lazy" decoding="async">'; }],
['🖼️','IMG FIGURE (url|cap)',function(v){ var p=v.split("|");return "<figure><img src=\\""+(p[0]||"a.png").trim()+"\\" alt=\\""+(p[1]||"")+"\\" loading=\\"lazy\\"><figcaption>"+(p[1]||"Caption")+"</figcaption></figure>"; }],
['🖼️','IMG SRCSET (url)',function(v){ var u=(v||"a.png").trim(),b=u.replace(/\\.\\w+$/,"");return '<img src="'+u+'" srcset="'+b+'-400.webp 400w, '+b+'-800.webp 800w, '+b+'-1200.webp 1200w" sizes="(max-width:600px) 100vw, 800px" alt="">'; }],
['🖼️','PICTURE TAG (url)',function(v){ var u=(v||"a.jpg").trim(),b=u.replace(/\\.\\w+$/,"");return "<picture><source type=\\"image/avif\\" srcset=\\""+b+".avif\\"><source type=\\"image/webp\\" srcset=\\""+b+".webp\\"><img src=\\""+u+"\\" alt=\\"\\" loading=\\"lazy\\"></picture>"; }],
['🖼️','LAZY IMG',function(v){ return '<img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E" data-src="'+(v||"a.png").trim()+'" loading="lazy" decoding="async" alt="">'; }],
['🖼️','OG PREVIEW (url)',function(v){ var u=(v||"https://painxtools.dpdns.org").trim();return '<meta property="og:url" content="'+u+'"><meta property="og:type" content="website"><meta property="og:title" content="PAIN EXTERNAL PREMIUM PANEL"><meta property="og:description" content="Free dev utilities"><meta property="og:image" content="'+u+'/og.png">'; }],
['📁','FILE BASE (path)',function(v){ return (v||"a.txt").trim().split(/[\\\\/]/).pop(); }],
['📁','FILE DIR (path)',function(v){ var p=(v||"/a/b/c.txt").trim().split(/[\\\\/]/);p.pop();return p.join("/")||"/"; }],
['📁','FILE SIZE (bytes)',function(v){ var b=parseFloat(v)||0,u=["B","KB","MB","GB","TB"],i=0;while(b>=1024&&i<u.length-1){b/=1024;i++;}return b.toFixed(i?2:0)+" "+u[i]; }],
['📁','FILE MIME (path)',function(v){ var e=((v||"a.html").trim().match(/\\.([A-Za-z0-9]+)$/)||[,"txt"])[1].toLowerCase(),m={html:"text/html",css:"text/css",js:"text/javascript",json:"application/json",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",pdf:"application/pdf",zip:"application/zip",txt:"text/plain",mp4:"video/mp4",mp3:"audio/mpeg",csv:"text/csv",md:"text/markdown"};return m[e]||"application/octet-stream"; }],
['📁','FILE RENAME (p|name)',function(v){ var p=v.split("|"),d=((p[0]||"/a/old.txt").trim().match(/^(.*[\\\\/])/)||[,""])[1];return d+(p[1]||"new.txt").trim(); }],
['📁','FILE SPLIT (path)',function(v){ var p=(v||"/a/b/c.txt").trim().split(/[\\\\/]/),f=p.pop();return "dir="+p.join("/")+" · name="+f+" · ext="+((f.match(/\\.(\\w+)$/)||[,""])[1]); }],
['📁','SAFE FILENAME (text)',function(v){ return v.trim().replace(/[^A-Za-z0-9._-]+/g,"-").replace(/-+/g,"-").replace(/-+\./g,".").replace(/^-|-$/g,"").toLowerCase().slice(0,80)||"file"; }],
['📁','TIMESTAMP NAME (ext)',function(v){ var d=new Date(),p=function(n){return ("0"+n).slice(-2);};return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"-"+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())+"."+(v||"txt").replace(".",""); }],
['📁','DATE STAMP NAME (date|ext)',function(v){ var p=v.split("|"),d=p[0]?new Date(p[0].trim()):new Date();if(isNaN(d.getTime()))return "bad date";return d.toISOString().slice(0,10)+"-"+((p[1]||"txt").replace(".","")); }],
['🛡️','DISCORD BAN CMD (u|why)',function(v){ var p=v.split("|");return "/ban user:"+(p[0]||"@user")+" reason:"+(p.slice(1).join("|")||"rule violation")+" delete_messages:1d"; }],
['🛡️','DISCORD KICK CMD (u|why)',function(v){ var p=v.split("|");return "/kick user:"+(p[0]||"@user")+" reason:"+(p.slice(1).join("|")||"rule violation"); }],
['🛡️','DISCORD TIMEOUT (u|min)',function(v){ var p=v.split("|");return "/timeout user:"+(p[0]||"@user")+" duration:"+(parseInt(p[1],10)||10)+"m"; }],
['🛡️','DISCORD WARN (u|why)',function(v){ var p=v.split("|");return "/warn user:"+(p[0]||"@user")+" reason:"+(p.slice(1).join("|")||"warning"); }],
['🛡️','DISCORD PURGE (n)',function(v){ return "/purge amount:"+Math.min(100,Math.max(1,parseInt(v,10)||10)); }],
['🛡️','DISCORD SLOWMODE (sec)',function(v){ return "/slowmode seconds:"+Math.max(0,parseInt(v,10)||5); }],
['🛡️','DISCORD LOCK (channel)',function(v){ return "/lock channel:#"+(v||"general").trim(); }],
['🛡️','DISCORD UNLOCK (channel)',function(v){ return "/unlock channel:#"+(v||"general").trim(); }],
['🛡️','DISCORD ROLE ADD (u|role)',function(v){ var p=v.split("|");return "/role-add user:"+(p[0]||"@user")+" role:"+(p[1]||"Member").trim(); }],
['🛡️','DISCORD ROLE REMOVE (u|role)',function(v){ var p=v.split("|");return "/role-remove user:"+(p[0]||"@user")+" role:"+(p[1]||"Member").trim(); }],
['🛡️','DISCORD NICK (u|nick)',function(v){ var p=v.split("|");return "/nick user:"+(p[0]||"@user")+" name:"+(p[1]||"NewNick").trim(); }],
['🛡️','DISCORD CATEGORY (name)',function(v){ return "/category-create name:"+(v||"New Category").trim(); }],
['🛡️','DISCORD THREAD (name)',function(v){ return "/thread-create name:"+(v||"topic").trim()+" private:false"; }],
['🛡️','DISCORD FORUM POST (title)',function(v){ return "/forum-post title:"+(v||"Question").trim()+" tag:help"; }],
['🛡️','DISCORD STAGE (name)',function(v){ return "/stage-create topic:"+(v||"AMA session").trim(); }],
['🛡️','DISCORD AUTOMOD (level)',function(v){ var L=(v||"medium").trim().toLowerCase();return "automod preset:"+L+" (spam:"+(L==="high"?"on":"medium")+" mentions:"+(L==="high"?"on":"off")+" links:"+(L==="low"?"off":"on")+")"; }],
['🛡️','DISCORD WELCOME MSG (text)',function(v){ return "Welcome {user} to **"+(v||"our server").trim()+"**! Read #rules and say hi 👋"; }],
['🛡️','DISCORD GOODBYE MSG (text)',function(v){ return "{user} left "+(v||"the server").trim()+". See you soon 👋"; }],
['🛡️','DISCORD BOOST MSG (text)',function(v){ return "🚀 {user} just boosted **"+(v||"the server").trim()+"**! Thank you!"; }],
['🛡️','DISCORD MEMBER COUNT (n)',function(v){ var n=parseInt(v,10)||100,on=Math.round(n*0.12);return "members "+n+" · online ~"+on+" · boosts ~"+Math.round(n*0.03); }],
['🛡️','DISCORD ICON URL (id)',function(v){ return "https://cdn.discordapp.com/icons/"+(v||"123456789012345678").trim()+"/a_icon.webp?size=256"; }],
['🛡️','DISCORD BANNER URL (id)',function(v){ return "https://cdn.discordapp.com/banners/"+(v||"123456789012345678").trim()+"/banner.webp?size=600"; }],
['🛡️','DISCORD SPLASH URL (id)',function(v){ return "https://cdn.discordapp.com/splashes/"+(v||"123456789012345678").trim()+"/splash.webp?size=1920"; }],
['🛡️','DISCORD WIDGET URL (id)',function(v){ return "https://discord.com/widget?id="+(v||"123456789012345678").trim()+"&theme=dark"; }],
['🛡️','DISCORD INVITE INFO (code)',function(v){ return "https://discord.com/api/v10/invites/"+(v||"abcdef").trim()+"?with_counts=true&with_expiration=true"; }],
['🛡️','DISCORD PERM LIST (int)',function(v){ var n=parseInt(v,10)||0,B=[[1,"CREATE_INSTANT_INVITE"],[2,"KICK"],[4,"BAN"],[8,"ADMIN"],[16,"MANAGE_CHANNELS"],[32,"MANAGE_SERVER"],[64,"ADD_REACTIONS"],[128,"VIEW_AUDIT_LOG"],[256,"PRIORITY_SPEAKER"],[512,"STREAM"],[1024,"VIEW_CHANNEL"],[2048,"SEND_MESSAGES"],[4096,"MANAGE_MESSAGES"],[8192,"EMBED_LINKS"],[16384,"ATTACH_FILES"],[32768,"READ_HISTORY"],[65536,"MENTION_EVERYONE"],[262144,"CONNECT"],[524288,"SPEAK"],[1048576,"MUTE_MEMBERS"],[2097152,"DEAFEN_MEMBERS"],[4194304,"MOVE_MEMBERS"],[8388608,"USE_VAD"],[16777216,"CHANGE_NICKNAME"],[33554432,"MANAGE_NICKNAMES"],[67108864,"MANAGE_ROLES"],[134217728,"MANAGE_WEBHOOKS"],[268435456,"MANAGE_EMOJIS"]];var o=[];for(var i=0;i<B.length;i++)if(n&B[i][0])o.push(B[i][1]);return o.length?o.join(", "):"no permissions"; }],
['🛡️','DISCORD PERM BIT (name)',function(v){ var M={CREATE_INSTANT_INVITE:1,KICK:2,BAN:4,ADMIN:8,MANAGE_CHANNELS:16,MANAGE_SERVER:32,VIEW_CHANNEL:1024,SEND_MESSAGES:2048,MANAGE_MESSAGES:4096,EMBED_LINKS:8192,ATTACH_FILES:16384,READ_HISTORY:32768,CONNECT:262144,SPEAK:524288,MANAGE_ROLES:67108864};var k=(v||"SEND_MESSAGES").trim().toUpperCase();return M[k]===undefined?"unknown perm (try SEND_MESSAGES)":M[k]; }],
['🛡️','DISCORD TOPIC (text)',function(v){ return "📌 "+(v||"Channel topic").trim()+" · Be kind · No spam · Read #rules"; }],
['🛡️','DISCORD VERIFY LEVEL (n)',function(v){ var n=parseInt(v,10)||1,L={0:"none",1:"low (verified email)",2:"medium (5 min)",3:"high (10 min)",4:"highest (phone)"};return L[n]||"level 0-4"; }],
['🛡️','DISCORD MFA LEVEL (n)',function(v){ var n=parseInt(v,10)||0;return n?("mfa required: "+(n===1?"moderators":"all admins")):"mfa not required"; }],
['🌐','HTTPIE CMD (url)',function(v){ return "http GET \\""+(v||"https://api.example.com/items").trim()+"\\" Authorization:'Bearer TOKEN'"; }],
['🌐','FETCH JS (url)',function(v){ var u=(v||"https://api.example.com/items").trim();return "const r = await fetch(\\""+u+"\\", { headers: { \\"Content-Type\\": \\"application/json\\" } });"+String.fromCharCode(10)+"const data = await r.json();"; }],
['🌐','AXIOS JS (url)',function(v){ return "const { data } = await axios.get(\\""+(v||"https://api.example.com/items").trim()+"\\", { headers: { Authorization: \\"Bearer TOKEN\\" } });"; }],
['🌐','OKHTTP (url)',function(v){ return "Request req = new Request.Builder().url(\\""+(v||"https://api.example.com").trim()+"\\").header(\\"Authorization\\", \\"Bearer TOKEN\\").build();"; }],
['🌐','PY REQUESTS (url)',function(v){ return "import requests"+String.fromCharCode(10)+"r = requests.get(\\""+(v||"https://api.example.com/items").trim()+"\\", headers={\\"Authorization\\": \\"Bearer TOKEN\\"}, timeout=15)"+String.fromCharCode(10)+"print(r.json())"; }],
['🌐','GO HTTP (url)',function(v){ return "resp, err := http.Get(\\""+(v||"https://api.example.com").trim()+"\\")"+String.fromCharCode(10)+"if err != nil { log.Fatal(err) }"+String.fromCharCode(10)+"defer resp.Body.Close()"; }],
['🌐','CURL BEARER (url|tok)',function(v){ var p=v.split("|");return "curl -sS -H \\"Authorization: Bearer "+(p[1]||"TOKEN").trim()+"\\" \\""+(p[0]||"https://api.example.com").trim()+"\\""; }],
['🌐','QUERY BUILD (k=v&..)',function(v){ return v.split("&").filter(Boolean).map(function(p){var i=p.indexOf("=");if(i<0)return encodeURIComponent(p.trim());return encodeURIComponent(p.slice(0,i).trim())+"="+encodeURIComponent(p.slice(i+1).trim());}).join("&"); }],
['🌐','URL DOMAIN (url)',function(v){ try{return new URL((v||"https://example.com/a").trim()).hostname.replace(/^www\\./,"");}catch(e){return "invalid url"} }],
['🌐','URL ENCODE PLUS (text)',function(v){ return encodeURIComponent(v).replace(/%20/g,"+"); }],
['🌐','JSON API SNIPPET (name)',function(v){ return "{ \\""+(v||"item").trim()+"\\": { \\"id\\": 1, \\"name\\": \\"example\\", \\"createdAt\\": \\""+new Date().toISOString()+"\\" } }"; }],
['🌐','GRAPHQL QUERY (field)',function(v){ var f=(v||"users").trim();return "query { "+f+"(first: 10) { id name } }"; }],
['🌐','WEBSOCKET URL (host)',function(v){ var h=(v||"example.com").trim().replace(/^wss?:\\/\\//,"");return "wss://"+h+"/socket"; }],
['📁','EXT INFO (path)',function(v){ var m=(v||"a.txt").trim().match(/\\.([A-Za-z0-9]+)$/);return m?("ext="+m[1].toLowerCase()+" · length="+m[1].length):"no extension"; }],
['🛡️','DISCORD CHANNEL CLONE (name)',function(v){ return "/channel-clone name:"+(v||"general").trim().toLowerCase().replace(/\\s+/g,"-")+" copy_permissions:true"; }],
['🛡️','DISCORD APP COMMANDS (id)',function(v){ return "https://discord.com/api/v10/applications/"+(v||"123456789012345678").trim()+"/commands"; }],
['🌐','URL QUERY GET (url|key)',function(v){ var p=v.split("|");try{return String(new URL((p[0]||"https://x.com/?a=1").trim()).searchParams.get((p[1]||"a").trim()));}catch(e){return "invalid url"} }]
];
var QT20=[
['🔢','NUMBER COMMAS (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";return n.toLocaleString("en-US"); }],
['🔢','NUMBER COMPACT (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";var a=Math.abs(n),s=n<0?"-":"";if(a>=1e9)return s+(a/1e9).toFixed(1).replace(/\\.0$/,"")+"B";if(a>=1e6)return s+(a/1e6).toFixed(1).replace(/\\.0$/,"")+"M";if(a>=1e3)return s+(a/1e3).toFixed(1).replace(/\\.0$/,"")+"K";return s+String(a); }],
['🔢','ROUND TO (n|d)',function(v){ var p=v.split("|"),n=parseFloat(p[0]),d=Math.max(0,Math.min(10,parseInt(p[1],10)||2));if(isNaN(n))return "need number|decimals";return n.toFixed(d); }],
['🔢','CLAMP (n|min|max)',function(v){ var p=v.split("|").map(Number),n=p[0],lo=p[1],hi=p[2];if([n,lo,hi].some(isNaN))return "need n|min|max";return Math.min(hi,Math.max(lo,n)); }],
['🔢','FIRST N PRIMES (n)',function(v){ var n=Math.min(200,Math.max(1,parseInt(v,10)||10)),o=[],c=2;while(o.length<n){var p=true;for(var i=2;i*i<=c;i++)if(c%i===0){p=false;break;}if(p)o.push(c);c++;}return o.join(", "); }],
['🔢','FACTORS (n)',function(v){ var n=Math.abs(parseInt(v,10));if(isNaN(n)||!n)return "need integer";var o=[];for(var i=1;i<=n;i++)if(n%i===0)o.push(i);return o.join(" · ")+" ("+o.length+")"; }],
['🔢','COUNT DIVISORS (n)',function(v){ var n=Math.abs(parseInt(v,10)),c=0;if(isNaN(n)||!n)return "need integer";for(var i=1;i<=n;i++)if(n%i===0)c++;return c+" divisors"; }],
['🔢','NUMBER BASE (n|b)',function(v){ var p=v.split("|"),n=parseInt(p[0],10),b=parseInt(p[1],10)||2;if(isNaN(n)||b<2||b>36)return "need n|base(2-36)";return (n<0?"-":"")+Math.abs(n).toString(b).toUpperCase(); }],
['🔢','BASE TO DEC (num|b)',function(v){ var p=v.split("|"),b=parseInt(p[1],10)||2;if(b<2||b>36)return "base 2-36";var r=parseInt((p[0]||"").trim(),b);return isNaN(r)?"invalid digits for base "+b:r; }],
['📋','SORT NUMBERS (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";return a.sort(function(x,y){return x-y;}).join(", "); }],
['📋','UNIQUE LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).filter(Boolean),o=[],seen={};for(var i=0;i<a.length;i++){if(!seen[a[i]]){seen[a[i]]=1;o.push(a[i]);}}return o.join(", "); }],
['📋','DUPLICATE VALUES (list)',function(v){ var a=v.split(/[,\\s|]+/).filter(Boolean),c={},o=[];for(var i=0;i<a.length;i++){c[a[i]]=(c[a[i]]||0)+1;}for(var k in c)if(c[k]>1)o.push(k+" x"+c[k]);return o.length?o.join(" · "):"no duplicates"; }],
['📋','COUNT LINES',function(v){ return v.split(/\\r?\\n/).length+" lines"; }],
['📋','LONGEST WORD',function(v){ var w=v.match(/[A-Za-z0-9']+/g)||[];if(!w.length)return "no words";var b=w[0];w.forEach(function(x){if(x.length>b.length)b=x;});return b+" ("+b.length+")"; }],
['📋','SHORTEST WORD',function(v){ var w=v.match(/[A-Za-z0-9']+/g)||[];if(!w.length)return "no words";var b=w[0];w.forEach(function(x){if(x.length<b.length)b=x;});return b+" ("+b.length+")"; }],
['📋','REVERSE WORDS',function(v){ return v.split(/\\s+/).reverse().join(" "); }],
['📋','REVERSE LETTERS',function(v){ return v.split("").reverse().join(""); }],
['📋','TITLE CASE WORDS',function(v){ return v.toLowerCase().replace(/(^|\\s)([a-z])/g,function(m,sp,c){return sp+c.toUpperCase();}); }],
['📧','HASHTAGIFY (text)',function(v){ return v.split(/\\s+/).filter(Boolean).map(function(w){return "#"+w.replace(/[^A-Za-z0-9]/g,"");}).filter(function(x){return x.length>1;}).join(" "); }],
['📧','TRUNCATE (t|n)',function(v){ var i=v.lastIndexOf("|");if(i<0)return "need text|maxchars";var t=v.slice(0,i),n=Math.max(3,parseInt(v.slice(i+1),10)||40);return t.length<=n?t:t.slice(0,n-1).trimEnd()+"…"; }],
['📊','JSON TO CSV',function(v){ try{var d=JSON.parse(v);if(!Array.isArray(d)||!d.length)return "need JSON array of objects";var ks=Object.keys(d[0]),rows=[ks.join(",")].concat(d.map(function(o){return ks.map(function(k){var x=o[k];if(x==null)return "";var s=typeof x==="object"?JSON.stringify(x):String(x);return /[",\\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}).join(",");}));return rows.join(String.fromCharCode(10));}catch(e){return "invalid JSON"} }],
['📊','CSV TO JSON',function(v){ try{var l=v.trim().split(/\\r?\\n/).filter(Boolean);if(l.length<2)return "need header + rows";var h=l[0].split(",").map(function(x){return x.trim();}),out=l.slice(1).map(function(r){var c=r.split(","),o={};h.forEach(function(k,i){o[k]=(c[i]==null?"":c[i].trim());});return o;});return JSON.stringify(out,null,2);}catch(e){return "invalid CSV"} }],
['📊','CSV TO PIPE',function(v){ return v.trim().split(/\\r?\\n/).map(function(l){return l.split(",").map(function(x){return x.trim();}).join(" | ");}).join(String.fromCharCode(10)); }],
['📊','TSV TO CSV',function(v){ return v.trim().split(/\\r?\\n/).map(function(l){return l.split("\\t").map(function(x){return /[",]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}).join(",");}).join(String.fromCharCode(10)); }],
['📊','COLUMN SUM (csv|i)',function(v){ var p=v.split("|"),l=(p[0]||"").trim().split(/\\r?\\n/).filter(Boolean),i=parseInt(p[1],10)||0;if(l.length<2)return "need csv|colindex";var t=0;l.slice(1).forEach(function(r){var x=parseFloat((r.split(",")[i]||"").trim());if(!isNaN(x))t+=x;});return t; }],
['📊','SIMPLE INTEREST (p|r|y)',function(v){ var p=v.split("|").map(Number);if(p.length<3||p.some(isNaN))return "need p|rate|years";var i=p[0]*p[1]*p[2]/100;return "interest "+i.toFixed(2)+" · total "+(p[0]+i).toFixed(2); }],
['💪','PACE (km|min)',function(v){ var p=v.split("|").map(Number);if(p.length<2||p.some(isNaN)||!p[0])return "need km|minutes";var s=p[1]*60/p[0];return Math.floor(s/60)+":"+("0"+Math.round(s%60)).slice(-2)+" /km"; }],
['🔐','SHA256 SNIPPET',function(v){ return "const buf = await crypto.subtle.digest(\\"SHA-256\\", new TextEncoder().encode(text));"+String.fromCharCode(10)+"const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, \\"0\\")).join(\\"\\");"; }],
['🔐','PASSWORD STRENGTH',function(v){ var s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;return ["very weak","weak","ok","good","strong","very strong"][Math.min(5,s)]+" ("+v.length+" chars)"; }],
['🔐','BASE64 URL ENCODE',function(v){ return btoa(unescape(encodeURIComponent(v))).replace(/\\+/g,"-").replace(/\\//g,"_").replace(/=+$/,""); }],
['📅','TIME AGO (ago)',function(v){ var s=parseInt(v,10);if(isNaN(s))return "need seconds";var u=[[31536000,"year"],[2592000,"month"],[604800,"week"],[86400,"day"],[3600,"hour"],[60,"minute"]];for(var i=0;i<u.length;i++){if(s>=u[i][0]){var n=Math.floor(s/u[i][0]);return n+" "+u[i][1]+(n>1?"s":"")+" ago";}}return s+" seconds ago"; }],
['📅','TIME UNTIL (seconds)',function(v){ var s=parseInt(v,10);if(isNaN(s))return "need seconds";var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return d+"d "+h+"h "+m+"m"; }],
['📅','DURATION SUM (m|s)',function(v){ var p=v.split("|").map(Number);if(p.length<2||p.some(isNaN))return "need minutes|seconds";var t=p[0]*60+p[1];return Math.floor(t/60)+"m "+("0"+(t%60)).slice(-2)+"s"; }],
['📅','WEEK OF (date)',function(v){ var d=v?new Date(v.trim()):new Date();if(isNaN(d))return "invalid date";var s=new Date(d.getFullYear(),0,1);return "week "+Math.ceil(((d-s)/86400000+s.getDay()+1)/7); }],
['📅','QUARTER OF (date)',function(v){ var d=v?new Date(v.trim()):new Date();if(isNaN(d))return "invalid date";return "Q"+(Math.floor(d.getMonth()/3)+1)+" "+d.getFullYear(); }],
['📅','FISCAL YEAR (date|m)',function(v){ var p=v.split("|"),d=p[0]?new Date(p[0].trim()):new Date(),m=parseInt(p[1],10)||1;if(isNaN(d))return "invalid date";var y=d.getMonth()+1>=m?d.getFullYear():d.getFullYear()-1;return "FY"+y+" (starts month "+m+")"; }],
['🔢','SIGN OF (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";return n>0?"positive":n<0?"negative":"zero"; }],
['🔢','AS PERCENT (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";return n+"%"; }],
['📋','CHUNK LIST (list|n)',function(v){ var p=v.split("|"),a=(p[0]||"").split(/[,\\s]+/).filter(Boolean),n=Math.max(1,parseInt(p[1],10)||3);if(!a.length)return "need list|size";var o=[];for(var i=0;i<a.length;i+=n)o.push(a.slice(i,i+n).join(","));return "["+o.join("] [")+"]"; }],
['📋','JOIN LINES (csv)',function(v){ return v.trim().split(/\\r?\\n/).map(function(x){return x.trim();}).filter(Boolean).join(", "); }],
['📊','CSV TO TABLE ROWS',function(v){ return v.trim().split(/\\r?\\n/).filter(Boolean).map(function(r){return "<tr>"+r.split(",").map(function(c){return "<td>"+c.trim()+"</td>";}).join("")+"</tr>";}).join(String.fromCharCode(10)); }],
['🔢','ROUND HALF UP (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";return Math.floor(n+0.5); }],
['🔢','SIGNIFICANT FIGURES (n|d)',function(v){ var p=v.split("|"),n=parseFloat(p[0]),d=Math.max(1,Math.min(10,parseInt(p[1],10)||3));if(isNaN(n))return "need number|digits";return n.toPrecision(d).replace(/0+$/,"").replace(/\\.$/,""); }],
['🔢','COUNT DIGITS (n)',function(v){ var d=String(v).replace(/[^0-9]/g,"");return d.length?d.length+" digits":"no digits"; }],
['🔢','LEADING ZEROS (n|len)',function(v){ var p=v.split("|"),n=(p[0]||"").trim(),l=Math.max(1,Math.min(20,parseInt(p[1],10)||6));return n.padStart(l,"0"); }],
['🔢','SCI NOTATION (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";if(!n)return "0";return n.toExponential(3); }],
['🔢','FRACTION (a|b)',function(v){ var p=v.split("|").map(Number);if(p.length<2||p.some(isNaN)||!p[1])return "need a|b";var a=Math.abs(p[0]),b=Math.abs(p[1]);function g(x,y){return y?g(y,x%y):x;}var d=g(a,b)||1;return (p[0]/d)+"/"+(p[1]/d)+" ("+(p[0]/p[1]).toFixed(4)+")"; }],
['🔢','PERCENT TO DECIMAL (p)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need percent";return String(n/100); }],
['🔢','DECIMAL TO PERCENT (d)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need decimal";return (n*100).toFixed(2)+"%"; }],
['🔢','PER MILLE (n)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need a number";return (n/1000).toFixed(4)+" ("+n+" per 1000)"; }],
['🔢','BASIS POINTS (pct)',function(v){ var n=parseFloat(v);if(isNaN(n))return "need percent";return Math.round(n*100)+" bps"; }],
['🔢','SIMPLIFY RATIO (a:b)',function(v){ var p=v.split(/[:|,]/).map(Number);if(p.length<2||p.some(isNaN))return "need a:b";var a=Math.abs(p[0]),b=Math.abs(p[1]);function g(x,y){return y?g(y,x%y):x;}var d=g(a,b)||1;return (p[0]/d)+":"+(p[1]/d); }],
['🔢','PROPORTION (a|b|c)',function(v){ var p=v.split("|").map(Number);if(p.length<3||p.some(isNaN)||!p[0])return "need a|b|c";return (p[1]*p[2]/p[0]).toFixed(4); }],
['📊','AVERAGE LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";var t=0;a.forEach(function(x){t+=x;});return (t/a.length).toFixed(3); }],
['📊','MEDIAN LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";a.sort(function(x,y){return x-y;});var m=Math.floor(a.length/2);return String(a.length%2?a[m]:((a[m-1]+a[m])/2).toFixed(2)); }],
['📊','STDEV LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(a.length<2)return "need 2+ numbers";var t=0;a.forEach(function(x){t+=x;});var m=t/a.length,s=0;a.forEach(function(x){s+=(x-m)*(x-m);});return Math.sqrt(s/a.length).toFixed(4); }],
['📊','MODE LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);}),c={},best=null,bn=0;if(!a.length)return "need numbers";a.forEach(function(x){c[x]=(c[x]||0)+1;if(c[x]>bn){bn=c[x];best=x;}});return best+" x"+bn; }],
['📊','RANGE LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";return "min "+Math.min.apply(null,a)+" · max "+Math.max.apply(null,a)+" · span "+(Math.max.apply(null,a)-Math.min.apply(null,a)); }],
['📊','OUTLIERS (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(a.length<4)return "need 4+ numbers";var s=a.slice().sort(function(x,y){return x-y;}),q1=s[Math.floor(s.length*0.25)],q3=s[Math.floor(s.length*0.75)],iqr=q3-q1,lo=q1-1.5*iqr,hi=q3+1.5*iqr,o=a.filter(function(x){return x<lo||x>hi;});return o.length?o.join(", "):"no outliers"; }],
['📊','NORMALIZE LIST (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";var mn=Math.min.apply(null,a),mx=Math.max.apply(null,a);if(mx===mn)return "all equal";return a.map(function(x){return ((x-mn)/(mx-mn)).toFixed(3);}).join(", "); }],
['📊','SCALE MAX 100 (list)',function(v){ var a=v.split(/[,\\s|]+/).map(Number).filter(function(x){return !isNaN(x);});if(!a.length)return "need numbers";var mx=Math.max.apply(null,a)||1;return a.map(function(x){return Math.round(x/mx*100);}).join(", "); }],
['📊','Z SCORE (x|mean|sd)',function(v){ var p=v.split("|").map(Number);if(p.length<3||p.some(isNaN)||!p[2])return "need x|mean|sd";return ((p[0]-p[1])/p[2]).toFixed(3); }]
];
var QT21=[
['🎨','CSS BUTTON (text)',function(v){ return ".btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:10px;border:1px solid #2a3550;background:#4f8cff;color:#fff;font:600 13px/1 system-ui;cursor:pointer;transition:.15s}"+String.fromCharCode(10)+".btn:hover{filter:brightness(1.1);transform:translateY(-1px)}"; }],
['🎨','CSS INPUT',function(v){ return "input{width:100%;padding:11px 13px;border-radius:10px;border:1px solid #2a3550;background:#0b0f18;color:#e6edf7;font:14px system-ui}input:focus{outline:none;border-color:#4f8cff;box-shadow:0 0 0 3px rgba(79,140,255,.25)}"; }],
['🎨','CSS BADGE (text)',function(v){ return ".badge{display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(79,140,255,.15);color:#8fb6ff;font:600 11px system-ui;border:1px solid rgba(79,140,255,.35)}"; }],
['🎨','CSS ALERT',function(v){ return ".alert{padding:12px 14px;border-radius:12px;border-left:4px solid #f0b429;background:rgba(240,180,41,.1);color:#f7dfa5;font:13px system-ui}"; }],
['🎨','CSS TOOLTIP',function(v){ return "[data-tip]{position:relative}[data-tip]:hover:after{content:attr(data-tip);position:absolute;bottom:130%;left:50%;transform:translateX(-50%);background:#0b0f18;border:1px solid #2a3550;color:#e6edf7;padding:6px 9px;border-radius:8px;font:12px system-ui;white-space:nowrap}"; }],
['🎨','CSS MODAL',function(v){ return ".modal{position:fixed;inset:0;display:grid;place-items:center;background:rgba(2,4,10,.75);backdrop-filter:blur(6px);z-index:9999}.modal>div{background:#0f1522;border:1px solid #1f2a37;border-radius:18px;padding:22px;max-width:420px;width:92%}"; }],
['🎨','CSS SWITCH',function(v){ return ".switch{appearance:none;width:44px;height:24px;border-radius:999px;background:#2a3550;position:relative;cursor:pointer;transition:.2s}.switch:checked{background:#4f8cff}.switch:after{content:\\"\\";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.2s}.switch:checked:after{left:23px}"; }],
['🎨','CSS TABS',function(v){ return ".tabs{display:flex;gap:6px;border-bottom:1px solid #1f2a37}.tabs button{padding:9px 14px;border:0;background:none;color:#93a1b5;cursor:pointer;font:600 12px system-ui}.tabs button.on{color:#8fb6ff;border-bottom:2px solid #4f8cff}"; }],
['🎨','CSS BREADCRUMB',function(v){ return ".crumbs{display:flex;gap:8px;font:12px system-ui;color:#93a1b5}.crumbs a{color:#8fb6ff;text-decoration:none}.crumbs>*+*:before{content:\\"›\\";margin-right:8px;opacity:.5}"; }],
['🎨','CSS PAGINATION',function(v){ return ".pages{display:flex;gap:6px}.pages a{min-width:32px;height:32px;display:grid;place-items:center;border-radius:8px;border:1px solid #1f2a37;color:#cbd5e1;text-decoration:none;font:600 12px system-ui}.pages a.on{background:#4f8cff;border-color:#4f8cff;color:#fff}"; }],
['🎨','CSS AVATAR (init)',function(v){ var i=(v||"PX").trim().slice(0,2).toUpperCase();return ".avatar{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#4f8cff,#8b5cf6);color:#fff;font:700 13px system-ui}.avatar:after{content:\\""+i+"\\"}"; }],
['🎨','CSS SKELETON',function(v){ return ".skel{height:14px;border-radius:7px;background:linear-gradient(90deg,#131a27,#1d2739,#131a27);background-size:200% 100%;animation:sh 1.2s infinite}@keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}"; }],
['🎨','CSS SPINNER',function(v){ return ".spin{width:22px;height:22px;border:2px solid rgba(255,255,255,.15);border-top-color:#4f8cff;border-radius:50%;animation:sp .7s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}"; }],
['🎨','CSS PROGRESS BAR',function(v){ return "progress{appearance:none;width:100%;height:8px;border-radius:999px;overflow:hidden;background:#131a27}progress::-webkit-progress-bar{background:#131a27}progress::-webkit-progress-value{background:linear-gradient(90deg,#4f8cff,#8b5cf6)}"; }],
['🎨','CSS CHIP',function(v){ return ".chip{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#131a27;border:1px solid #2a3550;color:#cbd5e1;font:500 12px system-ui}.chip.on{background:rgba(79,140,255,.18);border-color:#4f8cff;color:#9cc0ff}"; }],
['🎨','CSS DIVIDER',function(v){ return "hr{border:0;height:1px;background:linear-gradient(90deg,transparent,#2a3550,transparent);margin:18px 0}"; }],
['🎨','CSS TWO COL GRID',function(v){ return ".grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}"; }],
['🎨','CSS FLEX CENTER',function(v){ return ".center{display:flex;align-items:center;justify-content:center;min-height:100vh}"; }],
['🎨','CSS STICKY BAR',function(v){ return ".bar{position:sticky;top:0;z-index:50;backdrop-filter:blur(10px);background:rgba(8,12,20,.8);border-bottom:1px solid #1f2a37}"; }],
['🎨','CSS HERO',function(v){ return ".hero{padding:88px 20px;text-align:center;background:radial-gradient(60% 80% at 50% 0%,rgba(79,140,255,.18),transparent)}.hero h1{margin:0 0 10px;font:800 clamp(28px,5vw,54px)/1.1 system-ui;letter-spacing:-1px}"; }],
['🎨','CSS NEON TEXT',function(v){ return ".neon{color:#bff0ff;text-shadow:0 0 6px #4fd6ff,0 0 18px #4fd6ff,0 0 36px #0ea5e9}"; }],
['🎨','CSS LINK UNDERLINE',function(v){ return "a.ul{position:relative;text-decoration:none;color:#8fb6ff}a.ul:after{content:\\"\\";position:absolute;left:0;bottom:-3px;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .25s}a.ul:hover:after{transform:scaleX(1);transform-origin:left}"; }],
['🎨','CSS GRADIENT BORDER',function(v){ return ".gb{border:1px solid transparent;border-radius:14px;background:linear-gradient(#0b0f18,#0b0f18) padding-box,linear-gradient(135deg,#4f8cff,#8b5cf6) border-box}"; }],
['🎨','CSS DARK MODE TOKENS',function(v){ return ":root{--bg:#080c14;--fg:#e6edf7;--card:#0f1522;--line:#1f2a37;--acc:#4f8cff}html.light{--bg:#f5f7fb;--fg:#0b1220;--card:#fff;--line:#dde5f0;--acc:#2563eb}"; }],
['🎨','CSS PRINT',function(v){ return "@media print{body{background:#fff;color:#000}a:after{content:\\" (\\" attr(href) \\")\\"}.no-print{display:none!important}}"; }],
['📃','HTML TABLE (csv)',function(v){ var l=(v||"a,b\\n1,2").trim().split(/\\r?\\n/).filter(Boolean),h=l[0].split(","),b=l.slice(1);return "<table>"+String.fromCharCode(10)+"<thead><tr>"+h.map(function(x){return "<th>"+x.trim()+"</th>";}).join("")+"</tr></thead>"+String.fromCharCode(10)+"<tbody>"+String.fromCharCode(10)+b.map(function(r){return "<tr>"+r.split(",").map(function(c){return "<td>"+c.trim()+"</td>";}).join("")+"</tr>";}).join(String.fromCharCode(10))+String.fromCharCode(10)+"</tbody>"+String.fromCharCode(10)+"</table>"; }],
['📃','HTML DETAILS (title)',function(v){ return "<details><summary>"+(v||"Details").trim()+"</summary>"+String.fromCharCode(10)+"<p>Hidden content here.</p>"+String.fromCharCode(10)+"</details>"; }],
['📃','HTML DIALOG (text)',function(v){ return "<dialog id=\\"dlg\\"><h3>"+(v||"Title").trim()+"</h3><p>Message</p><button onclick=\\"this.closest('dialog').close()\\">Close</button></dialog>"; }],
['📃','HTML VIDEO (url)',function(v){ return "<video src=\\""+(v||"video.mp4").trim()+"\\" controls playsinline preload=\\"metadata\\" width=\\"100%\\"></video>"; }],
['📃','HTML AUDIO (url)',function(v){ return "<audio src=\\""+(v||"audio.mp3").trim()+"\\" controls preload=\\"none\\"></audio>"; }],
['📃','HTML IFRAME (url)',function(v){ return "<iframe src=\\""+(v||"https://example.com").trim()+"\\" title=\\"Embedded\\" loading=\\"lazy\\" style=\\"width:100%;height:420px;border:0\\" allowfullscreen></iframe>"; }],
['📃','HTML FORM (action)',function(v){ return "<form action=\\""+(v||"/submit").trim()+"\\" method=\\"post\\">"+String.fromCharCode(10)+"  <label>Email <input type=\\"email\\" name=\\"email\\" required></label>"+String.fromCharCode(10)+"  <button type=\\"submit\\">Send</button>"+String.fromCharCode(10)+"</form>"; }],
['📃','HTML TEXTAREA (label)',function(v){ return "<label>"+(v||"Message").trim()+"<textarea name=\\"msg\\" rows=\\"5\\" maxlength=\\"2000\\" required></textarea></label>"; }],
['📃','HTML FIELDSET (legend)',function(v){ return "<fieldset><legend>"+(v||"Group").trim()+"</legend><label>Name <input name=\\"name\\"></label></fieldset>"; }],
['📃','HTML NAV (items)',function(v){ var o=v.split(/[,|]+/).filter(Boolean);if(!o.length)o=["Home","Docs"];return "<nav>"+o.map(function(x){return "<a href=\\"#\\">"+x.trim()+"</a>";}).join(" · ")+"</nav>"; }],
['📃','HTML FOOTER',function(v){ return "<footer><p>© "+new Date().getFullYear()+" "+(v||"PAIN EXTERNAL PREMIUM PANEL").trim()+" · All rights reserved.</p></footer>"; }],
['📃','SKIP LINK',function(v){ return "<a href=\\"#main\\" class=\\"skip\\">Skip to content</a>"; }],
['♿','ARIA ROLE (name)',function(v){ var M={button:"button",nav:"navigation",main:"main",dialog:"dialog",alert:"alert",tab:"tab",tabpanel:"tabpanel",menu:"menu",tooltip:"tooltip",search:"search"};return M[(v||"nav").trim().toLowerCase()]||"role=navigation"; }],
['♿','ARIA LABEL (text)',function(v){ return "aria-label=\\""+(v||"Close dialog").trim()+"\\""; }],
['♿','FOCUS RING CSS',function(v){ return ":focus-visible{outline:2px solid #4f8cff;outline-offset:2px;border-radius:6px}"; }],
['♿','ALT TEXT (desc)',function(v){ return "alt=\\""+(v||"Chart showing monthly growth").trim()+"\\""; }],
['♿','SR ONLY CSS',function(v){ return ".sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}"; }],
['✅','CHECK EMAIL (v)',function(v){ return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v.trim())?"VALID":"INVALID"; }],
['✅','CHECK URL (v)',function(v){ return /^https?:\\/\\/[^\\s.]+\\.[^\\s]+$/.test(v.trim())?"VALID":"INVALID"; }],
['✅','CHECK IPV4 (v)',function(v){ var p=v.trim().split(".");if(p.length!==4)return "INVALID";for(var i=0;i<4;i++){var n=parseInt(p[i],10);if(isNaN(n)||n<0||n>255||String(n)!==p[i])return "INVALID";}return "VALID"; }],
['✅','CHECK PHONE (v)',function(v){ return /^\\+?[0-9][0-9\\s-]{6,14}$/.test(v.trim())?"VALID":"INVALID"; }],
['✅','LUHN CHECK (card)',function(v){ var d=v.replace(/\\D/g,"");if(d.length<12)return "INVALID (short)";var s=0,alt=false;for(var i=d.length-1;i>=0;i--){var n=parseInt(d.charAt(i),10);if(alt){n*=2;if(n>9)n-=9;}s+=n;alt=!alt;}return s%10===0?"VALID":"INVALID"; }],
['✅','CHECK UUID (v)',function(v){ return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v.trim())?"VALID":"INVALID"; }],
['✅','CHECK DATE (v)',function(v){ var d=new Date(v.trim());return !isNaN(d.getTime())?"VALID -> "+d.toISOString().slice(0,10):"INVALID"; }],
['✅','CHECK HEX COLOR (v)',function(v){ return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v.trim())?"VALID":"INVALID"; }],
['✅','CHECK JSON (v)',function(v){ try{var d=JSON.parse(v);return "VALID"+(Array.isArray(d)?" (array "+d.length+")":d&&typeof d==="object"?" (object "+Object.keys(d).length+" keys)":"");}catch(e){return "INVALID: "+String(e.message).slice(0,50)} }],
['✅','CHECK BASE64 (v)',function(v){ try{atob(v.replace(/\\s/g,""));return "VALID";}catch(e){return "INVALID";} }],
['✅','CHECK STRONG PASSWORD',function(v){ var s=0;if(v.length>=10)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;return s>=4?"STRONG":s>=3?"MEDIUM":"WEAK ("+s+"/4)"; }],
['✅','CHECK SEMVER (v)',function(v){ return /^\\d+\\.\\d+\\.\\d+(-[0-9A-Za-z.-]+)?$/.test(v.trim())?"VALID":"INVALID"; }],
['✅','CHECK MAC (v)',function(v){ return /^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(v.trim())?"VALID":"INVALID"; }],
['🎨','CSS CARD HOVER',function(v){ return ".card{background:#0f1522;border:1px solid #1f2a37;border-radius:16px;padding:18px;transition:transform .2s,box-shadow .2s}.card:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(0,0,0,.45);border-color:#4f8cff}"; }],
['🎨','CSS GLASS NAV',function(v){ return ".nav{position:sticky;top:0;display:flex;gap:16px;padding:12px 18px;background:rgba(10,14,22,.65);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08)}"; }],
['📃','HTML ORDERED LIST',function(v){ return "<ol>"+String.fromCharCode(10)+v.split(/\\r?\\n/).filter(Boolean).map(function(x){return "  <li>"+x.trim()+"</li>";}).join(String.fromCharCode(10))+String.fromCharCode(10)+"</ol>"; }],
['📃','HTML OPTGROUP (label)',function(v){ var L=(v||"Group").trim();return "<select name=\\"item\\"><optgroup label=\\""+L+"\\"><option>One</option><option>Two</option></optgroup></select>"; }],
['🎨','CSS CARD GRID',function(v){ return ".cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}@media(max-width:520px){.cards{grid-template-columns:1fr}}"; }],
['🎨','CSS TABLE',function(v){ return "table{width:100%;border-collapse:collapse;font:13px system-ui}th,td{padding:10px 12px;text-align:left;border-bottom:1px solid #1f2a37}th{color:#93a1b5;font-weight:600;font-size:11px;letter-spacing:1px;text-transform:uppercase}tr:hover td{background:rgba(79,140,255,.06)}"; }],
['📃','HTML BUTTON (text)',function(v){ return "<button type=\\"button\\" class=\\"btn\\">"+(v||"Click me").trim()+"</button>"; }]
];
var QT22=[
['🤖','RSS XML (title)',function(v){ var t=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return "<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>"+String.fromCharCode(10)+"<rss version=\\"2.0\\"><channel>"+String.fromCharCode(10)+"  <title>"+t+"</title><link>https://painxtools.dpdns.org</link><description>Tools and updates</description><item><title>"+t+" update</title><link>https://painxtools.dpdns.org/changelog</link></item>"+String.fromCharCode(10)+"</channel></rss>"; }],
['🤖','ATOM XML (title)',function(v){ var t=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return "<?xml version=\\"1.0\\" encoding=\\"utf-8\\"?>"+String.fromCharCode(10)+"<feed xmlns=\\"http://www.w3.org/2005/Atom\\"><title>"+t+"</title><updated>"+new Date().toISOString()+"</updated><id>https://painxtools.dpdns.org/</id><entry><title>Latest</title><id>urn:1</id><updated>"+new Date().toISOString()+"</updated></entry></feed>"; }],
['🤖','SECURITY.TXT',function(v){ return "Contact: mailto:security@"+((v||"painxtools.dpdns.org").trim())+String.fromCharCode(10)+"Expires: "+new Date(new Date().getTime()+31536000000).toISOString()+String.fromCharCode(10)+"Preferred-Languages: en, bn"+String.fromCharCode(10)+"Canonical: https://"+((v||"painxtools.dpdns.org").trim())+"/.well-known/security.txt"; }],
['🤖','ADS.TXT',function(v){ return "# ads.txt — no paid inventory"+String.fromCharCode(10)+"placeholder.example.com, pub-0000000000000000, DIRECT"; }],
['🤖','HUMANS.TXT',function(v){ return "/* TEAM */"+String.fromCharCode(10)+"Developer: "+(v||"RAHASIN AHMED").trim()+String.fromCharCode(10)+"Site: PAIN EXTERNAL PREMIUM PANEL"+String.fromCharCode(10)+"/* SITE */"+String.fromCharCode(10)+"Standards: HTML5, CSS3, ES2022"+String.fromCharCode(10)+"Last update: "+new Date().toISOString().slice(0,10); }],
['🤖','WEB MANIFEST (name)',function(v){ var n=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return JSON.stringify({name:n,short_name:n.slice(0,12),start_url:"/",display:"standalone",background_color:"#080c14",theme_color:"#4f8cff",icons:[{src:"/app-icon.png",sizes:"512x512",type:"image/png"}]},null,2); }],
['🤖','BROWSER CONFIG',function(v){ return "<?xml version=\\"1.0\\"?><browserconfig><msapplication><tile><square150x150logo src=\\"/app-icon.png\\"/><TileColor>#080c14</TileColor></tile></msapplication></browserconfig>"; }],
['🤖','SCHEMA ARTICLE (title)',function(v){ var t=(v||"Article title").trim();return "<script type=\\"application/ld+json\\">"+JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:t,datePublished:new Date().toISOString().slice(0,10),author:{"@type":"Person",name:"RAHASIN AHMED"}})+"</scr"+"ipt>"; }],
['🤖','SCHEMA PRODUCT (name)',function(v){ var n=(v||"Product").trim();return "<script type=\\"application/ld+json\\">"+JSON.stringify({"@context":"https://schema.org","@type":"Product",name:n,offers:{"@type":"Offer",price:"0",priceCurrency:"USD",availability:"https://schema.org/InStock"}})+"</scr"+"ipt>"; }],
['🤖','SCHEMA FAQ (q)',function(v){ var q=(v||"What is this?").trim();return "<script type=\\"application/ld+json\\">"+JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:"See the answer in the docs."}}]})+"</scr"+"ipt>"; }],
['🤖','SCHEMA BREADCRUMB (path)',function(v){ var p=v.split("/").filter(Boolean);if(!p.length)p=["home"];var items=p.map(function(x,i){return {"@type":"ListItem",position:i+1,name:x,item:"https://painxtools.dpdns.org/"+p.slice(0,i+1).join("/")};});return "<script type=\\"application/ld+json\\">"+JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items})+"</scr"+"ipt>"; }],
['🤖','SCHEMA ORGANIZATION (name)',function(v){ var n=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return "<script type=\\"application/ld+json\\">"+JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:n,url:"https://painxtools.dpdns.org",logo:"https://painxtools.dpdns.org/app-icon.png"})+"</scr"+"ipt>"; }],
['🤖','CANONICAL (url)',function(v){ var u=(v||"/").trim();return "<link rel=\\"canonical\\" href=\\""+(u.indexOf("http")===0?u:"https://painxtools.dpdns.org"+u)+"\\">"; }],
['🤖','TWITTER CARD (title)',function(v){ var t=(v||"PAIN EXTERNAL PREMIUM PANEL").trim();return "<meta name=\\"twitter:card\\" content=\\"summary_large_image\\"><meta name=\\"twitter:title\\" content=\\""+t+"\\"><meta name=\\"twitter:description\\" content=\\"Free dev tools\\">"; }],
['🔁','REDIRECT LINE (from|to)',function(v){ var p=v.split("|");return (p[0]||"/old").trim()+"  "+(p[1]||"/new").trim()+"  301"; }],
['🔁','NETLIFY REDIRECTS',function(v){ var p=v.split("|");return "# netlify.toml redirects"+String.fromCharCode(10)+"[[redirects]]"+String.fromCharCode(10)+"  from = \\""+(p[0]||"/old").trim()+"\\""+String.fromCharCode(10)+"  to = \\""+(p[1]||"/new").trim()+"\\""+String.fromCharCode(10)+"  status = 301"; }],
['🔁','VERCEL JSON',function(v){ return JSON.stringify({redirects:[{source:(v.split("|")[0]||"/old").trim(),destination:(v.split("|")[1]||"/new").trim(),permanent:true}],headers:[{source:"/(.*)",headers:[{key:"X-Content-Type-Options",value:"nosniff"}]}]},null,2); }],
['🔁','NGINX LOCATION (path)',function(v){ var p=(v||"/api").trim();return "location "+p+" {"+String.fromCharCode(10)+"  proxy_pass http://127.0.0.1:8787;"+String.fromCharCode(10)+"  proxy_set_header Host $host;"+String.fromCharCode(10)+"  proxy_set_header X-Real-IP $remote_addr;"+String.fromCharCode(10)+"}"; }],
['🔁','APACHE LOCATION (path)',function(v){ var p=(v||"/api").trim();return "<Location \\""+p+"\\">"+String.fromCharCode(10)+"  ProxyPass http://127.0.0.1:8787/"+String.fromCharCode(10)+"  ProxyPassReverse http://127.0.0.1:8787/"+String.fromCharCode(10)+"</Location>"; }],
['🔁','HTACCESS RULES',function(v){ return "RewriteEngine On"+String.fromCharCode(10)+"RewriteCond %{HTTPS} off"+String.fromCharCode(10)+"RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]"+String.fromCharCode(10)+"Header set X-Frame-Options \\"SAMEORIGIN\\""+String.fromCharCode(10)+"Header set Referrer-Policy \\"strict-origin-when-cross-origin\\""; }],
['🔁','GITIGNORE NODE',function(v){ return "node_modules/"+String.fromCharCode(10)+"dist/"+String.fromCharCode(10)+".env"+String.fromCharCode(10)+".dev.vars"+String.fromCharCode(10)+".wrangler/"+String.fromCharCode(10)+"*.log"+String.fromCharCode(10)+".DS_Store"; }],
['🔁','GITIGNORE PYTHON',function(v){ return "__pycache__/"+String.fromCharCode(10)+"*.pyc"+String.fromCharCode(10)+".venv/"+String.fromCharCode(10)+"venv/"+String.fromCharCode(10)+".pytest_cache/"+String.fromCharCode(10)+".mypy_cache/"+String.fromCharCode(10)+".env"; }],
['🔁','DOCKERIGNORE',function(v){ return "node_modules"+String.fromCharCode(10)+".git"+String.fromCharCode(10)+"dist"+String.fromCharCode(10)+".env*"+String.fromCharCode(10)+"*.log"+String.fromCharCode(10)+"coverage"; }],
['🔁','GITHUB ACTION (name)',function(v){ var n=(v||"ci").trim();return "name: "+n+String.fromCharCode(10)+"on: [push, pull_request]"+String.fromCharCode(10)+"jobs:"+String.fromCharCode(10)+"  build:"+String.fromCharCode(10)+"    runs-on: ubuntu-latest"+String.fromCharCode(10)+"    steps:"+String.fromCharCode(10)+"      - uses: actions/checkout@v4"+String.fromCharCode(10)+"      - uses: actions/setup-node@v4"+String.fromCharCode(10)+"        with: { node-version: 20 }"+String.fromCharCode(10)+"      - run: npm ci && npm test"; }],
['🔁','GITLAB CI (name)',function(v){ var n=(v||"build").trim();return "stages: ["+n+"]"+String.fromCharCode(10)+n+":"+String.fromCharCode(10)+"  image: node:20"+String.fromCharCode(10)+"  script:"+String.fromCharCode(10)+"    - npm ci"+String.fromCharCode(10)+"    - npm test"; }],
['🔁','MAKEFILE (target)',function(v){ var t=(v||"build").trim();return t+":"+String.fromCharCode(10)+"\\tnpm run "+t+String.fromCharCode(10)+String.fromCharCode(10)+"clean:"+String.fromCharCode(10)+"\\trm -rf dist node_modules"+String.fromCharCode(10)+String.fromCharCode(10)+".PHONY: "+t+" clean"; }],
['🔁','SYSTEMD UNIT (name)',function(v){ var n=(v||"app").trim();return "[Unit]"+String.fromCharCode(10)+"Description="+n+" service"+String.fromCharCode(10)+"After=network.target"+String.fromCharCode(10)+String.fromCharCode(10)+"[Service]"+String.fromCharCode(10)+"ExecStart=/usr/bin/node /opt/"+n+"/index.js"+String.fromCharCode(10)+"Restart=always"+String.fromCharCode(10)+"User=www-data"+String.fromCharCode(10)+String.fromCharCode(10)+"[Install]"+String.fromCharCode(10)+"WantedBy=multi-user.target"; }],
['🔁','LOGROTATE CONFIG (name)',function(v){ var n=(v||"app").trim();return "/var/log/"+n+"/*.log {"+String.fromCharCode(10)+"  daily"+String.fromCharCode(10)+"  rotate 14"+String.fromCharCode(10)+"  compress"+String.fromCharCode(10)+"  missingok"+String.fromCharCode(10)+"  notifempty"+String.fromCharCode(10)+"}"; }],
['🔁','CRONTAB LINE (expr|cmd)',function(v){ var p=v.split("|"),e=(p[0]||"0 3 * * *").trim(),c=p.slice(1).join("|")||"/opt/backup.sh > /var/log/backup.log 2>&1";return e+" "+c; }],
['🔁','K8S INGRESS (host)',function(v){ var h=(v||"example.com").trim();return "apiVersion: networking.k8s.io/v1"+String.fromCharCode(10)+"kind: Ingress"+String.fromCharCode(10)+"metadata: { name: web }"+String.fromCharCode(10)+"spec:"+String.fromCharCode(10)+"  rules:"+String.fromCharCode(10)+"    - host: "+h+String.fromCharCode(10)+"      http:"+String.fromCharCode(10)+"        paths:"+String.fromCharCode(10)+"          - path: /"+String.fromCharCode(10)+"            pathType: Prefix"+String.fromCharCode(10)+"            backend: { service: { name: web, port: { number: 80 } } }"; }],
['🔁','K8S DEPLOYMENT (name)',function(v){ var n=(v||"web").trim();return "apiVersion: apps/v1"+String.fromCharCode(10)+"kind: Deployment"+String.fromCharCode(10)+"metadata: { name: "+n+" }"+String.fromCharCode(10)+"spec:"+String.fromCharCode(10)+"  replicas: 2"+String.fromCharCode(10)+"  selector: { matchLabels: { app: "+n+" } }"+String.fromCharCode(10)+"  template:"+String.fromCharCode(10)+"    metadata: { labels: { app: "+n+" } }"+String.fromCharCode(10)+"    spec: { containers: [ { name: "+n+", image: "+n+":latest, ports: [ { containerPort: 3000 } ] } ] }"; }],
['🔁','HELM VALUES (name)',function(v){ var n=(v||"web").trim();return "replicaCount: 2"+String.fromCharCode(10)+"image:"+String.fromCharCode(10)+"  repository: "+n+String.fromCharCode(10)+"  tag: latest"+String.fromCharCode(10)+"resources:"+String.fromCharCode(10)+"  limits: { cpu: 500m, memory: 512Mi }"; }],
['🔁','ANSIBLE PLAY (name)',function(v){ var n=(v||"setup").trim();return "---"+String.fromCharCode(10)+"- name: "+n+String.fromCharCode(10)+"  hosts: all"+String.fromCharCode(10)+"  become: true"+String.fromCharCode(10)+"  tasks:"+String.fromCharCode(10)+"    - name: Update apt"+String.fromCharCode(10)+"      apt: { update_cache: yes }"; }],
['🔁','NGINX GZIP',function(v){ return "gzip on;"+String.fromCharCode(10)+"gzip_types text/plain text/css application/json application/javascript image/svg+xml;"+String.fromCharCode(10)+"gzip_min_length 1024;"+String.fromCharCode(10)+"gzip_comp_level 6;"; }],
['🔁','NGINX PROXY (host)',function(v){ var h=(v||"api.example.com").trim();return "server {"+String.fromCharCode(10)+"  listen 443 ssl http2;"+String.fromCharCode(10)+"  server_name "+h+";"+String.fromCharCode(10)+"  location / { proxy_pass http://127.0.0.1:8787; }"+String.fromCharCode(10)+"}"; }],
['🔁','ENV SAMPLE (keys)',function(v){ var k=v.split(/[,\\s]+/).filter(Boolean);if(!k.length)k=["API_KEY","DB_URL","PORT"];return k.map(function(x){return x.toUpperCase()+"=";}).join(String.fromCharCode(10)); }],
['🔁','TSCONFIG JSON',function(v){ return JSON.stringify({compilerOptions:{target:"ES2022",module:"ESNext",strict:true,skipLibCheck:true,moduleResolution:"bundler",outDir:"dist"},include:["src"]},null,2); }],
['🔁','PRETTIER RC',function(v){ return JSON.stringify({semi:true,singleQuote:false,printWidth:100,tabWidth:2,trailingComma:"all"},null,2); }],
['🔁','ESLINT RC',function(v){ return JSON.stringify({root:true,env:{browser:true,es2022:true},extends:["eslint:recommended"],parserOptions:{ecmaVersion:2022,sourceType:"module"},rules:{}},null,2); }],
['🤖','ROBOTS AI RULES',function(v){ return "User-agent: GPTBot"+String.fromCharCode(10)+"Disallow: /"+String.fromCharCode(10)+String.fromCharCode(10)+"User-agent: CCBot"+String.fromCharCode(10)+"Disallow: /"+String.fromCharCode(10)+String.fromCharCode(10)+"User-agent: *"+String.fromCharCode(10)+"Allow: /"+String.fromCharCode(10)+"Sitemap: "+(v||"https://painxtools.dpdns.org").trim()+"/sitemap.xml"; }],
['🤖','SITEMAP INDEX',function(v){ var b=(v||"https://painxtools.dpdns.org").trim().replace(/\\/$/,"");return "<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>"+String.fromCharCode(10)+"<sitemapindex xmlns=\\"http://www.sitemaps.org/schemas/sitemap/0.9\\">"+String.fromCharCode(10)+"  <sitemap><loc>"+b+"/sitemap-pages.xml</loc></sitemap>"+String.fromCharCode(10)+"  <sitemap><loc>"+b+"/sitemap-tools.xml</loc></sitemap>"+String.fromCharCode(10)+"</sitemapindex>"; }],
['🤖','HREFLANG SET (langs)',function(v){ var l=v.split(/[,\\s]+/).filter(Boolean);if(!l.length)l=["en","bn"];var u="https://painxtools.dpdns.org";return l.map(function(x){return "<link rel=\\"alternate\\" hreflang=\\""+x+"\\" href=\\""+u+"/"+x+"/\\">";}).join(String.fromCharCode(10))+"<link rel=\\"alternate\\" hreflang=\\"x-default\\" href=\\""+u+"/\\">"; }]
];
function v25mt(){if(document.getElementById('v25mtm'))return;
 var T=[
 ['🎲','DICE',function(b){return function(){b.textContent='🎲 '+ (1+Math.floor(Math.random()*6));};}],
 ['🪙','COIN FLIP',function(b){return function(){b.textContent=Math.random()<.5?'🪙 HEADS':'🪙 TAILS';};}],
 ['🔢','RANDOM 1-100',function(b){return function(){b.textContent='🔢 '+(1+Math.floor(Math.random()*100));};}],
 ['🔐','PASSWORD',function(b){return function(){var cs='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%&*';var p='';for(var i=0;i<16;i++)p+=cs[Math.floor(Math.random()*cs.length)];b.textContent=p;};}],
 ['🆔','UUID',function(b){return function(){var u='xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16);});b.textContent=u;};}],
 ['🔤','BASE64',function(b){return function(){var v=prompt('text to encode:');if(v!==null)b.textContent=btoa(unescape(encodeURIComponent(v)));};}],
 ['#','SHA-256',function(b){return function(){var v=prompt('text to hash:');if(v===null)return;crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(function(d){b.textContent=[...new Uint8Array(d)].map(function(x){return ('0'+x.toString(16)).slice(-2);}).join('');});};}],
 ['⏱','EPOCH → DATE',function(b){return function(){var v=prompt('unix timestamp:');if(v===null)return;b.textContent=new Date(parseInt(v,10)*1000).toISOString().slice(0,19).replace('T',' ');};}],
 ['🎨','COLOR',function(b){return function(){var h='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');b.textContent=h;b.style.color=h;};}],
 ['📱','QR MAKER',function(b){return function(){var v=prompt('text/URL for QR:');if(v===null)return;b.innerHTML='<img alt="qr" src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data='+encodeURIComponent(v)+'" style="width:140px;height:140px;background:#fff;border-radius:8px">';};}],
 ['📝','LOREM',function(b){return function(){var w='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt'.split(' ');var o='';for(var i=0;i<40;i++)o+=w[Math.floor(Math.random()*w.length)]+' ';b.textContent=o;};}],
 ['🔢','WORD COUNT',function(b){return function(){var v=prompt('paste text:');if(v===null)return;var ws=v.trim().split(/\\s+/).filter(Boolean).length;b.textContent='words: '+ws+' — chars: '+v.length;};}],
 ['🔠','CASE',function(b){return function(){var v=prompt('text:');if(v===null)return;b.textContent='UPPER: '+v.toUpperCase()+' | lower: '+v.toLowerCase()+' | Title: '+v.replace(/\\w\\S*/g,function(w){return w[0].toUpperCase()+w.slice(1).toLowerCase();});};}],
 ['📋','JSON FORMAT',function(b){return function(){var v=prompt('paste JSON:');if(v===null)return;try{b.textContent=JSON.stringify(JSON.parse(v),null,2);}catch(e){b.textContent='invalid JSON';}};}],
 ['⏳','STOPWATCH',function(b){return function(){if(b._run){clearInterval(b._iv);b._run=false;return;}b._run=true;var t0=Date.now();b._iv=setInterval(function(){if(!document.body.contains(b)){clearInterval(b._iv);return;}var s=Math.floor((Date.now()-t0)/1000);b.textContent=(Math.floor(s/60))+'m '+(s%60)+'s';},500);};}],
 ['💾','UNIT CONVERT',function(b){return function(){var v=prompt('MB value:');if(v===null)return;var m=parseFloat(v);b.textContent=m+' MB = '+(m/1024).toFixed(3)+' GB = '+(m*1024).toFixed(0)+' KB';};}],
 ['🔁','REVERSE',function(b){return function(){var v=prompt('text:');if(v===null)return;b.textContent=[...v].reverse().join('');};}],
 ['🅰','VOWEL COUNT',function(b){return function(){var v=prompt('text:');if(v===null)return;b.textContent='vowels: '+(v.match(/[aeiouAEIOU]/g)||[]).length;};}],
 ['0b','BIN/HEX',function(b){return function(){var v=prompt('number:');if(v===null)return;var n=parseInt(v,10);if(isNaN(n)){b.textContent='not a number';return;}b.textContent='bin: '+n.toString(2)+' — hex: 0x'+n.toString(16).toUpperCase();};}],
 ['📮','REPEAT',function(b){return function(){var v=prompt('text:');if(v===null)return;b.textContent=(v+' ').repeat(5);};}],
 ['😀','EMOJI',function(b){return function(){var es=['😀','🔥','💀','⚡','💎','👻','🎯','🚀','🎮','🧠','👑','🎲','🍕','🌙','⭐'];b.textContent=es[Math.floor(Math.random()*es.length)]+' '+es[Math.floor(Math.random()*es.length)]+' '+es[Math.floor(Math.random()*es.length)];};}],
 ['📅','DATE DIFF',function(b){return function(){var v=prompt('future date (2026-12-31):');if(v===null)return;var d2=new Date(v+'T00:00:00Z')-Date.now();if(isNaN(d2)||d2<0){b.textContent='invalid/past date';return;}b.textContent=Math.ceil(d2/86400000)+' days left';};}],
 ['₿','CRYPTO',function(b){return function(){fetch('/api/crypto').then(function(r){return r.json()}).then(function(j){b.textContent=j.ok?JSON.stringify(j.rates||j).slice(0,120):'api off';}).catch(function(){b.textContent='api off';});};}],
 ['🌍','MY IP',function(b){return function(){b.textContent='ip: '+(document.getElementById('ipishow')||{}).textContent||'check dashboard';b.textContent='ip visible on dashboard — last login IP row';};}],
 ['📊','SITE STATS',function(b){return function(){fetch('/api/uptime').then(function(r){return r.json()}).then(function(j){b.textContent=j.ok?('uptime '+j.uptimeDays+'d — '+j.downloads+' downloads'):'off';}).catch(function(){b.textContent='off';});};}],
 ['🧮','CALC',function(b){return function(){var v=prompt('math (2+3*4):');if(v===null)return;if(!/^[\\d+\\-*/.() ]+$/.test(v)){b.textContent='numbers and + - * / ( ) only';return;}try{b.textContent=v+' = '+Function('"use strict";return ('+v+')')();}catch(e){b.textContent='invalid';}};}],
['🆔','UUID',function(b){return function(){var h=[];for(var i=0;i<32;i++)h.push('0123456789abcdef'[Math.floor(Math.random()*16)]);h[12]='4';h[16]='89ab'[Math.floor(Math.random()*4)];b.textContent=h.slice(0,8).join('')+'-'+h.slice(8,12).join('')+'-'+h.slice(12,16).join('')+'-'+h.slice(16,20).join('')+'-'+h.slice(20).join('');};}],
['🔐','B64 ENCODE',function(b){return function(){var v=prompt('text to base64:');if(v===null)return;b.textContent=btoa(unescape(encodeURIComponent(v)));};}],
['🔓','B64 DECODE',function(b){return function(){var v=prompt('base64:');if(v===null)return;try{b.textContent=decodeURIComponent(escape(atob(v.trim())));}catch(e){b.textContent='invalid base64';}};}],
['#','SHA-1',function(b){return function(){var v=prompt('text to hash:');if(v===null)return;crypto.subtle.digest('SHA-1',new TextEncoder().encode(v)).then(function(d){b.textContent=[...new Uint8Array(d)].map(function(x){return('0'+x.toString(16)).slice(-2);}).join('');});};}],
['##','SHA-512',function(b){return function(){var v=prompt('text to hash:');if(v===null)return;crypto.subtle.digest('SHA-512',new TextEncoder().encode(v)).then(function(d){b.textContent=[...new Uint8Array(d)].map(function(x){return('0'+x.toString(16)).slice(-2);}).join('').slice(0,128);});};}],
['🔑','PASSWORD GEN',function(b){return function(){var cs='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';var o='';for(var i=0;i<18;i++)o+=cs[Math.floor(Math.random()*cs.length)];b.textContent=o;};}],
['🛡','PW STRENGTH',function(b){return function(){var v=prompt('test a password:');if(v===null)return;var s2=0;if(v.length>=8)s2++;if(v.length>=12)s2++;if(/[A-Z]/.test(v))s2++;if(/[a-z]/.test(v))s2++;if(/[0-9]/.test(v))s2++;if(/[^A-Za-z0-9]/.test(v))s2++;var lb=['very weak','weak','ok','good','strong','very strong','elite'][Math.min(s2,6)];b.textContent=lb+' ('+s2+'/6) — '+v.length+' chars';};}],
['.*','REGEX TEST',function(b){return function(){var p=prompt('pattern (no slashes):');if(p===null)return;var t=prompt('test text:');if(t===null)return;try{var m2=t.match(new RegExp(p,'gi'));b.textContent=m2?(m2.length+' match(es): '+m2.slice(0,8).join(' | ')):'no match';}catch(e){b.textContent='invalid regex';}};}],
['%','URL ENCODE',function(b){return function(){var v=prompt('text/url:');if(v===null)return;b.textContent=encodeURIComponent(v);};}],
['%','URL DECODE',function(b){return function(){var v=prompt('encoded text:');if(v===null)return;try{b.textContent=decodeURIComponent(v);}catch(e){b.textContent='invalid encoding';}};}],
['⏲','NOW EPOCH',function(b){return function(){b.textContent=Math.floor(Date.now()/1000)+' (ms: '+Date.now()+')';};}],
['📆','DATE → EPOCH',function(b){return function(){var v=prompt('date (2026-12-31 18:00):');if(v===null)return;var d2=new Date(v);if(isNaN(d2)){b.textContent='invalid date';return;}b.textContent=Math.floor(d2.getTime()/1000)+' epoch';};}],
['🎲','DICE',function(b){return function(){b.textContent='🎲 '+(1+Math.floor(Math.random()*6))+' + '+(1+Math.floor(Math.random()*6));};}],
['🪙','COIN FLIP',function(b){return function(){b.textContent=Math.random()<0.5?'HEADS 🪙':'TAILS 🪙';};}],
['🎯','PICK ONE',function(b){return function(){var v=prompt('options (comma separated):');if(v===null)return;var a=v.split(',').map(function(x){return x.trim();}).filter(Boolean);if(!a.length){b.textContent='nothing to pick';return;}b.textContent=a[Math.floor(Math.random()*a.length)];};}],
['🔀','SORT LINES',function(b){return function(){var v=prompt('lines:');if(v===null)return;b.textContent=v.split(String.fromCharCode(10)).sort().join(' → ');};}],
['🧹','DEDUPE',function(b){return function(){var v=prompt('lines:');if(v===null)return;var a=[];v.split(String.fromCharCode(10)).forEach(function(x){if(a.indexOf(x)<0)a.push(x);});b.textContent=a.length+' unique — '+a.join(' → ').slice(0,200);};}],
['01','TEXT → BIN',function(b){return function(){var v=prompt('text:');if(v===null)return;var o=[];for(var i=0;i<v.length;i++)o.push(('00000000'+v.charCodeAt(i).toString(2)).slice(-8));b.textContent=o.join(' ').slice(0,220);};}],
['10','BIN → TEXT',function(b){return function(){var v=prompt('binary (8-bit groups):');if(v===null)return;try{b.textContent=v.trim().split(/[ ]+/).map(function(x){return String.fromCharCode(parseInt(x,2));}).join('');}catch(e){b.textContent='invalid binary';}};}],
['🔢','RANDOM NO',function(b){return function(){var a=prompt('min:','1'),z=prompt('max:','100');if(a===null||z===null)return;var lo=parseInt(a,10),hi=parseInt(z,10);if(isNaN(lo)||isNaN(hi)){b.textContent='numbers only';return;}if(hi<lo){var t=lo;lo=hi;hi=t;}b.textContent=String(lo+Math.floor(Math.random()*(hi-lo+1)));};}],
 ];
  T=T.concat(QT.concat(QT2,QT3,QT4,QT5,QT6,QT7,QT8,QT9,QT10,QT11,QT12,QT13,QT14,QT15,QT16,QT17,QT18,QT19,QT20,QT21,QT22).map(function(x){return [x[0],x[1],function(b){return function(){var v=prompt(x[1]+' — input:');if(v===null)return;try{var rr=String(x[2](v));if(rr.indexOf("NaN")>=0||rr.indexOf("undefined")>=0||rr.indexOf("[object Object]")>=0){b.textContent='invalid input';return;}b.textContent=rr===""?"(empty result)":rr;}catch(e){b.textContent='invalid input';}};}];}));
 var m=document.createElement('div');m.id='v25mtm';m.style.cssText='position:fixed;inset:0;background:rgba(2,4,10,.85);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center';
 var grid=T.map(function(t,i){return '<div class="v25tc" data-i="'+i+'" style="cursor:pointer;padding:11px;border:1px solid rgba(255,255,255,.1);border-radius:11px;background:rgba(255,255,255,.04);display:flex;gap:8px;align-items:center"><span style="font-size:16px">'+t[0]+'</span><b style="color:#dfe5ee;font-size:10.5px;letter-spacing:1px">'+t[1]+'</b></div>';}).join('');
 m.innerHTML='<div style="background:#0a0e18;border:1px solid rgba(0,180,255,.3);border-radius:16px;padding:18px;width:min(460px,94vw);max-height:84vh;overflow:auto"><div style="display:flex;align-items:center"><b style="color:#7de8ff;letter-spacing:1.5px;font-size:12px">🧰 MULTITOOL — '+T.length+' MINI TOOLS</b><button id="v25mtx" style="margin-left:auto;border-color:#ff6b6b;color:#ff6b6b;font-size:9px;padding:4px 10px;background:transparent;cursor:pointer;border-radius:9px">✕</button></div><button id="v25mtr" title="random tool" style="float:right;margin-top:10px;font-size:9px;padding:6px 12px;border-radius:8px;border:1px solid rgba(167,139,250,.5);background:rgba(167,139,250,.08);color:#c4b5fd;font-weight:800;cursor:pointer">🎲 RANDOM</button><input id="v25mtq" placeholder="🔎 search tools…" style="width:100%;margin-top:10px;font-size:10px;padding:7px 9px;border-radius:8px;border:1px solid rgba(0,180,255,.35);background:rgba(4,6,12,.7);color:#c9d1e0;outline:none"><div id="v25mtg" style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px">'+grid+'</div><div id="v25mto" style="margin-top:12px;min-height:40px;border:1px dashed rgba(0,180,255,.3);border-radius:10px;padding:10px;font-family:JetBrains Mono,monospace;font-size:10.5px;color:#7de8ff;word-break:break-all">output here…</div></div>';
 document.body.appendChild(m);
 document.getElementById('v25mtx').onclick=function(){m.remove();};
 document.getElementById('v25mtq').addEventListener('input',function(){var q=this.value.toLowerCase();m.querySelectorAll('.v25tc').forEach(function(c2){c2.style.display=c2.textContent.toLowerCase().indexOf(q)>-1?'flex':'none';});});
 document.getElementById('v25mtr').onclick=function(){var cs=m.querySelectorAll('.v25tc');cs[Math.floor(Math.random()*cs.length)].click();};
 m.addEventListener('click',function(e){var c=e.target.closest('.v25tc');if(!c)return;var t=T[parseInt(c.dataset.i,10)];
  var out=document.getElementById('v25mto');out.innerHTML='';
  var b=document.createElement('span');b.style.color='#7de8ff';out.appendChild(b);
  try{t[2](b)();}catch(e){b.textContent='error';}});
}
var mb=document.createElement('button');mb.className='tico';mb.id='v25mtb';mb.title='Multitool (Ctrl+J)';
mb.innerHTML='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
var tc9=document.querySelector('.ticons');if(tc9)tc9.insertBefore(mb,tc9.firstChild);else{var b9=document.querySelector('.bar');if(b9){mb.style.cssText='flex:0 0 36px;width:36px;height:36px';b9.insertBefore(mb,b9.children[b9.children.length-1]);}}
mb.onclick=v25mt;
document.addEventListener('keydown',function(e){if(e.ctrlKey&&(e.key==='j'||e.key==='J')){e.preventDefault();v25mt();}});
// ---- ARCADE: 4 mini games ----
try{
function v25arc(){var m=document.getElementById('v25am');if(m){m.remove();return;}
 m=document.createElement('div');m.id='v25am';m.style.cssText='position:fixed;inset:0;background:rgba(2,4,10,.85);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center';
 m.innerHTML='<div style="background:#0a0e18;border:1px solid rgba(0,180,255,.3);border-radius:16px;padding:18px;width:min(430px,94vw);max-height:86vh;overflow:auto"><div style="display:flex;align-items:center"><b style="color:#7de8ff;letter-spacing:1.5px;font-size:12px">🕹 ARCADE — 4 GAMES</b><button id="v25arx" style="margin-left:auto;border-color:#ff6b6b;color:#ff6b6b;font-size:9px;padding:4px 10px;background:transparent;cursor:pointer;border-radius:9px">✕</button></div><div style="display:flex;gap:6px;margin-top:10px" id="v25atabs"></div><div id="v25gbox" style="margin-top:12px;min-height:250px"></div></div>';
 document.body.appendChild(m);
 document.getElementById('v25arx').onclick=function(){m.remove();};
 var games=[['⏱ REACTION',v25gReact],['🎯 AIM',v25gAim],['⌨ TYPING',v25gTyping],['🃏 MEMORY',v25gMem]];
 var tabs=document.getElementById('v25atabs');
 games.forEach(function(g2){var b=document.createElement('button');b.textContent=g2[0];b.style.cssText='flex:1;font-size:9px;padding:7px 2px;border-radius:8px;border:1px solid rgba(0,180,255,.35);background:rgba(0,180,255,.06);color:#7de8ff;font-weight:800;cursor:pointer';;(function(g3){b.onclick=function(){g3(document.getElementById('v25gbox'));};})(g2[1]);tabs.appendChild(b);});
 games[0][1](document.getElementById('v25gbox'));}
function v25gReact(b2){var best=localStorage.getItem('v25breact')||0;
 b2.innerHTML='<div style="font-size:10px;color:#8a93a8">wait for GREEN then click — fast!</div><div id="v25rb" style="margin-top:10px;height:150px;border-radius:12px;background:rgba(255,107,107,.15);display:flex;align-items:center;justify-content:center;color:#ff6b6b;font-weight:900;font-size:13px;cursor:pointer;border:1px solid rgba(255,107,107,.4)">CLICK TO START</div><div style="font-size:10px;color:#7de8ff;margin-top:8px">best: '+best+' ms</div>';
 var rb=document.getElementById('v25rb'),st=0,t0=0;
 rb.onclick=function(){if(st===0){st=1;rb.textContent='WAIT…';setTimeout(function(){if(st===1){st=2;t0=Date.now();rb.textContent='CLICK NOW!';rb.style.background='rgba(90,220,120,.2)';rb.style.color='#5adc78';}},900+Math.random()*2100);}else if(st===2){st=0;var ms=Date.now()-t0;rb.textContent=ms+' ms — click to retry';var bb=localStorage.getItem('v25breact');if(!bb||ms<parseInt(bb,10)){localStorage.setItem('v25breact',String(ms));rb.textContent+=' ★NEW BEST!';}}else{st=0;rb.textContent='TOO EARLY! click to retry';}};}
function v25gAim(b2){var n=0,t0=0;
 b2.innerHTML='<div style="font-size:10px;color:#8a93a8">shoot 10 targets — fastest total time</div><div style="position:relative;margin-top:10px;height:190px;border-radius:12px;background:rgba(0,180,255,.05);border:1px solid rgba(0,180,255,.3);overflow:hidden"><div id="v25at" style="position:absolute;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#ff6b6b,#a02020);cursor:pointer;box-shadow:0 0 14px rgba(255,107,107,.6);display:none"></div><div id="v25as" style="position:absolute;top:6px;right:10px;font-size:10px;color:#7de8ff"></div></div><div style="font-size:10px;color:#7de8ff;margin-top:8px">best: '+(localStorage.getItem('v25baim')||'—')+' ms</div>';
 var t=document.getElementById('v25at'),s=document.getElementById('v25as');
 function put(){t.style.display='block';t.style.left=(Math.random()*240)+'px';t.style.top=(Math.random()*140)+'px';}
 t.onclick=function(){if(n===0)t0=Date.now();n++;s.textContent=n+'/10';if(n<10){put();}else{var ms=Date.now()-t0;t.style.display='none';s.textContent='done — '+ms+' ms!';var bb=localStorage.getItem('v25baim');if(!bb||ms<parseInt(bb,10))localStorage.setItem('v25baim',String(ms));}};put();}
function v25gTyping(b2){var S=['the quick ghost hunts keys in the dark','pain is temporary but xp is forever','never trust a key that has no hwid lock','raid the leaderboard with daily streaks'];
 var s=S[Math.floor(Math.random()*S.length)];
 b2.innerHTML='<div style="font-size:10px;color:#8a93a8">type this in 10 seconds</div><div style="margin:8px 0;font-size:12px;color:#7de8ff;font-family:monospace">'+s+'</div><input id="v25ti" style="width:100%;font-size:12px;padding:8px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:rgba(4,6,12,.7);color:#c9d1e0;outline:none;font-family:monospace" placeholder="type here…"><div id="v25tt" style="font-size:11px;color:#5adc78;margin-top:8px">10.0s</div>';
 var i2=document.getElementById('v25ti');i2.focus();var t0=Date.now();
 if(window.v25typeIv)clearInterval(window.v25typeIv);var iv=setInterval(function(){var tt=document.getElementById('v25tt');if(!tt||!document.body.contains(i2)){clearInterval(iv);return;}var el=(Date.now()-t0)/1000;if(el>=10){clearInterval(iv);var c=i2.value.length;var wpm=Math.round(c/5*6);var ok2=c>0&&i2.value.trim()===s;tt.textContent='TIME! '+(ok2?'✔ correct':'✘ mismatch')+' — '+wpm+' WPM';i2.disabled=true;i2.style.border=ok2?'1px solid #5adc78':'1px solid #ff6b6b';}else{tt.textContent=(10-el).toFixed(1)+'s';}},100);window.v25typeIv=iv;}
function v25gMem(b2){var E=['💀','🔥','⚡','💎','👻','🎯','🚀','👑'].concat(['💀','🔥','⚡','💎','👻','🎯','🚀','👑']);E.sort(function(){return Math.random()-.5;});
 b2.innerHTML='<div style="font-size:10px;color:#8a93a8">find all 8 pairs</div><div id="v25mg" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px"></div><div id="v25ms" style="font-size:10px;color:#7de8ff;margin-top:8px">moves: 0</div>';
 var g2=document.getElementById('v25mg'),open2=[],mv=0,done=0;
 E.forEach(function(e2){var c=document.createElement('button');c.textContent='❔';c.style.cssText='height:52px;font-size:20px;border-radius:10px;border:1px solid rgba(0,180,255,.3);background:rgba(0,180,255,.06);cursor:pointer';
  c.onclick=function(){if(c._done||open2.length===2||open2.indexOf(c)>-1)return;c.textContent=e2;open2.push(c);
   if(open2.length===2){mv++;document.getElementById('v25ms').textContent='moves: '+mv;var a=open2[0],b3=open2[1];
    if(a.textContent===b3.textContent){a._done=b3._done=true;done++;open2=[];if(done===8)document.getElementById('v25ms').textContent='🎉 SOLVED in '+mv+' moves!';}
    else{setTimeout(function(){a.textContent='❔';b3.textContent='❔';open2=[];},650);}}};
  g2.appendChild(c);});}
var ab=document.createElement('button');ab.className='tico';ab.id='v25arcb';ab.title='Arcade games';
ab.innerHTML='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>';
var ac9=document.querySelector('.ticons');if(ac9)ac9.insertBefore(ab,ac9.firstChild);else{var a9=document.querySelector('.bar');if(a9){ab.style.cssText='flex:0 0 36px;width:36px;height:36px';a9.insertBefore(ab,a9.children[a9.children.length-1]);}}
ab.onclick=v25arc;
// ---- click SFX engine ----
try{var sfxOn=localStorage.getItem('pain_sfx')!=='0';var sfxAC=null;
 window.v25blip=function(){if(!sfxOn)return;try{sfxAC=sfxAC||new (window.AudioContext||window.webkitAudioContext)();var o=sfxAC.createOscillator(),g2=sfxAC.createGain();o.type='sine';o.frequency.value=880;g2.gain.value=.03;o.connect(g2);g2.connect(sfxAC.destination);o.start();o.stop(sfxAC.currentTime+.07);}catch(e){}};
 document.addEventListener('click',function(e){if(e.target.closest('BUTTON,.tico,.act'))window.v25blip();});}catch(e){}
// ---- zen CSS ----
try{var zs=document.createElement('style');zs.textContent='body.zenmode .bar,body.zenmode .ticons,body.zenmode footer,body.zenmode .plogo{display:none!important}';document.head.appendChild(zs);}catch(e){}
// ---- word of the day (home) ----
try{if(location.pathname==='/'){var W2=[['phantom','a silent ghost of the leaderboard'],['reaper','collector of lost XP'],['glitch','a happy little accident'],['nightfall','when the hunt begins'],['overclock','push it past the limit'],['cipher','the code that hides the code'],['checksum','proof the file is pure'],['hwid','the fingerprint of your machine'],['streak','XP never sleeps'],['void','where 404s go to party']];
 var wI=0;var wT=setInterval(function(){var st2=document.getElementById('v25strip');if(!st2)return;clearInterval(wT);if(document.getElementById('v25wotd'))return;var d2=Math.floor(Date.now()/86400000);var w=W2[d2%W2.length];
 var fs=document.createElement('style');fs.textContent='body{animation:v25fin .5s ease}@keyframes v25fin{from{opacity:0}}';document.head.appendChild(fs);
 var el=document.createElement('div');el.id='v25wotd';el.style.cssText='margin-top:8px;font-size:10px;color:#8a93a8;letter-spacing:1px';
 el.innerHTML='📖 WORD OF THE DAY: <b style="color:#7de8ff">'+w[0].toUpperCase()+'</b> — '+w[1];
 st2.parentNode.insertBefore(el,st2.nextSibling);
 var el2=document.createElement('div');el2.id='v25fchip';el2.style.cssText='margin-top:5px;font-size:10px;color:#8a93a8;letter-spacing:1px';
 var dN=Math.ceil((new Date('2027-01-01T00:00:00Z')-Date.now())/86400000);
 el2.innerHTML='&#129517; <b style="color:#5adc78">200+ FEATURES LIVE</b> &middot; &#8987; <b style="color:#7de8ff">'+dN+' days to 2027</b> &middot; <a href="/changelog" style="color:#7de8ff;text-decoration:none">changelog</a> &middot; <a href="/faq" style="color:#7de8ff;text-decoration:none">faq</a>';
 st2.parentNode.insertBefore(el2,st2.nextSibling);},1300);}}catch(e){}
// ---- favicon ghost on idle ----
try{var idleT=Date.now(),idleOn=false,origT=document.title,fv=document.querySelector('link[rel="icon"]'),origF=fv?fv.href:'';
 function idleReset(){idleT=Date.now();if(idleOn){idleOn=false;document.title=origT;if(fv)fv.href=origF;}}
 ['mousemove','keydown','click','scroll'].forEach(function(ev){document.addEventListener(ev,idleReset,{passive:true});});
 setInterval(function(){if(Date.now()-idleT>40000&&!idleOn){idleOn=true;document.title='👻 are you there?';if(fv)fv.href='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>👻</text></svg>';}},5000);}catch(e){}
}catch(e){}
}catch(e){}

// ---- DASHBOARD ACTION GRID ----
try{
function v25retryG(fn,n2){var t=setInterval(function(){try{fn();}catch(e){clearInterval(t);}},1300);}
v25retryG(function(){if(!document.getElementById('xpw1'))return false;if(document.getElementById('v25agrid'))return true;
 var g=document.createElement('div');g.id='v25agrid';g.style.cssText='display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-top:10px';
 var acts=[['📤','EXPORT',function(){try{v24export();}catch(e){}}],
  ['📊','CSV',function(){var a=document.createElement('a');a.href='/api/my/export.csv';a.download='data.csv';document.body.appendChild(a);a.click();a.remove();}],
  ['📇','TXT',function(){var a=document.createElement('a');a.href='/api/my/export.txt';a.download='card.txt';document.body.appendChild(a);a.click();a.remove();}],
  ['💠','BADGES',function(){try{v25shop();}catch(e){}}],
  ['👻','GHOST',function(){try{v25ghost();}catch(e){}}],
  ['🎟','RAFFLE',function(){try{v25raffle();}catch(e){}}],
  ['💬','DISCORD',function(){open('https://discord.gg/FrgXuJdxzB','_blank');}],
  ['🔗','REF LINK',function(){try{v24copyRef();}catch(e){}}],
  ['🧰','TOOLS',function(){try{v25mt();}catch(e){}}]];
 acts.forEach(function(a2){var b=document.createElement('button');b.innerHTML=a2[0]+'<br>'+a2[1];b.style.cssText='font-size:8.5px;letter-spacing:1px;padding:8px 2px;border-radius:9px;border:1px solid rgba(0,180,255,.3);background:rgba(0,180,255,.06);color:#7de8ff;font-weight:800;cursor:pointer';
  b.onclick=a2[2];g.appendChild(b);});
 var xg=document.getElementById('xpw1');if(xg)xg.appendChild(g);
 // ---- API KEY + WEBHOOK cards (hybridkodr style) ----
 if(!document.getElementById('v25akc')){
  var akc=document.createElement('div');akc.id='v25akc';akc.style.cssText='margin-top:10px;border:1px solid rgba(0,180,255,.25);border-radius:12px;padding:11px;background:rgba(0,180,255,.04)';
  akc.innerHTML='<b style="color:#7de8ff;font-size:10px;letter-spacing:1.5px">🔑 PERSONAL API KEY</b><div id="v25akv" style="font-family:JetBrains Mono,monospace;font-size:10px;color:#c9d1e0;margin:6px 0;word-break:break-all">loading…</div><div style="display:flex;gap:6px"><button id="v25akcp" style="flex:1;font-size:9px;padding:6px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:transparent;color:#7de8ff;font-weight:800;cursor:pointer">COPY</button><button id="v25akcr" style="flex:1;font-size:9px;padding:6px;border-radius:8px;border:1px solid #ff6b6b;background:transparent;color:#ff6b6b;font-weight:800;cursor:pointer">ROTATE</button></div><div style="font-size:9px;color:#8a93a8;margin-top:5px">verify: POST /api/my/apikey/verify {key}</div>';
  xg.appendChild(akc);
  var akv=document.getElementById('v25akv');
  fetch('/api/my/apikey').then(function(r){return r.json()}).then(function(j){if(j.ok)akv.textContent=j.key.slice(0,12)+'••••••••'+j.key.slice(-6);else akv.textContent='login needed';}).catch(function(){akv.textContent='offline';});
  document.getElementById('v25akcp').onclick=function(){fetch('/api/my/apikey').then(function(r){return r.json()}).then(function(j){if(!j.ok)return;var full=j.key;akv.textContent=full;try{navigator.clipboard.writeText(full).catch(function(){});}catch(e){}this.toastMsg&&toastMsg('🔑 key copied — keep it secret!');});};
  document.getElementById('v25akcr').onclick=function(){fetch('/api/my/apikey',{method:'POST'}).then(function(r){return r.json()}).then(function(j){if(j.ok){akv.textContent=j.key;toastMsg('🔁 '+j.msg);}});};
 }
 if(!document.getElementById('v25whc')){
  var whc=document.createElement('div');whc.id='v25whc';whc.style.cssText='margin-top:8px;border:1px solid rgba(90,220,120,.25);border-radius:12px;padding:11px;background:rgba(90,220,120,.04)';
  whc.innerHTML='<b style="color:#5adc78;font-size:10px;letter-spacing:1.5px">⚡ LOGIN WEBHOOK</b><div style="font-size:9px;color:#8a93a8;margin:4px 0">your URL gets a POST every time you log in</div><div style="display:flex;gap:6px;margin-top:5px"><input id="v25whi" placeholder="https://discord.com/api/webhooks/…" style="flex:1;font-size:10px;padding:7px 9px;border-radius:8px;border:1px solid rgba(90,220,120,.4);background:rgba(4,6,12,.7);color:#c9d1e0;outline:none;font-family:inherit"><button id="v25whs" style="font-size:9px;padding:6px 12px;border-radius:8px;border:1px solid rgba(90,220,120,.5);background:transparent;color:#5adc78;font-weight:800;cursor:pointer">SAVE</button></div><button id="v25wht" style="margin-top:5px;font-size:9px;padding:5px 10px;border-radius:8px;border:1px solid rgba(90,220,120,.4);background:transparent;color:#5adc78;font-weight:800;cursor:pointer">SEND TEST</button>';
  xg.appendChild(whc);
  fetch('/api/my/webhook').then(function(r){return r.json()}).then(function(j){if(j.ok&&j.hook)document.getElementById('v25whi').value=j.hook;}).catch(function(){});
  function v25whsave(){var u2=document.getElementById('v25whi').value.trim();fetch('/api/my/webhook',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:u2})}).then(function(r){return r.json()}).then(function(j){toastMsg('⚡ '+j.msg);});}
  document.getElementById('v25whs').onclick=v25whsave;
  document.getElementById('v25wht').onclick=v25whsave;
 }
 // ---- public profile card ----
 if(!document.getElementById('v25ppc')){
  var ppc=document.createElement('div');ppc.id='v25ppc';ppc.style.cssText='margin-top:8px;border:1px solid rgba(125,232,255,.2);border-radius:12px;padding:11px;background:rgba(125,232,255,.04)';
  ppc.innerHTML='<b style="color:#7de8ff;font-size:10px;letter-spacing:1.5px">🌐 PUBLIC PROFILE</b><div style="font-size:9px;color:#8a93a8;margin:4px 0">share your card — QR included</div><div style="display:flex;gap:6px"><button id="v25ppb" style="flex:1;font-size:9px;padding:6px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:transparent;color:#7de8ff;font-weight:800;cursor:pointer">OPEN</button><button id="v25ppc2" style="flex:1;font-size:9px;padding:6px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:transparent;color:#7de8ff;font-weight:800;cursor:pointer">COPY LINK</button><button id="v25pgrad" style="flex:1;font-size:9px;padding:6px;border-radius:8px;border:1px solid rgba(0,180,255,.4);background:transparent;color:#7de8ff;font-weight:800;cursor:pointer">🎨 GRAD</button></div>';
  xg.appendChild(ppc);
  var ppU='';
  fetch('/api/session').then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.username)ppU=j.username;}).catch(function(){});
  document.getElementById('v25ppb').onclick=function(){open('/profile?u='+encodeURIComponent(ppU),'_blank');};
  document.getElementById('v25ppc2').onclick=function(){try{navigator.clipboard.writeText(location.origin+'/profile?u='+encodeURIComponent(ppU)).then(function(){toastMsg('🔗 profile link copied!');}).catch(function(){toastMsg('copy failed');});}catch(e){}};
  var grads=['linear-gradient(135deg,#38b6ff,#00e5ff)','linear-gradient(135deg,#a78bfa,#ff6bd5)','linear-gradient(135deg,#5adc78,#00e5ff)','linear-gradient(135deg,#ff6b6b,#ffc44d)'];var gi=0;
  document.getElementById('v25pgrad').onclick=function(){gi=(gi+1)%grads.length;fetch('/api/my/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({grad:grads[gi]})}).then(function(r){return r.json()}).then(function(j){if(j.ok){var av=document.querySelector('#uinfo .pav');if(av)av.style.background=grads[gi];toastMsg('🎨 gradient set!');}});};
 }
 // ---- broadcast toast ----
 fetch('/api/broadcast').then(function(r){return r.json()}).then(function(j){var bc=j&&j.broadcast;if(j.ok&&bc&&bc.msg&&localStorage.getItem('pain_bc')!==String(bc.id)){localStorage.setItem('pain_bc',String(bc.id));toastMsg('📢 '+bc.msg);}}).catch(function(){});
 // ---- XP sparkline (last 7 days) ----
 if(!document.getElementById('v25spark')){fetch('/api/my/logs').then(function(r){return r.json()}).then(function(j){if(!j.ok||!j.items||!j.items.length)return;var days={};j.items.forEach(function(it){if(it.event!=='LOGIN OK')return;var d2=String(it.ts).slice(0,10);days[d2]=(days[d2]||0)+1;});
  var out='';var max2=1;var arr=[];for(var i2=6;i2>=0;i2--){var d3=new Date(Date.now()-i2*86400000).toISOString().slice(0,10);arr.push([d3,days[d3]||0]);if((days[d3]||0)>max2)max2=days[d3]||0;}
  arr.forEach(function(p2){var h=Math.max(3,Math.round((p2[1]/max2)*34));out+='<span title="'+p2[0]+': '+p2[1]+' logins" style="display:inline-block;width:18px;height:'+h+'px;background:linear-gradient(#7de8ff,#38b6ff);border-radius:3px;margin-right:3px"></span>';});
  var sp=document.createElement('div');sp.id='v25spark';sp.style.cssText='margin-top:8px;font-size:9px;color:#8a93a8;letter-spacing:1px';
  sp.innerHTML='📈 LAST 7 DAYS LOGINS<br><span style="display:flex;align-items:flex-end;height:36px;margin-top:4px">'+out+'</span>';
  xg.appendChild(sp);}).catch(function(){});
 }
 // ---- POLL widget ----
 if(!document.getElementById('v25polc')){fetch('/api/poll').then(function(r){return r.json()}).then(function(j){if(!j.ok||!j.poll)return;var p=j.poll;
  var pc=document.createElement('div');pc.id='v25polc';pc.style.cssText='margin-top:8px;border:1px solid rgba(255,196,77,.3);border-radius:12px;padding:11px;background:rgba(255,196,77,.05)';
  var bh='<b style="color:#ffc44d;font-size:10px;letter-spacing:1.5px">&#128499; SITE POLL</b><div style="font-size:11px;color:#dfe5ee;margin:6px 0">'+p.q+'</div>';
  if(p.my>=0){var tot=p.total||1;var oh='';p.opts.forEach(function(o,i2){var n=(p.counts&&p.counts[String(i2)])||0;var pct=Math.round(n*100/tot);oh+='<div style="margin:5px 0"><div style="display:flex;font-size:10px;color:#a8b0c0"><span>'+o+(i2===p.my?' (your vote)':'')+'</span><span style="margin-left:auto;color:#7de8ff">'+pct+'%</span></div><div style="height:7px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:3px"><div style="height:100%;width:'+pct+'%;border-radius:4px;background:linear-gradient(90deg,#38b6ff,#00e5ff)"></div></div></div>';});
   pc.innerHTML=bh+oh+'<div style="font-size:9px;color:#8a93a8">'+p.total+' vote(s)</div>';}
  else{var ob='';p.opts.forEach(function(o,i2){ob+='<button class="v25pv" data-i="'+i2+'" style="display:block;width:100%;text-align:left;font-size:10px;padding:8px 10px;margin:4px 0;border-radius:9px;border:1px solid rgba(255,196,77,.4);background:rgba(255,196,77,.06);color:#ffc44d;font-weight:800;cursor:pointer">'+o+'</button>';});
   pc.innerHTML=bh+ob+'<div style="font-size:9px;color:#8a93a8">one vote per account</div>';
   pc.querySelectorAll('.v25pv').forEach(function(b2){b2.onclick=function(){fetch('/api/poll',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({choice:parseInt(b2.dataset.i,10)})}).then(function(r){return r.json()}).then(function(j2){toastMsg('VOTE: '+j2.msg);var old2=document.getElementById('v25polc');if(old2)old2.remove();});};});}
  xg.appendChild(pc);}).catch(function(){});}
 // ---- TIME CAPSULE widget ----
 if(!document.getElementById('v25capc')){fetch('/api/my/capsule').then(function(r){return r.json()}).then(function(j){if(!j.ok)return;
  var cc=document.createElement('div');cc.id='v25capc';cc.style.cssText='margin-top:8px;border:1px solid rgba(167,139,250,.3);border-radius:12px;padding:11px;background:rgba(167,139,250,.05)';
  if(j.state==='empty'){cc.innerHTML='<b style="color:#c4b5fd;font-size:10px;letter-spacing:1.5px">&#8987; TIME CAPSULE</b><div style="font-size:9px;color:#8a93a8;margin:4px 0">send a message to future you</div><textarea id="v25capm" rows="2" placeholder="dear future me" style="width:100%;font-size:10px;padding:7px;border-radius:8px;border:1px solid rgba(167,139,250,.4);background:rgba(4,6,12,.7);color:#c9d1e0;outline:none;resize:vertical;font-family:inherit"></textarea><div style="display:flex;gap:6px;margin-top:6px"><select id="v25capd" style="flex:1;font-size:10px;padding:6px;border-radius:8px;border:1px solid rgba(167,139,250,.4);background:#0a0e18;color:#c9d1e0"><option value="1">1 day</option><option value="7">7 days</option><option value="30">30 days</option><option value="90">90 days</option></select><button id="v25capgo" style="font-size:9px;padding:6px 12px;border-radius:8px;border:1px solid rgba(167,139,250,.5);background:transparent;color:#c4b5fd;font-weight:800;cursor:pointer">BURY</button></div>';
   xg.appendChild(cc);document.getElementById('v25capgo').onclick=function(){fetch('/api/my/capsule',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({msg:document.getElementById('v25capm').value,days:parseInt(document.getElementById('v25capd').value,10)})}).then(function(r){return r.json()}).then(function(j2){toastMsg(j2.ok?j2.msg:('X '+j2.msg));var o2=document.getElementById('v25capc');if(o2&&j2.ok)o2.remove();});};}
  else if(j.state==='locked'){cc.innerHTML='<b style="color:#c4b5fd;font-size:10px;letter-spacing:1.5px">&#8987; TIME CAPSULE</b><div style="font-size:11px;color:#a8b0c0;margin-top:6px">locked - opens in <b style="color:#c4b5fd">'+j.daysLeft+' day(s)</b></div>';xg.appendChild(cc);}
  else{cc.innerHTML='<b style="color:#c4b5fd;font-size:10px;letter-spacing:1.5px">&#8987; CAPSULE OPENED!</b><div style="font-size:11px;color:#dfe5ee;margin-top:6px;font-style:italic">'+String(j.msg||'').replace(/[<>&]/g,'')+'</div>';xg.appendChild(cc);toastMsg('your time capsule opened!');}}).catch(function(){});}
 // ---- SAVE PROFILE CARD as PNG ----
 if(!document.getElementById('v25scb')){
  var scb=document.createElement('button');scb.id='v25scb';scb.textContent='SAVE PROFILE CARD (PNG)';scb.style.cssText='width:100%;margin-top:8px;font-size:9.5px;letter-spacing:1px;padding:9px;border-radius:10px;border:1px solid rgba(0,180,255,.4);background:rgba(0,180,255,.06);color:#7de8ff;font-weight:800;cursor:pointer';
  scb.onclick=function(){fetch('/api/session').then(function(r){return r.json()}).then(function(j){if(!j.ok)return;var u=j.username;fetch('/api/pubprofile?u='+encodeURIComponent(u)).then(function(r){return r.json()}).then(function(pj){if(!pj.ok)return;var pf=pj.profile||{};
   var cv=document.createElement('canvas');cv.width=600;cv.height=280;var x2=cv.getContext('2d');
   var gr=x2.createLinearGradient(0,0,600,280);gr.addColorStop(0,'#04060c');gr.addColorStop(1,'#0a1224');x2.fillStyle=gr;x2.fillRect(0,0,600,280);
   x2.strokeStyle='rgba(0,180,255,.5)';x2.lineWidth=2;x2.strokeRect(8,8,584,264);
   x2.fillStyle='#7de8ff';x2.font='bold 17px sans-serif';x2.fillText('PAIN EXTERNAL PREMIUM PANEL',30,42);
   var av=x2.createLinearGradient(30,70,110,150);av.addColorStop(0,'#38b6ff');av.addColorStop(1,'#00e5ff');x2.fillStyle=av;x2.beginPath();x2.arc(80,110,40,0,7);x2.fill();
   x2.fillStyle='#04121e';x2.font='bold 36px sans-serif';x2.fillText(u.charAt(0).toUpperCase(),66,124);
   x2.fillStyle='#dfe5ee';x2.font='bold 26px sans-serif';x2.fillText(u,140,100);
   x2.fillStyle='#7de8ff';x2.font='12px monospace';x2.fillText((pf.title||'HUNTER'),140,122);
   x2.fillStyle='#5adc78';x2.font='bold 15px monospace';x2.fillText((pj.xp||0)+' XP  .  LEVEL '+(pj.level||1),140,152);
   x2.fillStyle='#8a93a8';x2.font='11px monospace';x2.fillText('member since '+new Date(Date.now()-(pj.days||0)*86400000).toISOString().slice(0,10),140,176);
   x2.fillText('painxtools.dpdns.org',30,252);
   var a=document.createElement('a');a.download='painxtools-card-'+u+'.png';a.href=cv.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove();toastMsg('card saved as PNG!');});});};
  xg.appendChild(scb);}
},12);
}catch(e){}
}());</script>

<script>(function(){
function mk(){if(document.getElementById('v28ov'))return document.getElementById('v28ov');
var st=document.createElement('style');
st.textContent='#v28ov{position:fixed;inset:0;z-index:999999;background:radial-gradient(circle at 50% 40%,rgba(0,140,255,.09),transparent 60%),linear-gradient(165deg,#05080d,#0b1220);display:none;align-items:center;justify-content:center;flex-direction:column;gap:16px;opacity:0;transition:opacity .3s ease}#v28ov.show{opacity:1}#v28ov .row{display:flex;gap:.35em;font-weight:900;font-size:clamp(22px,5vw,36px);letter-spacing:4px;font-family:Consolas,monospace;color:#fff}#v28ov .l{display:inline-block;opacity:0;transform:translateY(26px) scale(.8);transition:opacity .4s ease,transform .5s cubic-bezier(.2,.9,.3,1.2)}#v28ov .l.in{opacity:1;transform:none}#v28ov .bar{width:220px;height:3px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}#v28ov .fill{height:100%;width:0;background:linear-gradient(90deg,#38b6ff,#00e5ff);transition:width .9s cubic-bezier(.3,.8,.3,1)}#v28ov .tag{font-size:10px;letter-spacing:3px;color:#7de8ff;font-family:Consolas,monospace}';
document.head.appendChild(st);
var ov=document.createElement('div');ov.id='v28ov';
var w='PAIN EXTERNAL PREMIUM PANEL',ls='';
for(var i=0;i<w.length;i++){ls+='<span class="l" style="transition-delay:'+(i*55)+'ms">'+(w.charAt(i)===' '?'&nbsp;':w.charAt(i))+'</span>';}
ov.innerHTML='<div class="row">'+ls+'</div><div class="bar"><div class="fill"></div></div><div class="tag">SECURE &middot; PREMIUM &middot; TRUSTED</div>';
document.body.appendChild(ov);return ov;}
function showLetters(ov){var ls=ov.querySelectorAll('.l');for(var i=0;i<ls.length;i++)ls[i].classList.add('in');ov.querySelector('.fill').style.width='100%';}
function resetLetters(ov){var ls=ov.querySelectorAll('.l');for(var i=0;i<ls.length;i++)ls[i].classList.remove('in');ov.querySelector('.fill').style.width='0';}
function hide(ov){ov.classList.remove('show');setTimeout(function(){ov.style.display='none';resetLetters(ov);},450);}
var ov=mk();if(!ov)return;
var hasIntro=!!document.getElementById('ist');
if(!hasIntro){ov.style.display='flex';requestAnimationFrame(function(){ov.classList.add('show');showLetters(ov);});setTimeout(function(){hide(ov);},1050);}
document.addEventListener('click',function(e){
var el=e.target;
while(el&&el.nodeType===1&&el.tagName!=='A')el=el.parentNode;
if(!el||el.nodeType!==1)return;
var href=el.getAttribute('href')||'';
if(!href||href.charAt(0)!=='/'||href.charAt(1)==='/')return;
if(el.getAttribute('target')==='_'+'blank')return;
e.preventDefault();
ov.style.display='flex';ov.classList.add('show');showLetters(ov);
setTimeout(function(){location.href=href;},920);
},true);
})();</script></body></html>`;
