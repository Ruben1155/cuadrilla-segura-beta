// Cálculos del marcador nacional (sin navegador).
import test from 'node:test';
import assert from 'node:assert/strict';
import { claveFiltro, formatearPuntos, nombreFiltro, resumenPosicion, textoPosicion } from '../src/marcador.js';
import { JORNADAS } from '../src/datos/jornadas.js';

const fila = (puesto, puntos, es_yo = false) => ({ puesto, puntos, es_yo, nombre: `P${puesto}`, region: 'Heredia' });

test('posición: puntos que faltan para el de arriba', () => {
  const r = resumenPosicion([fila(1, 900), fila(2, 850), fila(3, 700, true)]);
  assert.equal(r.yo.puesto, 3);
  assert.equal(r.faltan, 150);
  assert.match(textoPosicion(r), /Te faltan <b>150<\/b> pts para el puesto 2/);
});

test('posición: primero, empate y ausente', () => {
  assert.match(textoPosicion(resumenPosicion([fila(1, 900, true), fila(2, 800)])), /primero/);
  assert.match(textoPosicion(resumenPosicion([fila(1, 900), fila(2, 900, true)])), /Empatas en puntos con el puesto 1/);
  assert.equal(resumenPosicion([fila(1, 900)]), null);
  assert.match(textoPosicion(null), /Todavía no apareces/);
});

test('formato de puntos sin decimales', () => {
  assert.equal(formatearPuntos(9800.4).replace(/\s/g, ' '), '9 800');
  assert.equal(formatearPuntos(null), '0');
});

test('nombres y claves de filtro', () => {
  const j = JORNADAS[0];
  assert.equal(nombreFiltro({ tipo: 'global' }), 'Global');
  assert.equal(nombreFiltro({ tipo: 'global', region: 'Cartago' }), 'Global · Cartago');
  assert.ok(nombreFiltro({ tipo: 'jornada', valor: j.clave }).startsWith(`J${j.id} · `));
  assert.notEqual(
    claveFiltro({ tipo: 'tema', valor: 'sst' }),
    claveFiltro({ tipo: 'tema', valor: 'sst', region: 'Limón' }),
  );
});
