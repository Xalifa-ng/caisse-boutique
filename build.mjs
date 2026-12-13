// Construit l'application dans docs/ (publiée par GitHub Pages) :
//   docs/index.html  : application installable (PWA, hors ligne)
//   docs/caisse.html : même application en un seul fichier, à ouvrir directement sur PC/Mac
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const ici = path.dirname(fileURLToPath(import.meta.url));
const dest = process.argv[2] || path.join(ici, 'docs');
const lib = fs.readFileSync(path.join(ici, 'lib-xlsx.mini.min.js'), 'utf8');
const out = fs.readFileSync(path.join(ici, 'src/app.html'), 'utf8').replace('/*__XLSX__*/', () => lib);
fs.mkdirSync(dest, {recursive:true});
fs.writeFileSync(path.join(dest, 'index.html'), out);
fs.writeFileSync(path.join(dest, 'caisse.html'), out);
const version = Date.now().toString(36);
fs.writeFileSync(path.join(dest, 'sw.js'), fs.readFileSync(path.join(ici, 'web/sw.js'), 'utf8').replace('__VERSION__', version));
for(const f of ['manifest.webmanifest', 'icone-192.png', 'icone-512.png']) fs.copyFileSync(path.join(ici, 'web', f), path.join(dest, f));
fs.writeFileSync(path.join(dest, '.nojekyll'), '');
console.log('ok', dest, 'version', version);
