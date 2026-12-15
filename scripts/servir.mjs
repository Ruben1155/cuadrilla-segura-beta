// Servidor de desarrollo: recompila al guardar y recarga el navegador.
//   npm run dev   -> http://localhost:8000/   y   http://localhost:8000/mundo/
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { opcionesEsbuild, htmlPrincipal, htmlMundo, copiarPublico } from './construir.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEV = path.join(RAIZ, '.dev');
const puerto = Number(process.env.PUERTO ?? 8000);
fs.rmSync(DEV, { recursive: true, force: true });
fs.mkdirSync(path.join(DEV, 'mundo'), { recursive: true });
copiarPublico(DEV);
fs.writeFileSync(path.join(DEV, 'index.html'), htmlPrincipal({ archivo: 'juego.js', recarga: true }));
fs.writeFileSync(path.join(DEV, 'mundo/index.html'), htmlMundo('juego.js', { recarga: true }));

const op = opcionesEsbuild({ dev: true });
const principal = await esbuild.context({ ...op.principal, outfile: path.join(DEV, 'juego.js') });
const mundo = await esbuild.context({
  ...op.mundo,
  entryNames: 'juego',
  assetNames: 'datos-[hash]',
  outdir: path.join(DEV, 'mundo'),
});
await Promise.all([principal.watch(), mundo.watch()]);
const { port } = await principal.serve({ servedir: DEV, port: puerto });
console.log(`Cuadrilla Segura en desarrollo: http://localhost:${port}/  ·  mundo: http://localhost:${port}/mundo/`);
