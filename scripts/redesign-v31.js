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
