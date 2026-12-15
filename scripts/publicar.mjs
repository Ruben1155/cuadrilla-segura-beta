// Compila y publica en el repositorio de GitHub Pages.
//   npm run publicar                                      -> beta: este mismo repositorio (raíz)
//   npm run publicar -- --oficial --destino ../cuadrilla-segura   -> sitio oficial (otro clon local)
//   Añade --push para subir el commit. Sin --push solo deja el commit hecho.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { construir } from './construir.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const oficial = args.includes('--oficial');
const i = args.indexOf('--destino');
const destino = i >= 0 ? path.resolve(args[i + 1]) : oficial ? null : RAIZ;
if (!destino) throw new Error('Con --oficial indica --destino <carpeta del repo cuadrilla-segura>');

const dist = await construir({ destino: oficial ? 'oficial' : 'beta', salida: path.join(RAIZ, 'dist') });

// Reemplaza solo lo que genera la compilación; el resto del repo de destino (afiches, QR, README) se respeta.
fs.rmSync(path.join(destino, 'mundo'), { recursive: true, force: true });
fs.cpSync(dist, destino, { recursive: true });

const git = (...a) => execFileSync('git', ['-C', destino, ...a], { stdio: 'inherit' });
const fecha = new Date().toISOString().slice(0, 16).replace('T', ' ');
git(
  'add',
  'index.html',
  'mundo',
  'sw.js',
  'manifest.webmanifest',
  '.nojekyll',
  'icono-180.png',
  'icono-192.png',
  'icono-512.png',
);
git('commit', '-m', `Publicar Cuadrilla Segura${oficial ? '' : ' (prueba)'} (${fecha})`);
if (args.includes('--push')) git('push');
console.log('✔ Publicado. Recuerda que GitHub Pages tarda 1–2 minutos en actualizarse.');
