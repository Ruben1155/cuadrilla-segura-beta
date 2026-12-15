import { TEMAS } from '../datos/normativa.js';
import { JORNADAS } from '../datos/jornadas.js';
import { PELIGROS } from '../datos/peligros.js';
import {
  TAREAS_AEREO,
  TAREAS_ATS,
  TAREAS_CALA,
  TAREAS_CIELORRASO,
  TAREAS_DUCTO,
  TAREAS_ELECTRICO,
  TAREAS_ERI,
  TAREAS_GALERIA,
  TAREAS_MEDIA,
  TAREAS_MEDIOVANO,
  TAREAS_PLANTEL,
  TAREAS_PODA,
  TAREAS_POSTE,
  TAREAS_RECORRIDO,
  TAREAS_SOLAR,
  TAREAS_TECHO,
  TAREAS_VIAL,
  llegada,
} from './tareas.js';
function montarPanelTareas(a, { sup, objetivoEl, tareas, acciones, dock }) {
  let r = f => f && !f.classList.contains('oculto') && f.getClientRects().length > 0;
  let s = (f, m) => {
    let v = `${Math.round(m)}px`;
    if (a.style.getPropertyValue(f) !== v) {
      a.style.setProperty(f, v);
    }
  };
  let l = false;
  function c() {
    l = false;
    let f = a.getBoundingClientRect();
    let m = f.width;
    let v = f.height;
    if (!m || !v) {
      return;
    }
    let g = z => {
      let x = z.getBoundingClientRect();
      return {
        l: x.left - f.left,
        r: x.right - f.left,
        t: x.top - f.top,
        b: x.bottom - f.top,
      };
    };
    a.classList.toggle('compacto', m <= 1100 || v <= 640);
    a.classList.toggle('bajo', v <= 520);
    let h = r(sup)
      ? g(sup)
      : {
          b: 0,
        };
    if (h.b) {
      s('--hud-h', h.b);
    }
    let _ = r(objetivoEl) ? g(objetivoEl) : null;
    let M = Math.max(h.b, _?.b ?? 0) + 10;
    s('--toast-top', M);
    let y = a.classList.contains('bajo') ? 44 : 68;
    s('--dock-max', Math.max(120, v - M - y - (a.classList.contains('bajo') ? 8 : 14)));
    if (r(tareas)) {
      let z = g(tareas);
      let S = (_ && _.l < z.r + 8 && _.r > z.l - 8 ? _.b : h.b) + 12;
      s('--tareas-top', S);
      s('--tareas-max', v - S - 14);
    }
    let T = r(acciones) ? m - g(acciones).l + 12 : 14;
    let E = 14;
    if (r(tareas) && !a.classList.contains('compacto')) {
      let z = g(tareas);
      let x = dock.offsetHeight;
      if (z.b > v - x - 30) {
        E = z.r + 12;
      }
    }
    if (m - E - T < 360) {
      E = 14;
    }
    s('--dock-izq', E);
    s('--dock-der', T);
  }
  let d = () => {
    if (!l) {
      l = true;
      requestAnimationFrame(c);
    }
  };
  let p = new ResizeObserver(d);
  [a, sup, objetivoEl, tareas, acciones, dock].forEach(f => f && p.observe(f));
  let u = new MutationObserver(f => {
    d();
    if (f.some(m => m.target === a)) {
      let m = !!a.querySelector(':scope > .velo');
      if (m && !a.classList.contains('con-modal')) {
        let v = a.querySelector('.toasts');
        while (v && v.children.length > 1) {
          v.firstChild.remove();
        }
      }
      a.classList.toggle('con-modal', m);
    }
  });
  u.observe(a, {
    childList: true,
  });
  [sup, objetivoEl, tareas, acciones].forEach(
    f =>
      f &&
      u.observe(f, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true,
        subtree: true,
      }),
  );
  u.observe(dock, {
    childList: true,
  });
  addEventListener('resize', d);
  d();
  return {
    medir: c,
    programar: d,
  };
}
const TIPOS = {
  aereo: {
    tareas: TAREAS_AEREO,
    trabajo: a => `labores de ${a.labores.length} tipos`,
  },
  ducto: {
    tareas: TAREAS_DUCTO,
    trabajo: 'tendido subterráneo por ducto',
  },
  techo: {
    tareas: TAREAS_TECHO,
    trabajo: 'acometida a casa con techo de zinc',
  },
  media: {
    tareas: TAREAS_MEDIA,
    trabajo: 'medición de distancias en poste compartido con media tensión',
  },
  poste: {
    tareas: TAREAS_POSTE,
    trabajo: 'inspección de postería antes del ascenso',
  },
  poda: {
    tareas: TAREAS_PODA,
    trabajo: 'poda de una rama junto a la red de la calle',
  },
  galeria: {
    tareas: TAREAS_GALERIA,
    trabajo: 'tendido de fibra en la galería de cables bajo la central',
  },
  eri: {
    tareas: TAREAS_ERI,
    trabajo: 'trabajo en altura con el equipo ERI en alerta',
  },
  vial: {
    tareas: TAREAS_VIAL,
    trabajo: 'salida en camión al sitio de trabajo, con seguridad vial',
  },
  ats: {
    tareas: TAREAS_ATS,
    trabajo: 'análisis de trabajo seguro (ATS) antes de un tendido aéreo',
  },
  recorrido: {
    tareas: TAREAS_RECORRIDO,
    trabajo: 'recorrido de inspección de la cuadrilla',
  },
  solar: {
    tareas: TAREAS_SOLAR,
    trabajo: 'inspección y limpieza de paneles en una planta solar',
  },
  mediovano: {
    tareas: TAREAS_MEDIOVANO,
    trabajo: 'amarre de una escalera a medio vano, con el camión como apoyo',
  },
  cala: {
    tareas: TAREAS_CALA,
    trabajo: 'cala en la acera y reparación de un ducto',
  },
  cielorraso: {
    tareas: TAREAS_CIELORRASO,
    trabajo: 'tendido de fibra sobre un cielorraso de oficina',
  },
  electrico: {
    tareas: TAREAS_ELECTRICO,
    trabajo: 'revisión de la instalación eléctrica provisional de una obra',
  },
};
const descripcionTrabajo = a => {
  let e = TIPOS[a.tipo].trabajo;
  if (typeof e == 'function') {
    return e(a);
  } else {
    return e;
  }
};
const MODOS = {
  llegada: {
    pasos: ['llegada'],
    tareas: {
      llegada,
    },
    reemplaza: [],
  },
  plantel: {
    pasos: ['pl.charla', 'pl.casillero', 'pl.guantes', 'pl.carga', 'pl.manejo', 'pl.conos'],
    tareas: TAREAS_PLANTEL,
    reemplaza: ['charla', 'epp'],
  },
};
const REGISTRO = new Map();
function registrar(a, e) {
  if (REGISTRO.has(a)) {
    throw new Error(`"${a}" ya est\xE1 registrado`);
  }
  REGISTRO.set(a, e);
}
function registrarTipo(a, e) {
  if (!TIPOS[a]) {
    throw new Error(`Tipo de jornada "${a}" no existe en TIPOS (jornadas.js)`);
  }
  registrar(a, e);
}
function registrarModo(a, e) {
  if (!MODOS[a]) {
    throw new Error(`Modo "${a}" no existe en MODOS (jornadas.js)`);
  }
  registrar(a, e);
}
function registroDe(a) {
  let e = REGISTRO.get(a.tipo);
  if (!e) {
    throw new Error(`Jornada ${a.id}: el tipo "${a.tipo}" no est\xE1 registrado`);
  }
  return e;
}
function paso({ id, ambito }) {
  let t = REGISTRO.get(ambito)?.pasos?.[id];
  if (!t) {
    throw new Error(`Paso "${id}" (${ambito}) sin funci\xF3n registrada`);
  }
  return t;
}
function pasosDe(a, { plantel = false } = {}) {
  if (a.inicioPropio) {
    return a.pasos.map(n => ({
      id: n,
      ambito: a.tipo,
      T: TIPOS[a.tipo]?.tareas[n],
    }));
  } else {
    return (
      plantel
        ? [
            ...MODOS.plantel.pasos.map(n => ['plantel', n]),
            ...a.pasos.filter(n => !MODOS.plantel.reemplaza.includes(n)).map(n => [a.tipo, n]),
          ]
        : [...MODOS.llegada.pasos.map(n => ['llegada', n]), ...a.pasos.map(n => [a.tipo, n])]
    ).map(([n, i]) => ({
      id: i,
      ambito: n,
      T: (TIPOS[n] ?? MODOS[n]).tareas[i],
    }));
  }
}
const eventosTipo = (a, e) => a.eventos.filter(t => t.tipo === e);
const eventosLabor = (a, e) => a.eventos.filter(t => t.cuando === `labor:${e}`);
const eventosDurante = (a, e) => a.eventos.filter(t => t.cuando === `durante:${e}`);
const JORNADAS_CERTIFICACION = JORNADAS.filter(a => a.certificacion).map(a => a.id);
function certificacionAprobada(a) {
  let e = a.filter(t => JORNADAS_CERTIFICACION.includes(t.nivel.id));
  return e.length > 0 && e.every(t => t.estrellas >= 2);
}
function validarJornadas(a = JORNADAS, { labores = null } = {}) {
  let t = [];
  let n = new Set();
  let i = new Set();
  a.forEach((o, r) => {
    let s = `Jornada ${o.id ?? `#${r + 1}`}`;
    if (o.id !== r + 1) {
      t.push(`${s}: id debe ser ${r + 1} (la posici\xF3n en NIVELES; "Reiniciar" y el progreso lo usan)`);
    }
    if (n.has(o.id)) {
      t.push(`${s}: id repetido`);
    }
    n.add(o.id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.clave ?? '')) {
      t.push(`${s}: falta clave (min\xFAsculas y guiones, p. ej. 'aereo-calle-tigre')`);
    }
    if (i.has(o.clave)) {
      t.push(`${s}: clave "${o.clave}" repetida`);
    }
    i.add(o.clave);
    if (
      !Array.isArray(o.temas) ||
      !o.temas.length ||
      o.temas.some(l => !TEMAS[l] || (TEMAS[l].proximamente && o.fuente !== 'demo'))
    ) {
      t.push(`${s}: temas debe listar temas activos de TEMAS (datos.js)`);
    }
    for (let l of ['nombre', 'lugar', 'hora']) {
      if (!o[l]) {
        t.push(`${s}: falta ${l}`);
      }
    }
    if (!TIPOS[o.tipo]) {
      t.push(`${s}: tipo "${o.tipo}" no existe en TIPOS`);
    }
    if (!Array.isArray(o.labores)) {
      t.push(`${s}: labores debe ser una lista (aunque est\xE9 vac\xEDa)`);
    }
    if (!Array.isArray(o.eventos)) {
      t.push(`${s}: eventos debe ser una lista`);
    }
    if (typeof o.certificacion != 'boolean') {
      t.push(`${s}: falta certificacion (true/false)`);
    }
    if (typeof o.preguntaSorpresa != 'boolean') {
      t.push(`${s}: falta preguntaSorpresa (true/false)`);
    }
    if (!Number.isInteger(o.ajustes?.nivelPreguntas)) {
      t.push(`${s}: falta ajustes.nivelPreguntas`);
    }
    if (o.otdr !== null && !Array.isArray(o.otdr?.lecturas)) {
      t.push(`${s}: otdr debe ser null o { lecturas: [...] }`);
    }
    if (!Array.isArray(o.pasos) || !o.pasos.length) {
      t.push(`${s}: falta la lista de pasos`);
      return;
    }
    if (new Set(o.pasos).size !== o.pasos.length) {
      t.push(`${s}: pasos repetidos`);
    }
    for (let l of o.pasos) {
      if (!TIPOS[o.tipo]?.tareas[l]) {
        t.push(`${s}: el paso "${l}" no tiene tarea en el tipo "${o.tipo}"`);
      }
    }
    if (labores) {
      for (let l of o.labores ?? []) {
        if (!labores.includes(l)) {
          t.push(`${s}: labor "${l}" no existe en LABORES (main.js)`);
        }
      }
    }
    for (let l of o.eventos ?? []) {
      if (!PELIGROS[l.tipo]) {
        t.push(`${s}: evento "${l.tipo}" no existe en EVENTOS (datos.js)`);
      }
      let [c, d] = String(l.cuando ?? '').split(':');
      if (!(c === 'labor' || c === 'durante' ? (o.labores ?? []).includes(d) : c === 'paso' && o.pasos.includes(d))) {
        t.push(`${s}: evento "${l.tipo}" con cuando "${l.cuando}" no apunta a una labor ni a un paso de la jornada`);
      }
    }
  });
  for (let o of [...Object.keys(TIPOS), ...Object.keys(MODOS)]) {
    if (!REGISTRO.has(o)) {
      t.push(`"${o}" no est\xE1 registrado (main.js)`);
    }
  }
  for (let [o, r] of Object.entries(TIPOS)) {
    if (typeof r.trabajo != 'string' && typeof r.trabajo != 'function') {
      t.push(`tipo "${o}": falta trabajo (texto de la orden de trabajo en jornadas.js)`);
    }
  }
  for (let o of a) {
    if (TIPOS[o.tipo]) {
      for (let r of [false, true]) {
        for (let s of pasosDe(o, {
          plantel: r,
        })) {
          if (!s.T) {
            t.push(`Jornada ${o.id}: el paso "${s.id}" no tiene texto de tarea`);
          }
          if (!REGISTRO.get(s.ambito)?.pasos?.[s.id]) {
            t.push(`Jornada ${o.id}: el paso "${s.id}" (${s.ambito}) no tiene funci\xF3n registrada`);
          }
        }
      }
    }
  }
  return t;
}
export {
  TIPOS,
  certificacionAprobada,
  descripcionTrabajo,
  eventosDurante,
  eventosLabor,
  eventosTipo,
  montarPanelTareas,
  paso,
  pasosDe,
  registrarModo,
  registrarTipo,
  registroDe,
  validarJornadas,
};
