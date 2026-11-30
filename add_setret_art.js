// Copies the Setret art into images/ and registers it in images/index.json.
// Usage:  node add_setret_art.js "C:\Users\Martil\Desktop\GAME STP\art\public\assets"
const fs = require('fs');
const path = require('path');
const SRC = path.resolve(process.argv[2] || 'C:\\Users\\Martil\\Desktop\\GAME STP\\art\\public\\assets');
const DST = path.join(__dirname, 'images');
if (!fs.existsSync(path.join(SRC, 'setret'))) {
  console.error('Folder not found: ' + path.join(SRC, 'setret') + '\nPass the path of art\\public\\assets as the first argument.');
  process.exit(1);
}
function copyFile(rel) {
  const from = path.join(SRC, rel), to = path.join(DST, rel);
  if (!fs.existsSync(from)) { console.warn('  missing: ' + rel); return false; }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return true;
}
// 1) the whole setret folder
fs.cpSync(path.join(SRC, 'setret'), path.join(DST, 'setret'), { recursive: true });
console.log('Copied setret/');
// 2) index.json entries (characters used by the stage, the stage card background)
const srcIdx = JSON.parse(fs.readFileSync(path.join(SRC, 'index.json'), 'utf8'));
const dstFile = path.join(DST, 'index.json');
const dstIdx = JSON.parse(fs.readFileSync(dstFile, 'utf8'));
function files(o, out = []) {
  if (typeof o === 'string') { if (/\.(webp|png|json|jpe?g)$/i.test(o)) out.push(o); }
  else if (Array.isArray(o)) o.forEach((v) => files(v, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => files(v, out));
  return out;
}
for (const id of ['ranger', 'convoy_rifle', 'convoy_chief']) {
  const e = srcIdx.characters && srcIdx.characters[id];
  if (!e) { console.warn('  character not in source index.json: ' + id); continue; }
  files(e).forEach(copyFile);
  if (!dstIdx.characters[id]) dstIdx.characters[id] = e;
  console.log('Character ' + id + ' ready');
}
const bg = srcIdx.backgrounds && srcIdx.backgrounds.setret;
if (bg) {
  files(bg).forEach(copyFile);
  if (!dstIdx.backgrounds.setret) dstIdx.backgrounds.setret = bg;
  console.log('Background setret ready');
}
fs.writeFileSync(dstFile, JSON.stringify(dstIdx));
console.log('Done. Run start.bat and pick the second stage (Setret).');
