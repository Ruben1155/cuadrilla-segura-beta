// Compila beta y oficial en carpetas temporales y revisa lo que sale.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { construir, DESTINOS } from '../scripts/construir.mjs';

for (const destino of Object.keys(DESTINOS)) {
  test(`compila ${destino}`, async () => {
    const salida = fs.mkdtempSync(path.join(os.tmpdir(), `cs-${destino}-`));
    try {
      await construir({ destino, salida });
      const html = fs.readFileSync(path.join(salida, 'index.html'), 'utf8');
      assert.match(html, /<script>/);
      assert.ok(!html.includes('<!-- JUEGO -->'), 'el marcador de la plantilla quedó sin reemplazar');
      assert.ok(!html.includes('__URL_PUBLICA__'), 'quedó una constante sin definir');
      assert.ok(html.includes(DESTINOS[destino].url), 'falta la URL pública del destino');
      for (const f of ['sw.js', 'manifest.webmanifest', 'icono-192.png', '.nojekyll', 'mundo/index.html'])
        assert.ok(fs.existsSync(path.join(salida, f)), `falta ${f}`);
      const mundo = fs.readFileSync(path.join(salida, 'mundo/index.html'), 'utf8');
      const js = mundo.match(/juego-[A-Z0-9]+\.js/)?.[0];
      assert.ok(js && fs.existsSync(path.join(salida, 'mundo', js)), 'el mundo no enlaza su módulo');
    } finally {
      fs.rmSync(salida, { recursive: true, force: true });
    }
  });
}

test('se niega a usar la raíz del proyecto como salida', async () => {
  await assert.rejects(construir({ salida: path.resolve('.') }), /no permitida/);
});
