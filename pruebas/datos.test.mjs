// Revisa los datos del juego sin navegador: jornadas, temas y preguntas.
// En el navegador, main.js llama a validarJornadas() con los niveles 3D ya registrados; aquí no se cargan
// los niveles, así que se ignoran solo los avisos de "sin función registrada".
import test from 'node:test';
import assert from 'node:assert/strict';
import { JORNADAS } from '../src/datos/jornadas.js';
import { PREGUNTAS } from '../src/datos/preguntas.js';
import { TEMAS } from '../src/datos/normativa.js';
import { validarJornadas } from '../src/jornadas/registro.js';

const deRegistro = e => /no tiene función registrada|no está registrado/.test(e);

test('las jornadas pasan la validación de datos', () => {
  const errores = validarJornadas(JORNADAS).filter(e => !deRegistro(e));
  assert.deepEqual(errores, []);
});

test('ids y claves de jornada son únicos', () => {
  assert.ok(JORNADAS.length > 0);
  assert.equal(new Set(JORNADAS.map(j => j.id)).size, JORNADAS.length);
  assert.equal(new Set(JORNADAS.map(j => j.clave)).size, JORNADAS.length);
});

test('cada jornada evalúa temas que existen', () => {
  for (const j of JORNADAS) for (const t of j.temas) assert.ok(TEMAS[t], `J${j.id}: tema ${t}`);
});

test('las preguntas tienen enunciado, opciones y referencia', () => {
  const lista = Object.values(PREGUNTAS).flat();
  assert.ok(lista.length > 0);
  for (const p of lista) {
    assert.ok(p.p, `pregunta sin enunciado: ${JSON.stringify(p).slice(0, 80)}`);
    assert.ok(Array.isArray(p.o) && p.o.length >= 2, `pocas opciones: ${p.p}`);
    assert.equal(new Set(p.o).size, p.o.length, `opciones repetidas: ${p.p}`);
    assert.ok(p.ref, `sin referencia normativa: ${p.p}`);
  }
});
