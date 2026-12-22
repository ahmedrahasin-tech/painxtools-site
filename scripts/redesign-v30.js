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
