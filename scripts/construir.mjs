// Compila el juego con esbuild.
//   node scripts/construir.mjs                 -> dist/ (beta)
//   node scripts/construir.mjs --oficial       -> dist/ (sitio oficial)
//   node scripts/construir.mjs --salida DIR    -> otra carpeta
// El juego principal queda incrustado en un único index.html (funciona sin señal una vez guardado por el
// service worker). El mundo abierto (/mundo/) es un módulo ES con sus recursos (modelo, terreno, fuentes) aparte.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const DESTINOS = {
  beta: { url: 'https://ruben1155.github.io/cuadrilla-segura-beta/', prefijo: 'cuadrilla-segura-beta:' },
  oficial: { url: 'https://ruben1155.github.io/cuadrilla-segura/', prefijo: 'cuadrilla-segura:' },
};

export function opcionesEsbuild({ destino = 'beta', dev = false } = {}) {
  const d = DESTINOS[destino];
  const define = { __URL_PUBLICA__: JSON.stringify(d.url), __PREFIJO__: JSON.stringify(d.prefijo) };
  const comun = {
    bundle: true,
    minify: !dev,
    sourcemap: dev ? 'linked' : false,
    define,
    logLevel: 'warning',
    legalComments: 'none',
  };
  return {
    principal: {
      ...comun,
      entryPoints: [path.join(RAIZ, 'src/main.js')],
      format: 'iife',
      target: 'es2020',
      loader: { '.css': 'text', '.woff2': 'dataurl', '.png': 'dataurl' },
    },
    mundo: {
      ...comun,
      entryPoints: [path.join(RAIZ, 'src/mundo/main.js')],
      format: 'esm',
      target: 'es2022',
      entryNames: 'juego-[hash]',
      assetNames: 'datos-[hash]',
      loader: { '.css': 'text', '.woff2': 'file', '.png': 'file', '.glb': 'file', '.bin': 'file' },
    },
  };
}

const plantilla = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

/** Inserta el JS del juego principal en la plantilla: incrustado (publicación) o como archivo (desarrollo). */
export function htmlPrincipal({ js = null, archivo = null, recarga = false }) {
  const recargaJs = recarga
    ? `<script>new EventSource('/esbuild').addEventListener('change', () => location.reload())</script>\n`
    : '';
  const juego =
    js != null ? `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>` : `<script src="${archivo}"></script>`;
  return plantilla('src/plantilla.html').replace('<!-- JUEGO -->', () => recargaJs + juego);
}

export function htmlMundo(archivo, { recarga = false } = {}) {
  const recargaJs = recarga
    ? `<script>new EventSource('/esbuild').addEventListener('change', () => location.reload())</script>\n`
    : '';
  return plantilla('src/mundo/plantilla.html').replace(
    '<!-- JUEGO -->',
    () => `${recargaJs}<script type="module" src="${archivo}"></script>`,
  );
}

export function copiarPublico(salida) {
  for (const f of fs.readdirSync(path.join(RAIZ, 'publico')))
    fs.copyFileSync(path.join(RAIZ, 'publico', f), path.join(salida, f));
}

export async function construir({ destino = 'beta', salida = path.join(RAIZ, 'dist') } = {}) {
  const op = opcionesEsbuild({ destino });
  // La salida se borra entera antes de compilar: nunca la raíz del proyecto, una carpeta que la contenga o un repo git.
  const rel = path.relative(salida, RAIZ);
  if (!rel || !rel.startsWith('..') || fs.existsSync(path.join(salida, '.git'))) {
    throw new Error(`Carpeta de salida no permitida (se borraría el proyecto): ${salida}`);
  }
  fs.rmSync(salida, { recursive: true, force: true });
  fs.mkdirSync(path.join(salida, 'mundo'), { recursive: true });

  const p = await esbuild.build({ ...op.principal, write: false });
  fs.writeFileSync(path.join(salida, 'index.html'), htmlPrincipal({ js: p.outputFiles[0].text }));

  await esbuild.build({ ...op.mundo, outdir: path.join(salida, 'mundo') });
  const js = fs.readdirSync(path.join(salida, 'mundo')).find(f => /^juego-.*\.js$/.test(f));
  fs.writeFileSync(path.join(salida, 'mundo/index.html'), htmlMundo(js));

  copiarPublico(salida);
  fs.writeFileSync(path.join(salida, '.nojekyll'), '');
  const kb = f => (fs.statSync(path.join(salida, f)).size / 1024).toFixed(0) + ' KB';
  console.log(
    `✔ ${destino} → ${path.relative(RAIZ, salida) || '.'}  (index.html ${kb('index.html')}, mundo/${js} ${kb('mundo/' + js)})`,
  );
  return salida;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--salida');
  await construir({
    destino: args.includes('--oficial') ? 'oficial' : 'beta',
    salida: i >= 0 ? path.resolve(args[i + 1]) : undefined,
  });
}
