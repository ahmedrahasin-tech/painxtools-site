<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>THEMES - PAIN EXTERNAL PREMIUM PANEL</title><meta name="description" content="12 premium theme presets for PAIN EXTERNAL PREMIUM PANEL - click to apply instantly, saved in your browser.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" type="image/png" href="/app-icon.png">
<meta name="theme-color" content="#0b0d12">
<style>
:root{--bg:#0b0d12;--fg:#e6edf7;--muted:#8b95a7;--card:#141922;--border:#222b38;--accent:#4f8cff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;transition:background .25s,color .25s}
header{padding:26px 20px 10px;max-width:1100px;margin:0 auto}
h1{font-size:22px;letter-spacing:2px;margin:0 0 6px}
p.sub{color:var(--muted);font-size:12.5px;margin:0 0 16px;line-height:1.6}
.bar{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 18px}
button{background:var(--card);color:var(--fg);border:1px solid var(--border);border-radius:10px;padding:8px 14px;font-size:11.5px;cursor:pointer;letter-spacing:.5px}
button:hover{border-color:var(--accent)}
a.back{color:var(--accent);text-decoration:none;font-size:12px;padding:9px 2px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;max-width:1100px;margin:0 auto;padding:0 20px 20px}
.card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px;cursor:pointer;transition:transform .15s,border-color .15s}
.card:hover{transform:translateY(-2px);border-color:var(--accent)}
.on{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.sw{display:flex;gap:6px;margin-bottom:10px}
.sw i{width:22px;height:22px;border-radius:6px;display:block;border:1px solid rgba(255,255,255,.14)}
.nm{font-size:11.5px;font-weight:700;letter-spacing:1.4px}
.ds{font-size:10.5px;color:var(--muted);margin-top:4px}
pre{max-width:1100px;margin:0 auto 40px;font-size:11px;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px;overflow:auto;color:var(--muted);white-space:pre-wrap}
</style></head><body>
<header>
<h1>&#127912; THEME PRESETS</h1>
<p class="sub">12 ready-made palettes. Click a card to preview instantly - saved in this browser.</p>
<div class="bar"><button id="reset">&#8634; RESET DEFAULT</button><a class="back" href="/">&#8592; BACK TO TOOLS</a> <a class="back" href="/docs">API DOCS</a></div>
</header>
<div class="grid" id="grid"></div>
<pre id="css">default palette active</pre>
<script>
var P=[
{n:"ORIGINAL",d:"the default dark",bg:"#0b0d12",fg:"#e6edf7",card:"#141922",border:"#222b38",accent:"#4f8cff"},
{n:"MIDNIGHT",d:"deep navy calm",bg:"#070b18",fg:"#dbe6ff",card:"#101a30",border:"#1e2d4d",accent:"#5b8cff"},
{n:"OCEAN",d:"teal blue water",bg:"#05171b",fg:"#d8f6f8",card:"#0b2630",border:"#15424f",accent:"#2fd3d3"},
{n:"FOREST",d:"moss and pine",bg:"#0b1410",fg:"#e2f3e6",card:"#12211a",border:"#1e382b",accent:"#41c97a"},
{n:"SUNSET",d:"orange violet",bg:"#170b12",fg:"#ffe8dd",card:"#24121c",border:"#3b1f2d",accent:"#ff7a4d"},
{n:"MONO",d:"pure grayscale",bg:"#0d0d0d",fg:"#efefef",card:"#171717",border:"#2a2a2a",accent:"#d4d4d4"},
{n:"CYBER",d:"neon magenta",bg:"#0a0514",fg:"#f6e6ff",card:"#160b28",border:"#33175c",accent:"#ff36c8"},
{n:"SAKURA",d:"soft pink light",bg:"#fff5f8",fg:"#2b1420",card:"#ffffff",border:"#f3d3df",accent:"#e5548a"},
{n:"COFFEE",d:"warm brown",bg:"#14100c",fg:"#f4e8da",card:"#20180f",border:"#372a1c",accent:"#c98f4e"},
{n:"MATRIX",d:"green terminal",bg:"#030a04",fg:"#b6ffca",card:"#08170b",border:"#124a22",accent:"#22e05a"},
{n:"ROYAL",d:"purple gold",bg:"#0f0a1e",fg:"#eee6ff",card:"#191033",border:"#2f2157",accent:"#a97cff"},
{n:"PAPER",d:"clean light mode",bg:"#f7f7f5",fg:"#14161a",card:"#ffffff",border:"#e3e3de",accent:"#2b6cff"}
];
var K="pain_theme_v2";
function apply(t){
var r=document.documentElement.style;
r.setProperty("--bg",t.bg);r.setProperty("--fg",t.fg);r.setProperty("--card",t.card);r.setProperty("--border",t.border);r.setProperty("--accent",t.accent);
document.getElementById("css").textContent="--bg:"+t.bg+"; --fg:"+t.fg+"; --card:"+t.card+"; --border:"+t.border+"; --accent:"+t.accent+";";
try{localStorage.setItem(K,JSON.stringify(t));}catch(e){}
mark(t.n);
}
function mark(name){
var c=document.querySelectorAll(".card");
for(var i=0;i<c.length;i++){if(c[i].getAttribute("data-n")===name){c[i].className="card on";}else{c[i].className="card";}}
}
var grid=document.getElementById("grid");
for(var i=0;i<P.length;i++){
(function(t){
var d=document.createElement("div");
d.className="card";d.setAttribute("data-n",t.n);
var sw="<div class='sw'><i style='background:"+t.bg+"'></i><i style='background:"+t.card+"'></i><i style='background:"+t.accent+"'></i><i style='background:"+t.fg+"'></i></div>";
d.innerHTML=sw+"<div class='nm'>"+t.n+"</div><div class='ds'>"+t.d+"</div>";
d.onclick=function(){apply(t);};
grid.appendChild(d);
})(P[i]);
}
var saved=null;
try{saved=JSON.parse(localStorage.getItem(K)||"null");}catch(e){saved=null;}
if(saved&&saved.bg){apply(saved);}else{mark("ORIGINAL");}
document.getElementById("reset").onclick=function(){
try{localStorage.removeItem(K);}catch(e){}
document.documentElement.style.cssText="";
mark("ORIGINAL");
document.getElementById("css").textContent="default palette restored";
};
</script></body></html>