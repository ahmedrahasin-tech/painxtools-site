export const HOME_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>PAIN AUTH — NEW DUMPER PRO</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#04060c"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="PAIN X"><link rel="manifest" href="/manifest.json"><link rel="icon" type="image/png" href="/app-icon.png"><link rel="apple-touch-icon" href="/app-icon.png"><meta name="description" content="PAIN EXTERNAL PREMIUM PANEL — NEW DUMPER PRO: premium Il2Cpp dumper, AOB scanner and memory tools for Free Fire. HWID locked, auto-updating, protected by PAIN AUTH. Join our Discord community!"><meta property="og:title" content="PAIN EXTERNAL PREMIUM PANEL — NEW DUMPER PRO"><meta property="og:description" content="Premium Free Fire reverse-engineering toolkit — HWID locked, auto-updating, 24/7 Discord support. Download now!"><meta property="og:type" content="website"><meta property="og:url" content="https://painxtools.dpdns.org/"><meta property="og:image" content="https://painxtools.dpdns.org/og.png"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#7c4dff"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet"><link rel="icon" type="image/png" href="data:image/png;base64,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">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#09090b;color:#c8cdd8;font-family:'Plus Jakarta Sans','Segoe UI',Arial,sans-serif;min-height:100vh;overflow-x:hidden;background-image:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px);background-size:44px 44px}
body::before{content:'';position:fixed;left:-160px;top:-180px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(0,140,255,.20),transparent 70%);filter:blur(70px);animation:orb1 22s ease-in-out infinite alternate;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;right:-200px;top:360px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(0,230,140,.12),transparent 70%);filter:blur(80px);animation:orb2 26s ease-in-out infinite alternate;pointer-events:none;z-index:0}
@keyframes orb1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(140px,90px) scale(1.2)}100%{transform:translate(40px,190px) scale(.94)}}
@keyframes orb2{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-150px,-80px) scale(1.14)}100%{transform:translate(-50px,-180px) scale(1.26)}}
@keyframes hueShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shineSweep{0%{transform:translateX(-120%)}60%,100%{transform:translateX(240%)}}
@keyframes pulseGlow{0%,100%{box-shadow:0 0 24px rgba(88,101,242,.25)}50%{box-shadow:0 0 44px rgba(88,101,242,.45)}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes gradMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}
.rv.rv-in{opacity:1;transform:translateY(0)}
/* ---- glass core ---- */
.glass{background:linear-gradient(145deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.14);border-radius:20px;backdrop-filter:blur(24px) saturate(1.5);-webkit-backdrop-filter:blur(24px) saturate(1.5);box-shadow:0 12px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.16),inset 0 -1px 0 rgba(0,0,0,.25);position:relative;overflow:hidden}
.glass::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)}
.glass::after{content:'';position:absolute;top:-60%;left:-60%;width:220%;height:220%;background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.06),transparent 50%);pointer-events:none}
/* ---- nav ---- */
.bar{background:rgba(12,12,20,.55);border-bottom:1px solid rgba(255,255,255,.09);padding:14px 26px;display:flex;align-items:center;gap:16px;position:sticky;top:0;z-index:9;backdrop-filter:blur(22px) saturate(1.6);-webkit-backdrop-filter:blur(22px) saturate(1.6);box-shadow:0 10px 34px rgba(0,0,0,.5)}
.bar::after{content:'';position:absolute;left:0;bottom:-1px;height:1.5px;width:100%;background:linear-gradient(90deg,transparent,#38b6ff,#5ac8ff,#5adc78,transparent);opacity:.8}
.bar h1{color:#e8e8f5;font-size:19px;letter-spacing:2px;text-shadow:0 0 18px rgba(0,180,255,.6)}
.tag{background:linear-gradient(135deg,#38b6ff,#5ac8ff);color:#0d0d13;font-weight:800;font-size:11px;padding:4px 12px;border-radius:12px;box-shadow:0 0 14px rgba(0,180,255,.45)}
.bar 
.bar a{font-size:12.5px;font-weight:bold;text-decoration:none;padding:8px 16px;border-radius:10px;border:1px solid transparent;transition:.25s}
.bar a.n{color:#aab0c0;border:1px solid rgba(255,255,255,.12)}
.bar a.n:hover{color:#fff;border-color:rgba(0,180,255,.6);background:rgba(0,180,255,.1)}
.bar a.p{color:#38b6ff;border-color:rgba(0,180,255,.55)}
.bar a.p:hover{background:#38b6ff;color:#0d0d13;box-shadow:0 0 18px rgba(0,180,255,.5)}
/* ---- hero ---- */
.hero{perspective:900px;text-align:center;padding:70px 26px 44px;position:relative;margin:18px 18px 0;border:1px solid rgba(255,255,255,.1);border-radius:32px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0) 45%),radial-gradient(ellipse at 50% -30%,rgba(0,180,255,.18),transparent 62%),rgba(6,9,16,.5);box-shadow:0 30px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08);overflow:hidden}
.glow{position:absolute;left:50%;top:90px;width:620px;height:220px;transform:translateX(-50%);background:radial-gradient(ellipse,rgba(0,180,255,.22),transparent 70%);pointer-events:none}


.hero:hover 
.sub{color:#8a92a3;font-size:15.5px;margin-top:24px;line-height:1.85;max-width:640px;margin-left:auto;margin-right:auto}
.sub b{color:#5ac8ff}
.chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px}
.chip{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#dcd9ee;font-size:12.5px;padding:7px 16px;border-radius:22px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 4px 14px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.14);transition:.25s}
.chip:hover{border-color:#38b6ff;transform:translateY(-3px);box-shadow:0 8px 22px rgba(0,180,255,.28)}
.cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:30px}
.cta a{display:inline-block;text-decoration:none;font-weight:800;font-size:15px;padding:15px 32px;border-radius:30px;transition:.3s;letter-spacing:.5px}
.cta a.main{background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 12px 34px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.2)}
.cta a.main:hover{background:rgba(0,180,255,.18);border-color:rgba(0,180,255,.7);transform:translateY(-3px) scale(1.03);box-shadow:0 16px 42px rgba(0,140,255,.55)}
.cta a.dc{background:linear-gradient(135deg,#5865F2,#7289da);color:#fff;box-shadow:0 10px 30px rgba(88,101,242,.4),inset 0 1px 0 rgba(255,255,255,.3)}
.cta a.dc:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 16px 42px rgba(88,101,242,.6)}
/* ---- live stats ---- */
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;max-width:1000px;margin:34px auto 0;padding:0 20px}
.stat{padding:22px 14px;text-align:center}
.stat b{display:block;font-size:26px;font-weight:900;background:linear-gradient(120deg,#fff,#7de8ff,#5ac8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{color:#8a92a3;font-size:11.5px;letter-spacing:1.5px;text-transform:uppercase}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#3bd16f;box-shadow:0 0 10px #3bd16f;margin-right:6px;animation:dotPulse 1.8s ease-in-out infinite}
/* ---- sections ---- */
.sec{text-align:center;margin:54px 0 8px;font-size:13px;color:#38b6ff;letter-spacing:4px;text-transform:uppercase}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;max-width:1050px;margin:40px auto;padding:0 20px}
.card{background:linear-gradient(150deg,rgba(255,255,255,.055),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:24px;text-align:center;backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);box-shadow:0 10px 30px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.14);transform-style:preserve-3d;transition:transform .35s,box-shadow .35s,border-color .35s}
.card:hover{transform:rotateY(8deg) rotateX(5deg) translateZ(16px) scale(1.045);border-color:rgba(0,180,255,.6);box-shadow:-14px 14px 34px rgba(0,0,0,.55),0 0 36px rgba(0,180,255,.3)}
.card .ic{font-size:36px;filter:drop-shadow(0 0 14px rgba(0,180,255,.55));transform:translateZ(28px);display:inline-block}
.card h3{color:#eceaf8;font-size:15px;margin:12px 0 8px;letter-spacing:.5px;transform:translateZ(20px)}
.card p{color:#8a92a3;font-size:12.5px;line-height:1.7;transform:translateZ(12px)}
/* ---- wide cards ---- */
.support{max-width:780px;margin:26px auto 60px;padding:0 20px;text-align:center}
.dcard{background:linear-gradient(150deg,rgba(255,255,255,.055),rgba(255,255,255,.015));border:1px solid rgba(0,180,255,.35);border-radius:20px;padding:34px 24px;backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);box-shadow:0 0 46px rgba(88,101,242,.18),inset 0 1px 0 rgba(255,255,255,.16);animation:pulseGlow 5s ease-in-out infinite}
.dcard h3{color:#fff;font-size:22px;margin-bottom:10px}
.dcard p{color:#8a92a3;font-size:13px;line-height:1.85;margin-bottom:18px}
.dbtn{display:inline-block;text-decoration:none;font-weight:800;padding:13px 28px;border-radius:12px;background:linear-gradient(135deg,#38b6ff,#5ac8ff);color:#0d0d13;box-shadow:0 8px 26px rgba(0,140,255,.35),inset 0 1px 0 rgba(255,255,255,.4);transition:.3s;letter-spacing:.5px}
.dbtn:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 14px 38px rgba(0,140,255,.5)}
.dcb{display:inline-block;text-decoration:none;font-weight:800;padding:13px 28px;border-radius:12px;background:linear-gradient(135deg,#5865F2,#7289da);color:#fff;box-shadow:0 8px 26px rgba(88,101,242,.35),inset 0 1px 0 rgba(255,255,255,.3);transition:.3s}
.dcb:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 14px 38px rgba(88,101,242,.55)}
.mut{color:#8a92a3}
/* ---- discord live ---- */
.dclive{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;max-width:640px;margin:22px auto 26px;padding:0 20px}
.dcfeat{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:1000px;margin:30px auto;padding:0 20px}
.dfeat{background:linear-gradient(150deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(88,101,242,.3);border-radius:16px;padding:22px;text-align:left;backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 8px 26px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12);transition:.3s}
.dfeat:hover{transform:translateY(-4px);border-color:rgba(88,101,242,.7);box-shadow:0 14px 36px rgba(88,101,242,.25)}
.dfeat .fi{font-size:26px;margin-bottom:10px;filter:drop-shadow(0 0 10px rgba(88,101,242,.6))}
.dfeat b{color:#e8e6f5;font-size:14px;display:block;margin-bottom:6px}
.dfeat small{color:#8a92a3;font-size:12px;line-height:1.7}
.dfeat.safe{border-color:rgba(90,220,120,.35)}
.dfeat.safe:hover{border-color:rgba(90,220,120,.7);box-shadow:0 14px 36px rgba(90,220,120,.2)}
.wid{max-width:860px;margin:10px auto 0;padding:0 20px}
.wid iframe{width:100%;height:400px;border:0;border-radius:18px;box-shadow:0 0 50px rgba(88,101,242,.25);background:#0d0d15}
.perm{color:#8a92a3;font-size:11.5px;margin-top:12px}
.invite-code{display:inline-block;margin-top:8px;background:rgba(255,255,255,.06);border:1px dashed rgba(0,180,255,.4);color:#7de8ff;font-weight:bold;font-size:14px;padding:9px 20px;border-radius:12px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);letter-spacing:1px}
/* ---- tool row ---- */
.toolrow{display:flex;align-items:center;gap:18px;text-align:left;flex-wrap:wrap}
.tn{font-size:19px;font-weight:900;color:#fff;letter-spacing:1px;text-shadow:0 0 16px rgba(0,180,255,.5)}
.td{color:#8a92a3;font-size:12.5px;line-height:1.7;flex:1;min-width:220px}
/* ---- bottom ---- */
.choice{max-width:520px;margin:20px auto 50px;padding:0 20px}
.big{display:block;text-align:center;text-decoration:none;font-weight:900;font-size:16px;padding:18px;border-radius:16px;letter-spacing:1px;transition:.3s}
.big span{display:block;font-size:10.5px;font-weight:normal;margin-top:5px;opacity:.75;letter-spacing:0}
.big.grn{background:linear-gradient(135deg,rgba(0,180,255,.16),rgba(90,200,255,.1));border:1px solid rgba(0,180,255,.5);color:#a8e2ff;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 0 30px rgba(0,180,255,.15),inset 0 1px 0 rgba(255,255,255,.2)}
.big.grn:hover{transform:translateY(-3px);box-shadow:0 0 44px rgba(0,180,255,.35)}
.foot{text-align:center;padding:30px 16px 40px;border-top:1px solid rgba(255,255,255,.07);background:rgba(12,12,20,.5);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-size:12px;line-height:2}
.floatdc{position:fixed;right:22px;bottom:22px;z-index:99;display:flex;align-items:center;gap:9px;background:rgba(20,22,38,.75);border:1px solid rgba(88,101,242,.55);color:#dde0ff;text-decoration:none;font-weight:800;font-size:13px;padding:12px 20px;border-radius:30px;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 10px 34px rgba(88,101,242,.35),inset 0 1px 0 rgba(255,255,255,.2);animation:floaty 3.2s ease-in-out infinite;transition:.3s}
.floatdc:hover{transform:scale(1.06);box-shadow:0 14px 44px rgba(88,101,242,.55)}
.badge{display:inline-block;padding:6px 18px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#dcd9ee;font-size:12px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
@media(max-width:640px){.bar .links a.n{display:none}.hero{padding-top:54px}}

/* ---- left tab rail ---- */
.rail{position:fixed;left:14px;top:50%;transform:translateY(-50%);width:64px;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 0;z-index:10;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.22);border-radius:26px;backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25)}
.rail .rlogo{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;background:linear-gradient(135deg,rgba(0,180,255,.25),rgba(0,230,140,.15));border:1px solid rgba(0,180,255,.5);box-shadow:0 0 18px rgba(0,180,255,.35);margin-bottom:2px}
.rail a{width:46px;height:46px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:#c7cede;text-decoration:none;font-size:0;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);transition:.25s}
.rail a .ri{font-size:19px}
.rail a:hover{color:#0a0c12;background:#fff;border-color:#fff;transform:scale(1.1)}
.rail .rsp{flex:1}

@media(max-width:900px){.rail{display:none}}

/* ---- bg particle flow + click ripple ---- */
#fx{position:fixed;inset:0;pointer-events:none;z-index:2}
.ripple{position:fixed;width:16px;height:16px;border-radius:50%;border:2px solid rgba(0,200,255,.55);box-shadow:0 0 18px rgba(0,200,255,.5);pointer-events:none;z-index:98;transform:translate(-50%,-50%) scale(0);animation:rip .9s ease-out forwards}
@keyframes rip{to{transform:translate(-50%,-50%) scale(15);opacity:0}}
.si{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.chip .si{width:14px;height:14px;vertical-align:-2px}.rail a .si{width:19px;height:19px}.ic .si{width:32px;height:32px;color:#5ac8ff}.fi .si{width:24px;height:24px;color:#5ac8ff}.tag,.chip,.invite-code,#dlname,#dlmeta,.ttitle,.tbody{font-family:'JetBrains Mono',monospace}.dfeat small{display:block;margin-top:1px}.pbadge2{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#5adc78,#00e5ff);color:#04060c;font-weight:900;font-size:10px;letter-spacing:1.5px;padding:5px 14px;border-radius:12px;box-shadow:0 6px 20px rgba(0,230,140,.4);white-space:nowrap}.price{font-size:34px;font-weight:900;color:#fff;font-family:'JetBrains Mono',monospace;margin:4px 0 0}.price small{font-size:13px;color:#8a92a3;font-weight:600;font-family:'Plus Jakarta Sans',sans-serif}.pfeat{list-style:none;padding:0;margin:14px 0 4px;text-align:left}.pfeat li{color:#a8b0c0;font-size:12.5px;line-height:2}.pfeat li:before{content:'✓';color:#5adc78;font-weight:900;margin-right:8px}.card{position:relative}.term{max-width:620px;margin:36px auto 0;background:rgba(4,6,12,.82);border:1px solid rgba(0,180,255,.25);border-radius:14px;overflow:hidden;text-align:left;box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 44px rgba(0,180,255,.12);backdrop-filter:blur(14px)}.tbar{display:flex;gap:6px;align-items:center;padding:9px 12px;background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.07)}.tdot{width:10px;height:10px;border-radius:50%}.tdr{background:#ff5f57}.tdy{background:#febc2e}.tdg{background:#28c840}.ttitle{margin-left:8px;color:#8a92a3;font-size:11px}.tbody{padding:14px 16px;height:148px;overflow:hidden;color:#9ff2b8;font-size:12.5px;line-height:1.95}.tbody .ok{color:#5adc78}@keyframes dotPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.72)}}
#intro{position:fixed;inset:0;z-index:999;background:radial-gradient(ellipse at 50% 42%,#0a1020 0%,#04060c 70%);display:flex;align-items:center;justify-content:center;overflow:hidden;transition:opacity .55s ease,visibility .55s}#icv{position:absolute;inset:0;width:100%;height:100%}.iw{position:relative;text-align:center;z-index:2}.iring{position:absolute;left:50%;top:50%;border-radius:50%;pointer-events:none;mix-blend-mode:screen}.ir1{width:340px;height:340px;margin:-170px 0 0 -170px;background:conic-gradient(from 0deg,transparent 0 55%,rgba(125,255,60,.95) 62%,transparent 70%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));animation:irspin 1.1s linear infinite;filter:drop-shadow(0 0 12px rgba(125,255,60,.8))}.ir2{width:460px;height:460px;margin:-230px 0 0 -230px;background:conic-gradient(from 180deg,transparent 0 60%,rgba(0,200,255,.9) 68%,transparent 76%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:irspin 1.6s linear infinite reverse;filter:drop-shadow(0 0 12px rgba(0,200,255,.7))}.ir3{width:560px;height:560px;margin:-280px 0 0 -280px;background:conic-gradient(from 90deg,transparent 0 70%,rgba(125,255,60,.55) 78%,transparent 86%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:irspin 2.3s linear infinite;filter:drop-shadow(0 0 10px rgba(125,255,60,.5))}@keyframes irspin{to{transform:rotate(360deg)}}.ilogo2{position:relative;width:92px;height:92px;border-radius:20px;box-shadow:0 0 40px rgba(0,180,255,.6);animation:islam1 .55s cubic-bezier(.2,.9,.3,1.4) both}.islam{margin:14px 0 0;font-weight:900;font-size:30px;letter-spacing:7px;background:linear-gradient(180deg,#ffffff 25%,#9fb0c5 55%,#5a6b80 90%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 0 30px rgba(0,180,255,.35);animation:islam2 .6s cubic-bezier(.2,.9,.3,1.25) .12s both}.isub{font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:3px;color:#7dff8c;margin-top:8px;animation:ifade .4s .35s both}.ist{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:1.5px;color:#5adc78;min-height:16px;margin-top:18px;animation:ifade .3s .45s both}#iskip{position:fixed;right:18px;bottom:18px;background:transparent;border:1px solid rgba(255,255,255,.25);color:#8a93a8;font-size:11px;padding:7px 16px;border-radius:18px;cursor:pointer;letter-spacing:1.5px;transition:.25s;font-weight:bold;z-index:3}#iskip:hover{color:#fff;border-color:#5ac8ff;background:rgba(0,180,255,.1)}#intro.gone{opacity:0;visibility:hidden;pointer-events:none}@keyframes islam1{0%{transform:scale(2.4);opacity:0;filter:blur(14px)}60%{filter:blur(0)}100%{transform:scale(1);opacity:1;filter:blur(0)}}@keyframes islam2{0%{transform:scale(1.7);opacity:0;letter-spacing:14px}100%{transform:scale(1);opacity:1;letter-spacing:7px}}@keyframes ifade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}body .entr{opacity:0;transform:translateY(28px);transition:opacity .75s cubic-bezier(.2,.7,.3,1),transform .75s cubic-bezier(.2,.7,.3,1)}body.in .entr{opacity:1;transform:none}.spot{position:absolute;inset:0;border-radius:inherit;background:radial-gradient(300px circle at var(--sx,50%) var(--sy,50%),rgba(0,180,255,.14),transparent 62%);opacity:0;transition:opacity .3s;pointer-events:none;z-index:0}.card:hover .spot{opacity:1}.card:hover{border-color:rgba(0,180,255,.55)}.trun{margin-left:auto;background:rgba(0,180,255,.14);border:1px solid rgba(0,180,255,.4);color:#5ac8ff;font-family:'JetBrains Mono',monospace;font-size:10px;padding:4px 11px;border-radius:12px;cursor:pointer;letter-spacing:1px;transition:.25s;font-weight:bold}.trun:hover{background:rgba(0,180,255,.3);color:#fff;box-shadow:0 0 16px rgba(0,180,255,.3)}.stbar{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;max-width:940px;margin:34px auto 0;padding:0 16px}.spill{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.04);border:1px solid rgba(90,220,120,.3);border-radius:14px;padding:11px 16px;backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(0,0,0,.35)}.spill b{color:#fff;font-size:12.5px;letter-spacing:1.4px;white-space:nowrap}.spill small{color:#8a92a3;font-size:10.5px;letter-spacing:.7px;white-space:nowrap}.spill .stx{display:flex;align-items:center;gap:8px}.spill .sdiv{color:#4a5464;font-weight:900;font-size:12px;flex:none}#stVersion{cursor:pointer}#stVersion:hover{filter:brightness(1.3)}#chdr{position:fixed;inset:0;z-index:210;display:none;align-items:center;justify-content:center;background:rgba(2,4,10,.7);backdrop-filter:blur(6px)}#chdr.on{display:flex}.chbox{width:min(520px,92vw);max-height:82vh;overflow-y:auto;background:rgba(10,13,22,.97);border:1px solid rgba(0,180,255,.35);border-radius:18px;box-shadow:0 30px 90px rgba(0,0,0,.65)}.chhead{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.08);color:#fff;font-weight:900;letter-spacing:2px;font-size:13px}#chx{background:none;border:none;color:#8a93a8;font-size:22px;cursor:pointer;line-height:1}#chx:hover{color:#fff}.chbody{padding:16px 18px}.chv{margin-bottom:18px}.chtag{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:10.5px;padding:3px 10px;border-radius:10px;border:1px solid rgba(0,180,255,.4);color:#5ac8ff;margin-bottom:6px}.chtag.cur{background:rgba(90,220,120,.12);border-color:#5adc78;color:#5adc78}.chtag.next{border-style:dashed;color:#e2c45a;border-color:rgba(226,196,90,.4)}.chv ul{margin:6px 0 0;padding-left:18px;color:#a8b0c0;font-size:12.5px;line-height:1.95}.kcin{background:rgba(255,255,255,.05);border:1px solid rgba(0,180,255,.25);color:#fff;padding:11px 14px;border-radius:10px;width:100%;font-family:'JetBrains Mono',monospace;font-size:12.5px;outline:none;box-sizing:border-box;transition:.25s}.kcin:focus{border-color:#38b6ff;box-shadow:0 0 0 3px rgba(0,180,255,.15)}#cmdk{position:fixed;inset:0;z-index:300;display:none;background:rgba(2,4,10,.65);backdrop-filter:blur(6px)}#cmdk.on{display:flex;align-items:flex-start;justify-content:center;padding-top:13vh}.ckbox{width:min(480px,92vw);background:rgba(10,13,22,.97);border:1px solid rgba(0,180,255,.35);border-radius:14px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.65)}#ckin{width:100%;background:transparent;border:none;outline:none;color:#fff;padding:14px 16px;font-size:14px;border-bottom:1px solid rgba(255,255,255,.08);box-sizing:border-box}.cklist{max-height:300px;overflow-y:auto;padding:6px}.cki{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:10px;cursor:pointer;color:#c8cdd8;font-size:13.5px;transition:.15s}.cki:hover,.cki.on{background:rgba(0,180,255,.15);color:#fff}.cki svg{width:16px;height:16px;flex:none}.ckhint{padding:8px 14px;color:#6a7183;font-size:10px;border-top:1px solid rgba(255,255,255,.06);font-family:'JetBrains Mono',monospace;letter-spacing:1px}#gate{position:fixed;inset:0;z-index:180;display:none;align-items:center;justify-content:center;background:rgba(2,4,10,.7);backdrop-filter:blur(6px)}#gate.on{display:flex}.gbox{position:relative;width:min(420px,92vw);background:rgba(10,13,22,.97);border:1px solid rgba(0,180,255,.35);border-radius:18px;padding:26px 24px;box-shadow:0 30px 90px rgba(0,0,0,.65);text-align:center}.gbox h3{margin:0 0 8px;color:#fff;letter-spacing:2px;font-size:17px}.gbox p{font-size:12.5px;line-height:1.75;margin:0 0 6px}.gbox .dcb{display:block;margin-top:10px;width:100%;text-align:center}.galt{background:transparent!important;border:1px solid rgba(0,180,255,.4)}.galt2{background:transparent!important;border:1px solid rgba(90,220,120,.4)}#gx{position:absolute;right:12px;top:10px;background:none;border:none;color:#8a93a8;font-size:22px;cursor:pointer;line-height:1}#gx:hover{color:#fff}input:focus,textarea:focus,select:focus{border-color:#38b6ff!important;box-shadow:0 0 0 3px rgba(0,180,255,.2),0 0 22px rgba(0,180,255,.3)!important;outline:none!important;background:rgba(0,140,255,.06)!important;transition:box-shadow .2s,border-color .2s,background .2s}.grid.bento{grid-template-columns:repeat(4,1fr)}.grid.bento .span2{grid-column:span 2;text-align:left;padding:26px}.grid.bento .span2 .ic{margin-left:0}.grid.bento .span2 h3{font-size:20px}@media(max-width:980px){.grid.bento{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.grid.bento{grid-template-columns:1fr}.grid.bento .span2{grid-column:auto}}.faqw{max-width:820px;margin:40px auto;padding:0 20px;display:flex;flex-direction:column;gap:10px}.fqi{background:linear-gradient(150deg,rgba(255,255,255,.05),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.12);border-radius:14px;backdrop-filter:blur(16px);overflow:hidden;transition:border-color .25s}.fqi:hover{border-color:rgba(0,180,255,.4)}.fqi[open]{border-color:rgba(0,180,255,.55)}.fqi summary{list-style:none;cursor:pointer;padding:15px 18px;color:#e8e8f5;font-weight:700;font-size:13.5px;letter-spacing:.4px;display:flex;align-items:center;gap:10px}.fqi summary::-webkit-details-marker{display:none}.fqi summary:before{content:"+";color:#5ac8ff;font-weight:900;font-size:16px;width:18px;flex:none}.fqi[open] summary:before{content:"−"}.fqi p{padding:0 18px 16px 46px;color:#a8b0c0;font-size:12.5px;line-height:1.85;margin:0}.appwrap{max-width:1050px;margin:46px auto 0;padding:0 20px;text-align:center}.apptag{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:2px;color:#5ac8ff;border:1px solid rgba(0,180,255,.35);border-radius:12px;padding:5px 14px;margin-bottom:14px;background:rgba(0,180,255,.08)}.appwin{max-width:640px;margin:0 auto;background:rgba(8,10,17,.92);border:1px solid rgba(0,180,255,.3);border-radius:16px;overflow:hidden;box-shadow:0 0 60px rgba(0,180,255,.18),0 30px 80px rgba(0,0,0,.6);text-align:left}.awbar{display:flex;align-items:center;gap:8px;padding:10px 14px;background:rgba(255,255,255,.045);border-bottom:1px solid rgba(255,255,255,.08)}.awd{width:11px;height:11px;border-radius:50%;display:inline-block}.awtitle{margin-left:8px;color:#e8e8f5;font-size:12px;font-weight:700;letter-spacing:.6px}.awver{margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:10px;color:#5adc78;border:1px solid rgba(90,220,120,.4);border-radius:9px;padding:2px 9px}.awtabs{display:flex;gap:6px;padding:9px 14px;border-bottom:1px solid rgba(255,255,255,.06)}.awt{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:1px;color:#8a93a8;padding:4px 12px;border-radius:8px;border:1px solid transparent}.awt.on{color:#5ac8ff;border-color:rgba(0,180,255,.45);background:rgba(0,180,255,.1)}.awbody{padding:10px 14px 14px}.awrow{display:grid;grid-template-columns:56px 1fr 96px;gap:10px;padding:7px 8px;border-radius:8px;font-family:'JetBrains Mono',monospace;font-size:11px;color:#a8b0c0;animation:awrow 4.2s infinite ease-in-out}.awrow:nth-child(odd){background:rgba(255,255,255,.03)}.awrow.awhead{animation:none;color:#6a7183;letter-spacing:1.5px;font-size:10px;border-bottom:1px solid rgba(255,255,255,.07);border-radius:0;padding-bottom:9px}.ok2{color:#5adc78;text-align:right}.awrow:not(.awhead) span:nth-child(2){color:#c8cdd8}.awfoot{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.07);font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.8px;color:#8a93a8}@keyframes awrow{0%,100%{opacity:.25;transform:translateX(-6px)}12%,80%{opacity:1;transform:none}}.cpyb{margin-left:10px;background:rgba(0,180,255,.12);border:1px solid rgba(0,180,255,.4);color:#5ac8ff;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:1px;padding:4px 12px;border-radius:10px;cursor:pointer;transition:.25s;font-weight:bold}.cpyb:hover{background:rgba(0,180,255,.28);color:#fff}.cpyb.done{background:rgba(90,220,120,.15);border-color:#5adc78;color:#5adc78}.rlogo{color:#e8e8f5}
html{background:#04060c}
body{overscroll-behavior:none}
.side{height:100dvh}
/* ===== LIVE FEED ===== */
.feedwrap{max-width:940px;margin:20px auto 0;padding:0 16px}
.feedhead{display:flex;align-items:center;gap:9px;font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:2.2px;color:#5adc78;margin-bottom:10px}
.fdot{width:8px;height:8px;border-radius:50%;background:#5adc78;box-shadow:0 0 10px #5adc78;animation:dotPulse 1.8s ease-in-out infinite}
.feedlist{display:flex;flex-direction:column;gap:7px}
.frow{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px 14px;font-size:12.5px;color:#c8cdd8;animation:feedin .4s ease both}
.frow b{color:#7de8ff;font-family:'JetBrains Mono',monospace;font-size:12px}
.frow .ft{margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:10px;color:#6a7183;white-space:nowrap}
@keyframes feedin{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
.countdown{display:flex;align-items:center;gap:11px;justify-content:center;margin:22px auto 0;width:max-content;max-width:94vw;background:rgba(0,180,255,.08);border:1px solid rgba(0,180,255,.35);border-radius:26px;padding:11px 20px;font-family:'JetBrains Mono',monospace;box-shadow:0 0 26px rgba(0,180,255,.15)}
.countdown svg{width:16px;height:16px;color:#7de8ff;flex:none}
.countdown b{font-size:10.5px;letter-spacing:2px;color:#7de8ff;font-weight:800}
.countdown span{font-size:14px;color:#fff;letter-spacing:1.5px;font-weight:700}
.fvisits{margin-left:auto;color:#8a93a8;letter-spacing:1.2px;font-weight:700}
.tgrid{max-width:1050px;margin:26px auto 0;padding:0 20px;display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.tcard{position:relative;background:rgba(8,11,19,.9);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:18px;text-align:left;backdrop-filter:blur(14px);transition:.25s;display:flex;flex-direction:column;gap:10px}
.tcard:hover{border-color:rgba(0,180,255,.5);box-shadow:0 16px 40px rgba(0,180,255,.14);transform:translateY(-3px)}
.tch{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,180,255,.12);border:1px solid rgba(0,180,255,.4);color:#5ac8ff;flex:none}
.tch svg{width:22px;height:22px}
.tchead{display:flex;align-items:center;gap:12px}
.tchead .tcname{font-weight:800;color:#fff;font-size:14.5px;letter-spacing:.4px;line-height:1.3}
.tver{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:10px;color:#5adc78;border:1px solid rgba(90,220,120,.4);background:rgba(90,220,120,.08);border-radius:9px;padding:2px 9px;margin-top:5px}
.tw{position:absolute;top:14px;right:14px;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1.6px;color:#5adc78;font-weight:800}
.tw:before{content:'● ';animation:dotPulse 1.8s ease-in-out infinite}
.tnotes{color:#a8b0c0;font-size:12px;line-height:1.7;margin:0}
.tcfoot{display:flex;align-items:center;gap:10px;margin-top:auto;padding-top:10px;border-top:1px solid rgba(255,255,255,.07)}
.tby{display:flex;align-items:center;gap:7px;color:#8a93a8;font-size:11px}
.tby .tsav{width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:11px}
.tcard .dbtn{margin-left:auto;font-size:11.5px;padding:10px 18px;border-radius:20px;background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e;font-weight:800;text-decoration:none;letter-spacing:.6px;transition:.25s}
.tcard .dbtn:hover{box-shadow:0 10px 30px rgba(90,220,120,.35)}
@media(max-width:760px){.tgrid{grid-template-columns:1fr}}
.tempty{text-align:center;color:#6a7183;font-size:12.5px;padding:22px;border:1px dashed rgba(0,180,255,.25);border-radius:14px;max-width:600px;margin:26px auto 0}
.geohead{max-width:1050px;margin:26px auto 0;padding:0 20px;display:flex;align-items:center;gap:10px;color:#e8e8f5;font-weight:800;letter-spacing:1.5px;font-size:12.5px}
.geolist{max-width:1050px;margin:10px auto 0;padding:0 20px;display:flex;flex-wrap:wrap;gap:10px}
.geopill{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.04);border:1px solid rgba(0,180,255,.28);border-radius:14px;padding:10px 16px;backdrop-filter:blur(10px);transition:.25s}
.geopill:hover{border-color:rgba(0,180,255,.6);box-shadow:0 0 18px rgba(0,180,255,.2)}
.geopill .gf{font-size:19px}
.geopill .gn{color:#c8cdd8;font-size:12px;font-weight:700;letter-spacing:.5px}
.geopill .gn2{color:#6a7183;font-size:9.5px;font-family:'JetBrains Mono',monospace;letter-spacing:1px;display:block;margin-top:2px}
.geopill .gnum{margin-left:auto;color:#5adc78;font-family:'JetBrains Mono',monospace;font-size:11px}
.cryptob{max-width:1050px;margin:36px auto 0;padding:0 20px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap}
.ctag{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:2px;color:#e2c45a;border:1px dashed rgba(226,196,90,.5);border-radius:12px;padding:7px 14px;background:rgba(226,196,90,.07)}
.ct{font-size:12px;color:#8a92a3;letter-spacing:.5px}
.ct b{color:#c8cdd8;margin-right:6px}
.ct span{color:#5adc78;font-family:'JetBrains Mono',monospace}
.cdiv{color:#4a5464;font-weight:900}
.freebox{max-width:760px;margin:26px auto 0;padding:30px 28px;text-align:center;background:linear-gradient(160deg,rgba(90,220,120,.07),rgba(255,255,255,.02));border:1px solid rgba(90,220,120,.4);border-radius:20px;box-shadow:0 0 44px rgba(90,220,120,.1)}
.freebox h3{color:#fff;font-size:22px;letter-spacing:1.5px;margin:12px 0 10px}
.freebox .fdesc{color:#b8c0d0;font-size:13px;line-height:1.9;margin:0 auto 18px;max-width:560px}
.fbadge{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:2px;padding:6px 16px;border-radius:20px;background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e;font-weight:900;box-shadow:0 0 24px rgba(90,220,120,.4)}
.flist{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:16px}
.flist span{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:7px 13px;color:#a8b0c0;font-size:11.5px}
/* Skeleton loaders */
.skeleton{background:linear-gradient(90deg,rgba(255,255,255,.05) 25%,rgba(255,255,255,.1) 50%,rgba(255,255,255,.05) 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;border-radius:8px}
@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
.skeleton-bar{height:14px;border-radius:6px}
.skeleton-text{height:12px;width:60%;border-radius:4px}
.skeleton-crypto{height:18px;width:80px;border-radius:6px}
.skeleton-geo{height:42px;width:100%;border-radius:12px;margin-bottom:8px}
.skeleton-lb{height:36px;width:100%;border-radius:10px;margin-bottom:6px}
.flist b{color:#7de8ff;font-weight:700}
.fmeta{font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1px;color:#6a7183;margin-bottom:20px}
.fbtn{display:inline-block;background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e;font-weight:900;font-size:13.5px;letter-spacing:1.5px;padding:14px 34px;border-radius:14px;text-decoration:none;box-shadow:0 10px 34px rgba(90,220,120,.35);transition:.25s}
.fbtn:hover{transform:translateY(-2px);box-shadow:0 14px 44px rgba(90,220,120,.5)}
.fbtn2{display:inline-block;margin-top:14px;background:transparent;border:1px solid rgba(90,220,120,.45);color:#7de8a0;font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1px;padding:9px 18px;border-radius:12px;text-decoration:none;transition:.25s}
.fbtn2:hover{border-color:#5adc78;color:#fff;background:rgba(90,220,120,.1)}
.ffree{font-family:'JetBrains Mono',monospace;font-size:8.5px;letter-spacing:1px;padding:2px 7px;border-radius:8px;background:rgba(90,220,120,.15);border:1px solid rgba(90,220,120,.45);color:#5adc78;margin-left:auto}
/* ===== DRAWER BACKDROP ===== */
.sideback{position:fixed;inset:0;z-index:35;background:rgba(2,4,10,.65);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s}
.sideback.on{opacity:1;pointer-events:auto}
.sfoot{padding-bottom:calc(16px + env(safe-area-inset-bottom))}
/* ===== 1337-STYLE DASHBOARD LAYOUT ===== */
.side{position:fixed;left:0;top:0;bottom:0;width:272px;z-index:40;display:flex;flex-direction:column;background:rgba(7,10,17,.96);border-right:1px solid rgba(255,255,255,.07);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px);transform:translateX(-100%);transition:transform .3s cubic-bezier(.2,.8,.3,1);box-shadow:40px 0 90px rgba(0,0,0,.55)}
.slogo{display:flex;align-items:center;gap:11px;padding:18px 18px 12px;border-bottom:1px solid rgba(255,255,255,.05)}
.slogo img{width:44px;height:44px;border-radius:12px;box-shadow:0 0 22px rgba(0,180,255,.4)}
.slogo .snw{display:flex;flex-direction:column;gap:3px}
.slogo .sn{font-weight:900;letter-spacing:1.6px;font-size:14px;color:#fff;white-space:nowrap}
.slogo .stag2{font-size:8.5px;letter-spacing:2.4px;color:#5adc78;font-weight:800}
.snav{flex:1;overflow-y:auto;padding:8px 12px 12px;display:flex;flex-direction:column;gap:3px;scrollbar-width:thin}
.slab{font-size:9.5px;letter-spacing:2.4px;color:#5a6a80;font-weight:800;padding:15px 10px 6px}
.sitem{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:11px;color:#a8b0c2;font-size:13px;font-weight:600;letter-spacing:.3px;text-decoration:none;transition:.2s;border:1px solid transparent;cursor:pointer}
.sitem svg{width:16px;height:16px;flex:none;opacity:.9}
.sitem:hover{color:#fff;background:rgba(0,180,255,.08)}
.sitem.on{color:#7de8ff;background:rgba(0,180,255,.13);border-color:rgba(0,180,255,.35);box-shadow:0 0 18px rgba(0,180,255,.1)}
.sfoot{padding:12px 14px 16px;border-top:1px solid rgba(255,255,255,.06)}
.sicrow{display:flex;gap:8px;margin-bottom:10px}
.sicrow a{flex:1;height:38px;display:flex;align-items:center;justify-content:center;border-radius:11px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#a8b0c2;transition:.2s}
.sicrow a:hover{color:#fff;border-color:rgba(0,180,255,.5);background:rgba(0,180,255,.1)}
#slogin{width:100%;display:flex;align-items:center;justify-content:center;gap:9px;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:800;letter-spacing:1.2px;font-size:13px;padding:12px;border:none;border-radius:12px;cursor:pointer;box-shadow:0 10px 30px rgba(0,180,255,.35);transition:.25s;font-family:inherit}
#slogin svg{width:15px;height:15px}
#slogin:hover{transform:translateY(-1px);box-shadow:0 14px 40px rgba(0,180,255,.5)}
#slogin.usr{background:rgba(0,180,255,.1);color:#7de8ff;border:1px solid rgba(0,180,255,.4);box-shadow:none;justify-content:flex-start;letter-spacing:.4px}
#slogin .sav{width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex:none}
.tbrand{display:none;align-items:center;gap:9px;text-decoration:none;font-weight:900;font-size:13px;letter-spacing:2.5px;margin-right:4px}
@media(min-width:700px){.tbrand{display:flex}}
.tbrand .tb1{color:#fff}
.tbrand .tb2{background:linear-gradient(135deg,#38b6ff,#5adc78);-webkit-background-clip:text;background-clip:text;color:transparent}
.topb{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:14px;padding:12px 22px;background:rgba(6,9,15,.78);backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);border-bottom:1px solid rgba(255,255,255,.07)}
.tstat{display:flex;flex-direction:column;gap:2px;flex:none}
.tstat b{font-family:'JetBrains Mono',monospace;font-size:15.5px;color:#fff;letter-spacing:1px}
.tstat small{color:#5adc78;font-size:9px;letter-spacing:1.8px;font-weight:700}
.tsearch{flex:1;max-width:430px;display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.05);border:1px solid rgba(0,180,255,.22);border-radius:22px;padding:9px 16px;color:#6a7488;font-size:12.5px;cursor:pointer;transition:.25s;white-space:nowrap;overflow:hidden}
.tsearch:hover{border-color:rgba(0,180,255,.55);color:#9aa4b8}
.tsearch svg{width:14px;height:14px;flex:none}
.ticons{margin-left:auto;display:flex;align-items:center;gap:9px}
.tico{width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#a8b0c2;cursor:pointer;transition:.2s;text-decoration:none;flex:none}
.tico:hover{color:#fff;border-color:rgba(0,180,255,.55);background:rgba(0,180,255,.12)}
#tav{display:none;width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:14px;align-items:center;justify-content:center;text-decoration:none;box-shadow:0 0 16px rgba(0,180,255,.45);flex:none}
#tav.on{display:inline-flex}

.cont{min-height:60vh}
.bigtitle{font-weight:900;font-size:clamp(56px,10.5vw,112px);line-height:.95;letter-spacing:2px;color:#fff;text-shadow:0 0 44px rgba(0,180,255,.3);margin:16px 0 12px}
.bigtitle span{display:block;background:linear-gradient(135deg,#38b6ff,#5adc78);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}
.sec{text-align:left!important;border-left:4px solid #38b6ff;padding-left:16px!important;font-size:26px!important;letter-spacing:1px!important;text-transform:uppercase;max-width:1160px;margin-left:auto;margin-right:auto}

@media(max-width:640px){
.cta{flex-direction:column;align-items:center}
.cta a{width:min(280px,86vw);text-align:center}
.sub{padding:0 18px}
.awbody{overflow-x:auto;-webkit-overflow-scrolling:touch}
.awrow{min-width:330px;font-size:10.5px;grid-template-columns:48px 1fr 84px}
.awrow.awhead{min-width:330px}
.ckhint{display:none}
.term .tbody{font-size:10.5px;overflow-x:auto}
}
#mbtn{display:inline-flex}
.side.open{transform:none}
@media(max-width:820px){.tstat small{display:none}}
@media(max-width:950px){.tsearch{display:none}}
.pav{display:none;margin-left:auto;align-items:center;gap:8px;background:rgba(0,180,255,.1);border:1px solid rgba(0,180,255,.45);color:#7de8ff;padding:8px 15px;border-radius:24px;cursor:pointer;font-weight:700;font-size:12px;letter-spacing:.6px;transition:.25s;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}.pav.on{display:inline-flex}.pav:hover{border-color:#38b6ff;color:#fff;box-shadow:0 0 18px rgba(0,180,255,.4);background:rgba(0,180,255,.2)}.pav svg{width:15px;height:15px;flex:none}
/* ---- premium editorial home refresh (original blue/cyan palette) ---- */
body{background-color:#08090d;background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px);background-size:52px 52px}
.bar{background:rgba(8,11,18,.72);border-bottom-color:rgba(0,180,255,.14)}
.hero{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(300px,.92fr);grid-template-areas:"title art" "sub art" "count art" "chips art" "cta art";align-items:center;column-gap:clamp(24px,5vw,74px);text-align:left;max-width:1160px;min-height:570px;margin:34px auto 0;padding:98px clamp(28px,5.5vw,72px) 52px;border-color:rgba(0,180,255,.18);border-radius:30px;background:linear-gradient(120deg,rgba(255,255,255,.02),transparent 50%),radial-gradient(ellipse at 87% 48%,rgba(0,140,255,.12),transparent 45%),rgba(7,10,16,.66);box-shadow:0 36px 100px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.045)}
.hero::before{content:"NEXT-GEN DUMPER ARSENAL";position:absolute;top:40px;left:clamp(28px,5.5vw,72px);color:#5ac8ff;font:700 11px/1.2 'JetBrains Mono',monospace;letter-spacing:2.3px}
.hero .glow{left:auto;right:2%;top:18%;width:48%;height:65%;transform:none;background:radial-gradient(ellipse,rgba(0,160,255,.18),transparent 68%)}
.hero>img[alt="PAIN logo"]{grid-area:art;justify-self:center;align-self:center;width:min(31vw,330px)!important;height:min(31vw,330px)!important;margin:0!important;border-radius:42px!important;box-shadow:0 0 90px rgba(0,150,255,.22),0 24px 70px rgba(0,0,0,.7)!important;filter:drop-shadow(0 18px 35px rgba(0,120,255,.22));animation:floaty 5s ease-in-out infinite!important;z-index:1}
.bigtitle{grid-area:title;align-self:end;text-align:left;font-size:clamp(58px,8vw,98px);line-height:.9;letter-spacing:-.065em;margin:0 0 20px;text-shadow:0 10px 42px rgba(0,140,255,.16);position:relative;z-index:1}
.bigtitle span{display:block;margin-top:7px;background:linear-gradient(115deg,#7de8ff 5%,#38b6ff 52%,#1f7fd0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero>.sub{grid-area:sub;max-width:530px;margin:0;color:#a4aebb;font-size:15px;line-height:1.85;position:relative;z-index:1}
.sub b{color:#7de8ff}
.countdown{grid-area:count;justify-self:start;margin:20px 0 0;width:auto;max-width:100%;background:rgba(0,140,255,.08);border-color:rgba(0,180,255,.3);box-shadow:none}
.countdown svg,.countdown b{color:#7de8ff}
.chips{grid-area:chips;justify-content:flex-start;gap:8px;margin-top:18px;position:relative;z-index:1}
.chip{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.11);color:#d3dae4;box-shadow:none}
.chip:hover{border-color:rgba(0,180,255,.6);box-shadow:0 8px 22px rgba(0,140,255,.18)}
.chip .si{color:#5ac8ff}
.cta{grid-area:cta;justify-content:flex-start;gap:12px;margin-top:25px;position:relative;z-index:1}
.cta a{border-radius:12px;font-size:13px;padding:14px 22px}
.cta a.main{background:linear-gradient(135deg,#f2f7fb,#c9d9e6);border:1px solid rgba(255,255,255,.5);color:#08131e;backdrop-filter:none;box-shadow:0 12px 30px rgba(0,0,0,.34)}
.cta a.main:hover{background:#fff;border-color:#fff;box-shadow:0 14px 36px rgba(0,140,255,.22)}
.cta a.dc{background:linear-gradient(135deg,#5865F2,#7289da);color:#fff;box-shadow:0 10px 30px rgba(88,101,242,.35),inset 0 1px 0 rgba(255,255,255,.25)}
.cta a.dc:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 14px 38px rgba(88,101,242,.5)}
.stats{max-width:1160px;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:18px auto 0;padding:0 12px;border:1px solid rgba(0,180,255,.15);border-radius:18px;background:linear-gradient(110deg,rgba(255,255,255,.03),rgba(0,120,255,.04));overflow:hidden}
.stats .stat{border:0;border-right:1px solid rgba(255,255,255,.075);border-radius:0;box-shadow:none;background:transparent;backdrop-filter:none;padding:20px 14px}
.stats .stat:last-child{border-right:0}
.stat b{font-size:25px;text-shadow:none}
.stat>span:last-child{color:#8a93a8;letter-spacing:1.6px}
.sec{border-left-color:#38b6ff!important;color:#7de8ff!important}
.card:hover{border-color:rgba(0,180,255,.5);box-shadow:0 18px 44px rgba(0,120,255,.2)}
.card .ic{filter:drop-shadow(0 0 14px rgba(0,180,255,.35))}
.ic .si,.fi .si{color:#5ac8ff}
.term{border-color:rgba(0,180,255,.24);box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 44px rgba(0,140,255,.1)}
.trun{background:rgba(0,180,255,.12);border-color:rgba(0,180,255,.4);color:#5ac8ff}
.trun:hover{background:rgba(0,180,255,.26);color:#fff;box-shadow:0 0 16px rgba(0,180,255,.3)}
.fbadge{background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e;box-shadow:0 0 24px rgba(90,220,120,.35)}
.fbtn{background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e;box-shadow:0 10px 34px rgba(90,220,120,.3)}
.fbtn:hover{box-shadow:0 14px 44px rgba(90,220,120,.45)}
#fgate{background:radial-gradient(ellipse at 50% 26%,rgba(4,16,30,.5),rgba(3,6,12,.97) 68%)!important}
#fgate>div{background:linear-gradient(145deg,rgba(10,15,24,.98),rgba(6,9,15,.99))!important;border-color:rgba(0,180,255,.35)!important;box-shadow:0 32px 100px rgba(0,0,0,.74),0 0 48px rgba(0,140,255,.1)!important}
#fgate h3{letter-spacing:2.4px!important}
#fgate .fbtn{background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e}
#fgate .fbtn2{background:rgba(0,180,255,.07);border-color:rgba(0,180,255,.4);color:#7de8ff}
#fgate a[style*="border-color:rgba(0,180,255"]{border-color:rgba(0,180,255,.4)!important;color:#7de8ff!important}
@media(max-width:900px) and (min-width:761px){.hero{column-gap:22px;padding-left:38px;padding-right:38px}.hero::before{left:38px}.bigtitle{font-size:clamp(56px,7.8vw,76px)}.hero>img[alt="PAIN logo"]{width:min(34vw,280px)!important;height:min(34vw,280px)!important}}
@media(max-width:760px){
.topb{gap:9px;padding:10px 12px}.topb .tstat,.topb .tsearch{display:none}.topb .tbrand{display:flex!important;font-size:12px;margin:0}.topb .ticons{gap:6px}.topb .ticons>*:not(#mbtn):not(#nbell):not(#tav){display:none}
.hero{display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-height:0;margin:12px 12px 0;padding:50px 22px 30px;gap:0;border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.02),transparent 55%),radial-gradient(ellipse at 93% 30%,rgba(0,140,255,.14),transparent 50%),rgba(7,10,16,.75)}
.hero::before{position:static;display:block;margin:0 0 26px;font-size:9px;letter-spacing:1.7px}
.hero .glow{right:-15%;top:12%;width:65%;height:45%}
.hero>img[alt="PAIN logo"]{display:none}
.bigtitle{align-self:stretch;font-size:clamp(50px,13vw,76px);line-height:.9;margin:0 0 16px;letter-spacing:-.065em;z-index:1}
.hero>.sub{max-width:min(100%,520px);font-size:13.5px;line-height:1.8;z-index:1}
.countdown{margin-top:17px;padding:9px 13px;gap:8px}
.countdown b{font-size:9px;letter-spacing:1.2px}.countdown span{font-size:11px}
.chips{gap:7px;margin-top:16px;max-width:100%}.chip{font-size:10px;padding:6px 10px}
.cta{gap:9px;margin-top:20px;flex-wrap:wrap}.cta a{width:auto;padding:12px 15px;font-size:11.5px}
.stats{grid-template-columns:repeat(2,minmax(0,1fr));margin:12px 12px 0;padding:0}
.stats .stat{padding:15px 8px;border-bottom:1px solid rgba(255,255,255,.065)}
.stats .stat:nth-child(2){border-right:0}.stats .stat:nth-child(n+3){border-bottom:0}
.stat b{font-size:21px}.stat>span:last-child{font-size:9px;letter-spacing:1.1px}
}
@media(max-width:760px){#v25bat{display:none!important}#v25tsb{display:none!important}#v25net{top:64px!important}}
@media(max-width:380px){.hero{padding-left:18px;padding-right:18px}.bigtitle{font-size:46px}.cta a{padding:11px 12px;font-size:10.5px}}
@media(prefers-reduced-motion:reduce){.hero>img[alt="PAIN logo"]{animation:none!important}}

/* v28 trust marquee + testimonials */
html{scroll-behavior:smooth}
.v28mq{overflow:hidden;max-width:1160px;margin:0 auto 18px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.v28mqin{display:flex;gap:10px;width:max-content;animation:v28slide 30s linear infinite}
.v28mq:hover .v28mqin{animation-play-state:paused}
.v28chip{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid rgba(0,180,255,.25);border-radius:14px;background:rgba(255,255,255,.03);color:#cfe0ef;font-weight:800;font-size:12px;letter-spacing:1px;white-space:nowrap}
.v28chip b{color:#7de8ff}
@keyframes v28slide{to{transform:translateX(-50%)}}
.bdt{color:#8a93a8;font-size:11px;margin:6px 0 0;letter-spacing:.5px}
.tstar{color:#ffc46e;letter-spacing:3px;font-size:13px}
.tquote{margin:10px 0 8px;color:#cfe0ef;font-size:12.5px;line-height:1.65}
.twho{font-size:10.5px;color:#8a93a8;letter-spacing:1.4px}

/* v28 team */
.tav{width:74px;height:74px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:30px;color:#04121e;background:linear-gradient(135deg,#38b6ff,#00e5ff);box-shadow:0 0 30px rgba(0,180,255,.4);font-family:Consolas,monospace;flex:none}
.trole{display:inline-block;margin-top:8px;font-size:9.5px;letter-spacing:2px;padding:4px 10px;border-radius:9px;background:rgba(0,180,255,.1);border:1px solid rgba(0,180,255,.35);color:#7de8ff;font-weight:800}
.tbio{margin:10px 0 0;color:#a8b0c0;font-size:12px;line-height:1.65}
.trow{display:flex;align-items:center;gap:14px}
.tstats{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.tstat{font-size:9.5px;letter-spacing:1.2px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#cfe0ef;font-weight:800}
/* ===== v29 — LINEAR / VERCEL / RAYCAST STYLE UI UPGRADE ===== */
@property --v29beam{syntax:'<angle>';inherits:false;initial-value:0deg}
:root{--bg:#07080C;--surface:rgba(18,22,33,.65);--line:rgba(255,255,255,.08);--cyan:#00F0FF;--violet:#7000FF;--txt:#c9d1e0;--mut:#8892a6;--sans:'Plus Jakarta Sans','Inter','Segoe UI',Arial,sans-serif;--mono:'JetBrains Mono',ui-monospace,Consolas,monospace}
html{background:var(--bg);scroll-padding-top:84px}
body{background-color:var(--bg);color:var(--txt);font-family:var(--sans);background-image:radial-gradient(720px 460px at 10% -6%,rgba(0,240,255,.10),transparent 62%),radial-gradient(820px 560px at 94% 4%,rgba(112,0,255,.14),transparent 64%),linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px);background-size:auto,auto,52px 52px,52px 52px;background-attachment:fixed}
body::before{left:-180px;top:-200px;width:680px;height:680px;background:radial-gradient(circle,rgba(0,240,255,.17),transparent 68%)}
body::after{right:-220px;top:300px;width:760px;height:760px;background:radial-gradient(circle,rgba(112,0,255,.19),transparent 68%)}
::selection{background:rgba(0,240,255,.28);color:#fff}
/* ---- typography: mono for data, badges, logs, keys ---- */
.tag,.chip,.invite-code,#dlname,#dlmeta,.ttitle,.tbody,.price,.tver,.tw,.fvisits,.countdown,.countdown b,.countdown span,.fmeta,.apptag,.awtitle,.awver,.awt,.awfoot,.awstat,.fcaret,.frow b,.frow .ft,.geopill .gn2,.geopill .gnum,.pbadge2,#stVersion,.tstat b,.tstat small,#onl,#tclock,.hero::before,.ckhint,.chtag,#kskey,#ksgo,#kcinput,#kcbtn,.stat b{font-family:var(--mono)}
.stat b{letter-spacing:-.02em}
/* ---- glass surfaces + ultra-thin gradient borders ---- */
.card,.glass,.dcard,.freebox,.tcard,.dfeat,.appwin,.term,.chbox,.ckbox{background:linear-gradient(180deg,rgba(18,22,33,.72),rgba(18,22,33,.56)) padding-box,linear-gradient(150deg,rgba(255,255,255,.16),rgba(0,240,255,.16) 38%,rgba(112,0,255,.18) 72%,rgba(255,255,255,.04)) border-box;border:1px solid transparent;-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 18px 48px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.06)}
/* ---- hero ---- */
.hero{background:linear-gradient(120deg,rgba(18,22,33,.7),rgba(13,17,27,.58)),radial-gradient(ellipse at 86% 46%,rgba(0,240,255,.16),transparent 46%),radial-gradient(ellipse at 8% 100%,rgba(112,0,255,.2),transparent 52%) padding-box,linear-gradient(150deg,rgba(255,255,255,.18),rgba(0,240,255,.2) 40%,rgba(112,0,255,.22) 75%,rgba(255,255,255,.04)) border-box;border:1px solid transparent;box-shadow:0 40px 110px rgba(0,0,0,.55),0 0 90px rgba(112,0,255,.10),inset 0 1px 0 rgba(255,255,255,.07)}
.hero::before{color:#7dfcff;letter-spacing:2.4px}
.bigtitle{background:linear-gradient(180deg,#fff 28%,#b9c7d8 82%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;text-shadow:none}
.bigtitle span{background:linear-gradient(100deg,#00F0FF 0%,#38b6ff 42%,#a78bfa 72%,#7000FF 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 24px rgba(0,240,255,.16))}
.hero>.sub{color:#9faabc}.sub b{color:#7dfcff}
.sec{color:#7dfcff!important;border-left-color:rgba(0,240,255,.8)!important}
.chip{background:rgba(18,22,33,.6);border-color:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:none}
.chip:hover{border-color:rgba(0,240,255,.55);box-shadow:0 8px 22px rgba(0,240,255,.16)}
.countdown{background:rgba(0,240,255,.07);border-color:rgba(0,240,255,.28);box-shadow:0 0 26px rgba(0,240,255,.12)}
.countdown svg,.countdown b{color:#7dfcff}
/* ---- sticky navbar ---- */
.topb{z-index:38;background:rgba(7,8,12,.66);-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);border-bottom:1px solid rgba(255,255,255,.07);box-shadow:0 10px 34px rgba(0,0,0,.35)}
.topb::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(0,240,255,.6),rgba(112,0,255,.6),transparent);pointer-events:none}
.tstat b{font-size:14px;letter-spacing:.5px}
.tstat small{color:#7dfcff}
.tsearch{background:rgba(18,22,33,.62);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:9px 12px 9px 14px;color:#8892a6;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.tsearch:hover{border-color:rgba(0,240,255,.45);color:#cfd9e6;background:rgba(18,22,33,.8);box-shadow:0 0 0 3px rgba(0,240,255,.07)}
.tsearch::after{content:'Ctrl K';margin-left:auto;font:700 9.5px var(--mono);letter-spacing:.6px;color:#aebacb;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-bottom-width:2px;border-radius:6px;padding:2px 6px}
.tico{background:rgba(18,22,33,.6);border-color:rgba(255,255,255,.1)}
.tico:hover{border-color:rgba(0,240,255,.5);background:rgba(0,240,255,.1);color:#fff;box-shadow:0 0 16px rgba(0,240,255,.18)}
/* ---- mobile drawer ---- */
.sideback{z-index:55;background:rgba(3,5,10,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.side{z-index:60;width:286px;background:rgba(10,13,21,.84);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border-right:1px solid rgba(255,255,255,.08);transition:transform .42s cubic-bezier(.22,1,.36,1)}
.side .slab{font-family:var(--mono);letter-spacing:2px;color:#5f6c82}
.side .sitem{border-radius:11px}
.side .sitem:hover{color:#fff;background:linear-gradient(90deg,rgba(0,240,255,.1),rgba(112,0,255,.08));border-color:rgba(0,240,255,.22)}
.side .sitem.on{color:#7dfcff;background:linear-gradient(90deg,rgba(0,240,255,.14),rgba(112,0,255,.1));border-color:rgba(0,240,255,.35)}
#slogin{background:linear-gradient(135deg,#00F0FF,#38b6ff);box-shadow:0 10px 30px rgba(0,240,255,.3)}
#slogin:hover{box-shadow:0 14px 40px rgba(0,240,255,.45)}
/* ---- app preview window ---- */
.apptag{color:#7dfcff;border-color:rgba(0,240,255,.3);background:rgba(0,240,255,.06);border-radius:10px}
.appwin{max-width:680px;border-radius:14px;background:linear-gradient(180deg,rgba(15,19,30,.88),rgba(9,12,20,.86)) padding-box,linear-gradient(160deg,rgba(255,255,255,.2),rgba(0,240,255,.2) 40%,rgba(112,0,255,.24) 78%,rgba(255,255,255,.05)) border-box;box-shadow:0 40px 100px rgba(0,0,0,.62),0 0 80px rgba(0,240,255,.07),0 0 110px rgba(112,0,255,.12)}
.awbar{gap:8px;padding:11px 14px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));border-bottom:1px solid rgba(255,255,255,.07)}
.awd{width:12px;height:12px;box-shadow:inset 0 1px 1px rgba(255,255,255,.35)}
.awtitle{margin-left:6px;font-size:11px;color:#dbe4f0;letter-spacing:.3px}
.awver{margin-left:auto;color:#7dfcff;border-color:rgba(0,240,255,.35);background:rgba(0,240,255,.07);font-size:10px;letter-spacing:.4px;padding:2px 8px;border-radius:7px}
.awstat{display:inline-flex;align-items:center;gap:6px;font:700 9.5px var(--mono);letter-spacing:.7px;color:#7dfcff;background:rgba(0,240,255,.07);border:1px solid rgba(0,240,255,.28);border-radius:20px;padding:3px 9px;white-space:nowrap;box-shadow:0 0 18px rgba(0,240,255,.1)}
.awdot{width:6px;height:6px;border-radius:50%;background:#00F0FF;box-shadow:0 0 9px #00F0FF;animation:v29pulse 1.6s ease-in-out infinite;flex:none}
.awtabs{gap:4px;padding:8px 10px;background:rgba(255,255,255,.015)}
.awt{padding:6px 12px;border-radius:8px;cursor:pointer;font-size:10px;letter-spacing:1.1px;color:#8892a6;transition:color .2s,background .2s,border-color .2s,box-shadow .2s;border:1px solid transparent}
.awt:hover{color:#e6eef8;background:rgba(255,255,255,.04);animation-play-state:paused}
.awt.on{color:#031018;background:linear-gradient(135deg,#00F0FF,#38b6ff);border-color:transparent;box-shadow:0 6px 18px rgba(0,240,255,.28)}
.awbody{padding:12px 14px 14px}
.awrow{border-radius:8px;transition:background .2s}
.awrow:hover{background:rgba(0,240,255,.05)!important}
.awrow.awhead{color:#8892a6}
.ok2{color:#5eead4}
.awfoot{color:#8892a6;border-top-color:rgba(255,255,255,.07)}
.awfoot .dot{animation:v29pulse 1.6s ease-in-out infinite}
/* ---- live activity feed ---- */
.feedhead{color:#7dfcff}
.frow{background:rgba(18,22,33,.58);border:1px solid rgba(255,255,255,.07);border-radius:11px;padding:10px 14px;position:relative;overflow:hidden;transition:border-color .2s,transform .2s,background .2s;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.frow:hover{border-color:rgba(0,240,255,.25);transform:translateX(2px)}
.frow:first-child{border-color:rgba(0,240,255,.22);animation:feedin .45s ease both,v29feedpulse 2.8s ease-in-out infinite}
.frow:first-child::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(180deg,#00F0FF,#7000FF);box-shadow:0 0 10px rgba(0,240,255,.6)}
.frow b{color:#7dfcff}
.frow .ft{color:#6a7488}
.fcaret{width:7px;height:12px;border-radius:1px;background:linear-gradient(180deg,#00F0FF,#7000FF);box-shadow:0 0 8px rgba(0,240,255,.5);animation:v29blink 1.05s steps(1) infinite;flex:none}
@keyframes v29blink{0%,55%{opacity:1}56%,100%{opacity:0}}
@keyframes v29pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.72)}}
@keyframes v29feedpulse{0%,100%{box-shadow:0 0 0 rgba(0,240,255,0)}50%{box-shadow:0 0 24px rgba(0,240,255,.12)}}
/* ---- terminal ---- */
.term{max-width:680px;border-radius:14px;background:linear-gradient(180deg,rgba(10,14,22,.86),rgba(7,10,16,.84)) padding-box,linear-gradient(160deg,rgba(255,255,255,.16),rgba(0,240,255,.18) 50%,rgba(112,0,255,.18)) border-box;box-shadow:0 30px 80px rgba(0,0,0,.55),0 0 60px rgba(0,240,255,.06)}
.tbar{background:rgba(255,255,255,.03);border-bottom-color:rgba(255,255,255,.07)}
.ttitle{color:#8892a6}
.trun{border-radius:8px}
/* ---- pricing: monthly beam + floating badge ---- */
.plan-hl{position:relative;background:linear-gradient(180deg,rgba(20,24,38,.78),rgba(14,17,28,.68)) padding-box,linear-gradient(150deg,rgba(255,255,255,.16),rgba(0,240,255,.3) 40%,rgba(112,0,255,.36) 78%,rgba(255,255,255,.05)) border-box!important;border-color:transparent!important;box-shadow:0 0 70px rgba(112,0,255,.22),0 26px 70px rgba(0,0,0,.6),0 0 34px rgba(0,240,255,.1)!important}
.plan-hl::before{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--v29beam),transparent 0 58%,rgba(0,240,255,.95) 72%,rgba(112,0,255,.95) 84%,transparent 94%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:v29beam 5.5s linear infinite;pointer-events:none;z-index:4}
.plan-hl .pbadge2{top:12px;background:linear-gradient(135deg,#00F0FF,#7000FF);color:#fff;box-shadow:0 10px 30px rgba(112,0,255,.45),inset 0 1px 0 rgba(255,255,255,.3);animation:v29float 3.4s ease-in-out infinite;letter-spacing:1.8px;z-index:5}
.plan-hl .ic{color:#7dfcff;filter:drop-shadow(0 0 16px rgba(0,240,255,.45))}
@keyframes v29beam{to{--v29beam:360deg}}
@keyframes v29float{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-6px)}}
/* ---- CTA micro-interactions ---- */
.cta a,.dbtn,.dcb,.fbtn,.fbtn2,.big.grn,.tcard .dbtn,.notify-form .dbtn,.dcard .dbtn,.choice .big,#kcbtn,#ksgo{transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .25s ease,background .25s ease,border-color .25s ease,filter .25s ease;will-change:transform}
.cta a.main:hover,.cta a.dc:hover{transform:translateY(-4px) scale(1.015)}
.cta a.main:hover{box-shadow:0 18px 44px rgba(0,240,255,.28),inset 0 0 24px rgba(0,240,255,.2);border-color:rgba(0,240,255,.85);background:#fff}
.cta a.dc{background:linear-gradient(135deg,#5865F2,#7000FF);box-shadow:0 10px 30px rgba(112,0,255,.38),inset 0 1px 0 rgba(255,255,255,.25)}
.cta a.dc:hover{box-shadow:0 18px 46px rgba(112,0,255,.55),inset 0 0 24px rgba(255,255,255,.14)}
.dbtn,.tcard .dbtn{background:linear-gradient(135deg,#00F0FF,#38b6ff);color:#04121e}
.dbtn:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,240,255,.35),inset 0 0 20px rgba(255,255,255,.25)}
.fbtn{background:linear-gradient(135deg,#00F0FF,#5adc78);color:#04121e}
.fbtn:hover{transform:translateY(-4px);box-shadow:0 16px 44px rgba(0,240,255,.32)}
.fbtn2:hover{transform:translateY(-4px);border-color:rgba(0,240,255,.6);color:#fff}
.big.grn:hover{transform:translateY(-4px);box-shadow:0 18px 48px rgba(0,240,255,.3),inset 0 0 24px rgba(0,240,255,.16)}
.cta a:active,.dbtn:active,.dcb:active,.fbtn:active,.fbtn2:active,.big.grn:active,.tcard .dbtn:active,.notify-form .dbtn:active,#kcbtn:active,#ksgo:active{transform:translateY(-1px) scale(.97)!important;transition-duration:.08s;filter:brightness(.92)}
.floatdc{background:rgba(18,22,33,.72);border-color:rgba(112,0,255,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 12px 36px rgba(112,0,255,.32),inset 0 1px 0 rgba(255,255,255,.12)}
.floatdc:hover{box-shadow:0 18px 46px rgba(112,0,255,.45)}
/* ---- changelog modal + command palette ---- */
#chdr{background:rgba(4,6,12,.66);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2)}
.chbox{background:linear-gradient(180deg,rgba(18,22,33,.86),rgba(12,15,24,.88)) padding-box,linear-gradient(160deg,rgba(255,255,255,.16),rgba(0,240,255,.18) 50%,rgba(112,0,255,.2)) border-box;border-radius:18px;box-shadow:0 35px 100px rgba(0,0,0,.68),0 0 70px rgba(112,0,255,.14)}
.chtag{font-family:var(--mono);color:#7dfcff;border-color:rgba(0,240,255,.35);background:rgba(0,240,255,.06)}
#cmdk{background:rgba(4,6,12,.62);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2)}
#cmdk.on{display:flex;align-items:flex-start;justify-content:center;padding-top:14vh}
.ckbox{width:min(600px,92vw);border-radius:16px;background:linear-gradient(180deg,rgba(18,22,33,.9),rgba(11,14,23,.93)) padding-box,linear-gradient(160deg,rgba(255,255,255,.18),rgba(0,240,255,.22) 45%,rgba(112,0,255,.26)) border-box;box-shadow:0 34px 100px rgba(0,0,0,.68),0 0 70px rgba(112,0,255,.16),0 0 0 1px rgba(0,240,255,.06);overflow:hidden}
.ckbox:focus-within{box-shadow:0 34px 100px rgba(0,0,0,.68),0 0 0 1px rgba(0,240,255,.3),0 0 60px rgba(0,240,255,.12),0 0 90px rgba(112,0,255,.18)}
#ckin{padding:16px 18px 16px 46px;font-family:var(--sans);font-size:14.5px;color:#fff;border-bottom:1px solid rgba(255,255,255,.07);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2300F0FF' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m21 21-4.3-4.3'/%3E%3C/svg%3E") no-repeat 17px center}
#ckin::placeholder{color:#6a7488}
.cklist{padding:6px;max-height:320px}
.cki{padding:10px 12px;gap:11px;border-radius:10px;border:1px solid transparent;color:#c9d1e0;font-size:13.5px;transition:background .15s,border-color .15s,color .15s}
.cki:hover,.cki.on{background:linear-gradient(90deg,rgba(0,240,255,.12),rgba(112,0,255,.12));border-color:rgba(0,240,255,.26);color:#fff}
.cki svg{color:#7dfcff}
.ckhint{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px;padding:9px 12px;color:#7b8699;font:600 10px var(--mono);letter-spacing:.5px;border-top:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02)}
.ckhint kbd{font:700 9.5px var(--mono);color:#d7f6fb;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-bottom-width:2px;border-radius:5px;padding:2px 6px;min-width:18px;text-align:center;letter-spacing:.3px;box-shadow:0 1px 0 rgba(0,0,0,.3)}
.ckhint .cksep{margin:0 2px;color:#4a5464}
/* ---- responsive + reduced motion ---- */
@media(max-width:640px){.awver{display:none}.awstat{margin-left:auto;font-size:9px;padding:3px 8px;letter-spacing:.4px}}
@media(max-width:760px){.foot{padding-bottom:158px}}
@media(prefers-reduced-motion:reduce){.plan-hl::before,.plan-hl .pbadge2,.fcaret,.frow:first-child,.awdot,.fdot,.awfoot .dot{animation:none!important}}




/* v30-redesign-start */
/* ===== v30 — DARK EDITORIAL PRECISION REDESIGN ===== */
:root{
 --rd-bg:#06070A; --rd-surface:#0D1017; --rd-line:rgba(255,255,255,.08);
 --rd-cyan:#00E5FF; --rd-indigo:#4F46E5; --rd-txt:#e8ecf4; --rd-mut:#8b93a8;
 --bg:#06070A; --cyan:#00E5FF; --violet:#4F46E5; --txt:#e8ecf4; --mut:#8b93a8; --line:rgba(255,255,255,.08);
}
html{background:#06070A}
body{
 background-color:#06070A;color:#e8ecf4;
 background-image:
  radial-gradient(760px 480px at 12% -8%,rgba(0,229,255,.10),transparent 62%),
  radial-gradient(860px 560px at 92% 2%,rgba(79,70,229,.14),transparent 64%),
  radial-gradient(rgba(255,255,255,.055) 1px,transparent 1.3px);
 background-size:auto,auto,26px 26px;background-attachment:fixed;
}
body::before{background:radial-gradient(circle,rgba(0,229,255,.12),transparent 68%)}
body::after{background:radial-gradient(circle,rgba(79,70,229,.16),transparent 68%)}
::selection{background:rgba(0,229,255,.26);color:#fff}

/* ---- typography: tight editorial headings ---- */
.bigtitle{letter-spacing:-.045em;background:linear-gradient(180deg,#ffffff 30%,#b8c2d4 90%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;text-shadow:none!important}
.bigtitle span{background:linear-gradient(100deg,#00E5FF 0%,#38c9ff 46%,#7c7bff 78%,#4F46E5 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 22px rgba(0,229,255,.18))}
.sec{font-family:'Plus Jakarta Sans','Inter',sans-serif!important;font-weight:800!important;font-size:clamp(20px,2.3vw,26px)!important;letter-spacing:-.025em!important;text-transform:none!important;color:#f3f6fb!important;border-left:2px solid #00E5FF!important;padding-left:14px!important;margin-top:46px!important}
.card h3,.freebox h3,.dcard h3{letter-spacing:-.02em!important}

/* ---- surfaces: flat obsidian cards with crisp 1px borders ---- */
.card,.glass,.freebox,.tcard,.dfeat,.dcard,.appwin{
 background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;
 -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
 box-shadow:none!important;
}
.card{transition:border-color .25s ease,transform .25s ease,box-shadow .25s ease!important}
.card:hover{border-color:rgba(0,229,255,.4)!important;box-shadow:0 18px 44px rgba(0,0,0,.5),0 0 0 1px rgba(0,229,255,.10)!important;transform:translateY(-3px)!important}
.card .ic{filter:none!important}
.ic .si,.fi .si{color:#00E5FF}

/* ---- sticky glass navbar ---- */
.topb{
 background:rgba(6,7,10,.72)!important;
 -webkit-backdrop-filter:blur(12px) saturate(1.4)!important;backdrop-filter:blur(12px) saturate(1.4)!important;
 border-bottom:1px solid rgba(255,255,255,.08)!important;box-shadow:none!important;
}
.topb::after{background:linear-gradient(90deg,transparent,rgba(0,229,255,.45),rgba(79,70,229,.45),transparent)!important;opacity:.7}
.tsearch{background:rgba(13,16,23,.8)!important;border-color:rgba(255,255,255,.08)!important}
.tsearch:hover{border-color:rgba(0,229,255,.4)!important;box-shadow:0 0 0 3px rgba(0,229,255,.06)!important}
.tsearch::after{color:#c6f4fb!important;background:rgba(0,229,255,.08)!important;border-color:rgba(0,229,255,.25)!important}
.tico{background:rgba(13,16,23,.8)!important;border-color:rgba(255,255,255,.08)!important}
.tico:hover{border-color:rgba(0,229,255,.45)!important;background:rgba(0,229,255,.08)!important}

/* ---- mobile drawer ---- */
.side{background:rgba(8,10,15,.94)!important;border-right:1px solid rgba(255,255,255,.08)!important}
.side .sitem:hover{background:rgba(0,229,255,.07)!important;border-color:rgba(0,229,255,.22)!important}
.side .sitem.on{color:#7df0ff!important;background:rgba(0,229,255,.10)!important;border-color:rgba(0,229,255,.3)!important}
#slogin{background:linear-gradient(135deg,#00E5FF,#4F46E5)!important;box-shadow:0 10px 30px rgba(0,229,255,.25)!important}

/* ---- hero: status pill + headline + actions ---- */
.hero{
 grid-template-areas:"pill art" "title art" "sub art" "count art" "chips art" "cta art"!important;
 align-content:center!important;
 padding:52px clamp(24px,4.8vw,64px) 46px!important;
 min-height:520px!important;
 margin:20px auto 0!important;
 border-radius:24px!important;
 border:1px solid rgba(255,255,255,.08)!important;
 background:
  radial-gradient(ellipse at 86% 42%,rgba(0,229,255,.13),transparent 52%),
  radial-gradient(ellipse at 4% 100%,rgba(79,70,229,.18),transparent 54%),
  linear-gradient(180deg,rgba(13,16,23,.94),rgba(8,10,15,.94))!important;
 box-shadow:0 30px 80px rgba(0,0,0,.45)!important;
}
.hero::before{content:none!important}
.rd-pill{
 grid-area:pill;justify-self:start;align-self:end;
 display:inline-flex;align-items:center;gap:9px;margin:0 0 16px;
 font:700 11px/1 'JetBrains Mono',monospace;letter-spacing:1.6px;color:#bff6ff;
 background:rgba(0,229,255,.06);border:1px solid rgba(0,229,255,.26);border-radius:999px;padding:9px 14px;
}
.rd-pill i{width:7px;height:7px;border-radius:50%;background:#22e58a;box-shadow:0 0 10px #22e58a;animation:dotPulse 1.8s ease-in-out infinite;flex:none}
.cta a{border-radius:12px!important}
.cta a.main{background:linear-gradient(135deg,#f4f8fc,#cfdae8)!important;color:#08131e!important;border:1px solid rgba(255,255,255,.5)!important;box-shadow:0 12px 30px rgba(0,0,0,.34)!important}
.cta a.main:hover{background:#fff!important;box-shadow:0 14px 36px rgba(0,229,255,.2)!important}
.cta a.dc{background:linear-gradient(135deg,#5865F2,#4F46E5)!important;box-shadow:0 10px 30px rgba(79,70,229,.35)!important}

/* ---- workflow pill bar ---- */
.rd-flow{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;max-width:1160px;margin:16px auto 0;padding:0 16px}
.rd-flow .rd-node{
 display:inline-flex;align-items:center;gap:9px;
 font:600 11.5px/1 'JetBrains Mono',monospace;letter-spacing:.3px;color:#d7dce8;
 background:#0D1017;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:11px 14px;transition:.25s;
}
.rd-flow .rd-node:hover{border-color:rgba(0,229,255,.4);color:#fff;transform:translateY(-1px)}
.rd-flow .rd-node b{color:#00E5FF;font-weight:700;font-size:10px;letter-spacing:1px}
.rd-flow .rd-arrow{color:rgba(0,229,255,.6);font:700 12px/1 'JetBrains Mono',monospace;white-space:nowrap}
@media(max-width:640px){.rd-flow{flex-direction:column;gap:6px}.rd-flow .rd-arrow{transform:rotate(90deg);line-height:1}}

/* ---- live stats strip ---- */
.stats{background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:16px!important;margin-top:16px!important}
.stats .stat{border-right:1px solid rgba(255,255,255,.06)!important;background:transparent!important;box-shadow:none!important}
.stat b{background:linear-gradient(120deg,#fff,#9fefff 70%,#00E5FF)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;text-shadow:none!important}

/* ---- live workspace terminal ---- */
.term{
 max-width:1160px!important;margin:18px auto 0!important;
 border:1px solid rgba(255,255,255,.08)!important;border-radius:16px!important;
 background:#0D1017!important;box-shadow:0 24px 60px rgba(0,0,0,.5)!important;
 -webkit-backdrop-filter:none!important;backdrop-filter:none!important;overflow:hidden!important;
}
.term .tbar{background:rgba(255,255,255,.02)!important;border-bottom:1px solid rgba(255,255,255,.06)!important;padding:10px 14px!important;display:flex;align-items:center;gap:8px}
.term .ttitle{flex:1;min-width:0;color:#8b93a8!important;font:600 11px/1.3 'JetBrains Mono',monospace;letter-spacing:.3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.term .trun{border-radius:8px!important;background:rgba(0,229,255,.08)!important;border:1px solid rgba(0,229,255,.32)!important;color:#7df0ff!important;font:700 10.5px/1 'JetBrains Mono',monospace;letter-spacing:.8px;padding:8px 12px;flex:none}
.term .trun:hover{background:rgba(0,229,255,.18)!important;color:#fff!important;box-shadow:0 0 16px rgba(0,229,255,.25)!important}
.term .tbody{height:236px;min-height:236px;max-height:236px;padding:16px 18px!important;overflow:auto!important;font:600 12.5px/1.95 'JetBrains Mono',monospace!important;color:#c9d6e6!important;text-align:left}
.rd-tabs{display:flex;gap:2px;padding:0 8px;background:rgba(255,255,255,.02);border-bottom:1px solid rgba(255,255,255,.06);overflow-x:auto;scrollbar-width:none}
.rd-tabs::-webkit-scrollbar{display:none}
.rd-tab{appearance:none;-webkit-appearance:none;background:none;border:0;border-bottom:2px solid transparent;color:#7b8598;font:700 10.5px/1 'JetBrains Mono',monospace;letter-spacing:1.4px;padding:13px 14px;cursor:pointer;white-space:nowrap;transition:color .2s,border-color .2s}
.rd-tab:hover{color:#e8ecf4}
.rd-tab.on{color:#00E5FF;border-bottom-color:#00E5FF}
.rd-tab:focus-visible{outline:1px solid rgba(0,229,255,.6);outline-offset:-2px;border-radius:4px}
.rd-pane{display:none;height:236px;min-height:236px;max-height:236px;padding:16px 18px;overflow:auto;font:600 12.5px/1.95 'JetBrains Mono',monospace;color:#c9d6e6;text-align:left}
.rd-pane.on{display:block}
.rd-pane .p-ok{color:#38e08f}
.rd-pane .p-cy{color:#7df0ff}
.rd-pane .p-mut{color:#6c7689}
#termlog.on{display:block}

/* ---- live activity feed ---- */
.feedwrap{max-width:1160px!important;margin:16px auto 0!important}
.feedhead{color:#00E5FF!important;letter-spacing:1.8px}
.frow{background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:10px!important}
.frow b{color:#7df0ff!important}

/* ---- bento feature grid ---- */
.grid.bento{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important;max-width:1160px!important;margin:22px auto 0!important;padding:0 20px!important}
.grid.bento .card{grid-column:span 1;text-align:left!important;padding:22px!important;border-radius:16px!important;background:linear-gradient(180deg,#0D1017,#0a0e16)!important;transform:none!important;display:block!important}
.grid.bento .card.span2{grid-column:span 2}
.grid.bento .card:hover{transform:translateY(-3px)!important}
.grid.bento .card .ic{display:inline-flex!important;width:42px;height:42px;align-items:center;justify-content:center;border-radius:12px;background:rgba(0,229,255,.07);border:1px solid rgba(0,229,255,.16);margin:0 0 16px!important;transform:none!important}
.grid.bento .card .ic .si{width:20px;height:20px}
.grid.bento .card h3{transform:none!important;margin:0 0 7px!important;font-size:15px!important;letter-spacing:-.01em;color:#f1f4fa}
.grid.bento .card p{transform:none!important;font-size:12.5px!important;line-height:1.72!important;color:#8b93a8!important;margin:0}
.grid.bento .card::after{content:'';position:absolute;inset:0;border-radius:inherit;background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(0,229,255,.10),transparent 62%);opacity:0;transition:opacity .3s ease;pointer-events:none}
.grid.bento .card:hover::after{opacity:1}
@media(max-width:980px){.grid.bento{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:560px){.grid.bento{grid-template-columns:1fr!important}.grid.bento .card.span2{grid-column:auto}}

/* ---- pricing + crypto ticker ---- */
.cryptob{
 width:max-content;max-width:calc(100% - 32px);margin:30px auto 0!important;padding:10px 20px!important;
 background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:999px!important;box-shadow:none!important;
}
.cryptob .ctag{color:#00E5FF!important;font:700 10px/1 'JetBrains Mono',monospace;letter-spacing:1.6px}
.cryptob .ct{color:#c9d1e0;font:600 12px 'JetBrains Mono',monospace}
.cryptob .ct b{color:#fff}
#plans + .grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important;max-width:1160px!important;margin:22px auto 0!important;padding:0 20px!important;align-items:stretch}
#plans + .grid .card{background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:18px!important;padding:34px 22px 24px!important;transform:none!important}
#plans + .grid .card:hover{border-color:rgba(0,229,255,.4)!important;transform:translateY(-3px)!important}
#plans + .grid .plan-hl{
 border-color:rgba(0,229,255,.42)!important;
 background:linear-gradient(180deg,#101725,#0b0f17)!important;
 box-shadow:0 0 0 1px rgba(0,229,255,.14),0 24px 60px rgba(0,0,0,.5),0 0 60px rgba(0,229,255,.08)!important;
}
#plans + .grid .plan-hl::before{
 content:'';position:absolute;left:10%;right:10%;top:0;bottom:auto;inset:0 10% auto 10%;
 height:2px;padding:0;border-radius:2px;background:linear-gradient(90deg,transparent,#00E5FF,#4F46E5,transparent);
 box-shadow:0 0 18px rgba(0,229,255,.65);animation:none;-webkit-mask:none;mask:none;
}
#plans + .grid .plan-hl .pbadge2{background:linear-gradient(135deg,#00E5FF,#4F46E5)!important;color:#fff!important;box-shadow:0 10px 28px rgba(79,70,229,.4)!important;animation:none!important}
@media(max-width:980px){#plans + .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:600px){#plans + .grid{grid-template-columns:1fr!important}}

/* ---- free files / release cards ---- */
.freebox{
 max-width:1160px!important;margin:22px auto 0!important;padding:28px 28px!important;
 border-radius:18px!important;text-align:left!important;
 background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;box-shadow:none!important;
}
.freebox h3{text-align:left!important;font-size:20px!important;margin:12px 0 8px!important;color:#f3f6fb!important}
.freebox .fdesc{margin-left:0!important;text-align:left!important;color:#9aa4b8!important}
.freebox .fbadge{background:rgba(0,229,255,.07)!important;color:#7df0ff!important;border:1px solid rgba(0,229,255,.25)!important;box-shadow:none!important;font-weight:700!important;letter-spacing:1.6px!important}
.freebox .flist{justify-content:flex-start!important;gap:6px!important}
.freebox .flist span{background:rgba(255,255,255,.03)!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:8px!important;font:600 10.5px 'JetBrains Mono',monospace!important;color:#9aa4b8!important;padding:6px 11px!important}
.freebox .flist b{color:#7df0ff!important}
.freebox .fmeta{display:inline-flex!important;align-items:center;gap:8px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:6px 13px!important;color:#9aa4b8!important;margin-bottom:18px!important}
.freebox .fbtn,.freebox .fbtn2{border-radius:10px!important}
.freebox .fbtn{background:linear-gradient(135deg,#00E5FF,#38b6ff)!important;color:#04121e!important;box-shadow:0 10px 30px rgba(0,229,255,.22)!important}
.freebox .fbtn:hover{box-shadow:0 14px 40px rgba(0,229,255,.34)!important;transform:translateY(-2px)}
.freebox .fbtn2{background:rgba(255,255,255,.03)!important;border:1px solid rgba(255,255,255,.10)!important;color:#c9d1e0!important}

/* ---- accordions (requirements / antivirus / FAQ) ---- */
details{transition:border-color .2s ease,background .2s ease}
.freebox details{background:rgba(255,255,255,.02)!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:12px!important;padding:0!important;overflow:hidden;margin-bottom:10px}
.freebox details[open]{border-color:rgba(0,229,255,.24)!important;background:rgba(0,229,255,.02)!important}
.freebox details>summary{list-style:none;cursor:pointer;padding:14px 16px;color:#e8ecf4!important;font-size:13.5px!important;display:flex;align-items:center;gap:9px;font-weight:700!important}
.freebox details>summary::-webkit-details-marker{display:none}
.freebox details>summary::after{content:'+';margin-left:auto;color:#00E5FF;font:700 15px/1 'JetBrains Mono',monospace;flex:none}
.freebox details[open]>summary::after{content:'−'}
.freebox details>summary:focus-visible{outline:1px solid rgba(0,229,255,.55);outline-offset:-2px}
.freebox details>*:not(summary){padding-left:16px;padding-right:16px}
.freebox details>summary+p,.freebox details>summary+div{margin-top:2px;padding-bottom:14px}
.faqw details,details.fqi{background:#0D1017;border:1px solid rgba(255,255,255,.08);border-radius:12px;margin-bottom:8px;padding:0;overflow:hidden}
.faqw details[open],details.fqi[open]{border-color:rgba(0,229,255,.24)}
.faqw summary,details.fqi summary{list-style:none;cursor:pointer;padding:15px 18px;color:#e8ecf4;font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:10px}
.faqw summary::-webkit-details-marker,details.fqi summary::-webkit-details-marker{display:none}
.fqi summary:before,.fqi[open] summary:before,.faqw summary::before{display:none!important;content:none!important}
.faqw summary::after,details.fqi summary::after{content:'+';margin-left:auto;color:#00E5FF;font:700 15px/1 'JetBrains Mono',monospace;flex:none}
.faqw details[open] summary::after,details.fqi[open] summary::after{content:'−'}
.faqw details p,details.fqi p{padding:0 18px 15px;color:#8b93a8;font-size:12.5px;line-height:1.8;margin:0}

/* ---- numbered workflow steps 01-04 ---- */
.rd-stepbox{background:#0D1017!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:14px!important;padding:18px!important;transition:border-color .25s ease,transform .25s ease}
.rd-stepbox:hover{border-color:rgba(0,229,255,.35)!important;transform:translateY(-2px)}
.rd-stepnum{
 width:auto!important;height:auto!important;border-radius:0!important;background:none!important;
 color:rgba(0,229,255,.85)!important;font:800 24px/1 'JetBrains Mono',monospace!important;letter-spacing:-.04em!important;
 display:inline-block!important;flex:none!important;margin-right:2px;
}
.rd-stepbox p{color:#8b93a8!important}
.rd-stepbox a{color:#00E5FF!important}

/* ---- community hub: 2-column interactive layout ---- */
.rd-hub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:1160px;margin:26px auto 0;padding:0 20px;align-items:start}
.rd-hub>.freebox{max-width:none!important;width:100%;margin:0!important}
.rd-hub>.rd-span2{grid-column:1/-1}
.rd-hub>.rd-hub-wide{grid-column:1/-1;min-width:0}
.rd-hub-wide .sec{margin-top:12px!important}
.rd-hub-wide .geohead,.rd-hub-wide .geolist{max-width:none;padding:0}
.rd-hub-wide .geohead{margin-top:18px}
.rd-hub-wide #worldmap{margin-top:16px!important;max-width:none!important}
.rd-hub-wide #worldmap h3{text-align:left!important}
.rd-hub-wide #worldmap .fbadge{display:inline-block}
.rd-hub-wide #mapbox{margin-left:0!important}
@media(max-width:820px){.rd-hub{grid-template-columns:1fr;padding:0 14px}}

/* ---- modals: glassmorphic overlays ---- */
#chdr,#cmdk{
 background:rgba(4,5,9,.62)!important;
 -webkit-backdrop-filter:blur(14px) saturate(1.2)!important;backdrop-filter:blur(14px) saturate(1.2)!important;
}
.chbox,.ckbox{
 background:rgba(13,16,23,.94)!important;border:1px solid rgba(255,255,255,.10)!important;
 border-radius:18px!important;
 box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 1px rgba(0,229,255,.06)!important;
 -webkit-backdrop-filter:blur(18px)!important;backdrop-filter:blur(18px)!important;
}
.chhead{border-bottom:1px solid rgba(255,255,255,.07)!important}
.chtag{color:#7df0ff!important;border-color:rgba(0,229,255,.3)!important;background:rgba(0,229,255,.06)!important}
.ckbox:focus-within{border-color:rgba(0,229,255,.3)!important;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 1px rgba(0,229,255,.3),0 0 60px rgba(0,229,255,.12)!important}
.cki:hover,.cki.on{background:rgba(0,229,255,.08)!important;border-color:rgba(0,229,255,.24)!important;color:#fff!important}
.ckhint{color:#7b8699!important;background:rgba(255,255,255,.02)!important}
.ckhint kbd{color:#d7f6fb!important;background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.12)!important}

/* ---- footer + floating buttons ---- */
.foot{border-top:1px solid rgba(255,255,255,.07)!important;background:rgba(8,10,15,.6)!important}

/* ---- focus visibility + reduced motion ---- */
a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid rgba(0,229,255,.6);outline-offset:2px}
@media(prefers-reduced-motion:reduce){.rd-pill i,.grid.bento .card,.plan-hl::before{animation:none!important;transition:none!important}}

/* v30-redesign-end */


/* v31-redesign-start */
/* ============ v31 — obsidian premium SaaS / cyber-tech ============ */
:root{
 --rd31-bg:#09090b;
 --rd31-card:rgba(255,255,255,.045);
 --rd31-line:rgba(255,255,255,.10);
 --rd31-cy:#22d3ee;
 --rd31-vi:#8b5cf6;
 --rd31-txt:#c9d1e0;
 --rd31-mut:#8b93a8;
}

/* ---- base surfaces ---- */
html,body{background:#09090b!important}
body{
 background:
  radial-gradient(1000px 520px at 12% -8%,rgba(34,211,238,.10),transparent 60%),
  radial-gradient(900px 520px at 88% 8%,rgba(139,92,246,.12),transparent 60%),
  radial-gradient(900px 600px at 50% 110%,rgba(34,211,238,.05),transparent 60%),
  #09090b!important;
 color:var(--rd31-txt)!important;
}
.side{background:rgba(9,9,11,.96)!important;border-right:1px solid var(--rd31-line)!important}
.topb{background:rgba(9,9,11,.72)!important;border-bottom:1px solid var(--rd31-line)!important;-webkit-backdrop-filter:blur(16px) saturate(1.4)!important;backdrop-filter:blur(16px) saturate(1.4)!important}
.side .sitem:hover,.side .sitem.on{background:rgba(34,211,238,.08)!important;border-color:rgba(34,211,238,.26)!important;color:#a5f3fc!important}

/* ---- splash + login gates off ---- */
#intro{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}
#fgate,#gate{display:none!important}
.entr{opacity:1!important;transform:none!important}

/* ---- shared glass cards ---- */
.card,.glass,.freebox,.tcard,.dfeat,.dcard,.freebox.rv,.stats,.appwin{
 background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.022))!important;
 border:1px solid var(--rd31-line)!important;
 border-radius:18px!important;
 -webkit-backdrop-filter:blur(14px) saturate(1.35)!important;
 backdrop-filter:blur(14px) saturate(1.35)!important;
 box-shadow:0 18px 50px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06)!important;
}
.card::before,.glass::before,.freebox::before{display:none!important}
.sec{color:#e8eef8!important;letter-spacing:-.01em!important}
.mut{color:var(--rd31-mut)!important}

/* ---- hero ---- */
.hero{
 border:1px solid var(--rd31-line)!important;
 border-radius:24px!important;
 background:
  radial-gradient(ellipse at 84% 36%,rgba(34,211,238,.16),transparent 52%),
  radial-gradient(ellipse at 6% 100%,rgba(139,92,246,.20),transparent 56%),
  linear-gradient(180deg,rgba(15,16,22,.95),rgba(9,9,11,.96))!important;
 box-shadow:0 32px 90px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.06)!important;
}
.hero .bigtitle{
 background:linear-gradient(100deg,#ffffff 0%,#bae6fd 34%,#22d3ee 56%,#8b5cf6 100%)!important;
 -webkit-background-clip:text!important;background-clip:text!important;
 color:transparent!important;-webkit-text-fill-color:transparent!important;
 letter-spacing:-.035em!important;line-height:1.02!important;text-shadow:none!important;
}
.hero .bigtitle span{
 color:transparent!important;-webkit-text-fill-color:transparent!important;
 background:none!important;text-shadow:none!important;
}
.hero .sub{color:#a8b3c6!important;font-size:14.5px!important;line-height:1.75!important;max-width:520px}
.hero .sub b{color:#f1f5fb!important}
.rd-pill{background:rgba(34,211,238,.07)!important;border:1px solid rgba(34,211,238,.28)!important;color:#a5f3fc!important;box-shadow:none!important}
.rd-pill i{background:#22e58a!important;box-shadow:0 0 10px rgba(34,229,138,.8)!important}
.hero .chip{background:rgba(255,255,255,.04)!important;border:1px solid rgba(255,255,255,.10)!important;color:#cbd5e1!important}
.hero .chip svg{color:var(--rd31-cy)!important}
.cta a.main{
 background:linear-gradient(135deg,#22d3ee 0%,#38bdf8 45%,#8b5cf6 100%)!important;
 color:#08131e!important;border:0!important;font-weight:800!important;
 box-shadow:0 14px 36px rgba(34,211,238,.28),0 6px 18px rgba(139,92,246,.25)!important;
}
.cta a.main:hover{filter:brightness(1.07);box-shadow:0 16px 42px rgba(34,211,238,.36)!important}
.cta a.dc{
 background:rgba(88,101,242,.16)!important;border:1px solid rgba(139,92,246,.55)!important;
 color:#e7e9ff!important;box-shadow:none!important;
}
.cta a.dc:hover{background:rgba(88,101,242,.28)!important;border-color:rgba(165,180,252,.7)!important}
.rd-flow .rd-node{background:rgba(255,255,255,.04)!important;border:1px solid var(--rd31-line)!important;border-radius:11px!important}
.rd-flow .rd-node b{color:var(--rd31-cy)!important}

/* ---- stats bar ---- */
.stats{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;overflow:hidden;border-radius:16px!important}
.stats .stat{border-right:1px solid rgba(255,255,255,.08)!important;padding:18px 12px!important;background:transparent!important;box-shadow:none!important}
.stats .stat:last-child{border-right:0!important}
.stats .stat > span{color:var(--rd31-mut)!important;letter-spacing:1.3px!important;font-size:9.5px!important;text-transform:uppercase}
.stat b{background:linear-gradient(120deg,#fff,#a5f3fc 65%,#22d3ee)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}

/* ---- terminal workspace ---- */
.term{
 background:#07080c!important;border:1px solid var(--rd31-line)!important;border-radius:14px!important;
 box-shadow:0 26px 70px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06)!important;
 -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
}
.term .tbar{background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border-bottom:1px solid rgba(255,255,255,.07)!important;padding:11px 14px!important}
.term .tdot{width:11px;height:11px;border-radius:50%}
.term .ttitle{color:#8b93a8!important}
.term .trun{background:rgba(34,211,238,.08)!important;border:1px solid rgba(34,211,238,.34)!important;color:#a5f3fc!important;border-radius:9px!important}
.term .trun:hover{background:rgba(34,211,238,.18)!important;color:#fff!important}
.term .trun:disabled{opacity:.75;cursor:wait}
.rd-tabs{background:rgba(255,255,255,.025)!important;border-bottom:1px solid rgba(255,255,255,.07)!important;padding:0 10px!important}
.rd-tab{font-size:11px!important;letter-spacing:1.1px!important;padding:12px 14px!important;color:#7b8598!important}
.rd-tab:hover{color:#e8ecf4!important}
.rd-tab.on{color:#22d3ee!important;border-bottom-color:#22d3ee!important}
.rd-pane,#termlog{background:radial-gradient(circle at 12% 0%,rgba(34,211,238,.07),transparent 60%)!important}
.rd-pane .p-cy{color:#7df0ff!important}
.rd-pane .p-ok{color:#34d399!important}
.rd31-set{display:flex;flex-direction:column;gap:8px;font-family:'Inter','Segoe UI',Arial,sans-serif;height:100%;overflow:auto}
.rd31-set label{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:1px solid rgba(255,255,255,.08);border-radius:9px;background:rgba(255,255,255,.03);cursor:pointer;font-size:11.5px;line-height:1.45;color:#dbe4f0}
.rd31-set label:hover{border-color:rgba(34,211,238,.32);background:rgba(34,211,238,.05)}
.rd31-set input{accent-color:#22d3ee;margin-top:3px;width:14px;height:14px;flex:none}
.rd31-set label b{display:block;color:#f1f5fb;font-weight:700;font-size:11.5px}
.rd31-set label small{color:#8b93a8;font-size:10.5px}
.rd31-setnote{margin-top:auto;color:#6b7280;font-size:10.5px;font-family:'JetBrains Mono',monospace;padding-top:4px}

/* app preview window */
.appwin{background:#07080c!important;border:1px solid var(--rd31-line)!important;border-radius:14px!important;box-shadow:0 26px 70px rgba(0,0,0,.6)!important}
.appwin .awbar{background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border-bottom:1px solid rgba(255,255,255,.07)!important}
.awtabs{background:rgba(255,255,255,.025)!important;border-bottom:1px solid rgba(255,255,255,.07)!important}
.awt.on{color:#22d3ee!important;border-bottom-color:#22d3ee!important}
.awbody{background:radial-gradient(circle at 12% 0%,rgba(34,211,238,.06),transparent 60%)!important}
.awdot{background:#22e58a!important;box-shadow:0 0 8px rgba(34,229,138,.8)}

/* ---- bento features (4 x 2) ---- */
.grid.bento{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important;max-width:1160px!important;margin:22px auto 0!important;padding:0 20px!important}
.grid.bento .card{
 grid-column:span 1!important;text-align:left!important;padding:24px!important;min-height:172px;
 border-radius:18px!important;transform:none!important;
 background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02))!important;
 border:1px solid var(--rd31-line)!important;
 transition:transform .28s ease,border-color .28s ease,box-shadow .28s ease!important;
}
.grid.bento .card:hover{
 transform:translateY(-4px)!important;border-color:rgba(34,211,238,.5)!important;
 box-shadow:0 18px 46px rgba(0,0,0,.42),0 0 0 1px rgba(34,211,238,.18),0 0 34px rgba(34,211,238,.10)!important;
}
.grid.bento .card .ic{background:rgba(34,211,238,.08)!important;border:1px solid rgba(34,211,238,.22)!important;color:#22d3ee!important}
.grid.bento .card::after{background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(34,211,238,.10),transparent 62%)!important}
.grid.bento .card h3{color:#f1f5fb!important;font-weight:700!important}
.grid.bento .card p{color:var(--rd31-mut)!important}
@media(max-width:1000px){.grid.bento{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:620px){.grid.bento{grid-template-columns:1fr!important}}

/* ---- crypto strip ---- */
.cryptob{background:rgba(255,255,255,.035)!important;border:1px solid var(--rd31-line)!important;border-radius:14px!important}

/* ---- pricing: 4 columns, monthly featured ---- */
#plans + .grid{
 display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important;
 max-width:1160px!important;margin:22px auto 0!important;padding:0 20px!important;align-items:stretch!important;
}
#plans + .grid .card{
 background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02))!important;
 border:1px solid var(--rd31-line)!important;border-radius:20px!important;padding:32px 22px 24px!important;
 transform:none!important;transition:transform .28s ease,border-color .28s ease,box-shadow .28s ease!important;
}
#plans + .grid .card:hover{
 transform:translateY(-4px)!important;border-color:rgba(34,211,238,.42)!important;
 box-shadow:0 20px 52px rgba(0,0,0,.45),0 0 0 1px rgba(34,211,238,.15)!important;
}
#plans + .grid .plan-hl{
 transform:scale(1.035)!important;z-index:2;
 border-color:rgba(34,211,238,.68)!important;
 background:linear-gradient(180deg,rgba(34,211,238,.12),rgba(139,92,246,.07) 48%,rgba(255,255,255,.03))!important;
 box-shadow:0 0 0 1px rgba(34,211,238,.28),0 24px 64px rgba(34,211,238,.18),0 14px 44px rgba(139,92,246,.20)!important;
}
#plans + .grid .plan-hl:hover{transform:scale(1.035) translateY(-4px)!important}
#plans + .grid .plan-hl::before{display:none!important}
#plans + .grid .plan-hl .pbadge2{
 background:linear-gradient(135deg,#22d3ee,#8b5cf6)!important;color:#fff!important;
 box-shadow:0 10px 28px rgba(34,211,238,.35)!important;letter-spacing:1.4px!important;font-weight:800!important;
}
#plans + .grid .card .ic{color:#22d3ee!important}
#plans + .grid .card h3{color:#f1f5fb!important}
#plans + .grid .pfeat li{color:#aeb9cb!important}
@media(max-width:1000px){
 #plans + .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 #plans + .grid .plan-hl{transform:none!important}
 #plans + .grid .plan-hl:hover{transform:translateY(-4px)!important}
}
@media(max-width:620px){#plans + .grid{grid-template-columns:1fr!important}}

/* ---- unified releases & free dumps ---- */
.rd31-releases{max-width:1160px;margin:36px auto 0;padding:0 20px;scroll-margin-top:90px}
.rd31-rhead{text-align:center;margin-bottom:20px}
.rd31-eyebrow{
 display:inline-block;font:700 10px/1 'JetBrains Mono',monospace;letter-spacing:2px;color:#22d3ee;
 background:rgba(34,211,238,.08);border:1px solid rgba(34,211,238,.26);padding:8px 12px;border-radius:999px;
}
.rd31-rhead h2{
 margin:14px 0 8px;font-size:clamp(24px,3vw,36px);letter-spacing:-.03em;font-weight:800;line-height:1.1;
 background:linear-gradient(100deg,#ffffff,#a5f3fc 55%,#8b5cf6);-webkit-background-clip:text;background-clip:text;
 color:transparent;-webkit-text-fill-color:transparent;
}
.rd31-rhead p{max-width:580px;margin:0 auto;color:var(--rd31-mut);font-size:13px;line-height:1.75}
.rd31-rgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:start}
.rd31-rcol{min-width:0;display:flex;flex-direction:column;gap:14px}
.rd31-rcol .sec{
 margin:0!important;padding:0 0 2px!important;font-size:12px!important;letter-spacing:1.6px!important;
 text-align:left!important;color:#a5b4c8!important;
}
.rd31-rcol .sec::before,.rd31-rcol .sec::after{display:none!important;content:none!important}
.rd31-rcol .support{margin:0!important;display:block!important;max-width:none!important;padding:0!important}
.rd31-rcol .support .dcard{height:100%}
.rd31-rcol .freebox{margin:0!important;width:auto!important;max-width:none!important;text-align:left!important;padding:24px!important}
.rd31-rcol .freebox h3{text-align:left!important}
.rd31-rcol .freebox .fdesc{text-align:left!important;max-width:none!important}
.rd31-rcol .freebox .flist{justify-content:flex-start!important}
.rd31-rcol .freebox .fmeta{text-align:left!important}
.rd31-rcol .freebox #ffprog{margin-left:0!important;margin-right:0!important}
.rd31-rcol .tgrid{margin:0!important;padding:0!important;display:flex;flex-direction:column;gap:10px}
.rd31-rcol .tempty{margin:0!important}
@media(max-width:900px){.rd31-rgrid{grid-template-columns:1fr}}

/* ---- collapsible requirements / changelog ---- */
.rd31-accbox{padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.rd31-acc{
 background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.022));
 border:1px solid var(--rd31-line);border-radius:18px;overflow:hidden;
 -webkit-backdrop-filter:blur(14px) saturate(1.35);backdrop-filter:blur(14px) saturate(1.35);
 box-shadow:0 18px 50px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.06);
}
.rd31-acc[open]{border-color:rgba(34,211,238,.30);box-shadow:0 20px 54px rgba(0,0,0,.4),0 0 0 1px rgba(34,211,238,.10)}
.rd31-acc > summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:13px;padding:18px 20px;color:#f1f5fb;user-select:none}
.rd31-acc > summary::-webkit-details-marker{display:none}
.rd31-acc > summary:focus-visible{outline:1px solid rgba(34,211,238,.6);outline-offset:-2px}
.rd31-acico{
 display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;flex:none;
 background:rgba(34,211,238,.08);border:1px solid rgba(34,211,238,.22);color:#22d3ee;
}
.rd31-acico svg{width:19px;height:19px}
.rd31-actxt{display:flex;flex-direction:column;gap:3px;min-width:0}
.rd31-actxt b{font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:#f1f5fb}
.rd31-actxt small{font-size:11.5px;color:var(--rd31-mut)}
.rd31-chev{margin-left:auto;width:18px;height:18px;color:#22d3ee;transition:transform .25s ease;flex:none}
.rd31-chev svg{width:100%;height:100%;display:block}
.rd31-acc[open] .rd31-chev{transform:rotate(180deg)}
.rd31-accbody{padding:8px 22px 22px;border-top:1px solid rgba(255,255,255,.07)}
.rd31-accbody table td{color:#dbe4f0!important}

/* ---- antivirus + FAQ accordions polish ---- */
#avtutorial details{
 background:rgba(255,255,255,.035)!important;border:1px solid rgba(255,255,255,.10)!important;
 border-radius:13px!important;transition:border-color .25s ease!important;
}
#avtutorial details[open]{border-color:rgba(34,211,238,.30)!important}
#avtutorial details summary{color:#e8eef8!important;font-weight:700!important}
#avtutorial details summary span{color:#22d3ee!important}
.faqw{margin:0 auto!important;padding:0 20px!important;max-width:900px!important}
details.fqi,.faqw details{
 background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.022))!important;
 border:1px solid var(--rd31-line)!important;border-radius:14px!important;margin-bottom:10px!important;
 -webkit-backdrop-filter:blur(12px)!important;backdrop-filter:blur(12px)!important;
}
details.fqi[open],.faqw details[open]{border-color:rgba(34,211,238,.34)!important;box-shadow:0 12px 34px rgba(0,0,0,.28)!important}
details.fqi summary,.faqw summary{color:#eef3fb!important;font-weight:650!important}
details.fqi summary::after,.faqw summary::after{color:#22d3ee!important}
details.fqi p,.faqw details p{color:var(--rd31-mut)!important}

/* ---- community hub: 2-col dashboard ---- */
.rd-hub{
 display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important;
 max-width:1160px!important;margin:24px auto 0!important;padding:0 20px!important;align-items:start!important;
}
.rd-hub > .freebox{
 margin:0!important;width:auto!important;max-width:none!important;text-align:left!important;padding:24px!important;
 background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.022))!important;
 border:1px solid var(--rd31-line)!important;border-radius:18px!important;
}
.rd-hub > .freebox:hover{border-color:rgba(34,211,238,.32)!important}
.rd-hub > .freebox h3{text-align:left!important}
.rd-hub > .freebox .fdesc{text-align:left!important;max-width:none!important}
.rd-hub > .freebox #lblist,.rd-hub > .freebox #cmlist{max-width:none!important;margin-left:0!important;margin-right:0!important}
.rd-hub > .rd-span2{grid-column:span 2!important}
.rd-hub > .rd-hub-wide{grid-column:1/-1!important;min-width:0}
.rd-hub > .rd-hub-wide .geohead{max-width:1160px;margin:22px auto 0;padding:0}
.rd-hub > .rd-hub-wide #geolist{padding:0}
@media(max-width:820px){
 .rd-hub{grid-template-columns:1fr!important}
 .rd-hub > .rd-span2{grid-column:auto!important}
}

/* ---- emoji -> SVG icon tokens ---- */
.rd31-em{display:inline}
.rd31-eico{
 display:inline-flex;align-items:center;justify-content:center;width:1.12em;height:1.12em;
 vertical-align:-.18em;margin-right:.42em;color:#22d3ee;flex:none;
}
.rd31-eico svg{width:100%;height:100%;display:block}
h3 .rd31-eico{width:1.2em;height:1.2em;color:#22d3ee}
.v28chip b .rd31-eico{margin-right:0;width:1.05em;height:1.05em}
.v28chip .rd31-em{display:inline-flex;align-items:center}

/* ---- misc polish ---- */
.fbtn,.dbtn,.dcb{background:linear-gradient(135deg,#22d3ee,#8b5cf6)!important;color:#06111c!important;border:0!important;font-weight:800!important;box-shadow:0 10px 26px rgba(34,211,238,.22)!important}
.fbtn:hover,.dbtn:hover,.dcb:hover{filter:brightness(1.06)}
.fbtn2{background:rgba(255,255,255,.045)!important;border:1px solid var(--rd31-line)!important;color:#dbe4f0!important}
.fbtn2:hover{border-color:rgba(34,211,238,.4)!important}
.foot{border-top:1px solid var(--rd31-line)!important;color:var(--rd31-mut)!important;margin-top:34px!important;padding-top:22px!important}
.floatdc{background:linear-gradient(135deg,#5865F2,#8b5cf6)!important;box-shadow:0 12px 34px rgba(88,101,242,.4)!important}
#chdr,#cmdk{background:rgba(9,9,11,.96)!important;border-left:1px solid var(--rd31-line)!important}
.frow{background:rgba(255,255,255,.035)!important;border:1px solid var(--rd31-line)!important;border-radius:11px!important}
input,textarea,select{background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f1f5fb!important}
input:focus,textarea:focus,select:focus{border-color:rgba(34,211,238,.55)!important;box-shadow:0 0 0 3px rgba(34,211,238,.12)!important;outline:none!important}

/* ---- responsive ---- */
@media(max-width:720px){
 .hero{padding:34px 18px 30px!important;border-radius:18px!important;min-height:0!important}
 .hero .sub{font-size:13.5px!important}
 .cta{flex-direction:column!important;width:100%;gap:10px!important}
 .cta a{width:100%!important;justify-content:center!important;text-align:center;display:inline-flex!important;align-items:center;gap:8px}
 .stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 .stats .stat:nth-child(2){border-right:0!important}
 .stats .stat:nth-child(1),.stats .stat:nth-child(2){border-bottom:1px solid rgba(255,255,255,.08)!important}
 .rd31-rhead h2{font-size:24px}
 .rd31-acc > summary{padding:15px 16px}
 .rd31-accbody{padding:6px 16px 18px}
 .rd-hub,.rd31-releases,.grid.bento,#plans + .grid{padding-left:14px!important;padding-right:14px!important}
 .rd-hub > .freebox{padding:18px!important}
}
@media(max-width:420px){
 .hero .chips{gap:6px!important}
 .hero .chip{font-size:10.5px!important;padding:7px 9px!important}
}

/* v31.1 fix: hide old sidebar brand text that leaked over the top bar */
.side{overflow:hidden!important}
.side .slogo .snw{display:none!important}

/* v31-redesign-end */
</style>
</head>
<body>
<script>
function toastMsg(t){var d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:40px;transform:translateX(-50%);z-index:260;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;letter-spacing:1px;padding:12px 22px;border-radius:24px;box-shadow:0 14px 44px rgba(0,180,255,.5)';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},2200);}
</script>
<canvas id="fx"></canvas><div id="intro"><canvas id="icv"></canvas><div class="iring ir1"></div><div class="iring ir2"></div><div class="iring ir3"></div><div class="iw"><img class="ilogo2" alt="PAIN EXTERNAL PREMIUM PANEL" src="data:image/png;base64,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sbyCI84CQMGfhZzNK1uinCV69ZmdcMIJaWWhSQcEBABUFcOGDSvLDkWuWyeg0qDEQSHFUuIsAAzDhw8PFADmd1SPIVsDGrsYT5DIuuyyy5y7777bFVsa87ha48aNC74G7fdt+iSUWgRcd9111AMABABUJ0pJ06KRq2a5mu+YgjESC/ku2Oeee64T1DGtUHdsnBcyrDDL1RApG1dffXXqceT5Ktc9poqRsttvv505BxAAUB3o7FhuZu1Cs+1ivAutRMBOO+2U13M988wzvulw2RrPJDUIECvcgrpDht2Rm2vm1FNPLTjVT8c3+Vyzus++/fZbZ/Hixcw7gACA6gkA1O4/227eBAl6XdMzZ84sughQscWGZs2axYqIAMgLUwZZnRwLLZttl1D+7LPP8vJY0RcAEABQFehM0lsn3m/HEyawLN/duibDYl//xRdfzIqIACjIc6TuhIX8rbodOgU2F6IYECAAoKqqABYTbKd2r4UIAP27kHxuLzoP5higtmyHHXYo+rpRN0O1Ji70npHnyb4nWNgBAQCJRTECfqa0s0Ii9qPMOLj88ssJBqwhU62DKI6+ivFAKYPAFp7MEYAAgMSyyy67BKap5esB0N+0bds20td34IEHxjYlEHPy6qGw9957R3LNyAsQVfls5ghAAECijwqcEDXtw6TsqeRvqV7nzz//jBBIqOlznTp1amTXSrt27Qp23duBseozwBwBCABILHXr1g08a1dQVFgPQKElf/MRKopL+Prrr1NlWIkRiLeZz3D//fePNIK+0MVff6f4FXNdqaoicwQgACDR9QLWrl1blAdAC3Ipd//eSVqo+t3q1atZRWNqul7U/U/XX7UE2m2zzTbOr7/+mvI0de7cmTkCEACQ3FoBZhH96aef3NRBpWJpEpTpZ2F2ZtoxVWoS1wKy6667uqVw8QhUtyk6/4UXXnBbUuu6qra8eW9dDF1PH3/8MXMFIAAgeXz44YfuRDd27NiMnz311FMpF60CtLLthubPn1818QzCLCxqoqMgwt69ezs333yzM3r0aOfVV1913n//feerr75y5s6d6yxatMjNXEA85D6nV8GnGTNmuG2ln332WbfgzllnneV06NAhVcbXjL0tCPW9OKTTeV+nRLHs7LPPZr4ABAAkB+VcK3hvxYoVgWf96nhmL4z6/QEDBqRN9KJBgwaJOQ6xFy+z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af7dfvvt8Q4gAKJFrny59IMCvM444wxXsbLwg1/2BwIAoHARsPXWWzujRo0KdW9pjlbFVZUcZvwQAEUxaNCgwIVfirNv377s+CFtssrXjNcIAMLRpEkT56GHHsqZcaM5eunSpc7hhx/OuCEAwqOmLlKbfheYovpV8tXt1MdYgYfvv/8eAQBQpvoB2nzpaHbNmjWBRwUmNkveti222IKxQwD4c/fdd2c949fCzzhBNh577LG8BMB9993HuAFElIVzwQUX5DwqmD17ds03YUMAWBfNVVddFXjR6DxJ3atw80MYFA+Sj1133XWMG0AJjuNef/31rMcEmvP33XffmqzOWocL5D+dIUOGBJ7v6+JQcxduJsiHZs2a5VUNcMCAAYwbQAk3eJrH/dK27U2efqeWNnl1avmCuOaaawIr94mePXty80DB5FMMSOeXjBlA6alfv74zbdq0QDGg+K5OnTrVRBphnVpb9MXpp5/u6+rXxaBo//33358bBcoqAM455xzGDKDMvPbaa+5aELQemBiBpHoF6tTKwi81p3PZoJK9+rC7du3KTQFOJRoCHXXUUYwZQIXWhzvuuCNQsM+dOzex3oA6tdCkp0uXLoHuHk3Sp556qhsAQuUoqFehYkAdOnRgzAAqvFaMHj06sLy7ssMQADFC7hsFdgTtxEw6Hws/VNoD0LJlS8YMoMJoI7j55ptntCQ22QI6It5hhx0QANVMixYt3AYRQTv+Sy+9NNU4goseqiEGABEKUF1sueWWzk8//eS7hkydOhUBUG3nOKoVvW7dusCF/95772WiBacaGwIxXgDVua40btzYzQzw8wjsuOOOCIBq+JCmT5/u63LVh6R60Sz8UM0CAG8UQHXHCDzwwAO+sQHjxo2L7foSawGgs5pbb701sGTvpEmTarK6E8RPACBQAaqfrbbaylm/fn3GJnPt2rWxvIdjKwA6d+7sBmT42bJly9wPigsWEAAAELU3YMyYMb7rT5s2bWJ1L8dOADRo0MBZvXq1745/+fLlbuQ/FykQAwAApaRdu3a+x84DBw6MzZFenTilZ7z33nu+wX0bN250WrVqxUUJCAAAKGv82aJFizKOoT/44INYiIA6cXC3HHbYYRlFVTTgWvz79u2bUcwBAAEAAOXiwQcfzCggNG/evKoXAXWqffH/8ccfMwZWC/+7776bKvHLBQgIAACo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"><h1 class="islam">PAIN EXTERNAL PREMIUM PANEL</h1><div class="isub">SECURE &middot; PREMIUM &middot; TRUSTED</div><div class="ist" id="ist">ESTABLISHING SECURE CONNECTION...</div></div><button id="iskip">SKIP &#8594;</button></div><div class="sideback" id="sideback"></div>
<div id="fgate" style="display:none;position:fixed;inset:0;z-index:250;background:radial-gradient(ellipse at 50% 30%,rgba(10,16,32,.96),rgba(4,6,12,.99) 70%);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);align-items:center;justify-content:center;padding:20px">
 <div style="width:min(420px,94vw);background:rgba(10,13,22,.97);border:1px solid rgba(0,180,255,.4);border-radius:20px;padding:32px 26px;box-shadow:0 30px 90px rgba(0,0,0,.7);text-align:center">
  <img src="data:image/png;base64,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" alt="" style="width:64px;height:64px;border-radius:16px;box-shadow:0 0 30px rgba(0,180,255,.55)">
  <h3 style="margin:16px 0 8px;color:#fff;letter-spacing:3px;font-size:19px">LOGIN REQUIRED</h3>
  <p style="color:#a8b0c2;font-size:12.5px;line-height:1.85;margin:0 0 20px">This site is for members only.<br>Log in to browse downloads, tools and your dashboard.<br><span style="color:#5adc78">Free account — takes 30 seconds.</span></p>
  <a class="fbtn" href="/user" style="display:block;text-decoration:none;margin-bottom:12px">LOGIN NOW</a>
  <a class="fbtn2" href="/user#reg" style="display:block;margin-bottom:12px">CREATE FREE ACCOUNT</a>
  <a class="fbtn2" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener" style="border-color:rgba(0,180,255,.45);color:#7de8ff">JOIN DISCORD FOR HELP</a>
<a class="fbtn2" href="/discord" style="border-color:rgba(120,140,255,.5);color:#b9c6ff">⚡ PREMIUM DISCORD HUB</a>
 </div>
</div>
<aside class="side" id="side">
 <div class="slogo"><img src="data:image/png;base64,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" alt=""><span class="snw"><span class="sn">PAIN EXTERNAL PREMIUM PANEL</span><span class="stag2">PREMIUM</span></span></div>
 <nav class="snav">
  <div class="slab">MAIN MENU</div>
  <a class="sitem" href="#top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>Home</a>
  <a class="sitem" href="#features"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>Features</a>
  <a class="sitem" href="#freefiles"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4m1-2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2m0-8h5l-2-2m2 2-2 2"/><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg>FREE FILES <span class="ffree">FREE</span></a>
  <a class="sitem" href="#download"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg>Download</a>
  <a class="sitem" href="#plans"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 21 8 3m4 18 4-18"/></svg>Premium Plans</a>
  <div class="slab">PREMIUM</div>
  <a class="sitem" href="#keysec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="3.5"/><path d="m10 13 8-8 3 3-2 2-2-2m-2 2-5 5"/></svg>Key Checker</a>
  <a class="sitem" href="#changelog" onclick="event.preventDefault();document.getElementById('chdr').classList.add('on')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 21 8 3m4 18 4-18"/></svg>Changelog v3.2.0</a>
  <a class="sitem" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 17c-2.5 0-4.5-1-4.5-3 .1-1.8.6-3.5 1.3-5.1C6.2 7 7.6 6 9.2 5.6c.6 1 1.5 1.4 2.8 1.4s2.2-.4 2.8-1.4c1.6.4 3 1.4 3.9 3.3.7 1.6 1.2 3.3 1.3 5.1 0 2-2 3-4.5 3l-.9-1.8c-1.2.3-2.6.3-3.8 0z"/><path d="M9 12h.01M15 12h.01"/></svg>Buy VIP</a>
  <div class="slab">SUPPORT</div>
  <a class="sitem" href="#faq"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>FAQ</a>
  <a class="sitem" href="#discord"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 17c-2.5 0-4.5-1-4.5-3 .1-1.8.6-3.5 1.3-5.1C6.2 7 7.6 6 9.2 5.6c.6 1 1.5 1.4 2.8 1.4s2.2-.4 2.8-1.4c1.6.4 3 1.4 3.9 3.3.7 1.6 1.2 3.3 1.3 5.1 0 2-2 3-4.5 3l-.9-1.8c-1.2.3-2.6.3-3.8 0z"/><path d="M9 12h.01M15 12h.01"/></svg>Community</a>
 </nav>
 <div class="sfoot">
  <div class="sicrow">
    <a href="#keysec" title="Key checker"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="3.5"/><path d="m10 13 8-8 3 3-2 2-2-2m-2 2-5 5"/></svg></a>
    <a href="#changelog" onclick="event.preventDefault();document.getElementById('chdr').classList.add('on')" title="Changelog"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8m8 4H8m2-8H8"/></svg></a>
  </div>
  <button id="pwaBtn" style="display:none;width:100%;margin-bottom:9px;display:none;align-items:center;justify-content:center;gap:8px;background:rgba(90,220,120,.1);border:1px solid rgba(90,220,120,.45);color:#5adc78;font-weight:800;letter-spacing:1.2px;font-size:12.5px;padding:11px;border-radius:12px;cursor:pointer;font-family:inherit"><svg style="width:14px;height:14px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg><span>INSTALL APP</span></button><button id="slogin" onclick="location.href='/user'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg><span>LOGIN</span></button></div>
</aside>
<header class="topb">
 <button class="tico" id="mbtn" title="Menu"><svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <a class="tbrand" href="#"><img src="data:image/png;base64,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" alt="" style="width:30px;height:30px;border-radius:9px;box-shadow:0 0 14px rgba(0,180,255,.5)"><span class="tb1">PAIN X</span><span class="tb2">TOOLS</span></a>
 <div class="tstat"><b id="tclock">&nbsp;</b><small>&#9679; VERIFIED NODE</small><span id="onl" style="display:block;font-size:9px;letter-spacing:1.2px;color:#5adc78;margin-top:2px">&#9679; &mdash; ONLINE</span></div>
 <div class="tsearch" onclick="kOpen()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg><span>Search tools, plans, keys&hellip;</span></div>
 <div class="ticons">
  <button class="tico" id="nbell" title="Notifications" style="position:relative"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span id="ndot" style="display:none;position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:50%;background:#e25a5a;box-shadow:0 0 8px #e25a5a"></span></button>
  <a class="tico" href="#download" title="Download"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg></a>
  <a class="tico" href="#keysec" title="Key checker"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="3.5"/><path d="m10 13 8-8 3 3-2 2-2-2m-2 2-5 5"/></svg></a>
  <a class="tico" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener" title="Discord"><svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 17c-2.5 0-4.5-1-4.5-3 .1-1.8.6-3.5 1.3-5.1C6.2 7 7.6 6 9.2 5.6c.6 1 1.5 1.4 2.8 1.4s2.2-.4 2.8-1.4c1.6.4 3 1.4 3.9 3.3.7 1.6 1.2 3.3 1.3 5.1 0 2-2 3-4.5 3l-.9-1.8c-1.2.3-2.6.3-3.8 0z"/><path d="M9 12h.01M15 12h.01"/></svg></a>
  <a class="tav" id="tav" href="/user" title="My dashboard"></a>
 </div>
</header><script>(function(){var el=document.getElementById('onl');if(!el)return;function up(){fetch('/api/online').then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&typeof j.online==='number'){el.textContent='\u25CF '+j.online+' ONLINE';el.style.color=j.online>0?'#5adc78':'#8a93a8';}}).catch(function(){});}up();setInterval(up,45000);})();<\/script>
<script>(function(){var d=new Date(),h=d.getHours()%12||12,ap=d.getHours()>=12?'PM':'AM';var el=document.getElementById('tclock');if(el)el.textContent=('0'+h).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+' '+ap;})();</script>
<main class="cont">
<div class="hero" id="top"><div class="glow"></div>
 <img src="data:image/png;base64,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" alt="PAIN logo" style="width:110px;height:110px;border-radius:26px;display:block;margin:0 auto 18px;box-shadow:0 0 44px rgba(0,180,255,.45),0 14px 34px rgba(0,0,0,.6);animation:floaty 3.2s ease-in-out infinite"> <div class="bigtitle entr">PAIN X<span>TOOLS</span></div>
 <div class="sub">Home of <b>NEW DUMPER PRO</b> — the premium Il2Cpp dumping &amp; reverse-engineering toolkit.<br>
 Protected by <b>PAIN AUTH</b> — HWID locked, crack-detected, self-hosted.</div>
 <div class="countdown rv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><b>NEXT UPDATE v3.3.0</b><span id="cdnT">COMING SOON</span></div>
 <div class="chips"><span class="chip"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg> Auto Updater</span><span class="chip"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg> HWID Lock</span><span class="chip"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg> Crack Detection</span><span class="chip"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 0 0 0-9 7 7 0 0 0-13.4 2A4 4 0 0 0 5 19z"/></svg> Cloud Auth</span><span class="chip" id="upchip" style="cursor:default"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> <span id="uptx">ONLINE</span></span></div>
 <div class="cta">
  <a class="main" href="#download"><svg style="width:16px;height:16px;vertical-align:-3px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg> GET OUR TOOLS</a>
  <a class="dc" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="vertical-align:-3px"><path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg> JOIN OUR DISCORD</a>
 </div>
</div>
<div class="stats">
 <div class="glass stat rv"><b><span class="dot"></span><span id="stOnline">LIVE</span></b><span>online now</span></div>
 <div class="glass stat rv"><b id="stMembers">LIVE</b><span>discord members</span></div>
 <div class="glass stat rv"><b id="stVersion">v3.2.0</b><span>latest version</span></div>
 <div class="glass stat rv"><b>24/7</b><span>bot + support</span></div>
</div>
<div class="feedwrap rv"><div class="feedhead"><span class="fdot"></span>LIVE ACTIVITY<span class="fvisits" id="fvisits"></span><span class="fcaret" aria-hidden="true"></span></div><div class="feedlist" id="feed"><div class="frow mut">connecting&hellip;</div></div></div>
<div class="term rv"><div class="tbar"><span class="tdot tdr"></span><span class="tdot tdy"></span><span class="tdot tdg"></span><span class="ttitle">NEW_DUMPER_PRO.exe &mdash; live dump</span><button class="trun" id="trun"><svg style="width:12px;height:12px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 4 14 8-14 8z"/></svg> RUN SAMPLE DUMP</button></div><div class="tbody" id="termlog"></div></div>
<div class="sec" id="features">What it can do</div>
<div class="grid bento">
 <div class="card rv span2"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg></span><h3>Il2Cpp Dumping</h3><p>Dump full game metadata &amp; generate dummy DLLs from protected Unity Il2Cpp builds.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg></span><h3>AOB Scanner</h3><p>Lightning-fast array-of-bytes pattern scanning across process memory regions.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg></span><h3>Memory Dumper</h3><p>Read &amp; dump live process memory with precision — hooks, offsets, structures.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span><h3>Metadata Fixer</h3><p>Repair &amp; rebuild corrupted or stripped Il2Cpp metadata for clean analysis.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span><h3>IDA Integration</h3><p>One-click hand-off to IDA Pro with generated headers &amp; script glue.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M17 13v8m-4-4h8"/></svg></span><h3>Dummy DLL Generator</h3><p>Auto-build assemblies that compile straight into your project workflow.</p></div>
 <div class="card rv span2"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg></span><h3>Crack Shield</h3><p>Debugger detection + HWID binding. Every crack attempt is logged &amp; reported live.</p></div>
 <div class="card rv"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></span><h3>User Dashboard</h3><p>Track your own usage: days active, version, expiry &amp; password — all self-service.</p></div>
</div>
<div class="cryptob rv" id="cryptobar">
 <span class="ctag">CRYPTO PAYMENTS — LIVE RATES</span>
 <span class="ct"><b>BTC</b> <span id="cbtc"><span class="skeleton skeleton-crypto"></span></span></span>
 <span class="cdiv">&middot;</span>
 <span class="ct"><b>ETH</b> <span id="ceth"><span class="skeleton skeleton-crypto"></span></span></span>
 <span class="cdiv">&middot;</span>
 <span class="ct"><b>USDT</b> <span id="cusdt"><span class="skeleton skeleton-crypto"></span></span></span>
</div>
<div class="sec" id="plans">Premium Plans</div>
<div class="grid" style="max-width:1160px">
 <div class="glass card rv" style="padding:36px 28px 28px"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M12 8c-2 0-4-1-4-3 0-1.5 1-2 2-2 2 0 2 3 2 5zm0 0c2 0 4-1 4-3 0-1.5-1-2-2-2-2 0-2 3-2 5z"/></svg></span><h3>TRIAL</h3><p class="price">FREE<small> / 15 days</small></p><ul class="pfeat"><li>Full tool access — 15 days</li><li>HWID protection included</li><li>Discord community support</li></ul><a class="dbtn" style="margin-top:14px;display:inline-block" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">START FREE TRIAL</a></div>
 <div class="glass card rv" style="padding:36px 28px 28px;border-color:rgba(0,180,255,.6)"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 6.4L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.6-.6z"/></svg></span><h3>WEEKLY</h3><p class="price" style="color:#5ac8ff"><small>Notify me when available</small></p><p class="bdt">&#8776; &#2546;200&#8211;350 / week</p><ul class="pfeat"><li>Full tool access — 7 days</li><li>Auto cloud updates</li><li>HWID lock protection</li></ul><form class="notify-form" data-plan="weekly" style="margin-top:14px;display:flex;flex-direction:column;gap:8px"><input type="email" placeholder="Email address" required style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><input type="text" placeholder="Discord username (optional)" style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><button type="submit" class="dbtn" style="background:linear-gradient(135deg,#38b6ff,#5ac8ff);color:#0d0d13;font-weight:900;padding:13px 28px;border-radius:12px;border:none;cursor:pointer;letter-spacing:.5px;transition:.3s">NOTIFY ME</button></form></div>
 <div class="glass card rv plan-hl" style="padding:46px 28px 28px"><span class="pbadge2">BEST VALUE</span><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/></svg></span><h3>MONTHLY</h3><p class="price" style="color:#5adc78"><small>Notify me when available</small></p><p class="bdt">&#8776; &#2546;500&#8211;900 / month</p><ul class="pfeat"><li>Full access — 30 days</li><li>24/7 priority support</li><li>Instant update delivery</li><li>Instant HWID reset</li></ul><form class="notify-form" data-plan="monthly" style="margin-top:14px;display:flex;flex-direction:column;gap:8px"><input type="email" placeholder="Email address" required style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><input type="text" placeholder="Discord username (optional)" style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><button type="submit" class="dbtn" style="background:linear-gradient(135deg,#5adc78,#3bd16f);color:#0d0d13;font-weight:900;padding:13px 28px;border-radius:12px;border:none;cursor:pointer;letter-spacing:.5px;transition:.3s">NOTIFY ME</button></form></div>
 <div class="glass card rv" style="padding:46px 28px 28px;border:1px dashed rgba(0,180,255,.5)"><span class="pbadge2" style="background:linear-gradient(135deg,#38b6ff,#00e5ff)">UPCOMING</span><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v6m0 0 3-3m-3 3-3-3"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M4 12h16"/></svg></span><h3>LIFETIME</h3><p class="price" style="color:#7de8ff"><small>Notify me when available</small></p><p class="bdt">&#8776; &#2546;2,500&#8211;4,000 one-time</p><ul class="pfeat"><li>Everything in Monthly — forever</li><li>All future tools included</li><li>VIP support channel</li><li>Founder badge in Discord</li></ul><form class="notify-form" data-plan="lifetime" style="margin-top:14px;display:flex;flex-direction:column;gap:8px"><input type="email" placeholder="Email address" required style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><input type="text" placeholder="Discord username (optional)" style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit"><button type="submit" class="dbtn" style="background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#0d0d13;font-weight:900;padding:13px 28px;border-radius:12px;border:none;cursor:pointer;letter-spacing:.5px;transition:.3s">NOTIFY ME</button></form></div>
<script>
(function(){
 var forms=document.querySelectorAll('.notify-form');
 if(!forms.length)return;
 forms.forEach(function(f){
  var btn=f.querySelector('button[type="submit"]');
  var note=document.createElement('div');
  note.style.cssText='display:none;margin-top:4px;font-size:11.5px;line-height:1.5;text-align:center;font-weight:700';
  f.appendChild(note);
  function say(msg,good){note.textContent=msg;note.style.display=msg?'block':'none';note.style.color=good?'#5adc78':'#ff8a8a';}
  f.addEventListener('submit',function(ev){
   ev.preventDefault();
   var email=((f.querySelector('input[type="email"]')||{}).value||'').trim();
   var dc=((f.querySelector('input[type="text"]')||{}).value||'').trim();
   var at=email.indexOf('@'),dot=email.lastIndexOf('.');
   if(at<1||dot<at+2||dot>=email.length-1){say('Please enter a valid email address.',false);return;}
   var label=btn?btn.innerHTML:'NOTIFY ME';
   if(btn){btn.disabled=true;btn.textContent='SAVING...';}
   say('',true);
   fetch('/api/notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email,discord:dc,plan:f.getAttribute('data-plan')||'monthly'})})
    .then(function(r){return r.json();})
    .then(function(j){
     if(j&&j.ok){say('✓ '+j.msg,true);if(btn)btn.textContent='NOTIFIED';f.reset();}
     else{say((j&&j.msg)||'Something went wrong — try again.',false);if(btn){btn.disabled=false;btn.innerHTML=label;}}
    })
    .catch(function(){say('Network error — try again.',false);if(btn){btn.disabled=false;btn.innerHTML=label;}});
  });
 });
})();
</script>
</div>
<div class="appwrap rv"><div class="apptag">APP PREVIEW — REAL UI · v3.2.0</div><div class="appwin"><div class="awbar"><span class="awd" style="background:#ff5f57"></span><span class="awd" style="background:#febc2e"></span><span class="awd" style="background:#28c840"></span><span class="awtitle">NEW_DUMPER_PRO.exe</span><span class="awver">v3.2.0</span><span class="awstat"><span class="awdot"></span>HWID: LOCKED &middot; ONLINE</span></div><div class="awtabs" role="tablist"><span class="awt on" role="tab" data-tab="dump" aria-selected="true">DUMP</span><span class="awt" role="tab" data-tab="aob" aria-selected="false">AOB SCAN</span><span class="awt" role="tab" data-tab="offsets" aria-selected="false">OFFSETS</span><span class="awt" role="tab" data-tab="settings" aria-selected="false">SETTINGS</span></div><div class="awbody"><div class="awrow awhead"><span>OFFSET</span><span>NAME</span><span>ADDR</span></div><div class="awlist" id="awlist-dump"><div class="awrow" style="animation-delay:0s"><span>0x01</span><span>libil2cpp.so base</span><span class="ok2">7B4D1000</span></div><div class="awrow" style="animation-delay:.7s"><span>0x02</span><span>global-metadata</span><span class="ok2">41,382 img</span></div><div class="awrow" style="animation-delay:1.4s"><span>0x03</span><span>player-health ptr</span><span class="ok2">0x2F1A</span></div><div class="awrow" style="animation-delay:2.1s"><span>0x04</span><span>weapon-offset grp</span><span class="ok2">0x91C4</span></div><div class="awrow" style="animation-delay:2.8s"><span>0x05</span><span>DummyDLL.dll</span><span class="ok2">SAVED</span></div></div><div class="awlist" id="awlist-aob" style="display:none"><div class="awrow" style="animation-delay:0s"><span>0x100</span><span>Player::Update</span><span class="ok2">48 89 5C 24 08 57 48 83 EC 20</span></div><div class="awrow" style="animation-delay:.7s"><span>0x101</span><span>Weapon::Shoot</span><span class="ok2">48 8B 05 ?? ?? ?? ?? 48 85 C0</span></div><div class="awrow" style="animation-delay:1.4s"><span>0x102</span><span>Health::TakeDamage</span><span class="ok2">44 8B 41 10 48 8B 01 41 83 F8</span></div><div class="awrow" style="animation-delay:2.1s"><span>0x103</span><span>Inventory::AddItem</span><span class="ok2">48 8B 05 ?? ?? ?? ?? 48 85 C0 74</span></div><div class="awrow" style="animation-delay:2.8s"><span>0x104</span><span>AOB: godmode pattern</span><span class="ok2">0F 84 ?? ?? ?? ?? 48 8B 05</span></div></div><div class="awlist" id="awlist-offsets" style="display:none"><div class="awrow" style="animation-delay:0s"><span>0x200</span><span>g_World</span><span class="ok2">0x7B4D1000</span></div><div class="awrow" style="animation-delay:.7s"><span>0x201</span><span>g_GameManager</span><span class="ok2">0x7B4D1010</span></div><div class="awrow" style="animation-delay:1.4s"><span>0x202</span><span>PlayerController</span><span class="ok2">0x7B4D1028</span></div><div class="awrow" style="animation-delay:2.1s"><span>0x203</span><span>NetworkManager</span><span class="ok2">0x7B4D1040</span></div><div class="awrow" style="animation-delay:2.8s"><span>0x204</span><span>AntiCheatBase</span><span class="ok2">0x7B4D1058</span></div></div><div class="awlist" id="awlist-settings" style="display:none"><div class="awrow" style="animation-delay:0s"><span>0x300</span><span>autoDump</span><span class="ok2">ENABLED</span></div><div class="awrow" style="animation-delay:.7s"><span>0x301</span><span>aobScanDepth</span><span class="ok2">4 (DEEP)</span></div><div class="awrow" style="animation-delay:1.4s"><span>0x302</span><span>hwidLock</span><span class="ok2">ENABLED</span></div><div class="awrow" style="animation-delay:2.1s"><span>0x303</span><span>cloudAuth</span><span class="ok2">ENABLED</span></div><div class="awrow" style="animation-delay:2.8s"><span>0x304</span><span>crackDetection</span><span class="ok2">ENABLED</span></div></div><div class="awfoot"><span class="dot"></span> HWID: LOCKED &middot; TARGET: FREEFIRE.EXE &middot; STATUS: DUMPED IN 0.42s</div></div></div></div>
<div class="sec" id="download">PAIN EXTERNAL PREMIUM PANEL</div>
<div class="support"><div class="glass dcard rv" style="border-color:rgba(90,220,120,.4)">
 <h3>DOWNLOAD — NEW DUMPER PRO</h3>
 <p style="color:#b8c0d0;font-size:13px;margin-bottom:6px">Il2Cpp dumper + AOB scanner + memory tools for Free Fire — protected by PAIN AUTH, HWID locked, auto-updating.</p>
 <p id="dlname">Pain IL2CPP Analyzer</p>
 <p class="mut" id="dlmeta" style="margin:4px 0 10px">Status: Coming Soon (v3.2.0)</p>
 <p class="mut" style="margin:0 0 18px"><svg style="width:15px;height:15px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 4 14 8-14 8z"/></svg> <b style="color:#5adc78">Dump Any Free Fire Build</b> — upload a new version and every user's tool updates automatically</p>
 <a class="dbtn" id="dlbtn" href="/download" style="display:none;background:linear-gradient(135deg,#5adc78,#3bd16f)">DOWNLOAD NOW</a>
 <div id="dlwarn" style="display:none;margin:14px 0 0;background:rgba(234,179,8,.1);border:1px solid rgba(234,179,8,.3);border-radius:10px;padding:10px 14px;color:#e2c45a;font-size:12.5px;line-height:1.8;text-align:left"><svg style="width:15px;height:15px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4m0 4h.01M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/></svg> <b>Heads up:</b> some antivirus software may flag game tools — just add the folder to your exclusions. Totally normal, the tool is safe.</div>
 </div></div>
<div class="tgrid" id="toolgrid"></div>
<div class="tempty rv" id="toolempty">&#128230; MORE TOOLS COMING SOON &mdash; our toolkit is growing. Stay tuned in Discord!</div>

<div class="sec" id="changelog">Changelog &mdash; Version History</div>
<div class="freebox rv" style="text-align:left">
 <div class="fbadge">UPDATES</div>
 <h3 style="text-align:center">&#128221; CHANGELOG</h3>
 <div style="max-width:560px;margin:18px auto 0;border-left:2px solid rgba(0,180,255,.4);padding-left:18px">
  <div style="position:relative;padding-bottom:18px"><span style="position:absolute;left:-25px;top:3px;width:10px;height:10px;border-radius:50%;background:#5adc78;box-shadow:0 0 10px #5adc78"></span>
   <b style="color:#5adc78;font-size:13px">v3.2.0 &mdash; CURRENT</b><div class="mut" style="font-size:11.5px;line-height:1.8;margin-top:4px">HWID lock improvements &middot; crack detection &middot; cloud auth &middot; faster il2cpp dump engine</div></div>
  <div style="position:relative;padding-bottom:18px"><span style="position:absolute;left:-25px;top:3px;width:10px;height:10px;border-radius:50%;background:#ffc46e"></span>
   <b style="color:#ffc46e;font-size:13px">v3.1.0</b><div class="mut" style="font-size:11.5px;line-height:1.8;margin-top:4px">AOB scanner upgrades &middot; multi-tool support &middot; website dashboard</div></div>
  <div style="position:relative"><span style="position:absolute;left:-25px;top:3px;width:10px;height:10px;border-radius:50%;background:#7de8ff"></span>
   <b style="color:#7de8ff;font-size:13px">v3.0.0</b><div class="mut" style="font-size:11.5px;line-height:1.8;margin-top:4px">NEW DUMPER PRO launched &mdash; PAIN AUTH protection, Discord community</div></div>
 </div>
 <div class="mut" style="text-align:center;margin-top:16px">&#9200; NEXT: <b style="color:#7de8ff">v3.3.0</b> &mdash; coming Soon!</div>
</div>

<div class="sec" id="requirements">System Requirements</div>
<div class="freebox rv" style="text-align:left">
 <div class="fbadge">CHECK BEFORE INSTALL</div>
 <h3 style="text-align:center">&#128187; CAN YOUR PC RUN IT?</h3>
 <div style="max-width:520px;margin:16px auto 0">
  <table style="width:100%;font-size:12px;border-collapse:collapse">
   <tr><td style="padding:8px 0;color:#5adc78;font-weight:800">OS</td><td style="color:#dfe5ee">Windows 10 / 11 (64-bit)</td></tr>
   <tr><td style="padding:8px 0;color:#5adc78;font-weight:800">RAM</td><td style="color:#dfe5ee">4 GB minimum &middot; 8 GB recommended</td></tr>
   <tr><td style="padding:8px 0;color:#5adc78;font-weight:800">.NET</td><td style="color:#dfe5ee">.NET Desktop Runtime 6+ &mdash; <a href="https://dotnet.microsoft.com/download/dotnet/6.0/runtime" target="_blank" style="color:#7de8ff">get it free</a></td></tr>
   <tr><td style="padding:8px 0;color:#5adc78;font-weight:800">DISK</td><td style="color:#dfe5ee">500 MB free space for dumps</td></tr>
   <tr><td style="padding:8px 0;color:#5adc78;font-weight:800">INTERNET</td><td style="color:#dfe5ee">required for PAIN AUTH license check</td></tr>
  </table>
  <div class="mut" style="margin-top:12px;font-size:11.5px">Tool crash on open? 90% of the time the issue is old .NET runtime — install from the link above.</div>
 </div>
</div>ned in Discord!</div>
<div class="sec" id="global">Global reach</div>
<div class="geohead rv"><span class="fdot"></span>REAL VISITORS — LIVE COUNTER<span class="fvisits" id="geototal"></span></div>
<div class="geolist" id="geolist"><div class="skeleton skeleton-geo"></div><div class="skeleton skeleton-geo"></div><div class="skeleton skeleton-geo"></div><div class="skeleton skeleton-geo"></div><div class="skeleton skeleton-geo"></div></div>
<div class="freebox rv" id="worldmap" style="margin-top:20px;background:linear-gradient(160deg,rgba(0,180,255,.06),rgba(255,255,255,.02));border-color:rgba(0,180,255,.35)">
 <div class="fbadge">LIVE PULSE</div>
 <h3>&#127757; GLOBAL VISITOR MAP</h3>
 <div id="mapbox" style="position:relative;height:230px;max-width:640px;margin:14px auto 0;background:linear-gradient(180deg,rgba(10,16,28,.9),rgba(6,10,18,.9));border:1px solid rgba(0,180,255,.25);border-radius:14px;overflow:hidden">
  <div class="mut" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px">plotting visitors&hellip;</div>
 </div>
 <div class="mut" style="margin-top:10px;font-size:10.5px">each pulse = visitors from that country &middot; live from /api/geo</div>
</div>
<div class="sec" id="freefiles">FREE FILES</div>
<div class="freebox rv">
 <div class="fbadge">100% FREE</div>
 <h3>FREE FIRE OB55 FULL DUMP</h3>
 <p class="fdesc">Free Fire OB55 full dump &mdash; <b>il2cpp fixed global-metadata.dat</b> with <b>dummy dll</b> support. Full Il2Cpp dump package for reverse engineering &amp; mod development.</p>
 <div class="flist">
  <span><b>dump.cs</b> &middot; full C# dump</span>
  <span><b>global-metadata.dat</b> &middot; il2cpp FIXED</span>
  <span><b>script.json</b> + <b>stringliteral.json</b></span>
  <span><b>il2cpp.h</b></span>
  <span><b>DummyDll</b> &middot; 57 DLLs</span>
 </div>
 <div class="fmeta">FREE_FIRE_OB55_FULL_DUMP.zip &middot; 52 MB &middot; uploaded by RAHASIN</div>
 <a class="fbtn" id="ffbtn" style="cursor:pointer"><svg style="width:17px;height:17px;vertical-align:-3px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg> DOWNLOAD FREE</a>
<div id="popline" class="mut" style="margin-top:12px;font-size:11px">&nbsp;</div>
 <a class="fbtn2" href="https://huggingface.co/datasets/rahasin50/pain-files/resolve/main/libil2cpp.so" target="_blank" rel="noopener">libil2cpp.so (176 MB) &mdash; single file download</a>
 <a class="fbtn2" id="ffcopy" style="cursor:pointer">&#128203; COPY DIRECT LINK</a>
 <div id="ffprog" style="display:none;margin-top:16px;max-width:420px;margin-left:auto;margin-right:auto">
   <div style="height:10px;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);overflow:hidden"><div id="ffbar" style="height:100%;width:0%;background:linear-gradient(90deg,#5adc78,#38b6ff);border-radius:8px;transition:width .3s"></div></div>
   <div id="ffptx" style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1px;color:#5adc78;margin-top:8px">preparing&hellip;</div>
 </div>
</div>
<div id="morefiles"></div>
<div class="freebox rv" id="avtutorial" style="background:linear-gradient(160deg,rgba(255,170,0,.08),rgba(255,255,255,.02));border-color:rgba(255,170,0,.45)">
  <div class="fbadge" style="background:linear-gradient(135deg,#ffaa00,#ffcc44);color:#04121e">ANTI-VIRUS GUIDE</div>
  <h3>&#128683; ANTI-VIRUS EXCLUSIONS TUTORIAL</h3>
  <p class="fdesc">Windows Defender and other AVs may flag game tools as false positives. Add exclusions to prevent blocks, deletions, or slowdowns.</p>
  <div style="max-width:720px;margin:0 auto;text-align:left">
    <details style="background:rgba(255,255,255,.03);border:1px solid rgba(255,170,0,.3);border-radius:10px;padding:14px 16px;margin-bottom:12px">
      <summary style="cursor:pointer;font-weight:800;color:#ffcc44;font-size:14px;display:flex;align-items:center;gap:8px"><span>&#128187;</span> Windows Defender (built-in) &mdash; <span style="font-weight:400;color:#a8b0c0;font-size:12px">recommended for all users</span></summary>
      <div style="margin-top:12px;font-size:12.5px;line-height:1.9;color:#c8cdd8">
        <b>Method 1 &mdash; Settings UI:</b><br>
        1. Open <b>Windows Security</b> &rarr; <b>Virus &amp; threat protection</b> &rarr; <b>Manage settings</b><br>
        2. Scroll to <b>Exclusions</b> &rarr; <b>Add or remove exclusions</b> &rarr; <b>Add an exclusion</b> &rarr; <b>Folder</b><br>
        3. Select your PAIN EXTERNAL PREMIUM PANEL folder (e.g., <code style="background:rgba(0,0,0,.3);padding:2px 6px;border-radius:4px">C:\PAIN_X_TOOLS</code>)<br><br>
        <b>Method 2 &mdash; PowerShell (Admin):</b><br>
        <code style="display:block;background:#0a0f1a;border:1px solid rgba(255,170,0,.3);border-radius:6px;padding:10px;margin:8px 0;font-family:Consolas,monospace;font-size:11.5px;color:#ffcc44">Add-MpPreference -ExclusionPath "C:\PAIN_X_TOOLS"</code>
        <br>Also exclude the process if needed:<br>
        <code style="display:block;background:#0a0f1a;border:1px solid rgba(255,170,0,.3);border-radius:6px;padding:10px;margin:8px 0;font-family:Consolas,monospace;font-size:11.5px;color:#ffcc44">Add-MpPreference -ExclusionProcess "NEW_DUMPER_PRO.exe"</code>
      </div>
    </details>
    <details style="background:rgba(255,255,255,.03);border:1px solid rgba(255,170,0,.3);border-radius:10px;padding:14px 16px;margin-bottom:12px">
      <summary style="cursor:pointer;font-weight:800;color:#ffcc44;font-size:14px;display:flex;align-items:center;gap:8px"><span>&#128187;</span> Third-party AV (Avast, AVG, Kaspersky, Bitdefender, Malwarebytes, etc.)</summary>
      <div style="margin-top:12px;font-size:12.5px;line-height:1.9;color:#c8cdd8">
        <b>General steps:</b><br>
        1. Open your AV dashboard &rarr; <b>Settings</b> &rarr; <b>Exclusions</b> / <b>Exceptions</b><br>
        2. Add <b>Folder exclusion</b> for your tools directory<br>
        3. Add <b>Process exclusion</b> for <code style="background:rgba(0,0,0,.3);padding:2px 6px;border-radius:4px">NEW_DUMPER_PRO.exe</code><br>
        4. If available, add <b>File type exclusion</b> for <code style="background:rgba(0,0,0,.3);padding:2px 6px;border-radius:4px">.exe</code>, <code style="background:rgba(0,0,0,.3);padding:2px 6px;border-radius:4px">.dll</code>, <code style="background:rgba(0,0,0,.3);padding:2px 6px;border-radius:4px">.dat</code><br><br>
        <b>Specific guides:</b><br>
        <span style="color:#8a93a8">&#8226; Avast/AVG: Menu &rarr; Settings &rarr; General &rarr; Exceptions</span><br>
        <span style="color:#8a93a8">&#8226; Kaspersky: Settings &rarr; Threats & Exclusions &rarr; Specify trusted applications</span><br>
        <span style="color:#8a93a8">&#8226; Bitdefender: Protection &rarr; View Features &rarr; Antivirus &rarr; Settings &rarr; Exceptions</span><br>
        <span style="color:#8a93a8">&#8226; Malwarebytes: Settings &rarr; Exclusions &rarr; Add Exclusion</span>
      </div>
    </details>
    <details style="background:rgba(255,255,255,.03);border:1px solid rgba(255,170,0,.3);border-radius:10px;padding:14px 16px;margin-bottom:12px" open>
      <summary style="cursor:pointer;font-weight:800;color:#ffcc44;font-size:14px;display:flex;align-items:center;gap:8px"><span>&#128073;</span> Quick Start Tutorial &mdash; 4 steps</summary>
      <div style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">
        <div style="background:linear-gradient(150deg,rgba(0,180,255,.10),rgba(255,255,255,.02));border:1px solid rgba(0,180,255,.28);border-radius:10px;padding:14px">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px"><span style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">1</span><b style="font-size:13px;color:#e6edf7;letter-spacing:.3px">Download</b></div>
          <p style="font-size:12px;line-height:1.75;color:#b8c0d0">Open the <a href="/download" style="color:#38b6ff">Download</a> section and get the latest <b>NEW DUMPER PRO</b> build. It comes as a ZIP archive.</p>
        </div>
        <div style="background:linear-gradient(150deg,rgba(0,180,255,.10),rgba(255,255,255,.02));border:1px solid rgba(0,180,255,.28);border-radius:10px;padding:14px">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px"><span style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">2</span><b style="font-size:13px;color:#e6edf7;letter-spacing:.3px">Extract</b></div>
          <p style="font-size:12px;line-height:1.75;color:#b8c0d0">Unzip the archive to a new folder. Do not run the tool from inside the ZIP. Keep all DLL and DAT files together.</p>
        </div>
        <div style="background:linear-gradient(150deg,rgba(0,180,255,.10),rgba(255,255,255,.02));border:1px solid rgba(0,180,255,.28);border-radius:10px;padding:14px">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px"><span style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">3</span><b style="font-size:13px;color:#e6edf7;letter-spacing:.3px">Activate</b></div>
          <p style="font-size:12px;line-height:1.75;color:#b8c0d0">Run the tool as Administrator, paste your license key, and press Login. Your key is locked to your PC (HWID).</p>
        </div>
        <div style="background:linear-gradient(150deg,rgba(0,180,255,.10),rgba(255,255,255,.02));border:1px solid rgba(0,180,255,.28);border-radius:10px;padding:14px">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px"><span style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">4</span><b style="font-size:13px;color:#e6edf7;letter-spacing:.3px">Dump</b></div>
          <p style="font-size:12px;line-height:1.75;color:#b8c0d0">Pick the game build, start the dump, and wait for the DONE message. Output files are saved next to the tool.</p>
        </div>
      </div>
      <p style="margin-top:12px;font-size:12px;color:#8a93a8;line-height:1.75">Tip: add the tool folder to your antivirus exclusions before the first launch. Need a video walkthrough or extra help? <a href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener" style="color:#38b6ff">Ask in Discord</a>.</p>
    </details>
    <details style="background:rgba(255,255,255,.03);border:1px solid rgba(255,170,0,.3);border-radius:10px;padding:14px 16px;margin-bottom:12px">
      <summary style="cursor:pointer;font-weight:800;color:#ffcc44;font-size:14px;display:flex;align-items:center;gap:8px"><span>&#128295;</span> Why this happens &mdash; False Positives Explained</summary>
      <div style="margin-top:12px;font-size:12.5px;line-height:1.9;color:#c8cdd8">
        <b>Game modding tools trigger AV heuristics because they:</b><br>
        <span style="color:#8a93a8">&#8226; Read/write process memory (memory scanning, dumping)</span><br>
        <span style="color:#8a93a8">&#8226; Modify game files (il2cpp patching, metadata fixing)</span><br>
        <span style="color:#8a93a8">&#8226; Use low-level APIs (CreateRemoteThread, ReadProcessMemory, etc.)</span><br>
        <span style="color:#8a93a8">&#8226; Are unsigned or self-signed (no EV certificate)</span><br><br>
        <b>Our builds are clean.</b> Every release is scanned on <a href="https://www.virustotal.com" target="_blank" rel="noopener" style="color:#38b6ff">VirusTotal</a> before publishing. False positives are reported to AV vendors for re-classification.
        <br><br>If your AV deletes a file: <b>Restore from quarantine</b> &rarr; <b>Add exclusion</b> &rarr; <b>Re-download</b>.
      </div>
    </details>
  </div>
</div>
<div class="freebox rv" id="lbcard" style="background:linear-gradient(160deg,rgba(0,180,255,.08),rgba(255,255,255,.02));border-color:rgba(0,180,255,.45)">
 <div class="fbadge" style="background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e">TOP HUNTERS</div>
 <h3>&#127942; LEADERBOARD</h3>
 <p class="fdesc">Earn XP: <b>+5</b> every login &middot; <b>+25</b> every free download &middot; daily streaks &mdash; log in and climb!</p>
 <div id="lblist" style="display:flex;flex-direction:column;gap:7px;max-width:520px;margin:0 auto;text-align:left">
  <div class="skeleton skeleton-lb"></div>
  <div class="skeleton skeleton-lb"></div>
  <div class="skeleton skeleton-lb"></div>
  <div class="skeleton skeleton-lb"></div>
  <div class="skeleton skeleton-lb"></div>
 </div>
 <div style="margin-top:16px"><a class="fbtn" id="spinbtn" style="cursor:pointer"><svg style="width:16px;height:16px;vertical-align:-3px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> WEEKLY XP SPIN</a></div>
 <div id="spinres" class="mut" style="margin-top:8px;font-size:11px">&nbsp;</div>
</div>
<div class="freebox rv" id="keystatuscard" style="background:linear-gradient(160deg,rgba(226,196,90,.08),rgba(255,255,255,.02));border-color:rgba(226,196,90,.45)">
  <div class="fbadge" style="background:linear-gradient(135deg,#e2c45a,#ffd74d);color:#04121e">LIVE KEY STATUS</div>
  <h3>&#128274; CHECK LICENSE KEY</h3>
  <p class="fdesc">Enter your key to see real-time status: validity, expiry, and ban state — no login required.</p>
  <div style="display:flex;gap:8px;max-width:520px;margin:0 auto;flex-wrap:wrap;justify-content:center">
    <input id="kskey" placeholder="PAIN-XXXX-XXXX-XXXX" maxlength="32" style="flex:1;min-width:220px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit;text-transform:uppercase">
    <button id="ksgo" style="background:linear-gradient(135deg,#e2c45a,#ffd74d);color:#04121e;border:none;font-weight:900;font-size:11px;letter-spacing:1px;padding:11px 18px;border-radius:10px;cursor:pointer">CHECK</button>
  </div>
  <div id="ksresult" style="margin-top:14px;max-width:520px;margin-left:auto;margin-right:auto;text-align:left">&nbsp;</div>
</div>
<div class="freebox rv" id="cmcard" style="background:linear-gradient(160deg,rgba(90,220,120,.06),rgba(255,255,255,.02));border-color:rgba(90,220,120,.35)">
 <div class="fbadge" style="background:linear-gradient(135deg,#5adc78,#38b6ff);color:#04121e">COMMUNITY</div>
 <h3>&#128172; SHOUTBOX</h3>
 <p class="fdesc">Say something! +3 XP per comment (login needed, be nice).</p>
 <div style="display:flex;gap:8px;max-width:520px;margin:0 auto">
  <input id="cminput" placeholder="write a short message..." maxlength="200" style="flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:11px 14px;font-size:12.5px;outline:none;font-family:inherit">
  <button id="cmgo" style="background:linear-gradient(135deg,#5adc78,#38b6ff);color:#04121e;border:none;font-weight:900;font-size:11px;letter-spacing:1px;padding:11px 18px;border-radius:10px;cursor:pointer">POST</button>
 </div>
 <div id="cmlist" style="display:flex;flex-direction:column;gap:6px;max-width:520px;margin:14px auto 0;text-align:left">
  <div class="mut" style="text-align:center">loading&hellip;</div>
 </div>
</div>
<div class="sec" id="trust">TRUSTED BY PLAYERS</div><div class="v28mq" aria-hidden="true"><div class="v28mqin"><span class="v28chip"><b>&#127918;</b> FREE FIRE</span><span class="v28chip"><b>&#128299;</b> BGMI / PUBG</span><span class="v28chip"><b>&#129513;</b> ROBLOX</span><span class="v28chip"><b>&#127919;</b> VALORANT</span><span class="v28chip"><b>&#128163;</b> CODM</span><span class="v28chip"><b>&#129664;</b> UNITY IL2CPP GAMES</span><span class="v28chip"><b>&#128737;&#65039;</b> HWID LOCKED</span><span class="v28chip"><b>&#9889;</b> AUTO UPDATES</span><span class="v28chip"><b>&#127918;</b> FREE FIRE</span><span class="v28chip"><b>&#128299;</b> BGMI / PUBG</span><span class="v28chip"><b>&#129513;</b> ROBLOX</span><span class="v28chip"><b>&#127919;</b> VALORANT</span><span class="v28chip"><b>&#128163;</b> CODM</span><span class="v28chip"><b>&#129664;</b> UNITY IL2CPP GAMES</span><span class="v28chip"><b>&#128737;&#65039;</b> HWID LOCKED</span><span class="v28chip"><b>&#9889;</b> AUTO UPDATES</span></div></div><div class="grid" style="max-width:1160px"><div class="glass card rv" style="text-align:left;padding:22px"><div class="tstar">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p class="tquote">&ldquo;NEW DUMPER PRO perfectly dumped the Il2Cpp &mdash; everything ready in 20 minutes. HWID reset support is instant.&rdquo;</p><div class="twho">&mdash; RAFI &middot; FREE FIRE PLAYER</div></div><div class="glass card rv" style="text-align:left;padding:22px"><div class="tstar">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p class="tquote">&ldquo;Crack shield is real &mdash; someone leaked a fake key, account stayed safe. Best security I have seen.&rdquo;</p><div class="twho">&mdash; TANVIR &middot; BGMI PLAYER</div></div><div class="glass card rv" style="text-align:left;padding:22px"><div class="tstar">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p class="tquote">&ldquo;Auto updater works while I sleep. New builds hit before anyone else even posts about them.&rdquo;</p><div class="twho">&mdash; SABBIR &middot; VIP MEMBER</div></div></div><div class="sec" id="team">THE MINDS BEHIND PAIN</div><div class="grid" style="max-width:1160px"><div class="glass card rv" style="text-align:left;padding:26px"><div class="trow"><div class="tav">R</div><div><div style="font-weight:900;font-size:17px;color:#fff;letter-spacing:1px">RAHASIN AHMED</div><span class="trole">&#9889; FOUNDER &amp; DEVELOPER</span></div></div><p class="tbio">Built PAIN EXTERNAL PREMIUM PANEL end-to-end &mdash; the PAIN AUTH server, NEW DUMPER PRO toolkit and the Discord bot. Security-first: HWID lock, crack detection, self-hosted cloud &mdash; no third-party keys, no leaks.</p><div class="tstats"><span class="tstat">&#8734; LIFETIME LICENSE</span><span class="tstat">1461+ SITE TOOLS</span><span class="tstat">24/7 ONLINE</span></div><a class="dbtn" style="margin-top:14px;display:inline-block" href="/user" >VIEW DASHBOARD DEMO &#8594;</a></div><div class="glass card rv" style="text-align:left;padding:26px"><div class="trow"><div class="tav" style="background:linear-gradient(135deg,#5865f2,#8b5cf6)">&#129302;</div><div><div style="font-weight:900;font-size:17px;color:#fff;letter-spacing:1px">PAIN PREMIUM BOT</div><span class="trole" style="background:rgba(88,101,242,.12);border-color:rgba(88,101,242,.4);color:#aab2ff">&#129513; AUTOMATION</span></div></div><p class="tbio">Runs the Discord server around the clock &mdash; tickets, drops, XP economy, giveaways, AI chat and license sales. Never sleeps, never misses a ping.</p><div class="tstats"><span class="tstat">TICKETS &amp; SUPPORT</span><span class="tstat">DROP ALERTS</span><span class="tstat">AI CHAT</span></div><a class="dcb" style="margin-top:14px;display:inline-block" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">MEET THE BOT</a></div><div class="glass card rv" style="text-align:left;padding:26px;border:1px dashed rgba(0,180,255,.5)"><div class="trow"><div class="tav" style="background:linear-gradient(135deg,#5adc78,#3bd16f)">?</div><div><div style="font-weight:900;font-size:17px;color:#fff;letter-spacing:1px">YOU?</div><span class="trole" style="background:rgba(90,220,120,.1);border-color:rgba(90,220,120,.35);color:#7dff9e">&#128231; STAFF POSITION OPEN</span></div></div><p class="tbio">Developer, moderator or designer &mdash; if you want to build with us, apply in the Discord server. Active members get priority.</p><div class="tstats"><span class="tstat">DEVELOPER</span><span class="tstat">MODERATOR</span><span class="tstat">DESIGNER</span></div><a class="dbtn" style="margin-top:14px;display:inline-block;background:linear-gradient(135deg,#5adc78,#3bd16f);color:#04121e" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">APPLY IN DISCORD</a></div></div><div class="sec" id="discord">Community &amp; 24-7 Support</div>
<div class="dclive">
 <div class="glass stat rv"><b><span class="dot"></span><span id="dcOnline">LIVE</span></b><span>online</span></div>
 <div class="glass stat rv"><b id="dcMembers">LIVE</b><span>members</span></div>
 <div class="glass stat rv"><b>100%</b><span>free to join</span></div>
</div>
<div class="wid rv"><iframe src="https://discord.com/widget?id=1491378171885518860&theme=dark" width="100%" height="400" allowtransparency="true" frameborder="0" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe></div>
<div class="dcfeat">
 <div class="dfeat rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg></div><b>Active Welcome</b><br><small>Every new member instantly gets a welcome card and the Member role, automatically.</small></div>
 <div class="dfeat rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M12 8c-2 0-4-1-4-3 0-1.5 1-2 2-2 2 0 2 3 2 5zm0 0c2 0 4-1 4-3 0-1.5-1-2-2-2-2 0-2 3-2 5z"/></svg></div><b>Giveaways &amp; Events</b><br><small>Regular giveaways run by our bot — winners picked and announced automatically.</small></div>
 <div class="dfeat rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="12" rx="2"/><path d="M12 4v4M9 14h.01M15 14h.01M9 17h6"/></svg></div><b>24/7 Premium Bot</b><br><small>AI chat, music room, memes, economy games, levels — the bot never sleeps.</small></div>
 <div class="dfeat rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div><b>Voice &amp; Gaming</b><br><small>24/7 music voice room, join-to-create channels and gaming nights together.</small></div>
 <div class="dfeat safe rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg></div><b>Fully Moderated</b><br><small>Auto-moderation filters spam and toxicity 24/7. Zero tolerance — staff always watching.</small></div>
 <div class="dfeat rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="12" rx="2"/><path d="M12 4v4M9 14h.01M15 14h.01M9 17h6"/></svg></div><b>AI Support Bot</b><br><small>Our premium bot answers questions instantly — even in DMs, 24/7.</small></div>
 <div class="dfeat safe rv"><div class="fi"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg></div><b>Everyone Is Welcome</b><br><small>A worldwide-friendly community. Be kind, stay chill, make friends.</small></div>
</div>
<div class="support"><div class="glass dcard rv">
 <h3>PAIN x TOOLS — JOIN THE CREW</h3>
 <p>A premium Discord community — tools, giveaways, gaming and a friendly crew.<br>Everyone from anywhere in the world is welcome!</p>
 <a class="dcb" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="vertical-align:-3px"><path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg> JOIN PAIN x TOOLS ON DISCORD</a>
 <div class="perm"><b><svg style="width:15px;height:15px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Never expires</b> — this invite link is permanent</div>
 <div class="invite-code">discord.gg/FrgXuJdxzB <button class="cpyb" id="cpybtn" type="button"><svg style="width:13px;height:13px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg> COPY</button></div>
</div></div>
<div class="stbar rv"><div class="spill"><span class="dot"></span><span class="stx"><b>PAIN AUTH</b><span class="sdiv">&middot;</span><small>OPERATIONAL &middot; 99.9% UPTIME</small></span></div><div class="spill"><span class="dot" style="background:#5ac8ff;box-shadow:0 0 10px #5ac8ff"></span><span class="stx"><b>GAME BUILD</b><span class="sdiv">&middot;</span><small>LATEST PATCH &middot; AUTO-UPDATED</small></span></div><div class="spill"><span class="dot"></span><span class="stx"><b>SECURITY</b><span class="sdiv">&middot;</span><small>UNDETECTED &middot; HWID LOCKED</small></span></div></div>
<div class="choice rv" id="keysec"><div class="glass dcard rv" style="text-align:center;max-width:620px"><div style="display:flex;justify-content:center;margin-bottom:8px"><span class="ic"><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg></span></div><h3>USER LOGIN</h3><p class="mut">Manage your license, expiry date &amp; password — full self-service, no staff needed.</p><a class="dcb" style="margin-top:14px;display:inline-block" href="/user">OPEN USER HUB</a><div style="margin-top:16px;border-top:1px solid rgba(255,255,255,.08);padding-top:14px;text-align:left"><h3>QUICK KEY CHECK</h3><input id="kcinput" class="kcin" placeholder="PAIN-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false"><button id="kcbtn" class="dcb" style="margin-top:10px;width:100%;text-align:center"><svg style="width:14px;height:14px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3l1 4-3 1-1 3-2 1-3 1z" transform="translate(-1 2) scale(.8)"/></svg> CHECK LICENSE</button><div id="kcres" class="mut" style="margin-top:10px;display:none;line-height:1.85"></div></div><div class="mut" style="margin-top:12px;font-size:11px;text-align:center">register with gmail &nbsp;&bull;&nbsp; forgot password &nbsp;&bull;&nbsp; live profile</div></div></div>
</main>
<div id="gate"><div class="gbox"><button id="gx">&times;</button><h3>GET FULL ACCESS</h3><p class="mut">Login or create your free account to manage your license &amp; keys. Buying? Pay in Discord and your key arrives instantly.</p><a class="dcb" href="/user">LOGIN</a><a class="dcb galt" href="/user#reg">CREATE FREE ACCOUNT</a><a class="dcb galt2" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener">BUY IN DISCORD</a></div></div>
<div class="sec" id="faq">FAQ — QUICK ANSWERS</div>
<div class="faqw"><details class="fqi"><summary>How do I reset my HWID?</summary><p>Changed your device or PC? Just open a ticket in our Discord — staff can reset your HWID from the admin panel in minutes. Keep your key ready.</p></details><details class="fqi"><summary>Antivirus flags the tool — is it safe?</summary><p>Some antivirus software may flag game tools — totally normal for memory tools. Just add the NEW_DUMPER_PRO folder to your antivirus exclusions. The tool is safe and HWID-locked.</p></details><details class="fqi"><summary>How long does a new game update take?</summary><p>Usually a few hours after a major patch. The built-in auto-updater pushes the new build instantly when it is ready — no manual download needed.</p></details><details class="fqi"><summary>How do I buy a license?</summary><p>Join our Discord, pick a plan and pay — your key is delivered instantly by the bot. Then register a free account here and activate your key from the User Hub.</p></details><details class="fqi"><summary>Is there a free trial?</summary><p>Yes — a 15-day free trial. Get your trial key in Discord, register your account and start dumping right away.</p></details><details class="fqi"><summary>Where does my key work?</summary><p>One key = one HWID-locked PC. Moving to a new PC needs a quick HWID reset (see above). Every crack attempt is logged live.</p></details></div>
<a class="floatdc" href="https://discord.gg/FrgXuJdxzB" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="vertical-align:-3px"><path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg> Join Discord</a>
<div class="foot">
<span class="mut">© NEW DUMPER PRO — powered by PAIN AUTH (self-hosted premium auth)</span><br>
<span class="mut" style="display:block;margin-top:6px;letter-spacing:1.5px">Developed by <b style="color:#7de8ff">RAHASIN AHMED</b></span><br>
<span class="mut"><svg style="width:14px;height:14px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 21 8 3m4 18 4-18"/></svg> <b style="color:#e8e8ef">PAIN x TOOLS</b> — Premium Discord Community &middot; Invite: <a href="https://discord.gg/FrgXuJdxzB" style="color:#7dd8ff;text-decoration:none">discord.gg/FrgXuJdxzB</a> &middot; Moderated &middot; Friendly &middot; Safe <svg style="width:14px;height:14px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg></span>
</div>
<script>
(function(){var els=document.querySelectorAll('.card,.dcard,.dfeat,.chip,.big,.stat,.wid,.freebox,.tempty,.feedwrap,.countdown,.term,.freebox');for(var i=0;i<els.length;i++)els[i].classList.add('rv');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rv-in');io.unobserve(e.target);}});},{threshold:.12});for(var i=0;i<els.length;i++)io.observe(els[i]);})();
fetch('/api/update').then(r=>r.json()).then(j=>{
 var b=document.getElementById('dlbtn'),m=document.getElementById('dlmeta'),v=document.getElementById('stVersion');
 if(j.ok){
  m.innerHTML='latest <b style="color:#fff">v'+j.version+'</b> — '+(j.name||'release')+' ('+Math.round((j.size||0)/1024/1024*10)/10+' MB)'+(j.notes?' — '+j.notes:'');
  b.style.display='inline-block';
  if(v)v.textContent='v'+j.version;
  document.getElementById('dlwarn').style.display='block';
 } else { b.style.display='inline-block';b.href='https://discord.gg/FrgXuJdxzB';b.target='_blank';b.innerHTML='NOTIFY ME IN DISCORD — v3.2.0';m.textContent='Status: Notify Me (v3.2.0)'; }
}).catch(function(){});
fetch('/api/discord/stats').then(r=>r.json()).then(j=>{
 if(!j||!j.ok)throw 0;
 var on=j.presence||0,mm=j.members?j.members.length:0,name=j.name||'PAIN x TOOLS';
 ['stOnline','dcOnline'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=on;});
 var sm=document.getElementById('stMembers');if(sm)sm.textContent=name.length>14?'LIVE':mm+'+ LIVE';
 var dm=document.getElementById('dcMembers');if(dm)dm.textContent=mm+'+ LIVE';
}).catch(function(){var e=document.getElementById('stOnline');if(e)e.textContent='LIVE';});
var TL=[['[+] hooking libil2cpp.so ...',''],['[+] found global-metadata.dat (v29)',''],['[+] dumping il2cpp metadata ...',''],['[+] generating dummy DLLs ...',''],['[+] scanning AOB patterns — 4,213 hits',''],['[OK] dump complete in 0.42s','ok'],['[OK] PAIN AUTH verified — license OK','ok']];
var tli=0,tlr=document.getElementById('termlog');
function tline(){if(!tlr)return;var t=TL[tli%TL.length];tli++;var d=document.createElement('div');d.className=t[1];d.textContent=t[0];tlr.appendChild(d);while(tlr.children.length>7)tlr.removeChild(tlr.firstChild);}
var tAuto=null;if(tlr){tline();tAuto=setInterval(tline,1400);}
var tSeq=[['[+] attaching to FreeFire.exe ...',''],['[+] found libil2cpp.so @ 0x7B4D1000',''],['[+] metadata v29 — 41,382 images',''],['[+] dumping il2cpp metadata ...',''],['[+] scanning AOB: 48 8B 05 ?? ?? — 4,213 hits',''],['[+] generating DummyDLL assembly ...',''],['[OK] DummyDLL.dll saved — 0.42s total','ok'],['[OK] PAIN AUTH license verified','ok']];
function runDump(){if(!tlr)return;if(tAuto){clearInterval(tAuto);tAuto=null;}tlr.innerHTML='';var si=0;
var tRun=setInterval(function(){if(si>=tSeq.length){clearInterval(tRun);tAuto=setInterval(tline,1400);return;}var d=document.createElement('div');d.className=tSeq[si][1];d.textContent=tSeq[si][0];tlr.appendChild(d);si++;},280);}
var trb=document.getElementById('trun');if(trb)trb.onclick=runDump;
var iOv=document.getElementById('intro');
var iEls=document.querySelectorAll('.hero>*,.stats,.term');
for(var qi=0;qi<iEls.length;qi++){iEls[qi].classList.add('entr');iEls[qi].style.transitionDelay=(qi*90)+'ms';}
function iGo(){if(iOv&&!iOv.classList.contains('gone')){iOv.classList.add('gone');setTimeout(function(){if(iOv.parentNode)iOv.parentNode.removeChild(iOv);},700);}document.body.classList.add('in');setTimeout(function(){for(var z=0;z<iEls.length;z++){iEls[z].style.opacity='1';iEls[z].style.transform='none';}},1100);}
try{fetch('/api/session').then(function(r){return r.json()}).then(function(j){
 if(!(j&&j.ok)){var fg=document.getElementById('fgate');if(fg)fg.style.display='flex';}
});}catch(e){}
if(true){
var iSt=document.getElementById('ist'),iMsgs=['ESTABLISHING SECURE CONNECTION...','PAIN AUTH \u2014 HWID LOCK + CRACK SHIELD ON','EXE FILES SAFE \u2014 SIGNED \u00b7 SCANNED \u00b7 AUTO-UPDATED','ACCESS GRANTED \u2014 WELCOME'];
var iMi=0,iMt=setInterval(function(){iMi++;if(iSt)iSt.innerHTML=iMsgs[Math.min(iMi,iMsgs.length-1)];if(iMi>=iMsgs.length){clearInterval(iMt);setTimeout(iGo,450);}},620);
document.getElementById('iskip').onclick=function(){clearInterval(iMt);iGo();};
var iSeen=sessionStorage.getItem('painIntro');if(iSeen){clearInterval(iMt);iGo();}else{sessionStorage.setItem('painIntro','1');setTimeout(function(){if(iOv&&!iOv.classList.contains('gone')){clearInterval(iMt);iGo();}},2000);}
var icv=document.getElementById('icv');
if(icv){var ix=icv.getContext('2d'),IW,IH,DU=[],iRun=true;
function iRz(){IW=icv.width=innerWidth;IH=icv.height=innerHeight;}
iRz();addEventListener('resize',iRz);
for(var di2=0;di2<80;di2++)DU.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.6+Math.random()*1.5,v:.3+Math.random()*.7,t:Math.random()*6.28,d:Math.random()>.72?1:0});
(function iloop(){
if(!iRun)return;
ix.clearRect(0,0,IW,IH);
var a,b2;
for(a=0;a<DU.length;a++){b2=DU[a];b2.y-=b2.v;b2.t+=.02;if(b2.y<-8){b2.y=IH+8;b2.x=Math.random()*IW;}
var tw=.14+.22*Math.abs(Math.sin(b2.t*2));
ix.beginPath();ix.arc(b2.x+Math.sin(b2.t)*7,b2.y,b2.r,0,6.29);
if(b2.d){ix.fillStyle='rgba(125,232,255,'+tw.toFixed(2)+')';ix.shadowColor='rgba(56,182,255,.85)';ix.shadowBlur=7;}else{ix.fillStyle='rgba(170,205,235,'+tw.toFixed(2)+')';ix.shadowBlur=0;}
ix.fill();ix.shadowBlur=0;}
requestAnimationFrame(iloop);})();
setTimeout(function(){iRun=false;},3300);}
}else{iGo();}
var cpy=document.getElementById('cpybtn');
if(cpy)cpy.onclick=function(){var done=function(){cpy.classList.add('done');cpy.innerHTML='COPIED \u2713';setTimeout(function(){cpy.classList.remove('done');cpy.innerHTML='COPY';},1800);};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('https://discord.gg/FrgXuJdxzB').then(done).catch(function(){done();});}
else{done();}};
var gt=document.getElementById('gate');
function gShow(){if(gt&&!sessionStorage.getItem('pGateDone')){gt.classList.add('on');sessionStorage.setItem('pGateDone','1');}}
setTimeout(gShow,22000);
var gTr=document.querySelectorAll('a[href="#download"],a[href="#plans"]');
for(var gi=0;gi<gTr.length;gi++)gTr[gi].addEventListener('click',function(){setTimeout(gShow,1600);},true);
var gX=document.getElementById('gx');if(gX)gX.onclick=function(){gt.classList.remove('on');};
if(gt)gt.addEventListener('click',function(e){if(e.target===gt)gt.classList.remove('on');});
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
</script>
<div id="chdr"><div class="chbox"><div class="chhead"><b><svg style="width:15px;height:15px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></svg> VERSION CHANGELOG</b><button id="chx">&times;</button></div><div class="chbody"><div class="chv"><span class="chtag cur">v3.2.0 — LATEST</span><ul><li>AOB scanner engine rewrite — 2x faster pattern scanning</li><li>Memory dumper precision mode — hooks, offsets &amp; structures</li><li>HWID binding hardened — every crack attempt logged live</li><li>Auto-update delivery — instant new build push</li></ul></div><div class="chv"><span class="chtag">v3.1.0</span><ul><li>Il2Cpp metadata v29 support</li><li>Dummy DLL generator improvements</li><li>License flow stabilized</li></ul></div><div class="chv"><span class="chtag next">ROADMAP — v3.3.0</span><ul><li>Modern GUI theme upgrade</li><li>Faster cold-start</li><li>Multi-game profiles</li></ul></div></div></div></div><div id="cmdk"><div class="ckbox"><input id="ckin" placeholder="Type a command..." autocomplete="off" spellcheck="false"><div class="cklist" id="cklist"></div><div class="ckhint"><kbd>CTRL</kbd><kbd>K</kbd> open <span class="cksep">&middot;</span> <kbd>&uarr;</kbd><kbd>&darr;</kbd> navigate <span class="cksep">&middot;</span> <kbd>ENTER</kbd> go <span class="cksep">&middot;</span> <kbd>ESC</kbd> close</div></div></div><script>
(function(){
var svgo=function(p,w){return '<svg style="width:'+w+'px;height:'+w+'px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';};
var I_ZAP='<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>';
var I_DL='<path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/>';
var I_GEM='<path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 21 8 3m4 18 4-18"/>';
var I_PH='<path d="M4 14a8 8 0 0 1 16 0"/><rect x="2.5" y="14" width="4" height="6" rx="2"/><rect x="17.5" y="14" width="4" height="6" rx="2"/>';
var I_US='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>';
var I_DC='<path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66z" fill="currentColor" stroke="none"/>';
var SP=document.querySelectorAll('.card');
for(var i=0;i<SP.length;i++){(function(c){
 var sp=document.createElement('span');sp.className='spot';c.appendChild(sp);
 c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--sx',(e.clientX-r.left)+'px');c.style.setProperty('--sy',(e.clientY-r.top)+'px');
  if(c.querySelector('.price')){var rx=((e.clientY-r.top)/r.height-.5)*-7,ry=((e.clientX-r.left)/r.width-.5)*7;c.style.transform='perspective(900px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';}});
 c.addEventListener('mouseleave',function(){c.style.transform='';});
})(SP[i]);}
var ch=document.getElementById('chdr');
function chOpen(){if(ch)ch.classList.add('on');}
function chClose(){if(ch)ch.classList.remove('on');}
var sv=document.getElementById('stVersion');
if(sv){sv.onclick=chOpen;}
var chx=document.getElementById('chx');if(chx)chx.onclick=chClose;
if(ch)ch.addEventListener('click',function(e){if(e.target===ch)chClose();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ch&&ch.classList.contains('on'))chClose();});
var kcb=document.getElementById('kcbtn');
if(kcb)kcb.onclick=function(){var ki=document.getElementById('kcinput'),kr=document.getElementById('kcres');var v=(ki.value||'').trim();
 kr.style.display='block';kr.style.color='#8a92a3';kr.textContent='Checking...';
 fetch('/api/keycheck',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:v})}).then(function(r){return r.json();}).then(function(j){
  if(j.ok){kr.innerHTML='<b style="color:#5adc78">\u2713 ACTIVE LICENSE</b> — '+(j.days===null||j.days===undefined?'lifetime — never expires':j.days+' days remaining')+(j.expires&&j.expires!=='lifetime'?'<br><span class="mut">expires: '+j.expires+'</span>':'');}
  else{kr.innerHTML='<b style="color:#e25a5a">\u2717 '+(j.msg||'Invalid key')+'</b>';}
 }).catch(function(){kr.innerHTML='<span style="color:#e25a5a">Network error — try again</span>';});};
var CKD=[['Download Tool','#download',svgo(I_DL,16)],['Features','#features',svgo(I_ZAP,16)],['Premium Plans','#plans',svgo(I_GEM,16)],['Community & Support','#discord',svgo(I_PH,16)],['User Hub','/user',svgo(I_US,16)],['Join Discord','https://discord.gg/FrgXuJdxzB',svgo(I_DC,16)]];
var kEl=document.getElementById('cmdk'),kIn=document.getElementById('ckin'),kList=document.getElementById('cklist'),kIdx=0,kView=CKD;
function kRender(){if(!kList)return;kList.innerHTML='';for(var i=0;i<kView.length;i++){(function(it,idx){var d=document.createElement('div');d.className='cki'+(idx===kIdx?' on':'');d.innerHTML=it[2]+'<span>'+it[0]+'</span>';d.onclick=function(){kGo(it);};kList.appendChild(d);})(kView[i],i);}}
function kGo(it){kClose();if(it[1].charAt(0)==='#'){var t=document.querySelector(it[1]);if(t)t.scrollIntoView({behavior:'smooth'});}else{window.open(it[1],'_blank');}}
function kOpen(){if(!kEl)return;kEl.classList.add('on');kIn.value='';kIdx=0;kView=CKD;kRender();setTimeout(function(){kIn.focus();},60);}
function kClose(){if(kEl)kEl.classList.remove('on');}
document.addEventListener('keydown',function(e){
 if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();if(kEl&&kEl.classList.contains('on'))kClose();else kOpen();return;}
 if(kEl&&kEl.classList.contains('on')){
  if(e.key==='Escape'){kClose();}
  else if(e.key==='ArrowDown'){e.preventDefault();kIdx=Math.min(kIdx+1,kView.length-1);kRender();}
  else if(e.key==='ArrowUp'){e.preventDefault();kIdx=Math.max(0,kIdx-1);kRender();}
  else if(e.key==='Enter'){e.preventDefault();if(kView[kIdx])kGo(kView[kIdx]);}
 }});
if(kIn)kIn.addEventListener('input',function(){var q=kIn.value.toLowerCase();kView=CKD.filter(function(it){return it[0].toLowerCase().indexOf(q)>-1;});kIdx=0;kRender();});
if(kEl)kEl.addEventListener('click',function(e){if(e.target===kEl)kClose();});window.kOpen=kOpen;window.kClose=kClose;window.kGo=kGo;window.kRender=kRender;
})();
</script>
<script>
(function(){
try{
fetch('/api/session').then(function(r){return r.json()}).then(function(j){
 if(j&&j.ok){
  var t=document.getElementById('tav');
  if(t){t.classList.add('on');t.textContent=(j.username||'U').charAt(0).toUpperCase();t.title=j.username+' — my dashboard';}
  var s=document.getElementById('slogin');
  if(s){s.className='usr';s.innerHTML='<span class="sav">'+(j.username||'U').charAt(0).toUpperCase()+'</span><span>'+j.username+'</span>';s.onclick=function(){location.href='/user'};}
  try{sessionStorage.setItem('pGateDone','1');}catch(e){}
 }
}).catch(function(){});
}catch(e){}
})();
</script>
<script>
(function(){
function tick(){var d=new Date();var h=d.getHours(),m=d.getMinutes();var ap=h>=12?'PM':'AM';h=h%12||12;var el=document.getElementById('tclock');if(el)el.textContent=('0'+h).slice(-2)+':'+('0'+m).slice(-2)+' '+ap;}
tick();setInterval(tick,1000);
var side=document.getElementById('side'),mb=document.getElementById('mbtn'),sb=document.getElementById('sideback');
function isMob(){return true;}
function dClose(){side.classList.remove('open');if(sb)sb.classList.remove('on');}
if(mb&&side){mb.onclick=function(ev){ev.stopPropagation();var open=side.classList.toggle('open');if(sb)sb.classList.toggle('on',open);};document.addEventListener('click',function(e){if(side.classList.contains('open')&&!side.contains(e.target)&&!mb.contains(e.target))dClose();});}
if(sb)sb.onclick=dClose;
var slinks=[].slice.call(document.querySelectorAll('.sitem, .sicrow a'));
slinks.forEach(function(a){a.addEventListener('click',function(){if(isMob())dClose();});});
function ftime(ts){try{var t0=new Date(String(ts).replace(' ','T')+'Z').getTime();var s=Math.floor((Date.now()-t0)/1000);if(s<60)return s+'s ago';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';return Math.floor(s/86400)+'d ago';}catch(e){return '';}}
function feedRender(){try{fetch('/api/live').then(function(r){return r.json()}).then(function(j){var el=document.getElementById('feed');if(!el||!j||!j.ok)return;var fv=document.getElementById('fvisits');if(fv&&j.visits!=null)fv.textContent=Number(j.visits).toLocaleString('en-US')+' TOTAL VISITS';if(!j.items.length){el.innerHTML='<div class="frow mut">no activity yet — be the first!</div>';return;}
el.innerHTML=j.items.map(function(it){return '<div class="frow"><b>'+it.u+'</b><span>'+it.label+'</span><span class="ft">'+ftime(it.ts)+'</span></div>'}).join('');}).catch(function(){});}catch(e){}}
feedRender();setInterval(feedRender,60000);
var CDT=Date.parse('2027-12-08T16:00:00Z');
function cdTick(){var el=document.getElementById('cdnT');if(!el)return;var s=Math.max(0,Math.floor((CDT-Date.now())/1000));if(s<=0){el.textContent='LIVE NOW — CHECK DISCORD!';return;}var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),sc=s%60;el.textContent=d+'d '+h+'h '+m+'m '+sc+'s';}
cdTick();setInterval(cdTick,1000);
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js');}catch(e){}
var TI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
function toolsRender(){try{fetch('/api/tools').then(function(r){return r.json()}).then(function(j){
 var g=document.getElementById('toolgrid'),e=document.getElementById('toolempty');if(!g)return;
 var t=(j&&j.files)||[];var extra=t.filter(function(x){return x.app&&x.app!=='DEFAULT';});
 if(!extra.length){g.innerHTML='';e.style.display='block';return;}
 e.style.display='none';
 g.innerHTML=extra.map(function(x){
  var notes=(x.notes||'').replace(/[<>&]/g,'').slice(0,140);
  return '<div class="tcard"><div class="tchead"><div class="tch">'+TI+'</div><div><div class="tcname">'+x.name.replace(/[<>&]/g,'')+'</div><span class="tver">v'+x.version+(x.sizeMb?' &middot; '+x.sizeMb+'MB':'')+'</span></div></div><span class="tw">WORKING</span><p class="tnotes">'+notes+'</p><div class="tcfoot"><span class="tby"><span class="tsav">R</span>by RAHASIN</span><a class="dbtn" href="/download?app='+(x.app||'').toUpperCase()+'">DOWNLOAD</a></div></div>';
 }).join('');
}).catch(function(){});}catch(e){}}
function geoRender(){try{fetch('/api/geo').then(function(r){return r.json()}).then(function(j){
 var el=document.getElementById('geolist');if(!el)return;
 // Remove skeletons
 el.querySelectorAll('.skeleton').forEach(function(s){s.remove();});
 var NM={BD:'Bangladesh',IN:'India',PK:'Pakistan',US:'United States',ID:'Indonesia',BR:'Brazil',RU:'Russia',PH:'Philippines',EG:'Egypt',MA:'Morocco',VN:'Vietnam',TR:'Turkey',NP:'Nepal',LK:'Sri Lanka',MY:'Malaysia',SA:'Saudi Arabia',AE:'UAE',NG:'Nigeria',DZ:'Algeria',IQ:'Iraq',DE:'Germany',GB:'United Kingdom',CA:'Canada',FR:'France',IT:'Italy',ES:'Spain',JP:'Japan',KR:'South Korea',AU:'Australia',TH:'Thailand',CN:'China',TW:'Taiwan',MX:'Mexico',AR:'Argentina',CL:'Chile',CO:'Colombia',KE:'Kenya',TZ:'Tanzania',UG:'Uganda',GH:'Ghana',ZA:'South Africa'};
 if(!j.ok||!j.items.length){el.innerHTML='<div class="frow mut" style="text-align:center;border:none">no visitor data yet</div>';return;}
 var tot=j.items.reduce(function(s,x){return s+x.n},0);
 var te=document.getElementById('geototal');if(te)te.textContent=tot+' TOTAL VISITS TRACKED';
 el.innerHTML=j.items.map(function(x){
  var cc=x.cc;var name=NM[cc]||cc;
  var fl=cc!=='XX'&&cc.length===2?String.fromCodePoint.apply(String,[].map.call(cc,function(c){return 127397+c.charCodeAt(0)})):'🌐';
  return '<div class="geopill"><span class="gf">'+fl+'</span><span><span class="gn">'+name+'</span><span class="gn2">'+cc+'</span></span><span class="gnum">'+x.n+'</span></div>';
 }).join('');
});}catch(e){}}
geoRender();setInterval(geoRender,120000);
function cryptoRender(){try{fetch('/api/crypto').then(function(r){return r.json()}).then(function(j){
 if(!j.ok)return;
 // Remove skeletons
 var cb=document.getElementById('cryptobar');if(cb)cb.querySelectorAll('.skeleton').forEach(function(s){s.remove();});
 var f=function(n){if(n==null)return '$—';if(n>=100)return '$'+n.toLocaleString('en-US',{maximumFractionDigits:0});return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:4});};
 var b=document.getElementById('cbtc'),e=document.getElementById('ceth'),u=document.getElementById('cusdt');
 if(b)b.textContent=f(j.btc);if(e)e.textContent=f(j.eth);if(u)u.textContent=f(j.usdt||1);
});}catch(e){}}
cryptoRender();setInterval(cryptoRender,90000);
(function(){
 try{
  fetch('/api/pulse').then(function(r){return r.json()}).then(function(j){
   if(!j.ok)return;
   var ut=document.getElementById('uptx');if(ut)ut.textContent='ONLINE '+j.uptime_days+'D';
   var pl=document.getElementById('popline');
   if(pl)pl.innerHTML='&#128230; <b>'+j.downloads+'</b> downloads so far &middot; uptime <b>'+j.uptime_days+' day'+(j.uptime_days==1?'':'s')+'</b> &middot; 99.9% success';
  }).catch(function(){});
  fetch('/api/leaderboard').then(function(r){return r.json()}).then(function(j){
   var el=document.getElementById('lblist');if(!el||!j.ok)return;
   // Remove skeletons
   el.querySelectorAll('.skeleton').forEach(function(s){s.remove();});
   var its=(j.items||[]).filter(function(x){return x.xp>0});
   if(!its.length){el.innerHTML='<div class="mut" style="text-align:center">no hunters yet &mdash; be the first! log in and start earning XP</div>';return;}
   var out='';
   var medals=['&#129351;','&#129352;','&#129353;'];
   for(var i=0;i<its.length;i++){
    var lv=Math.floor(its[i].xp/100)+1;
    var med=i<3?medals[i]:('<span style="color:#6a7183;font-weight:800">#'+(i+1)+'</span>');
    out+='<div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:11px;padding:9px 13px">'+med+'<b style="color:#dfe5ee;font-size:12.5px">'+its[i].u+'</b><span style="margin-left:auto;font-family:JetBrains Mono,monospace;font-size:11px;color:#7de8ff">LV '+lv+' &middot; '+its[i].xp+' XP</span></div>';
   }
   el.innerHTML=out;
  }).catch(function(){var el=document.getElementById('lblist');if(el)el.innerHTML='<div class="mut" style="text-align:center">leaderboard unavailable</div>';});
 }catch(e){}
})();
(function(){
  // ---- notification center bell (#34 · premium) ----
  try{
   var bell=document.getElementById('nbell'),nd=document.getElementById('ndot');
   if(bell){
    var dd=document.createElement('div');
    dd.id='npanel';
    dd.style.cssText='display:none;position:fixed;top:64px;right:16px;z-index:240;width:min(380px,92vw);max-height:66vh;overflow-y:auto;background:linear-gradient(180deg,#0b1220,#070a12);border:1px solid rgba(0,180,255,.45);border-radius:16px;box-shadow:0 24px 70px rgba(0,0,0,.8);padding:0;backdrop-filter:blur(12px)';
    document.body.appendChild(dd);
    var seen={};try{seen=JSON.parse(localStorage.getItem('pain_seen_notice')||'{}')}catch(e){}
    var ic={v:'📦',f:'📁',c:'⏰',d:'💬',info:'📣',file:'📁',update:'📦',event:'🎉',discord:'💬',drop:'🔥'};
    function paint(items){
     var h='<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid rgba(0,180,255,.18)"><b style="font-size:12px;letter-spacing:1px;color:#7de8ff">🔔 NOTIFICATIONS</b><span style="font-size:10px;color:#6b7a90" id="ncount">'+items.length+'</span></div>';
     if(!items.length)h+='<div style="padding:18px 14px;font-size:12px;color:#7c8aa0">Nothing yet — new drops, Discord uploads and updates land here.</div>';
     items.forEach(function(it){
      var unread=!seen[it.id];
      var meta=(it.src==='discord'?'DISCORD':'SITE')+' · '+(it.ts||'').slice(0,16);
      h+='<a href="'+(it.url||'#')+'" data-id="'+it.id+'" style="display:flex;gap:11px;align-items:flex-start;padding:11px 14px;border-bottom:1px solid rgba(255,255,255,.04);text-decoration:none;color:#dfe5ee;font-size:12px;line-height:1.5;'+(unread?'background:rgba(0,180,255,.07);':'')+'"><span style="font-size:15px">'+(ic[it.kind]||'🔔')+'</span><span style="flex:1"><b style="display:block;color:#fff;font-size:12px;font-weight:600">'+it.title+'</b><span style="color:#8fa0b6;font-size:11px">'+meta+'</span>'+(it.body?'<span style="display:block;color:#9fb0c4;margin-top:2px">'+it.body.slice(0,110)+'</span>':'')+'</span>'+(unread?'<i style="width:7px;height:7px;border-radius:50%;background:#38b6ff;display:block;margin-top:5px"></i>':'')+'</a>';
     });
     dd.innerHTML=h;
     dd.querySelectorAll('a[data-id]').forEach(function(a){a.onclick=function(){seen[a.getAttribute('data-id')]=1;try{localStorage.setItem('pain_seen_notice',JSON.stringify(seen))}catch(e){}};});
    }
    function load(){
     fetch('/api/notices?limit=14').then(function(r){return r.json()}).then(function(j){
      if(!j.ok)return;
      var items=j.items||[];
      paint(items);
      var unread=items.filter(function(x){return !seen[x.id]}).length;
      if(nd)nd.style.display=unread?'block':'none';
      var c=document.getElementById('ncount');if(c)c.textContent=unread+' new / '+items.length;
     }).catch(function(){});
    }
    load();setInterval(load,45000);
    bell.onclick=function(e){e.preventDefault();var on=dd.style.display==='block';dd.style.display=on?'none':'block';if(!on){load();}};
    document.addEventListener('click',function(e){if(!dd.contains(e.target)&&e.target!==bell&&!bell.contains(e.target))dd.style.display='none';});
   }
  }catch(e){}
 // ---- AMOLED theme toggle (#32) ----
 try{
  var am=document.createElement('button');am.className='tico';am.title='Light / Dark mode';
  var sunSvg='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var moonSvg='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var isLg=localStorage.getItem('pain_lg')==='1';
  am.innerHTML=isLg?moonSvg:sunSvg;
  var ticons=document.querySelector('.ticons');if(ticons)ticons.insertBefore(am,ticons.firstChild);
  var st=document.createElement('style');st.id='amoled';
  st.textContent='html.amoled body{background:#000!important}html.amoled{background:#000!important}html.amoled .card,html.amoled .dcard,html.amoled .glass,html.amoled .stat,html.amoled .wid,html.amoled .freebox,html.amoled .support,html.amoled main{background:#000!important;border-color:rgba(0,180,255,.25)!important}html.amoled .sideback,html.amoled .side{background:#000!important}';
  st.textContent+='html.light{filter:invert(1) hue-rotate(180deg);background:#e8ecf4}html.light img,html.light video,html.light canvas,html.light iframe{filter:invert(1) hue-rotate(180deg)}html.light .plogo{filter:invert(1) hue-rotate(180deg)}html.light [style*="background-clip:text"],html.light [style*="-webkit-background-clip"]{background:none!important;-webkit-text-fill-color:currentColor!important;color:#1a2338!important}html.light h1,html.light h2,html.light h3{color:#1a2338!important}';
  document.head.appendChild(st);
  if(isLg)document.documentElement.classList.add('light');
  am.onclick=function(){var on=document.documentElement.classList.toggle('light');localStorage.setItem('pain_lg',on?'1':'0');am.innerHTML=on?moonSvg:sunSvg;toastMsg(on?'Light mode on':'Dark mode on');};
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
}());

 }catch(e){}
 // ---- world map dots (#27) ----
 try{
  var CC={US:[25,-100],CA:[58,-105],BR:[-10,-52],GB:[54,-2],DE:[51,10],FR:[47,2],IN:[21,78],BD:[23.7,90],PK:[30,69],ID:[-2,118],MY:[3,102],PH:[12,122],AU:[-25,133],JP:[36,138],KR:[36,128],RU:[60,90],TR:[39,35],EG:[26,30],NG:[9,8],ZA:[-29,25],SA:[24,45],AE:[24,54],IT:[42,12],ES:[40,-3],MX:[23,-102]};
  fetch('/api/geo').then(function(r){return r.json()}).then(function(j){
   var box=document.getElementById('mapbox');if(!box||!j.ok)return;
   box.innerHTML='';
   var grid=document.createElement('div');grid.style.cssText='position:absolute;inset:0;background-image:linear-gradient(rgba(0,180,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,180,255,.06) 1px,transparent 1px);background-size:40px 40px';box.appendChild(grid);
   var mx=1;(j.items||[]).forEach(function(it){if(it.n>mx)mx=it.n;});
   (j.items||[]).forEach(function(it){
    var p=CC[it.cc];if(!p)return;
    var x=(p[1]+180)/360*100,y=(90-p[0])/180*100;
    var sz=6+Math.round(it.n/mx*14);
    var d=document.createElement('div');
    d.style.cssText='position:absolute;width:'+sz+'px;height:'+sz+'px;margin:-'+(sz/2)+'px;border-radius:50%;background:radial-gradient(circle,#00e5ff,rgba(0,229,255,.2));box-shadow:0 0 12px #00e5ff;animation:mapPulse 2.4s ease-in-out infinite;animation-delay:'+(Math.random()*2).toFixed(1)+'s;left:'+x+'%;top:'+y+'%';
    d.title=it.cc+': '+it.n+' visitors';
    box.appendChild(d);
    var lb=document.createElement('span');lb.style.cssText='position:absolute;left:'+(x+1)+'%;top:'+y+'%;font-size:8.5px;color:#7de8ff;font-weight:800;letter-spacing:1px';lb.textContent=it.cc;box.appendChild(lb);
   });
  }).catch(function(){});
  var kst=document.createElement('style');kst.textContent='@keyframes mapPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.5);opacity:.45}}';document.head.appendChild(kst);
 }catch(e){}
 // ---- spin wheel (#14) ----
 try{
  var sb2=document.getElementById('spinbtn'),sr=document.getElementById('spinres');
  if(sb2){sb2.onclick=async function(){
   sb2.style.opacity='.6';sb2.style.pointerEvents='none';
   if(sr)sr.textContent='spinning...';
   try{
    var j=await (await fetch('/api/spin',{method:'POST'})).json();
    if(j.ok){if(sr)sr.innerHTML='&#127880; CONGRATS! You won <b style="color:#5adc78">+'+j.prize+' XP</b> (total '+j.xp+' XP) — leaderboard refreshed!';
     fetch('/api/leaderboard').then(function(r){return r.json()}).then(function(jj){var el=document.getElementById('lblist');if(!el||!jj.ok)return;var its=(jj.items||[]).filter(function(x){return x.xp>0});if(!its.length)return;var out='';var medals=['&#129351;','&#129352;','&#129353;'];for(var i=0;i<its.length;i++){var lv=Math.floor(its[i].xp/100)+1;var med=i<3?medals[i]:('<span style="color:#6a7183;font-weight:800">#'+(i+1)+'</span>');out+='<div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:11px;padding:9px 13px">'+med+'<b style="color:#dfe5ee;font-size:12.5px">'+its[i].u+'</b><span style="margin-left:auto;font-family:JetBrains Mono,monospace;font-size:11px;color:#7de8ff">LV '+lv+' &middot; '+its[i].xp+' XP</span></div>';}el.innerHTML=out;}).catch(function(){});
    } else { if(sr)sr.textContent=j.msg||'spin failed'; }
   }catch(e){if(sr)sr.textContent='spin failed';}
   sb2.style.opacity='';sb2.style.pointerEvents='';
  };}
 }catch(e){}
 // ---- shoutbox comments (#16) ----
 try{
  var cmgo=document.getElementById('cmgo'),cmi=document.getElementById('cminput'),cml=document.getElementById('cmlist');
  function cmRender(items){if(!cml)return;if(!items||!items.length){cml.innerHTML='<div class="mut" style="text-align:center">no comments yet — be the first!</div>';return;}
   var h='';items.forEach(function(c){h+='<div style="background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:11px;padding:10px 13px"><b style="color:#7de8ff;font-size:11.5px">'+c.username+'</b><span class="mut" style="font-size:9.5px;margin-left:8px">'+String(c.ts||'').slice(0,16)+'</span><button class="v25cl" data-id="'+c.id+'" style="margin-left:auto;float:right;font-size:9.5px;padding:3px 9px;border-radius:10px;border:1px solid rgba(90,220,120,.35);background:transparent;color:#5adc78;cursor:pointer">👍 '+(c.likes||0)+'</button><div style="color:#dfe5ee;font-size:12px;margin-top:3px;line-height:1.5;clear:both">'+c.body+'</div></div>';});cml.innerHTML=h;
   cml.querySelectorAll('.v25cl').forEach(function(b2){b2.onclick=function(){fetch('/api/comment/like',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:b2.dataset.id})}).then(function(r){return r.json()}).then(function(j){if(j.ok)b2.textContent='👍 '+j.likes;});};});}
  fetch('/api/comments').then(function(r){return r.json()}).then(function(j){if(j.ok)cmRender(j.items);}).catch(function(){});
  try{var dft=localStorage.getItem('pain_draft');if(dft&&cmi&&!cmi.value)cmi.value=dft;cmi&&cmi.addEventListener('input',function(){localStorage.setItem('pain_draft',cmi.value);});}catch(e){}
  if(cmgo){cmgo.onclick=async function(){
   var body=(cmi.value||'').trim();if(body.length<5)return;
   cmgo.style.opacity='.6';
   try{var j=await (await fetch('/api/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({body:body})})).json();
    if(j.ok){cmi.value='';var jj=await (await fetch('/api/comments')).json();if(jj.ok)cmRender(jj.items);}
    else alert(j.msg||'failed');
   }catch(e){}
   cmgo.style.opacity='';
  };}
 }catch(e){}
 // ---- skeleton loading (#38) ----
 try{
  var sk=document.createElement('style');sk.textContent='@keyframes skP{0%{background-position:-300px 0}100%{background-position:300px 0}}.skel{background:linear-gradient(90deg,rgba(255,255,255,.05),rgba(255,255,255,.11),rgba(255,255,255,.05));background-size:300px 100%;animation:skP 1.2s infinite;border-radius:10px}';
  document.head.appendChild(sk);
  var tg=document.getElementById('toolgrid');
  if(tg&&!tg.children.length){var sh='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;width:100%">';
   for(var i=0;i<3;i++)sh+='<div class="skel" style="height:110px"></div>';sh+='</div>';tg.innerHTML=sh;}
 }catch(e){}
 // ---- onboarding tour (#37) ----
 try{
  if(!localStorage.getItem('pain_tour')){
   try{localStorage.setItem('pain_tour','1');}catch(e){}
   var steps=[
    ['#spinbtn','XP + SPIN','Log in and earn XP every day. Spin the wheel once a week for bonus XP!'],
    ['#freefiles','FREE FILES','Real dumps and files — 100% free, downloaded right here.'],
    ['#ffbtn','ONE-CLICK DOWNLOAD','The chunked downloader shows speed, ETA and SHA-256. It even RESUMES if it fails!'],
    ['#changelog','CHANGELOG','Track every version. v3.3.0 is coming Soon!']
   ];
   var ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:245;background:rgba(2,4,8,.6);backdrop-filter:blur(3px)';
   var tip=document.createElement('div');tip.style.cssText='position:fixed;z-index:246;width:min(320px,86vw);background:rgba(9,12,20,.98);border:1px solid rgba(0,180,255,.5);border-radius:14px;padding:16px;box-shadow:0 30px 80px rgba(0,0,0,.8)';
   var si=0;
   function showStep(){
    if(si>=steps.length){ov.remove();tip.remove();localStorage.setItem('pain_tour','1');return;}
    var el=document.querySelector(steps[si][0]);
    if(el&&el.offsetParent!==null){try{el.scrollIntoView({block:'center',behavior:'instant'});}catch(e){}
     r=el.getBoundingClientRect();if(!isFinite(r.bottom))r={top:innerHeight/2-40,left:innerWidth/2-40,bottom:innerHeight/2+40,right:innerWidth/2+40,width:80,height:80};}
    else var r=(el&&el.offsetParent!==null)?el.getBoundingClientRect():{top:innerHeight/2-40,left:innerWidth/2-40,bottom:innerHeight/2+40,right:innerWidth/2+40,width:80,height:80};
    tip.innerHTML='<b style="color:#7de8ff;font-size:13px;letter-spacing:1px">'+steps[si][1]+'</b><div class="mut" style="font-size:11.5px;line-height:1.7;margin:6px 0 10px">'+steps[si][2]+'</div><div style="display:flex;align-items:center;gap:10px"><button id="tourNext" style="background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;border:none;font-weight:900;font-size:10.5px;padding:8px 16px;border-radius:10px;cursor:pointer">'+(si===steps.length-1?'DONE':'NEXT')+'</button><button id="tourSkip" style="background:transparent;border:1px solid rgba(255,255,255,.15);color:#8a93a8;font-size:10.5px;padding:8px 12px;border-radius:10px;cursor:pointer">SKIP</button><span class="mut" style="margin-left:auto;font-size:10px">'+(si+1)+'/'+steps.length+'</span></div>';
    var top=(isFinite(r.bottom)?r.bottom:innerHeight/2+40)+12;
    if(top>innerHeight-170)top=Math.max(12,(isFinite(r.top)?r.top:innerHeight/2-40)-150);
    var left=Math.min(Math.max(12,(isFinite(r.left)?r.left:innerWidth/2)-40),Math.max(12,innerWidth-340));
    tip.style.top=top+'px';tip.style.left=left+'px';
    ov.style.display='block';tip.style.display='block';
    document.getElementById('tourNext').onclick=function(){si++;showStep();};
    document.getElementById('tourSkip').onclick=function(){si=steps.length;showStep();};
   }
   ov.appendChild(tip);document.body.appendChild(ov);
   ov.style.display='none';tip.style.display='none';
   ov.onclick=function(ev){if(ev.target===ov){si=steps.length;showStep();}};
   document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){si=steps.length;showStep();ov.remove();tip.remove();}});
   setTimeout(function(){showStep();},3500);
  }
 }catch(e){}
})();
toolsRender();
// ---- #41 more free files (dynamic, admin-managed) ----
try{
 fetch('/api/freefiles').then(function(r){return r.json()}).then(function(j){
  if(!j.ok||!(j.items||[]).length)return;
  var mf=document.getElementById('morefiles');if(!mf)return;
  var h='';
  j.items.forEach(function(it){
   h+='<div class="freebox rv" style="margin-top:14px"><div class="fbadge" style="background:linear-gradient(135deg,#5adc78,#38b6ff);color:#04121e">FREE</div><h3>'+it.name+'</h3><div class="fmeta">'+(it.size||'')+' &middot; uploaded by RAHASIN</div><a class="fbtn" href="'+it.url+'" target="_blank" rel="noopener"><svg style="width:17px;height:17px;vertical-align:-3px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 21h16"/></svg> DOWNLOAD FREE</a></div>';
  });
  mf.innerHTML=h;
 }).catch(function(){});
}catch(e){}
var ffbusy=false;
var ffbtn=document.getElementById('ffbtn');
 fetch('/api/freefile/dlcount').then(function(r){return r.json()}).then(function(dc){if(!dc.ok)return;var pl=document.getElementById('popline');if(pl&&!document.getElementById('v25dlc')){var d=document.createElement('div');d.id='v25dlc';d.style.cssText='margin-top:6px;font-size:11px;color:#7de8ff;letter-spacing:1px';d.innerHTML='&#11015; <b>'+dc.downloads+'</b> total downloads &middot; checksum + resume supported';pl.parentNode.insertBefore(d,pl);}}).catch(function(){});
if(ffbtn){ffbtn.onclick=async function(){
 if(ffbusy)return;ffbusy=true;
 var bar=document.getElementById('ffbar'),ptx=document.getElementById('ffptx'),prog=document.getElementById('ffprog');
 var btnhtml=ffbtn.innerHTML;
 try{
  prog.style.display='block';ffbtn.style.pointerEvents='none';ffbtn.style.opacity='.6';
  var meta=await (await fetch('/api/freefile/meta')).json();
  if(meta.sha256){var sl=document.getElementById('ffsha');if(!sl){sl=document.createElement('div');sl.id='ffsha';sl.style.cssText="font-family:'JetBrains Mono',monospace;font-size:9.5px;color:#8a93a8;letter-spacing:.5px;margin-top:6px;max-width:420px;margin-left:auto;margin-right:auto;word-break:break-all";if(prog)prog.parentNode.insertBefore(sl,prog);}sl.textContent='SHA-256: '+meta.sha256;}
  var cb=document.getElementById('ffcopy');
  if(cb&&!cb._w){cb._w=1;cb.onclick=function(){try{navigator.clipboard.writeText('https://huggingface.co/datasets/rahasin50/pain-files/resolve/main/libil2cpp.so').then(function(){toastMsg('direct link copied ✓');}).catch(function(){toastMsg('copy failed — copy the link manually');});}catch(e){}};}
  if(!meta.ok)throw new Error('meta failed');
  var parts=[];var total=meta.size||52082304;var got=0;var chunks=[];var ff_t0=Date.now();
  var startAt=1;try{var saved=localStorage.getItem('ff_resume');if(saved)startAt=parseInt(saved,10)||1;}catch(e){}
  if(startAt>1){ptx.textContent='resuming from part '+startAt+'...';}
  for(var pk=1;pk<startAt;pk++){try{var pr=await fetch('/api/freefile/part/'+pk+'?t='+(meta.sig||''));if(pr.ok){var pb2=await pr.arrayBuffer();chunks.push(pb2);got+=pb2.byteLength;}}catch(e){}}
  for(var i=1;i<=meta.parts;i++){
   var r=await fetch('/api/freefile/part/'+i+'?t='+(meta.sig||''));
   try{localStorage.setItem('ff_resume',String(i));}catch(e){}
   if(!r.ok)throw new Error('part '+i+' failed');
   var buf=await r.arrayBuffer();
   chunks.push(buf);got+=buf.byteLength;
   bar.style.width=Math.round(got/total*94)+'%';
   var ffsp=got/Math.max(1,(Date.now()-ff_t0)/1000);ptx.textContent='downloading... part '+i+'/'+meta.parts+' ('+Math.round(got/1048576)+' MB / '+Math.round(total/1048576)+' MB • '+ffsp.toFixed(1)+' MB/s • ETA '+Math.max(0,Math.round((total-got)/Math.max(1,ffsp)))+'s)';
  }
  ptx.textContent='assembling...';
  var blob=new Blob(chunks,{type:'application/zip'});chunks=null;
  bar.style.width='100%';ptx.textContent='done! saving file...';
  try{fetch('/api/freefile/done',{method:'POST'}).catch(function(){});}catch(e){}
try{crypto.subtle.digest('SHA-256',blob).then(function(h){var hx='';var au=new Uint8Array(h);for(var i=0;i<au.length;i++)hx+=(au[i]<16?'0':'')+au[i].toString(16);var sc=document.createElement('div');sc.style.cssText='font-size:10px;color:#8a93a8;margin-top:8px;word-break:break-all;font-family:monospace';sc.textContent='SHA-256: '+hx;var fb=document.getElementById('ffbtn');if(fb&&fb.parentNode)fb.parentNode.appendChild(sc);}).catch(function(){});}catch(e){}
try{var AC=window.AudioContext||window.webkitAudioContext;if(AC){var ac=new AC();var o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.frequency.value=880;g.gain.value=.08;o.start();setTimeout(function(){o.stop();ac.close();},180);}}catch(e){}
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=meta.name||'FREE_FIRE_OB55_FULL_DUMP.zip';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000);
  try{localStorage.removeItem('ff_resume');}catch(e){}
  setTimeout(function(){prog.style.display='none';bar.style.width='0%'},2500);
 }catch(e){ ptx.textContent='download failed — click again to RESUME from part '+(localStorage.getItem('ff_resume')||'1')+' • or use the libil2cpp.so mirror button below';ptx.style.color='#ff6b6b';setTimeout(function(){prog.style.display='none';ptx.style.color='#5adc78'},3500); }
 ffbtn.style.pointerEvents='';ffbtn.style.opacity='';ffbusy=false;
};}
var pipEvt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();pipEvt=e;var b=document.getElementById('pwaBtn');if(b){b.style.display='flex';b.onclick=function(){if(pipEvt){pipEvt.prompt();pipEvt=null;}};}});
var links=[].slice.call(document.querySelectorAll('.sitem[href^="#"]'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
function spy(){var y=scrollY+220,cur=links[0];for(var i=0;i<secs.length;i++){if(secs[i].offsetTop<=y)cur=links[i];}
links.forEach(function(a){a.classList.toggle('on',a===cur);});}
if(links.length){spy();addEventListener('scroll',spy,{passive:true});}
})();
</script>


<script>
(function(){
// ===== v25 EXTRAS: QR + SHORTCUTS + a11y fixes (Ctrl+K palette already exists) =====
var ov=document.createElement('div');
ov.style.cssText='display:none;position:fixed;inset:0;z-index:250;background:rgba(2,4,10,.72);backdrop-filter:blur(6px)';
document.body.appendChild(ov);
function toast25(t){var d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:40px;transform:translateX(-50%);z-index:262;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;font-weight:900;font-size:12px;padding:11px 20px;border-radius:22px';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1800);}
var qk=document.createElement('div');qk.style.cssText='position:absolute;top:14vh;left:50%;transform:translateX(-50%);width:min(460px,92vw);background:rgba(9,12,20,.98);border:1px solid rgba(0,180,255,.5);border-radius:16px;padding:18px 22px;color:#c9d1e0;font-size:13px;line-height:2;display:none';
qk.innerHTML='<b style="color:#7de8ff;letter-spacing:1px">⌨ KEYBOARD SHORTCUTS</b><br>'+
'<span class="k25">Ctrl + K</span> command palette<br><span class="k25">/</span> focus search bar<br><span class="k25">T</span> toggle theme<br><span class="k25">Q</span> QR — open site on phone<br><span class="k25">?</span> this help<br><span class="k25">Esc</span> close any overlay';
var ks=document.createElement('style');ks.textContent='.k25{display:inline-block;background:rgba(0,180,255,.12);border:1px solid rgba(0,180,255,.4);color:#7de8ff;border-radius:6px;padding:1px 8px;font-family:Consolas,monospace;font-size:11px;margin-right:4px}';
document.head.appendChild(ks);
var qr=document.createElement('div');qr.style.cssText='position:absolute;top:16vh;left:50%;transform:translateX(-50%);width:min(320px,90vw);background:rgba(9,12,20,.98);border:1px solid rgba(0,180,255,.5);border-radius:16px;padding:20px;text-align:center;color:#fff;display:none';
qr.innerHTML='<b style="color:#7de8ff;letter-spacing:1px">📱 SCAN TO OPEN ON PHONE</b><br><img alt="QR code for PAIN EXTERNAL PREMIUM PANEL website" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=137de8ff&bgcolor=04060c&data=https%3A%2F%2Fpainxtools.dpdns.org" style="width:220px;height:220px;border-radius:12px;margin-top:10px;background:#fff"><div style="color:#8a93a8;font-size:11px;margin-top:8px">painxtools.dpdns.org</div>';
document.body.appendChild(qk);document.body.appendChild(qr);function closeAll(){ov.style.display='none';qk.style.display='none';qr.style.display='none';}
function showKeys(){closeAll();qk.style.display='block';ov.style.display='block';}
function showQR(){closeAll();qr.style.display='block';ov.style.display='block';}
ov.addEventListener('click',function(e){if(e.target===ov)closeAll();});
document.addEventListener('keydown',function(e){
 var typing=/^(INPUT|TEXTAREA)$/.test((e.target.tagName||''));
 if(e.key==='Escape'){closeAll();return;}
 if(typing)return;
 if(e.key==='?'){showKeys();return;}
 if(e.key==='q'||e.key==='Q'){showQR();return;}
 if(e.key==='t'||e.key==='T'){var b=document.querySelector('.tico[title="Light / Dark mode"]');if(b)b.click();}
});
// a11y quick fixes: alt + h1
[].forEach.call(document.images,function(im){if(!im.getAttribute('alt'))im.setAttribute('alt','PAIN EXTERNAL PREMIUM PANEL image');});
var bt=document.querySelector('.bigtitle');if(bt){var h=document.createElement('h1');h.className=bt.className;h.innerHTML=bt.innerHTML;h.style.margin='0';bt.parentNode.replaceChild(h,bt);}
})();
</script>

<script>
(function(){
var sb=document.createElement('div');
sb.style.cssText='position:fixed;right:20px;bottom:88px;z-index:220;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 34px rgba(0,180,255,.45);border:none;transition:.25s';
sb.innerHTML='<svg style="width:24px;height:24px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
document.body.appendChild(sb);
var pn=document.createElement('div');
pn.style.cssText='display:none;position:fixed;right:20px;bottom:84px;z-index:230;width:min(370px,92vw);height:min(480px,70vh);background:rgba(9,12,20,.98);border:1px solid rgba(0,180,255,.45);border-radius:18px;box-shadow:0 30px 90px rgba(0,0,0,.7);flex-direction:column;overflow:hidden;backdrop-filter:blur(16px)';
var hd=document.createElement('div');
hd.style.cssText='padding:12px 16px;background:rgba(0,180,255,.1);border-bottom:1px solid rgba(0,180,255,.25);display:flex;align-items:center;gap:10px';
hd.innerHTML='<span style="width:9px;height:9px;border-radius:50%;background:#5adc78;display:inline-block;box-shadow:0 0 10px #5adc78"></span><b style="color:#fff;font-size:12.5px;letter-spacing:1px">PAIN SUPPORT — AI</b><span id="ai-x" style="margin-left:auto;color:#8a93a8;cursor:pointer;font-size:18px;line-height:1">&times;</span>';
var bd=document.createElement('div');
bd.style.cssText='flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:12.5px;line-height:1.7';
var ft=document.createElement('div');
ft.style.cssText='padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);display:flex;gap:8px';
var inp=document.createElement('input');
inp.placeholder='ask anything...';
inp.style.cssText='flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;padding:10px 12px;font-size:12.5px;outline:none;font-family:inherit';
var go=document.createElement('button');
go.textContent='SEND';
go.style.cssText='background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;border:none;font-weight:900;font-size:11px;letter-spacing:1px;padding:10px 16px;border-radius:10px;cursor:pointer';
ft.appendChild(inp);ft.appendChild(go);
pn.appendChild(hd);pn.appendChild(bd);pn.appendChild(ft);
document.body.appendChild(pn);
function msg(t,me){var d=document.createElement('div');d.style.cssText=me?'align-self:flex-end;background:linear-gradient(135deg,#38b6ff,#00e5ff);color:#04121e;padding:9px 13px;border-radius:14px 14px 4px 14px;max-width:85%;font-weight:600':'align-self:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#dfe5ee;padding:9px 13px;border-radius:14px 14px 14px 4px;max-width:88%;white-space:pre-wrap';d.textContent=t;bd.appendChild(d);bd.scrollTop=bd.scrollHeight;return d;}
var busy=false;
function ask(q){if(busy||!q.trim())return;busy=true;msg(q,true);var th=msg('thinking...',false);inp.value='';
fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:q})}).then(function(r){return r.json()}).then(function(j){
th.textContent=(j&&j.ok)?j.a:(j&&j.msg||'error');bd.scrollTop=bd.scrollHeight;busy=false;}).catch(function(){th.textContent='connection error';busy=false;});}
sb.onclick=function(){var on=pn.style.display!=='flex';pn.style.display=on?'flex':'none';if(on&&!bd.children.length){msg('Hi! I am the PAIN SUPPORT AI. Ask me about trials, keys, HWID, downloads — anything!',false);}};
document.getElementById('ai-x').onclick=function(){pn.style.display='none';};

go.onclick=function(){ask(inp.value);};
inp.onkeydown=function(e){if(e.key==='Enter')ask(inp.value);};
var mic=document.createElement('button');mic.innerHTML='&#127908;';mic.title='voice input';
mic.style.cssText='background:rgba(0,180,255,.12);border:1px solid rgba(0,180,255,.4);color:#7de8ff;border-radius:10px;padding:10px 12px;cursor:pointer;font-size:14px';
mic.onclick=function(){try{var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){msg('voice not supported in this browser',false);return;}
 var rec=new SR();rec.lang='en-US';rec.onresult=function(ev){inp.value=ev.results[0][0].transcript;ask(inp.value);};rec.onerror=function(){msg('voice failed — try again',false);};rec.start();msg('listening... speak now',false);}catch(e){}};
ft.appendChild(mic);
var chips=['how to get free trial?','what is HWID lock?','how to buy a key?'];
if(window.innerWidth>500){chips.forEach(function(c){var b=document.createElement('button');b.textContent=c;b.style.cssText='align-self:flex-start;background:rgba(0,180,255,.1);border:1px solid rgba(0,180,255,.4);color:#7de8ff;font-size:10.5px;padding:5px 11px;border-radius:14px;cursor:pointer;font-family:inherit';b.onclick=function(){ask(c);b.remove();};bd.appendChild(b);});}

// ---- MEGA BATCH v25c (home) ----
try{
// 1. reading progress bar
var rpb=document.createElement('div');rpb.id='v25rpb';rpb.style.cssText='position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#38b6ff,#00e5ff);z-index:99999;transition:width .1s;pointer-events:none;box-shadow:0 0 8px rgba(0,180,255,.6)';
document.body.appendChild(rpb);
addEventListener('scroll',function(){var mx=document.documentElement.scrollHeight-innerHeight;document.getElementById('v25rpb').style.width=(mx>0?(scrollY/mx*100):0)+'%';},{passive:true});
// 2. back to top button
var btt=document.createElement('button');btt.innerHTML='&uarr;';btt.title='Back to top';btt.style.cssText='position:fixed;right:86px;bottom:95px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(0,180,255,.5);background:rgba(4,8,16,.85);color:#7de8ff;font-size:16px;cursor:pointer;z-index:9999;display:none;box-shadow:0 6px 20px rgba(0,0,0,.5)';
btt.onclick=function(){scrollTo({top:0,behavior:'smooth'});};
document.body.appendChild(btt);
addEventListener('scroll',function(){btt.style.display=scrollY>600?'block':'none';},{passive:true});
// 3. quote of the day (local, no api)
var QS=['Hard work beats talent when talent sleeps.','The quieter you become, the more you can hear.','Every expert was once a disaster.','Pain is temporary — XP is forever.','Reverse it until it reveals itself.','A crash today is a lesson tomorrow.','Stay hungry, stay dumping.','The best debugger is a good night sleep.'];
var qd=QS[Math.floor(Date.now()/86400000)%QS.length];
var qb=document.createElement('div');qb.style.cssText='max-width:640px;margin:18px auto 0;text-align:center;font-size:11.5px;color:#8a93a8;font-style:italic;letter-spacing:.5px';qb.innerHTML='&ldquo;'+qd+'&rdquo; &mdash; <span style="color:#7de8ff;font-style:normal">quote of the day</span>';
var hero=document.querySelector('main section, main .hero, main');if(hero)hero.insertBefore(qb,hero.children[2]?hero.children[2]:hero.children[1]);
// 4. random tip toast (1x per session)
if(!sessionStorage.getItem('v25_tip')){sessionStorage.setItem('v25_tip','1');var TS=['Ctrl+K = command palette','Q = QR code','T = light/dark','streak freeze protects your streak','badges show on your profile','type pain on user page for a surprise'];setTimeout(function(){toastMsg('💡 TIP: '+TS[Math.floor(Math.random()*TS.length)]);},6000);}
// 5. network status dot
var nd=document.createElement('span');nd.id='v25net';nd.style.cssText='position:fixed;right:16px;top:86px;z-index:9999;font-size:9px;letter-spacing:1px;padding:3px 9px;border-radius:9px;background:rgba(90,220,120,.12);border:1px solid rgba(90,220,120,.4);color:#5adc78';nd.textContent='ONLINE';
document.body.appendChild(nd);
function v25netUpd(){var on=navigator.onLine;nd.textContent=on?'ONLINE':'OFFLINE';nd.style.color=on?'#5adc78':'#ff6b6b';nd.style.borderColor=on?'rgba(90,220,120,.4)':'rgba(255,107,107,.4)';nd.style.background=on?'rgba(90,220,120,.12)':'rgba(255,107,107,.12)';}
addEventListener('online',v25netUpd);addEventListener('offline',v25netUpd);v25netUpd();
// 6. battery chip (if available)
if(navigator.getBattery){navigator.getBattery().then(function(b){var bd=document.createElement('span');bd.id='v25bat';bd.style.cssText='position:fixed;right:16px;top:110px;z-index:9999;font-size:9px;letter-spacing:1px;padding:3px 9px;border-radius:9px;background:rgba(255,196,110,.1);border:1px solid rgba(255,196,110,.35);color:#ffc46e';
 function upd(){bd.textContent=Math.round(b.level*100)+'%'+(b.charging?' ⚡':' 🔋');}
 b.addEventListener('levelchange',upd);b.addEventListener('chargingchange',upd);upd();document.body.appendChild(bd);}).catch(function(){});}
// 7. text selection style + smooth scroll fallback
var ss=document.createElement('style');ss.textContent='::selection{background:rgba(0,180,255,.35);color:#fff}html{scroll-behavior:smooth}';
document.head.appendChild(ss);
// 8. tab title alert when hidden
var OT=document.title;
document.addEventListener('visibilitychange',function(){document.title=document.hidden?'👻 Come back! — PAIN EXTERNAL PREMIUM PANEL':OT;});
// 9. "ghost" easter egg (flicker)
function v25ghostEgg(e){var s='ghost';v25ghostEgg._b=(v25ghostEgg._b||'')+e.key;if(v25ghostEgg._b.length>5)v25ghostEgg._b=v25ghostEgg._b.slice(-5);
 if(v25ghostEgg._b===s){v25ghostEgg._b='';toastMsg('👻 GHOST SUMMONED!');var f=document.createElement('div');f.style.cssText='position:fixed;inset:0;z-index:999998;pointer-events:none;background:rgba(0,180,255,.08);animation:gf .5s ease 3';document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'@keyframes gf{0%,100%{opacity:0}50%{opacity:1}}'}));document.body.appendChild(f);setTimeout(function(){f.remove();},1600);}}
document.addEventListener('keydown',v25ghostEgg);
// 10. copy discord invite next to hero discord button
var dcl=document.querySelector('a.dc');if(dcl){var cb=document.createElement('a');cb.className='dc';cb.style.cursor='pointer';cb.innerHTML='📋 COPY INVITE';
 cb.onclick=function(ev){ev.preventDefault();try{navigator.clipboard.writeText('https://discord.gg/FrgXuJdxzB').then(function(){cb.innerHTML='✓ COPIED';setTimeout(function(){cb.innerHTML='📋 COPY INVITE';},1800);}).catch(function(){cb.innerHTML='📋 COPY INVITE';toastMsg('copy failed — join from the link');});}catch(e){}};
 dcl.parentNode.insertBefore(cb,dcl.nextSibling);}
// 11. footer device badge
var dvc=document.createElement('div');dvc.style.cssText='text-align:center;font-size:9.5px;color:#5a6273;letter-spacing:1.5px;margin-top:20px';dvc.textContent=('ontouchstart' in window)?('📱 you are browsing on MOBILE — '+(innerWidth<380?'compact':'small')+' view'):('💻 you are browsing on DESKTOP — '+innerWidth+'px view');
var mn=document.querySelector('main');if(mn)mn.appendChild(dvc);
// 12. keyboard "G" → scroll to FREE FILES
addEventListener('keydown',function(e){if(e.key==='g'||e.key==='G'){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;var ff=document.getElementById('freefiles');if(ff)ff.scrollIntoView({behavior:'smooth'});}});
}catch(e){}
})();
</script>
<script>(function(){
try{
// 13. konami code → gold flash
var kon=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];var kb=[];
document.addEventListener('keydown',function(e){kb.push(e.key);if(kb.length>10)kb.shift();if(kb.join()===kon.join()){toastMsg('🌟 KONAMI! 30 extra life... er XP vibe!');try{v25confetti(50);}catch(e){}
 var gf=document.createElement('div');gf.style.cssText='position:fixed;inset:0;z-index:999997;pointer-events:none;background:linear-gradient(135deg,rgba(255,215,0,.12),rgba(255,255,255,0))';document.body.appendChild(gf);setTimeout(function(){gf.remove();},2000);}});
// 14. click ripple on buttons
var rs=document.createElement('style');rs.textContent='.v25rip{position:absolute;border-radius:50%;background:rgba(0,180,255,.35);transform:scale(0);animation:vr .6s ease-out;pointer-events:none}@keyframes vr{to{transform:scale(3);opacity:0}}.tico,.act,.fbtn,.fbtn2{position:relative;overflow:hidden}';
document.head.appendChild(rs);
document.addEventListener('mousedown',function(e){var t=e.target.closest('.tico,.act,.fbtn,.fbtn2');if(!t)return;var rect=t.getBoundingClientRect();var rp=document.createElement('span');rp.className='v25rip';var sz=Math.max(rect.width,rect.height);rp.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+(e.clientX-rect.left-sz/2)+'px;top:'+(e.clientY-rect.top-sz/2)+'px';t.appendChild(rp);setTimeout(function(){rp.remove();},650);});
// 15. remember scroll position
addEventListener('scroll',function(){try{sessionStorage.setItem('v25_sc',String(scrollY));}catch(e){}},{passive:true});
var sv=parseInt(sessionStorage.getItem('v25_sc')||'0',10);
if(sv>400){setTimeout(function(){try{scrollTo({top:sv,behavior:'instant'});}catch(e){}},1200);}
// 16. section heading hover animation
var hs=document.createElement('style');hs.textContent='h3{position:relative}h3::after{content:"";position:absolute;left:0;bottom:-4px;height:2px;width:0;background:linear-gradient(90deg,#38b6ff,#00e5ff);transition:width .3s;border-radius:2px}h3:hover::after{width:100%}img{opacity:0;transition:opacity .5s}img.ld{opacity:1}.stat:hover,.pt:hover{transform:translateY(-3px);transition:transform .2s}';
document.head.appendChild(hs);
[...document.images].forEach(function(im){if(im.complete)im.classList.add('ld');else im.addEventListener('load',function(){im.classList.add('ld');});});
// 17. console boot log
try{console.log('%c PAIN EXTERNAL PREMIUM PANEL ','background:#04060c;color:#7de8ff;font-size:20px;padding:8px 20px;border:1px solid #7de8ff;border-radius:8px');console.log('%c💀 ghost mode terminal — you found the console, reverse engineer!','color:#5adc78;font-size:11px');console.log('%ctry: type "pain" on the user page...','color:#8a93a8;font-size:10px');}catch(e){}
// 18. M key → music toggle
document.addEventListener('keydown',function(e){if((e.key==='m'||e.key==='M')&&!e.ctrlKey&&!e.metaKey){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;var mb=document.getElementById('musbtn');if(mb)mb.click();}});
// 19. star rating on free file card
var fmeta=document.querySelector('.fmeta');if(fmeta&&!fmeta.parentNode.querySelector('.v25stars')){var st=document.createElement('div');st.className='v25stars';st.style.cssText='margin-top:6px;font-size:11px;letter-spacing:2px';st.innerHTML='<span style="color:#ffc46e">★★★★★</span> <span class="mut" style="font-size:10px">community rated 4.9/5 &middot; verified dump</span>';fmeta.parentNode.insertBefore(st,fmeta.nextSibling);}
// 20. footer year + copyright
var yd=document.createElement('div');yd.style.cssText='text-align:center;font-size:10px;color:#5a6273;letter-spacing:1.5px;padding:26px 0 10px';yd.innerHTML='&copy; '+new Date().getFullYear()+' PAIN EXTERNAL PREMIUM PANEL &mdash; RAHASIN &middot; all rights reserved &middot; <a href="/docs" style="color:#7de8ff;text-decoration:none">API docs</a> &middot; <a href="/humans.txt" style="color:#7de8ff;text-decoration:none">humans.txt</a>';
var mn=document.querySelector('main');if(mn)mn.appendChild(yd);
// 21. scroll-spy nav highlight
var secs=['freefiles','download','keysec','features','plans'];var spy=document.createElement('style');spy.textContent='.v25active{color:#7de8ff!important;font-weight:800}';document.head.appendChild(spy);
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var links=document.querySelectorAll('.side a[href="#'+en.target.id+'"]');[...document.querySelectorAll('.side a')].forEach(function(l){l.classList.remove('v25active');});links.forEach(function(l){l.classList.add('v25active');});}});},{rootMargin:'-40% 0px -50% 0px'});
secs.forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el);});
// 22. pulse dot on ONLINE stat
var onl=[...document.querySelectorAll('div')].filter(function(d){return d.children.length<6&&/online now/i.test(d.textContent);}).pop();
if(onl&&!onl.querySelector('.v25pulse')){var pd=document.createElement('span');pd.className='v25pulse';pd.style.cssText='display:inline-block;width:7px;height:7px;border-radius:50%;background:#5adc78;margin-left:5px;animation:vp 1.6s ease infinite';document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'@keyframes vp{0%,100%{opacity:.4;transform:scale(.8)}50%{opacity:1;transform:scale(1.25)}}'}));onl.appendChild(pd);}
// 23. hero greeting chip
var hr2=new Date().getHours();var hg=hr2<5?'\u{1F319} NIGHT OWL MODE':(hr2<12?'\u2600\uFE0F MORNING CREW':(hr2<17?'\u{1F320} DAY SHIFT':(hr2<21?'\u{1F307} EVENING CREW':'\u{1F319} NIGHT SHIFT')));
var heroel=document.querySelector('main section')||document.querySelector('main');
if(heroel){var hc=document.createElement('div');hc.style.cssText='display:inline-flex;align-items:center;gap:6px;margin:10px auto 0;font-size:10px;letter-spacing:2px;color:#ffc46e;font-weight:800;padding:5px 14px;border:1px solid rgba(255,196,110,.4);border-radius:20px;background:rgba(255,196,110,.07)';hc.textContent=hg;heroel.insertBefore(hc,heroel.firstChild);}
// 24. cursor glow (desktop)
if(!('ontouchstart' in window)){var cg=document.createElement('div');cg.style.cssText='position:fixed;width:340px;height:340px;border-radius:50%;pointer-events:none;z-index:9997;background:radial-gradient(circle,rgba(0,180,255,.06),transparent 65%);transform:translate(-50%,-50%);left:-999px;top:-999px;transition:left .12s ease-out,top .12s ease-out';document.body.appendChild(cg);document.addEventListener('mousemove',function(e){cg.style.left=e.clientX+'px';cg.style.top=e.clientY+'px';},{passive:true});}
// 25. reveal on scroll for cards
var rv=document.createElement('style');rv.textContent='.v25reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}.v25reveal.v25in{opacity:1;transform:none}';
document.head.appendChild(rv);
var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('v25in');rio.unobserve(en.target);}});},{threshold:.15});
setTimeout(function(){['.freebox','.card','.wid','.stat','.dcard'].forEach(function(sel){[...document.querySelectorAll(sel)].forEach(function(c){c.classList.add('v25reveal');rio.observe(c);});});},1600);
// 26. share button (web share API)
if(navigator.share){var sbtn=document.createElement('button');sbtn.textContent='\u{1F4E4} SHARE SITE';sbtn.style.cssText='margin:14px auto 0;display:block;font-size:9.5px;letter-spacing:1.5px;padding:7px 16px;border-radius:20px;border:1px solid rgba(0,180,255,.4);background:rgba(0,180,255,.08);color:#7de8ff;font-weight:800;cursor:pointer';
 sbtn.onclick=function(){navigator.share({title:'PAIN EXTERNAL PREMIUM PANEL',text:'NEW DUMPER PRO — free dumps and tools',url:'https://painxtools.dpdns.org'}).catch(function(){});};
 var mn2=document.querySelector('main');if(mn2)mn2.insertBefore(sbtn,mn2.children[3]);}
// 27. download speed test button
if(document.getElementById('ffbtn')&&!document.getElementById('v25speed')){var sp=document.createElement('a');sp.className='fbtn2';sp.id='v25speed';sp.style.cursor='pointer';sp.innerHTML='\u26A1 TEST DOWNLOAD SPEED';
 sp.onclick=async function(){sp.textContent='\u23F3 MEASURING\u2026';var t0=Date.now(),bytes=0;
  try{var sig=(await (await fetch('/api/freefile/meta')).json()).sig;
   var rs=await fetch('/api/freefile/part/1?t='+sig);var rd=rs.body.getReader();
   var done=false;while(!done){var chunk=await rd.read();if(chunk.done)done=true;else{bytes+=chunk.value.length;if(Date.now()-t0>3000)done=true;}}
   var s2=Math.max(0.3,(Date.now()-t0)/1000);var kbps=Math.round(bytes/1024/s2);var mbps=kbps/1024;
   var mins=Math.max(1,Math.round(176/mbps/60));
   sp.innerHTML='\u26A1 YOUR SPEED: '+kbps+' KB/s ('+mbps.toFixed(2)+' MB/s) \u2014 176MB in ~'+mins+' min';toastMsg('\u26A1 speed test done!');
  }catch(e){sp.innerHTML='\u26A1 TEST DOWNLOAD SPEED';}};
 var mlink=document.querySelector('a.fbtn2');if(mlink)mlink.parentNode.insertBefore(sp,mlink.nextSibling);}
// 34. mini stats strip before footer
v25retryHome(function(){
 var up=null,on=null;
 fetch('/api/uptime').then(function(r){return r.json()}).then(function(u){if(!u.ok)return;up=u;return fetch('/api/online');}).then(function(r){return r.json()}).then(function(o){if(!o.ok||!up)return;
  if(document.getElementById('v25strip'))return;
  var st=document.createElement('div');st.id='v25strip';st.style.cssText='display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px';
  var mk=function(t2,v2){return '<span style="font-size:10px;letter-spacing:1px;padding:6px 13px;border:1px solid rgba(0,180,255,.25);border-radius:20px;background:rgba(0,180,255,.05);color:#8a93a8">'+t2+' <b style="color:#7de8ff">'+v2+'</b></span>';};
  st.innerHTML=mk('⚡ UPTIME',up.uptimeDays+'d')+mk('⬇ DOWNLOADS',up.downloads)+mk('🟢 ACTIVE NOW',o.online);
  var mn=document.querySelector('main');if(mn)mn.appendChild(st);}).catch(function(){});
},12);
function v25retryHome(fn,n2){var t=setInterval(function(){try{fn();}catch(e){clearInterval(t);}},1300);}
// 35. keyboard shortcut chip in nav
if(document.querySelector('.ticons')&&!document.getElementById('v25kchip')){var kc=document.createElement('button');kc.className='tico';kc.id='v25kchip';kc.title='Keyboard shortcuts';kc.innerHTML='<svg style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h0M10 10h0M14 10h0M18 10h0M6 14h0M10 14h0M14 14h0M18 14h0"/></svg>';
 var tc3=document.querySelector('.ticons');tc3.insertBefore(kc,tc3.firstChild);
 kc.onclick=function(){document.dispatchEvent(new KeyboardEvent('keydown',{key:'?'}));};}
// 36. count-up animation for stat numbers
var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;cio.unobserve(en.target);
 var el=en.target;var txt=el.textContent;var m2=txt.match(/^\d+$/);if(!m2)return;var target=parseInt(txt,10);if(target<1||target>99999)return;
 var cur=0;var steps=22;var inc=Math.max(1,Math.ceil(target/steps));var iv=setInterval(function(){cur+=inc;if(cur>=target){cur=target;clearInterval(iv);}el.textContent=cur;},30);});},{threshold:.5});
setTimeout(function(){[...document.querySelectorAll('.stat b, .pt b')].forEach(function(el){if(/^\d+$/.test(el.textContent))cio.observe(el);});},800);
// 37. scroll-margin for anchors (fixed nav offset fix)
var sm=document.createElement('style');sm.textContent='section[id],div[id]{scroll-margin-top:80px}@media print{#musbtn,.tico,#v25rpb,button{display:none!important}}';
document.head.appendChild(sm);
// 38. PWA install button
var deferredPrompt=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;
 if(!document.getElementById('v25install')){var ib=document.createElement('button');ib.id='v25install';ib.textContent='⬇ INSTALL APP';ib.style.cssText='position:fixed;right:18px;bottom:130px;z-index:9999;font-size:9.5px;letter-spacing:1px;padding:9px 16px;border-radius:22px;border:1px solid rgba(90,220,120,.5);background:rgba(90,220,120,.12);color:#5adc78;font-weight:800;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.5)';
  ib.onclick=function(){deferredPrompt.prompt();deferredPrompt.userChoice.then(function(){ib.remove();deferredPrompt=null;});};
  document.body.appendChild(ib);}});
// 44. party mode: double-click logo
var logo2=document.querySelector('.plogo')||document.querySelector('header img')||document.querySelector('header a');
if(logo2){logo2.style.cursor='pointer';logo2.addEventListener('dblclick',function(){toastMsg('🎉 PARTY MODE!');try{v25confetti(60);}catch(e){}
 var hue=0;var pi=setInterval(function(){hue=(hue+40)%360;document.body.style.filter='hue-rotate('+hue+'deg)';},120);setTimeout(function(){clearInterval(pi);document.body.style.filter='';},3000);});}
// 45. custom right-click menu
var ctxm=document.createElement('div');ctxm.id='v25ctx';ctxm.style.cssText='position:fixed;z-index:99998;display:none;background:#0a0e18;border:1px solid rgba(0,180,255,.35);border-radius:12px;padding:6px;min-width:170px;box-shadow:0 12px 40px rgba(0,0,0,.6)';
[['📋 Copy site link',function(){try{navigator.clipboard.writeText(location.href).then(function(){toastMsg('site link copied ✓');}).catch(function(){toastMsg('copy failed');});}catch(e){}}],
 ['⬆ Back to top',function(){scrollTo({top:0,behavior:'smooth'});}],
 ['🎵 Toggle music',function(){var mb=document.getElementById('musbtn');if(mb)mb.click();}],
 ['💬 Join Discord',function(){open('https://discord.gg/FrgXuJdxzB','_blank');}],
 ['🔊 Click SFX',function(){var on=localStorage.getItem('pain_sfx')!=='0';localStorage.setItem('pain_sfx',on?'0':'1');toastMsg(on?'🔇 click sounds OFF':'🔊 click sounds ON');}],
 ['☯ Zen mode',function(){document.body.classList.toggle('zenmode');toastMsg(document.body.classList.contains('zenmode')?'☯ zen mode — distractions hidden':'¯ zen mode off');}]].forEach(function(it){
 var b=document.createElement('button');b.textContent=it[0];b.style.cssText='display:block;width:100%;text-align:left;font-size:11px;padding:7px 11px;background:transparent;border:none;color:#c9d1e0;cursor:pointer;border-radius:8px';
 b.onmouseover=function(){b.style.background='rgba(0,180,255,.1)';};b.onmouseout=function(){b.style.background='transparent';};
 b.onclick=function(){it[1]();ctxm.style.display='none';};ctxm.appendChild(b);});
document.body.appendChild(ctxm);
document.addEventListener('contextmenu',function(e){if(e.target.closest('INPUT,TEXTAREA'))return;e.preventDefault();ctxm.style.display='block';ctxm.style.left=Math.min(e.clientX,innerWidth-190)+'px';ctxm.style.top=Math.min(e.clientY,innerHeight-180)+'px';});
document.addEventListener('click',function(e){if(!e.target.closest('#v25ctx'))ctxm.style.display='none';});
// 46. reading time chip
var rt=document.createElement('span');rt.style.cssText='font-size:9.5px;color:#5a6273;letter-spacing:1px';
var words=document.body.textContent.split(/\\s+/).length;rt.textContent='📖 ~'+Math.max(1,Math.round(words/220))+' min read';
var mn3=document.querySelector('main');if(mn3)mn3.insertBefore(rt,mn3.firstChild);
// 47. footer social icons
var soc=document.createElement('div');soc.style.cssText='display:flex;gap:10px;justify-content:center;margin-top:10px';
var mk2=function(h2,t2){return '<a href="'+h2+'" target="_blank" rel="noopener" title="'+t2+'" style="font-size:16px;text-decoration:none">'+t2+'</a>';};
soc.innerHTML=mk2('https://discord.gg/FrgXuJdxzB','💬')+mk2('/docs','📚')+mk2('/themes','🎨')+mk2('/humans.txt','👤');
var mn4=document.querySelector('main');if(mn4)mn4.appendChild(soc);
// 48. text size toggle A-/A+
var tsz=100;
var tsb=document.createElement('div');tsb.id='v25tsb';tsb.style.cssText='position:fixed;left:12px;top:86px;z-index:9999;display:flex;flex-direction:column;gap:4px';
['A−','A+'].forEach(function(lbl,delta){var b2=document.createElement('button');b2.textContent=lbl;b2.style.cssText='font-size:10px;padding:4px 8px;border-radius:8px;border:1px solid rgba(0,180,255,.35);background:rgba(4,8,16,.8);color:#7de8ff;cursor:pointer';
 b2.onclick=function(){tsz=Math.max(80,Math.min(140,tsz+(delta?10:-10)));document.documentElement.style.fontSize=tsz+'%';};tsb.appendChild(b2);});
document.body.appendChild(tsb);
// 49. scroll progress dots on right edge
var dots=document.createElement('div');dots.style.cssText='position:fixed;right:8px;top:50%;transform:translateY(-50%);z-index:9998;display:flex;flex-direction:column;gap:6px';
['features','freefiles','download','keysec','plans'].forEach(function(id){var d=document.createElement('div');d.title=id;d.style.cssText='width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.15);cursor:pointer;transition:all .3s';
 d.onclick=function(){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth'});};dots.appendChild(d);});
document.body.appendChild(dots);
addEventListener('scroll',function(){var mx=document.documentElement.scrollHeight-innerHeight;var p2=mx?scrollY/mx:0;var ds=dots.children;var idx=Math.min(ds.length-1,Math.floor(p2*ds.length));
 for(var i=0;i<ds.length;i++){ds[i].style.background=i===idx?'#7de8ff':'rgba(255,255,255,.15)';ds[i].style.width=i===idx?'10px':'8px';}},{passive:true});
}catch(e){}
}());</script>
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
['🔁','ROTATE LINES (n)',function(v){ var p=v.split("|"),n,t;if(p.length>1){n=parseInt(p[0],10)||0;t=p.slice(1).join("|");}else{n=1;t=v;}t=t.split("\\n");if(!t.length)return "";n=((n%t.length)+t.length)%t.length;return t.slice(n).concat(t.slice(0,n)).join("\\n"); }],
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
var splashSeen=localStorage.getItem('splash_seen');
if(!hasIntro && !splashSeen){ov.style.display='flex';requestAnimationFrame(function(){ov.classList.add('show');showLetters(ov);});setTimeout(function(){hide(ov);localStorage.setItem('splash_seen','1');},1050);} else if(!hasIntro && splashSeen) { ov.style.display='none'; }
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

// APP PREVIEW tab switching
var awTabs=document.querySelectorAll('.awt[data-tab]');
var awLists=document.querySelectorAll('.awlist[id^="awlist-"]');
if(awTabs.length && awLists.length){
  awTabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var target=this.dataset.tab;
      awTabs.forEach(function(t){t.classList.remove('on');t.setAttribute('aria-selected','false');});
      this.classList.add('on');this.setAttribute('aria-selected','true');
      awLists.forEach(function(list){list.style.display=(list.id==='awlist-'+target)?'block':'none';});
    });
  });
}
// LIVE KEY STATUS checker
var ksInput=document.getElementById('kskey'),ksBtn=document.getElementById('ksgo'),ksRes=document.getElementById('ksresult');
if(ksInput && ksBtn && ksRes){
  ksBtn.addEventListener('click',function(){
    var key=ksInput.value.trim().toUpperCase();
    if(!key){ksRes.innerHTML='<span style="color:#ff6b6b">Enter a license key first</span>';return;}
    ksBtn.disabled=true;ksBtn.textContent='CHECKING...';
    fetch('/api/key-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:key})})
      .then(function(r){return r.json();})
      .then(function(j){
        ksBtn.disabled=false;ksBtn.textContent='CHECK';
        if(!j.ok){ksRes.innerHTML='<span style="color:#ff6b6b">'+(j.msg||'Error')+'</span>';return;}
        if(j.valid){
          var exp=j.days!==null?j.days+' days left':(j.expires==='lifetime'?'LIFETIME':j.expires);
          var created=j.created?new Date(j.created).toLocaleDateString():'unknown';
          ksRes.innerHTML='<div style="background:rgba(90,220,120,.1);border:1px solid rgba(90,220,120,.4);border-radius:10px;padding:14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span style="font-size:22px">&#9989;</span><b style="color:#5adc78;font-size:15px">VALID KEY</b></div><div style="font-family:JetBrains Mono,monospace;font-size:11.5px;color:#a8d8c8">Key: <b style="color:#e2c45a">'+j.key+'</b></div><div style="font-family:JetBrains Mono,monospace;font-size:11.5px;color:#a8d8c8;margin-top:4px">Expires: <b>'+exp+'</b></div><div style="font-family:JetBrains Mono,monospace;font-size:11.5px;color:#a8d8c8;margin-top:4px">Created: <b>'+created+'</b></div><div style="font-family:JetBrains Mono,monospace;font-size:11.5px;color:#a8d8c8;margin-top:4px">Status: <b style="color:#5adc78">ACTIVE</b></div></div>';
        }else{
          var reason=j.banned?'BANNED':(j.expired?'EXPIRED':'NOT FOUND');
          var color=j.banned?'#ff6b6b':(j.expired?'#ffb347':'#ff6b6b');
          ksRes.innerHTML='<div style="background:rgba(255,107,107,.1);border:1px solid rgba(255,107,107,.4);border-radius:10px;padding:14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span style="font-size:22px">&#10060;</span><b style="color:'+color+';font-size:15px">'+reason+'</b></div><div style="font-family:JetBrains Mono,monospace;font-size:11.5px;color:#ffb3b3">Key: <b style="color:#e2c45a">'+j.key+'</b></div></div>';
        }
      })
      .catch(function(){
        ksBtn.disabled=false;ksBtn.textContent='CHECK';
        ksRes.innerHTML='<span style="color:#ff6b6b">Network error — try again</span>';
      });
  });
  ksInput.addEventListener('keydown',function(e){if(e.key==="Enter")ksBtn.click();});
}
})();</script><script id="rd30js">
(function(){
 if(window.__rd30) return; window.__rd30 = 1;
 function q(s,r){ return (r||document).querySelector(s); }
 function qa(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
 function mk(t,c){ var e=document.createElement(t); if(c) e.className=c; return e; }

 /* 1. Hero status pill + workflow pill bar */
 var hero = q('.hero');
 if(hero){
  if(!q('.rd-pill', hero)){
   var pill = mk('div','rd-pill');
   pill.setAttribute('role','status');
   pill.innerHTML = '<i></i>PAIN AUTH &middot; OPERATIONAL &middot; v3.2.0';
   var glow = q('.glow', hero);
   hero.insertBefore(pill, glow ? glow.nextSibling : hero.firstChild);
  }
  if(!q('.rd-flow')){
   var flow = mk('div','rd-flow');
   flow.setAttribute('aria-label','How the system works');
   flow.innerHTML =
    '<span class="rd-node"><b>01</b> Target Build</span>'+
    '<span class="rd-arrow" aria-hidden="true">&#9472;&#9472;&#9654;</span>'+
    '<span class="rd-node"><b>02</b> Il2Cpp / AOB Engine</span>'+
    '<span class="rd-arrow" aria-hidden="true">&#9472;&#9472;&#9654;</span>'+
    '<span class="rd-node"><b>03</b> HWID Cloud Auth</span>'+
    '<span class="rd-arrow" aria-hidden="true">&#9472;&#9472;&#9654;</span>'+
    '<span class="rd-node"><b>04</b> Clean DummyDLL</span>';
   if(hero.parentNode) hero.parentNode.insertBefore(flow, hero.nextSibling);
  }
 }

 /* 2. Terminal tabs: LIVE DUMP / AOB SCANNER / OFFSETS / AUTH LOG */
 var term = q('.term'), log = q('#termlog');
 if(term && log && !q('.rd-tabs', term)){
  var tabsbar = mk('div','rd-tabs');
  tabsbar.setAttribute('role','tablist');
  var defs = [
   { id:'live', label:'LIVE DUMP', pane: log, keep: true },
   { id:'aob', label:'AOB SCANNER', html:
     '<div class="p-cy">&gt; pattern: 48 8B 05 ?? ?? ?? ?? 48 8B 40 08</div>'+
     '<div class="p-mut">&gt; region:&nbsp; libil2cpp.so&nbsp; 0x7B4D1000 &ndash; 0x8C1F3000</div>'+
     '<div>&gt; scan:&nbsp;&nbsp;&nbsp; 4,213 matches in 0.18s</div>'+
     '<div>&gt; best:&nbsp;&nbsp;&nbsp; +0x2A4F1C0&nbsp; (refs: 3)</div>'+
     '<div class="p-ok">[OK] pattern resolved</div>' },
   { id:'off', label:'OFFSETS', html:
     '<div class="p-cy">&gt; il2cpp_init&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +0x1D4A8C0</div>'+
     '<div>&gt; il2cpp_domain_get&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +0x1D4B120</div>'+
     '<div>&gt; il2cpp_class_from_name&nbsp; +0x1D4C9F4</div>'+
     '<div>&gt; metadata_registration&nbsp;&nbsp; +0x2A4F1C0</div>'+
     '<div class="p-ok">[OK] 41,382 classes indexed</div>' },
   { id:'auth', label:'AUTH LOG', html:
     '<div class="p-cy">&gt; target: FREEFIRE.EXE</div>'+
     '<div>&gt; hwid: LOCKED &middot; VERIFIED</div>'+
     '<div>&gt; license: PAIN-****-****-9F2K</div>'+
     '<div>&gt; plan: v3.2.0 &middot; auto-update on</div>'+
     '<div>&gt; node: pnx-edge-07 &middot; ping 24ms</div>'+
     '<div class="p-ok">[OK] session authorized</div>' }
  ];
  var btns = [];
  defs.forEach(function(d, i){
   var b = mk('button','rd-tab' + (i===0?' on':''));
   b.type = 'button'; b.textContent = d.label;
   b.setAttribute('role','tab');
   b.setAttribute('aria-selected', i===0 ? 'true' : 'false');
   if(d.keep){
    d.pane.classList.add('rd-pane','on');
    d.pane.setAttribute('role','tabpanel');
   } else {
    var p = mk('div','rd-pane');
    p.innerHTML = d.html;
    p.setAttribute('role','tabpanel');
    term.appendChild(p);
    d.pane = p;
   }
   b.addEventListener('click', function(){ activate(i); });
   tabsbar.appendChild(b);
   btns.push(b);
  });
  var bar = q('.tbar', term);
  if(bar && bar.parentNode) bar.parentNode.insertBefore(tabsbar, bar.nextSibling);
  function activate(i){
   defs.forEach(function(d, k){
    d.pane.classList.toggle('on', k===i);
    btns[k].classList.toggle('on', k===i);
    btns[k].setAttribute('aria-selected', k===i ? 'true' : 'false');
   });
  }
  var run = q('#trun');
  if(run) run.addEventListener('click', function(){ activate(0); });
 }

 /* 3. Spotlight hover on bento cards */
 qa('.grid.bento .card').forEach(function(c){
  c.addEventListener('mousemove', function(e){
   var r = c.getBoundingClientRect();
   c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
   c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });
 });

 /* 4. Numbered steps 01-04 (Quick Start Tutorial) */
 qa('details').forEach(function(d){
  var s = q('summary', d);
  if(!s || s.textContent.indexOf('Quick Start Tutorial') === -1) return;
  var grid = q('div[style*="grid-template-columns"]', d);
  if(!grid) return;
  Array.prototype.slice.call(grid.children).forEach(function(box, i){
   if(!box || box.tagName !== 'DIV') return;
   box.classList.add('rd-stepbox');
   var num = box.querySelector('div > span');
   if(num && /^[0-9]+$/.test(num.textContent.trim())){
    num.textContent = ('0' + (i + 1)).slice(-2);
    num.classList.add('rd-stepnum');
   }
  });
 });

 /* 5. Community hub: 2-column grid + geo block full width */
 var lb = q('#lbcard'), ks = q('#keystatuscard'), cm = q('#cmcard');
 if(lb && ks && cm && !q('.rd-hub')){
  var hub = mk('div','rd-hub');
  lb.parentNode.insertBefore(hub, lb);
  hub.appendChild(ks);
  hub.appendChild(lb);
  cm.classList.add('rd-span2');
  hub.appendChild(cm);
  var gsec = q('#global'), stop = q('#freefiles');
  if(gsec && stop && gsec.parentNode === stop.parentNode){
   var wide = mk('div','rd-hub-wide');
   var nodes = [], n = gsec;
   while(n && n !== stop){ nodes.push(n); n = n.nextSibling; }
   hub.appendChild(wide);
   nodes.forEach(function(x){ wide.appendChild(x); });
  }
 }

 /* 6. Accordion: one open item at a time inside the antivirus guide */
 qa('#avtutorial').forEach(function(w){
  qa('details', w).forEach(function(d){
   d.addEventListener('toggle', function(){
    if(!d.open) return;
    qa('details[open]', w).forEach(function(o){ if(o !== d) o.open = false; });
   });
  });
 });
})();

</script><script id="rd31js">
(function(){
 if(window.__rd31) return; window.__rd31 = 1;
 function q(s,r){ return (r||document).querySelector(s); }
 function qa(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
 function mk(t,c){ var e=document.createElement(t); if(c) e.className=c; return e; }

 /* 0. Splash / login gate off: hero shows immediately */
 var intro = document.getElementById('intro');
 if(intro){ intro.style.display = 'none'; intro.classList.add('gone'); if(intro.parentNode) intro.parentNode.removeChild(intro); }
 var fg = document.getElementById('fgate'); if(fg) fg.style.display = 'none';
 var gate = document.getElementById('gate'); if(gate){ gate.classList.remove('on'); gate.style.display = 'none'; }
 document.body.classList.add('in');
 qa('.entr,.hero>*,.stats,.term').forEach(function(e){ e.style.opacity = '1'; e.style.transform = 'none'; });
 window.gShow = function(){};

 /* 1. Emoji -> inline SVG icon set */
 var IC = {
  '📦':'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  '📝':'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  '💻':'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20M8 20l1-4h6l1 4"/>',
  '🌍':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  '🌐':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  '📋':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  '🚫':'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  '👉':'<path d="M4 12h15M13 6l6 6-6 6"/>',
  '🔧':'<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2 2 0 0 1-3-3l9.4-9.4z"/><path d="M14.7 6.3l3 3"/>',
  '🛠':'<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2 2 0 0 1-3-3l9.4-9.4z"/><path d="M14.7 6.3l3 3"/>',
  '🏆':'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"/>',
  '🔒':'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  '🔓':'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7-2"/>',
  '🔐':'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
  '💬':'<path d="M4 5h16v11H9l-5 4z"/>',
  '🎮':'<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4M15 11h.01M18 13h.01"/>',
  '🔫':'<circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  '🧩':'<path d="M10 4a2 2 0 1 1 4 0v2h3a1 1 0 0 1 1 1v3h2a2 2 0 1 1 0 4h-2v3a1 1 0 0 1-1 1h-3v2a2 2 0 1 1-4 0v-2H7a1 1 0 0 1-1-1v-3H4a2 2 0 1 1 0-4h2V7a1 1 0 0 1 1-1h3z"/>',
  '🎯':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  '💣':'<circle cx="11" cy="14" r="7"/><path d="M16 9l3-3M18 4v2M21 7h-2"/>',
  '🪀':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
  '🛡':'<path d="M12 3l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>',
  '⚡':'<path d="M13 2L4 14h7l-1 8 10-12h-7l1-8z"/>',
  '★':'<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17l-5.6 3 1.2-6.1L3 9.6l6.3-.8z"/>',
  '⭐':'<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17l-5.6 3 1.2-6.1L3 9.6l6.3-.8z"/>',
  '🤖':'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6"/>',
  '📧':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  '🥇':'<circle cx="12" cy="14" r="6"/><path d="M8 3l2 5M16 3l-2 5M12 11v6"/>',
  '🥈':'<circle cx="12" cy="14" r="6"/><path d="M8 3l2 5M16 3l-2 5"/>',
  '🥉':'<circle cx="12" cy="14" r="6"/><path d="M8 3l2 5M16 3l-2 5M10 17l1-4 1 2 1-2 1 4"/>',
  '🎈':'<circle cx="12" cy="9" r="5"/><path d="M12 14v3M12 21l-2-4M12 21l2-4"/>',
  '🎤':'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  '🧭':'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 5-4.8 2 2.2-5z"/>',
  '✅':'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  '❌':'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  '🔥':'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z"/>',
  '🔑':'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8 2 2-2 2 2 2-3 1-2-2-2 2"/>',
  '👥':'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5a3 3 0 0 1 0 6M17 20c0-2.4-1-4-3-4.6"/>',
  '📊':'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '🚀':'<path d="M5 19c1-4 3-8 7-11 3-2 6-3 7-3 0 1-1 4-3 7-3 4-7 6-11 7z"/><path d="M9 15l-1 5M15 9l2 2M12 12l-3 3"/>',
  '💎':'<path d="M6 4h12l4 6-10 10L2 10z"/><path d="M2 10h20M9 4l3 16 3-16"/>',
  '🎁':'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2 0-4-.8-4-2.5C8 4 10 4 12 8zm0 0c2 0 4-.8 4-2.5C16 4 14 4 12 8z"/>',
  '⚠':'<path d="M12 4L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  '🔔':'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  '👑':'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  '💡':'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  '🔗':'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  '📱':'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  '📈':'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  '🔎':'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',
  '🧠':'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  '🔠':'<path d="M4 18l5-12 5 12M6 14h6M16 18v-8h3a2 2 0 0 1 0 4h-3"/>',
  '🔡':'<path d="M4 18l5-12 5 12M6 14h6M16 10h3a2 2 0 0 1 0 4h-3v4h4"/>',
  '🔢':'<path d="M5 9h2v8M5 11l2-2M11 9h2l-2 8M17 9h2v8M17 11l2-2"/>',
  '✨':'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  '🎉':'<path d="M4 20l4-11 7 7z"/><path d="M13 5l1 2M17 4l1 2M20 9l-2 1M18 14l2 1"/>',
  '📢':'<path d="M4 10v4h3l8 5V5L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
  '📅':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  '🌐':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  '🎨':'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5 1-2 2.5-2H18a3 3 0 0 0 3-3 9 9 0 0 0-9-11z"/><circle cx="7.5" cy="12" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="15" cy="8.5" r="1"/>',
  '📃':'<path d="M6 3h9l3 3v15H6z"/><path d="M9 12h6M9 16h6M9 8h3"/>',
  '🔤':'<path d="M4 18l5-12 5 12M6 14h6M15 18V8M15 8h3a2 2 0 0 1 0 4h-3m0 0h4a2 2 0 0 1 0 4h-4"/>',
  '📁':'<path d="M3 6h6l2 2h10v11H3z"/>',
  '📏':'<path d="M3 17L17 3l4 4L7 21z"/><path d="M8 12l2 2M11 9l2 2M14 6l2 2"/>',
  '📐':'<path d="M3 21L21 3v18z"/><path d="M7 21v-4h4M11 21v-8h8"/>',
  '🎲':'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
  '🕹':'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M7 9v6M4 12h6M15 11h.01M18 14h.01"/>',
  '🖼':'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="M21 16l-5-5-9 9"/>',
  '🗄':'<rect x="3" y="4" width="18" height="7" rx="1"/><rect x="3" y="13" width="18" height="7" rx="1"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  '🔁':'<path d="M4 12a8 8 0 0 1 13-6l2 2M20 12a8 8 0 0 1-13 6l-2-2"/><path d="M19 4v4h-4M5 20v-4h4"/>',
  '🔀':'<path d="M4 7h5l6 10h5M4 17h5l2-3M17 4l3 3-3 3M17 14l3 3-3 3"/>',
  '📌':'<path d="M9 3h6l-1 6 3 3H7l3-3z"/><path d="M12 12v9"/>',
  '⚠':'<path d="M12 4L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  '✂':'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8.5L20 20M8.5 15.5L20 4"/>',
  '💵':'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 9h.01M19 15h.01"/>',
  '🪙':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 9v6"/>',
  '💬':'<path d="M4 5h16v11H9l-5 4z"/>'
 };
 var FALLBACK = '<circle cx="12" cy="12" r="8"/><path d="M12 8v4M12 16h.01"/>';
 function svgFor(ch){ var body = IC[ch] || FALLBACK; return '<span class="rd31-eico" data-rd31-noemo aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg></span>'; }
 function isEmoji(cp){
  if(cp>=0x1F000 && cp<=0x1FAFF) return true;
  if(cp>=0x2600 && cp<=0x27BF) return true;
  if(cp===0x2B06 || cp===0x2B07 || cp===0x2B50) return true;
  return false;
 }
 function cleanTextNode(node){
  var t = node.nodeValue; if(!t) return;
  var out = '', changed = false, i = 0;
  while(i < t.length){
   var cp = t.codePointAt(i);
   var cl = cp > 0xFFFF ? 2 : 1;
   if(cp === 0xFE0F || cp === 0x200D){ i += cl; changed = true; continue; }
   if(isEmoji(cp)){
    var ch = String.fromCodePoint(cp);
    out += svgFor(ch); changed = true; i += cl;
    if(t.charCodeAt(i) === 32) i++;
    continue;
   }
   out += t.charAt(i); i++;
  }
  if(changed){
   var span = document.createElement('span');
   span.className = 'rd31-em';
   span.innerHTML = out;
   node.parentNode.replaceChild(span, node);
  }
 }
 function skipNode(p){
  if(!p || p.nodeType !== 1) return true;
  var tag = p.tagName;
  if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'OPTION') return true;
  if(p.closest && p.closest('.rd31-eico,[data-rd31-noemo],.rd-pane,.awbody,.term')) return true;
  return false;
 }
 function deEmoji(root){
  if(!root || !root.ownerDocument) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
  var list = [], n;
  while((n = w.nextNode())){
   if(skipNode(n.parentNode)) continue;
   var v = n.nodeValue; if(!v) continue;
   var hit = false;
   for(var i = 0; i < v.length; i++){ var cp = v.codePointAt(i); if(cp === 0xFE0F || isEmoji(cp)){ hit = true; break; } }
   if(hit) list.push(n);
  }
  list.forEach(cleanTextNode);
 }

 /* 2. Copy helpers */
 function repText(root, from, to){
  if(!root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
  var list = [], n;
  while((n = w.nextNode())){
   var p = n.parentNode;
   if(!p || p.nodeType !== 1) continue;
   var tag = p.tagName;
   if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
   if(n.nodeValue.indexOf(from) >= 0) list.push(n);
  }
  list.forEach(function(t){ t.nodeValue = t.nodeValue.split(from).join(to); });
 }
 function setBtnLabel(a, text){
  if(!a) return;
  var nodes = a.childNodes;
  for(var i = nodes.length - 1; i >= 0; i--){
   if(nodes[i].nodeType === 3 && nodes[i].nodeValue.replace(/ /g, '').length){
    nodes[i].nodeValue = ' ' + text; return;
   }
  }
  a.appendChild(document.createTextNode(' ' + text));
 }

 /* 3. Hero: headline sub, CTA buttons, stat labels */
 var hero = q('.hero');
 if(hero){
  var sub = q('.sub', hero);
  if(sub) sub.innerHTML = 'Professional IL2CPP reverse-engineering suite for Free Fire. Fast dumps, reliable offsets and clean output — licensed through PAIN AUTH cloud auth.';
  var ctaMain = q('.cta a.main', hero);
  if(ctaMain){ ctaMain.href = '/user#reg'; setBtnLabel(ctaMain, 'Start 15-Day Free Trial'); }
  var ctaDc = q('.cta a.dc', hero);
  if(ctaDc){ setBtnLabel(ctaDc, 'Join Discord'); ctaDc.target = '_blank'; ctaDc.rel = 'noopener'; }
 }
 var statLabels = qa('.stats .stat > span');
 if(statLabels.length >= 4){
  statLabels[0].textContent = 'Online Users';
  statLabels[1].textContent = 'Discord Members';
  statLabels[2].textContent = 'Latest Version';
  statLabels[3].textContent = '24/7 Support';
 }

 /* 4. Terminal frame: tabs DUMP / AOB SCAN / OFFSETS / SETTINGS + working sample dump */
 var term = q('.term');
 if(term){
  term.classList.add('rd31-term');
  var tt = q('.ttitle', term);
  if(tt) tt.textContent = 'NEW_DUMPER_PRO.exe — v3.2.0';
  var tTabs = qa('.rd-tabs .rd-tab', term);
  if(tTabs.length === 4){
   var tNames = ['DUMP', 'AOB SCAN', 'OFFSETS', 'SETTINGS'];
   tTabs.forEach(function(b, i){ b.textContent = tNames[i]; });
   var panes = qa('.rd-pane', term);
   var setPane = panes[3];
   if(setPane && !q('.rd31-set', setPane)){
    setPane.innerHTML =
     '<div class="rd31-set">' +
      '<label><input type="checkbox" checked><span><b>Auto-update on launch</b><small>Fetch the latest build when the tool starts.</small></span></label>' +
      '<label><input type="checkbox" checked><span><b>Deep metadata scan</b><small>Index every image and class before dumping.</small></span></label>' +
      '<label><input type="checkbox"><span><b>Verbose logging</b><small>Print every pattern hit to the console.</small></span></label>' +
      '<label><input type="checkbox" checked><span><b>Keep DummyDLL output</b><small>Save generated assemblies next to the dump.</small></span></label>' +
      '<div class="rd31-setnote">Sample interface — settings are saved per install in the desktop client.</div>' +
     '</div>';
   }
  }
  var trun = q('#trun');
  if(trun){
   trun.addEventListener('click', function(){
    var old = trun.innerHTML;
    trun.disabled = true;
    trun.classList.add('rd31-running');
    trun.innerHTML = '<svg style="width:12px;height:12px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.5"/></svg> RUNNING SAMPLE DUMP';
    setTimeout(function(){ trun.disabled = false; trun.classList.remove('rd31-running'); trun.innerHTML = old; }, 2500);
   });
  }
 }

 /* 5. Features: sharp copy + bento (grid in CSS) */
 var featCopy = {
  'Il2Cpp Dumping':'Extract complete metadata from protected Unity IL2CPP builds with a fast, deterministic dump pipeline.',
  'AOB Scanner':'Resolve byte patterns across live process memory in milliseconds, with stable signature matching.',
  'Memory Dumper':'Read and export process memory regions with precise offsets, structures and pointer chains.',
  'Metadata Fixer':'Repair stripped or corrupted IL2CPP metadata so analysts get clean, usable output.',
  'IDA Integration':'Send results straight to IDA Pro with generated headers, symbols and script glue.',
  'Dummy DLL Generator':'Build reference assemblies that compile cleanly into your existing analysis workflow.',
  'Crack Shield':'Device-bound sessions and tamper telemetry keep every license tied to its owner.',
  'User Dashboard':'Manage expiry, active tools, devices and credentials from one self-service portal.'
 };
 qa('.grid.bento .card').forEach(function(c){
  var h = q('h3', c), p = q('p', c);
  if(h && p && featCopy[h.textContent.trim()]) p.textContent = featCopy[h.textContent.trim()];
 });

 /* 6. Pricing: highlight monthly, update badge + sharper plan copy */
 var hl = q('#plans + .grid .plan-hl .pbadge2');
 if(hl) hl.textContent = 'MOST POPULAR';
 var planBg = q('#plans + .grid .plan-hl');
 if(planBg){
  var badges = qa('#plans + .grid .card .pbadge2');
  badges.forEach(function(b){ if(b !== hl) b.style.opacity = '.9'; });
 }

 /* 7. Copywriting cleanup across the page */
 repText(document.body, 'HWID protection included', 'Device-bound licensing included');
 repText(document.body, 'HWID lock protection', 'Device-bound licensing');
 repText(document.body, 'Instant HWID reset', 'Instant device reset');
 repText(document.body, 'HWID Lock', 'Device Binding');
 repText(document.body, 'Crack Detection', 'Tamper Logging');
 repText(document.body, 'HWID LOCKED', 'DEVICE BOUND');
 repText(document.body, 'HWID-locked', 'device-bound');
 repText(document.body, 'crack detection', 'tamper telemetry');
 repText(document.body, 'Il2Cpp dumper + AOB scanner + memory tools for Free Fire — protected by PAIN AUTH, HWID locked, auto-updating.', 'IL2CPP dumper, AOB scanner and memory tooling for Free Fire — delivered and licensed through PAIN AUTH.');
 repText(document.body, 'HWID lock improvements · crack detection · cloud auth · faster il2cpp dump engine', 'Faster IL2CPP dump engine · refined device binding · tamper telemetry · cloud licensing');
 repText(document.body, 'Windows Defender and other AVs may flag game tools as false positives. Add exclusions to prevent blocks, deletions, or slowdowns.', 'Memory-scanning tools often trigger false-positive heuristics. Add the tool directory to your antivirus exclusions for uninterrupted operation.');
 repText(document.body, 'Tool crash on open? 90% of the time the issue is old .NET runtime — install from the link above.', 'Tool fails to launch? In most cases the cause is an outdated .NET runtime — install it from the link above.');
 repText(document.body, 'How do I reset my HWID?', 'How do I reset my device binding?');
 repText(document.body, 'Changed your device or PC? Just open a ticket in our Discord — staff can reset your HWID from the admin panel in minutes. Keep your key ready.', 'Changed your device or PC? Open a ticket in our Discord — staff can reset device binding from the admin panel in minutes. Keep your key ready.');
 repText(document.body, 'Some antivirus software may flag game tools — totally normal for memory tools. Just add the NEW_DUMPER_PRO folder to your antivirus exclusions. The tool is safe and HWID-locked.', 'Signed & Verified: memory-scanning tools often trigger false-positive heuristics. Add the NEW_DUMPER_PRO folder to your antivirus exclusions and restore the file if it was quarantined.');
 repText(document.body, 'One key = one HWID-locked PC. Moving to a new PC needs a quick HWID reset (see above). Every crack attempt is logged live.', 'One key = one machine. Moving to a new PC needs a quick device reset (see above). Every tamper attempt is logged live.');
 var dlw = q('#dlwarn');
 if(dlw) dlw.innerHTML = '<svg style="width:15px;height:15px;vertical-align:-2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4m0 4h.01M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/></svg> <b>Signed &amp; Verified:</b> Memory-scanning tools often trigger false-positive heuristics. Add the directory to your AV exclusions for uninterrupted operation.';
 var awstat = q('.appwin .awstat');
 if(awstat) awstat.innerHTML = '<span class="awdot"></span>LICENSE: VERIFIED · ONLINE';

 /* 8. Unified "Releases & Free Dumps" section (keeps all IDs) */
 var dlSec = q('#download'), ffSec = q('#freefiles');
 if(dlSec && ffSec && !q('#rd31releases')){
  var dlNodes = [], n1 = dlSec;
  while(n1 && n1.id !== 'changelog'){ dlNodes.push(n1); n1 = n1.nextElementSibling; }
  var ffNodes = [], n2 = ffSec;
  ffNodes.push(n2); n2 = n2.nextElementSibling;
  if(n2 && n2.classList.contains('freebox')){ ffNodes.push(n2); n2 = n2.nextElementSibling; }
  if(n2 && n2.id === 'morefiles') ffNodes.push(n2);
  var rel = mk('section', 'rd31-releases');
  rel.id = 'rd31releases';
  rel.innerHTML =
   '<div class="rd31-rhead"><span class="rd31-eyebrow">DOWNLOADS</span><h2>Releases &amp; Free Dumps</h2>' +
   '<p>Official NEW DUMPER PRO builds and open Free Fire dump packages — verified, versioned and ready to download.</p></div>' +
   '<div class="rd31-rgrid"><div class="rd31-rcol" data-col="release"></div><div class="rd31-rcol" data-col="dumps"></div></div>';
  dlSec.parentNode.insertBefore(rel, dlSec);
  var col1 = q('[data-col="release"]', rel), col2 = q('[data-col="dumps"]', rel);
  dlNodes.forEach(function(x){ col1.appendChild(x); });
  ffNodes.forEach(function(x){ col2.appendChild(x); });
  if(dlSec) dlSec.textContent = 'NEW DUMPER PRO';
  if(ffSec) ffSec.textContent = 'FREE FIRE OB55 DUMP';
 }

 /* 9. Requirements + Changelog -> collapsible accordions */
 function makeAcc(box, title, sub, iconBody, open){
  if(!box || box.getAttribute('data-rd31acc')) return;
  box.setAttribute('data-rd31acc', '1');
  var det = mk('details', 'rd31-acc');
  if(open) det.open = true;
  var sum = mk('summary', 'rd31-accsum');
  sum.innerHTML =
   '<span class="rd31-acico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + iconBody + '</svg></span>' +
   '<span class="rd31-actxt"><b>' + title + '</b><small>' + sub + '</small></span>' +
   '<span class="rd31-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';
  qa('.fbadge,h3', box).forEach(function(x){ if(x.parentNode === box) x.parentNode.removeChild(x); });
  var body = mk('div', 'rd31-accbody');
  while(box.firstChild) body.appendChild(box.firstChild);
  det.appendChild(sum);
  det.appendChild(body);
  box.appendChild(det);
  box.classList.add('rd31-accbox');
 }
 var reqSec = q('#requirements');
 if(reqSec && reqSec.nextElementSibling) makeAcc(reqSec.nextElementSibling, 'System Requirements', 'Windows 10/11 · 4 GB RAM · .NET 6+ · 500 MB disk', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20M8 20l1-4h6l1 4"/>', false);
 var chSec = q('#changelog');
 if(chSec && chSec.nextElementSibling) makeAcc(chSec.nextElementSibling, 'Changelog', 'Version history and release notes', '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>', false);

 /* FAQ: one open at a time */
 var faqW = q('.faqw');
 if(faqW){
  qa('details', faqW).forEach(function(d){
   d.addEventListener('toggle', function(){
    if(!d.open) return;
    qa('details[open]', faqW).forEach(function(o){ if(o !== d) o.open = false; });
   });
  });
 }

 /* 10. Community dashboard: Leaderboard + Key Checker + Shoutbox order */
 var hub = q('.rd-hub');
 if(hub){
  var lb = q('#lbcard', hub), ks = q('#keystatuscard', hub), cm = q('#cmcard', hub);
  if(lb && ks && cm){
   hub.appendChild(lb);
   hub.appendChild(ks);
   hub.appendChild(cm);
   if(cm) cm.classList.add('rd-span2');
  }
  var wide = q('.rd-hub-wide', hub);
  if(wide) hub.appendChild(wide);
 }

 /* 11. Replace raw emojis with uniform inline SVG icons */
 deEmoji(document.body);
 var mainEl = q('main') || document.body;
 var moTimer = null;
 if(window.MutationObserver){
  var mo = new MutationObserver(function(){
   if(moTimer) return;
   moTimer = setTimeout(function(){ moTimer = null; deEmoji(mainEl); }, 140);
  });
  mo.observe(mainEl, { childList: true, subtree: true });
 }
})();

</script></body></html>
`;
