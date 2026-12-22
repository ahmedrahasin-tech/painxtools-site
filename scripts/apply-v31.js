// Inject the v31 obsidian-premium redesign CSS/JS into HOME_HTML.js and sync worker.js.
// Safe to re-run: existing v31 blocks are replaced, everything else (including v30) is untouched.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(__dirname, 'redesign-v31.css'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, 'redesign-v31.js'), 'utf8');

const CSS_OPEN = '/* v31-redesign-start */';
const CSS_CLOSE = '/* v31-redesign-end */';
const JS_OPEN = '<script id="rd31js">';
const JS_CLOSE = '</scr' + 'ipt>';

let home = fs.readFileSync(path.join(root, 'HOME_HTML.js'), 'utf8');

function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Strip old v31 blocks
home = home.replace(new RegExp('\\n?' + escRe(CSS_OPEN) + '[\\s\\S]*?' + escRe(CSS_CLOSE), 'g'), '');
home = home.replace(new RegExp(JS_OPEN + '[\\s\\S]*?' + JS_CLOSE, 'g'), '');

// Insert CSS after v30 block (before first closing </style>, which is after all inline styles)
const styleEnd = home.indexOf('</style>');
if (styleEnd === -1) throw new Error('no </style> in HOME_HTML.js');
home = home.slice(0, styleEnd) + '\n' + CSS_OPEN + '\n' + css + '\n' + CSS_CLOSE + '\n' + home.slice(styleEnd);

// Insert JS before </body></html> (after the v30 script)
const bodyEnd = home.lastIndexOf('</body></html>');
if (bodyEnd === -1) throw new Error('no </body></html> in HOME_HTML.js');
home = home.slice(0, bodyEnd) + JS_OPEN + '\n' + js + '\n' + JS_CLOSE + home.slice(bodyEnd);

fs.writeFileSync(path.join(root, 'HOME_HTML.js'), home);

// Sync into worker.js
const workerPath = path.join(root, 'worker.js');
let worker = fs.readFileSync(workerPath, 'utf8');
const startMark = 'const HOME_HTML = `';
const s = worker.indexOf(startMark);
if (s === -1) throw new Error('HOME_HTML not found in worker.js');
const bodyEndW = worker.indexOf('</body></html>', s);
if (bodyEndW === -1) throw new Error('HOME_HTML end not found in worker.js');
const closeMark = worker.indexOf('`;', bodyEndW);
if (closeMark === -1) throw new Error('HOME_HTML closing backtick not found in worker.js');
const tpl = home.slice(home.indexOf('`') + 1, home.lastIndexOf('`'));
worker = worker.slice(0, s + startMark.length) + tpl + worker.slice(closeMark);
fs.writeFileSync(workerPath, worker);

console.log('v31 applied: HOME_HTML.js =', home.length, 'bytes; worker.js =', worker.length, 'bytes');
