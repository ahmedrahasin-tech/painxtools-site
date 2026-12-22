// Inject the v30 redesign CSS/JS into HOME_HTML.js and sync the HOME_HTML copy in worker.js.
// Safe to re-run: existing v30 blocks are replaced, everything else is left untouched.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(__dirname, 'redesign-v30.css'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, 'redesign-v30.js'), 'utf8');

const CSS_OPEN = '/* v30-redesign-start */';
const CSS_CLOSE = '/* v30-redesign-end */';
const JS_OPEN = '<script id="rd30js">';
const JS_CLOSE = '</scr' + 'ipt>';

let home = fs.readFileSync(path.join(root, 'HOME_HTML.js'), 'utf8');

// Strip old blocks
home = home.replace(new RegExp('\\n?' + CSS_OPEN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?' + CSS_CLOSE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '');
home = home.replace(new RegExp(JS_OPEN + '[\\s\\S]*?' + JS_CLOSE, 'g'), '');

// Insert CSS before the first closing </style>
const styleEnd = home.indexOf('</style>');
if (styleEnd === -1) throw new Error('no </style> in HOME_HTML.js');
home = home.slice(0, styleEnd) + '\n' + CSS_OPEN + '\n' + css + '\n' + CSS_CLOSE + '\n' + home.slice(styleEnd);

// Insert JS before </body></html>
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
// Template source from HOME_HTML.js (between first backtick and last backtick)
const tpl = home.slice(home.indexOf('`') + 1, home.lastIndexOf('`'));
worker = worker.slice(0, s + startMark.length) + tpl + worker.slice(closeMark);
fs.writeFileSync(workerPath, worker);

console.log('v30 applied: HOME_HTML.js =', home.length, 'bytes; worker.js =', worker.length, 'bytes');
