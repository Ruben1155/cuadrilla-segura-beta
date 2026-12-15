// Marcador nacional (botón 🏆 del menú): ranking por puntaje con podio, tu posición y cuánto te falta para subir.
// Los datos vienen de la RPC `marcador` de Supabase (ver docs/SUPABASE.md). El último resultado de cada filtro
// queda guardado en el teléfono para mostrarlo sin señal.
import { escaparHtml } from './util/html.js';
import { PREFIJO, PROVINCIAS } from './config.js';
import { TEMAS } from './datos/normativa.js';
import { JORNADAS } from './datos/jornadas.js';
import { rpc } from './servidor/supabase.js';

const CLAVE_CACHE = PREFIJO + 'marcador';
const MAX_CACHE = 8;
const MEDALLAS = ['🥇', '🥈', '🥉'];
const NOTAS = {
  global: 'Suma de tu mejor puntaje en cada jornada.',
  tema: 'Suma de tu mejor puntaje del tema en cada jornada que lo evalúa.',
  jornada: 'Mejor puntaje en esta jornada.',
};

const numero = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 });
export const formatearPuntos = p => numero.format(Math.round(Number(p) || 0));
const plural = (n, palabra) => `${n} ${palabra}${n == 1 ? '' : 's'}`;

/** Clave estable de un filtro, para la caché y para descartar respuestas viejas. */
export const claveFiltro = ({ tipo, valor = null, region = null }) => [tipo, valor ?? '', region ?? ''].join('|');

/** Nombre corto de lo que se está viendo: «SST», «J3 · Desamparados», «Cartago»… */
export function nombreFiltro({ tipo, valor = null, region = null }) {
  let base = 'Global';
  if (tipo === 'tema') base = TEMAS[valor]?.corto ?? valor;
  if (tipo === 'jornada') {
    const j = JORNADAS.find(x => x.clave === valor);
    base = j ? `J${j.id} · ${j.lugar.split(',')[0]}` : valor;
  }
  return region ? `${base} · ${region}` : base;
}

/**
 * Dónde estás tú en la lista y qué te falta para subir un puesto.
 * Devuelve null si no apareces. `faltan` son los puntos para alcanzar al de arriba (0 = empate en puntos).
 */
export function resumenPosicion(filas) {
  const i = filas.findIndex(f => f.es_yo);
  if (i < 0) return null;
  const yo = filas[i];
  const arriba = i > 0 ? filas[i - 1] : null;
  return {
    yo,
    total: filas.length,
    arriba,
    faltan: arriba ? Math.max(0, Math.round(arriba.puntos) - Math.round(yo.puntos)) : 0,
  };
}

export function textoPosicion(r) {
  if (!r) return 'Todavía no apareces en este ranking. Solo cuentan los resultados validados en dificultad Técnico.';
  const { yo, arriba, faltan } = r;
  const cab = `Tu puesto: <b>${yo.puesto}</b> · ${formatearPuntos(yo.puntos)} pts`;
  if (!arriba) return `${cab} · <b>¡Vas de primero!</b>`;
  if (faltan === 0) return `${cab} · Empatas en puntos con el puesto ${arriba.puesto}: deciden las faltas y el tiempo.`;
  return `${cab} · Te faltan <b>${formatearPuntos(faltan)}</b> pts para el puesto ${arriba.puesto}.`;
}

function leerCache() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CACHE)) ?? {};
  } catch {
    return {};
  }
}
function guardarCache(clave, filas) {
  try {
    const c = leerCache();
    delete c[clave];
    c[clave] = { filas, fecha: Date.now() };
    const claves = Object.keys(c);
    for (const k of claves.slice(0, Math.max(0, claves.length - MAX_CACHE))) delete c[k];
    localStorage.setItem(CLAVE_CACHE, JSON.stringify(c));
  } catch {}
}

const detalle = f => `${plural(f.jornadas, 'jornada')} · ${plural(f.faltas, 'falta')}`;

function htmlPodio(filas, filtro) {
  const top = filas.slice(0, 3);
  if (!top.length) return '';
  const titulo = filtro.tipo === 'global' && !filtro.region ? 'Mejor jugador' : `Mejor en ${nombreFiltro(filtro)}`;
  // orden visual de podio: 2.º, 1.º, 3.º
  const lugares = [1, 0, 2].filter(i => top[i]);
  return `<div class="mc-podio" role="list" aria-label="Podio">${lugares
    .map(i => {
      const f = top[i];
      return `<div class="mc-escalon e${i}${f.es_yo ? ' yo' : ''}" role="listitem">
        ${i === 0 ? `<span class="mc-titulo">${escaparHtml(titulo)}</span>` : ''}
        <b class="mc-medalla" aria-label="Puesto ${f.puesto}">${MEDALLAS[i]}</b>
        <span class="mc-nombre">${escaparHtml(f.nombre)}${f.es_yo ? ' (tú)' : ''}</span>
        <small>${escaparHtml(f.region)} · ${detalle(f)}</small>
        <strong class="mc-pts">${formatearPuntos(f.puntos)}</strong>
      </div>`;
    })
    .join('')}</div>`;
}

const htmlFila = f =>
  `<li class="validado${f.es_yo ? ' yo' : ''}"${f.es_yo ? ' id="mc-yo"' : ''}><b class="puesto">${f.puesto}</b><span class="nom">${escaparHtml(f.nombre)}${f.es_yo ? ' (tú)' : ''}<small>${escaparHtml(f.region)}</small></span><span class="jor">${detalle(f)}</span><span class="pts">${formatearPuntos(f.puntos)}</span></li>`;

/** Abre el marcador en un modal de la interfaz `ui`. */
export function abrirMarcador(ui) {
  const temas = Object.entries(TEMAS).filter(([, t]) => !t.proximamente);
  const { m, cerrar } = ui.modal(
    `<div class="mc-cab"><div><div class="kicker">Ranking nacional · dificultad Técnico</div><h2>🏆 Marcador</h2></div>
      <button class="btn claro mc-actualizar" id="mr" aria-label="Actualizar">⟳</button></div>
    <div class="mc-filtros">
      <div class="mc-chips marcador-pestanas"><button class="chip-dif sel" data-tipo="global" aria-pressed="true">Global</button>${temas
        .map(
          ([k, t]) =>
            `<button class="chip-dif" data-tipo="tema" data-valor="${k}" aria-pressed="false">${escaparHtml(t.corto)}</button>`,
        )
        .join('')}</div>
      <div class="mc-selects marcador-pestanas">
        <select id="mj" aria-label="Ranking de una jornada"><option value="">Por jornada…</option>${JORNADAS.map(
          j => `<option value="${j.clave}">J${j.id} · ${escaparHtml(j.lugar.split(',')[0])}</option>`,
        ).join('')}</select>
        <select id="mp" aria-label="Provincia"><option value="">Todo el país</option>${PROVINCIAS.map(
          p => `<option>${p}</option>`,
        ).join('')}</select>
      </div>
    </div>
    <div class="mc-cuerpo" id="mb" aria-live="polite"></div>
    <div class="mc-pie">
      <p class="mc-yo" id="my"></p>
      <div class="mc-acciones"><p class="marcador-nota" id="mn"></p><button class="btn amarillo" id="mc">Cerrar</button></div>
    </div>`,
    { ancho: 820 },
  );
  m.classList.add('modal-marcador');
  const $ = s => m.querySelector(s);
  const filtro = { tipo: 'global', valor: null, region: null };
  let pedido = 0;

  function pintar(filas, aviso = '') {
    const cuerpo = $('#mb');
    if (!filas.length) {
      cuerpo.innerHTML = `${aviso}<ol class="sala-lista"><li class="vacio">Todavía no hay resultados validados.</li></ol>`;
    } else {
      const resto = filas.slice(3);
      cuerpo.innerHTML = `${aviso}${htmlPodio(filas, filtro)}${
        resto.length ? `<ol class="sala-lista mc-lista" start="4">${resto.map(htmlFila).join('')}</ol>` : ''
      }`;
    }
    const pos = resumenPosicion(filas);
    const yo = $('#my');
    yo.innerHTML = filas.length ? textoPosicion(pos) : '';
    yo.classList.toggle('con-boton', !!pos && pos.yo.puesto > 3);
    if (pos && pos.yo.puesto > 3) {
      yo.insertAdjacentHTML('beforeend', ' <button class="btn claro mc-ver" type="button">Ver</button>');
      yo.querySelector('.mc-ver').onclick = () => $('#mc-yo')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  async function cargar() {
    const n = ++pedido;
    const clave = claveFiltro(filtro);
    $('#mn').textContent = `${NOTAS[filtro.tipo]} Desempate: menos faltas y luego menos tiempo.`;
    const guardado = leerCache()[clave];
    if (guardado) pintar(guardado.filas);
    else $('#mb').innerHTML = '<ol class="sala-lista"><li class="vacio">Cargando…</li></ol>';
    m.classList.add('cargando');
    try {
      const filas = await rpc('marcador', { p_tipo: filtro.tipo, p_valor: filtro.valor, p_region: filtro.region });
      if (n !== pedido) return; // el usuario ya cambió de filtro
      guardarCache(clave, filas ?? []);
      pintar(filas ?? []);
    } catch (e) {
      if (n !== pedido) return;
      const sinRed = e instanceof TypeError;
      const msg = sinRed ? 'Sin conexión con el servidor: revisa la señal.' : e.message;
      if (guardado) {
        const hora = new Date(guardado.fecha).toLocaleString('es-CR', { dateStyle: 'short', timeStyle: 'short' });
        pintar(
          guardado.filas,
          `<p class="mc-aviso" role="status">${escaparHtml(msg)} Se muestra lo guardado el ${hora}</p>`,
        );
      } else {
        $('#mb').innerHTML = `<ol class="sala-lista"><li class="vacio">${escaparHtml(msg)}</li></ol>`;
        $('#my').textContent = '';
      }
    } finally {
      if (n === pedido) m.classList.remove('cargando');
    }
  }

  const marcarChip = chip =>
    m.querySelectorAll('.mc-chips .chip-dif').forEach(c => {
      c.classList.toggle('sel', c === chip);
      c.setAttribute('aria-pressed', c === chip);
    });
  m.querySelectorAll('.mc-chips .chip-dif').forEach(
    chip =>
      (chip.onclick = () => {
        marcarChip(chip);
        $('#mj').value = '';
        filtro.tipo = chip.dataset.tipo;
        filtro.valor = chip.dataset.valor ?? null;
        cargar();
      }),
  );
  $('#mj').onchange = () => {
    if ($('#mj').value) {
      marcarChip(null);
      filtro.tipo = 'jornada';
      filtro.valor = $('#mj').value;
    } else {
      marcarChip(m.querySelector('.mc-chips .chip-dif'));
      Object.assign(filtro, { tipo: 'global', valor: null });
    }
    cargar();
  };
  $('#mp').onchange = () => {
    filtro.region = $('#mp').value || null;
    cargar();
  };
  $('#mr').onclick = cargar;
  $('#mc').onclick = cerrar;
  m.addEventListener('keydown', e => {
    if (e.key === 'Escape') cerrar();
  });
  cargar();
  return { cerrar };
}
