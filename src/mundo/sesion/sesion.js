import { estrellas, penalizacion, restarSeguridad } from '../../puntaje.js';
import { PASOS, ROLES, S1, TRABAJOS, calcularSeguridad, pasoDe, pasosActuales, trabajoActual } from './trabajos.js';
const Su = () => ({
  chofer: null,
  pasajeros: [],
  x: null,
  z: null,
  r: null,
  gas: 0.6,
});
const estadoInicial = () => ({
  fase: 'sala',
  modo: 'aprendiz',
  trabajo: 'escalera',
  jugadores: {},
  hechos: {},
  fallos: {},
  eventos: [],
  pickup: Su(),
  n: 0,
});
const jugadorConRol = (a, e) => Object.keys(a.jugadores).find(t => a.jugadores[t].rol === e) ?? null;
const dT = (a, e) =>
  String(a ?? '')
    .replace(/[\u0000-\u001f<>]/g, '')
    .trim()
    .slice(0, e);
function Lh(a, e) {
  a.n++;
  switch (e?.t) {
    case 'entra':
      a.jugadores[e.id] = {
        nombre: e.nombre,
        rol: a.jugadores[e.id]?.rol ?? null,
      };
      break;
    case 'sale':
      delete a.jugadores[e.id];
      if (a.pickup.chofer === e.id) {
        a.pickup.chofer = null;
      }
      a.pickup.pasajeros = a.pickup.pasajeros.filter(t => t !== e.id);
      break;
    case 'rol':
      if (a.jugadores[e.id]) {
        a.jugadores[e.id].rol = e.rol;
      }
      break;
    case 'modo':
      a.modo = e.modo;
      break;
    case 'trabajo':
      if (!Object.hasOwn(TRABAJOS, e.trabajo)) {
        break;
      }
      a.trabajo = e.trabajo;
      a.hechos = {};
      a.fallos = {};
      a.eventos = [];
      break;
    case 'empezar':
      a.fase = 'trabajo';
      a.pickup = Su();
      break;
    case 'reiniciar':
      Object.assign(a, {
        fase: 'sala',
        hechos: {},
        fallos: {},
        eventos: [],
        pickup: Su(),
      });
      break;
    case 'conduce':
      a.pickup.chofer = e.id;
      break;
    case 'aparca':
      a.pickup = {
        ...Su(),
        x: e.x,
        z: e.z,
        r: e.r,
        gas: e.gas ?? a.pickup.gas,
      };
      break;
    case 'reposta':
      a.pickup.gas = 1;
      break;
    case 'sube':
      a.pickup.pasajeros.push(e.id);
      break;
    case 'baja':
      a.pickup.pasajeros = a.pickup.pasajeros.filter(t => t !== e.id);
      break;
    case 'hecho':
      if (!pasoDe(a, e.paso)) {
        break;
      }
      a.hechos[e.paso] = e.rol;
      if (pasosActuales(a).every(t => a.hechos[t.id])) {
        a.fase = 'fin';
      }
      break;
    case 'falta':
      if (!pasoDe(a, e.paso)) {
        break;
      }
      a.fallos[e.paso] = (a.fallos[e.paso] ?? 0) + 1;
      a.eventos.push({
        tipo: 'falta',
        puntos: e.puntos,
        rol: e.rol,
        paso: e.paso,
        ref: e.ref,
        texto: e.texto,
      });
      break;
  }
  return a;
}
function T1(a, e, t, n = false) {
  switch (e?.t) {
    case 'entra':
      return [
        {
          t: 'entra',
          id: t,
          nombre: dT(e.nombre, 16) || 'Jugador',
        },
      ];
    case 'sale':
      if (n && a.jugadores[e.id]) {
        return [
          {
            t: 'sale',
            id: e.id,
          },
        ];
      } else {
        return [];
      }
    case 'rol':
      if (!a.jugadores[t] || a.fase === 'fin' || (e.rol !== null && !ROLES[e.rol])) {
        return [];
      } else if (e.rol && jugadorConRol(a, e.rol) && jugadorConRol(a, e.rol) !== t) {
        return [];
      } else {
        return [
          {
            t: 'rol',
            id: t,
            rol: e.rol,
          },
        ];
      }
    case 'modo':
      if (a.fase === 'sala' && a.jugadores[t] && ['aprendiz', 'tecnico'].includes(e.modo)) {
        return [
          {
            t: 'modo',
            modo: e.modo,
          },
        ];
      } else {
        return [];
      }
    case 'trabajo':
      if (a.fase === 'sala' && (a.jugadores[t] || n) && Object.hasOwn(TRABAJOS, e.trabajo) && e.trabajo !== a.trabajo) {
        return [
          {
            t: 'trabajo',
            trabajo: e.trabajo,
          },
        ];
      } else {
        return [];
      }
    case 'empezar':
      if (a.fase === 'sala' && (a.jugadores[t]?.rol || (n && e.demo))) {
        return [
          {
            t: 'empezar',
          },
        ];
      } else {
        return [];
      }
    case 'reiniciar':
      if ((a.fase === 'fin' && (a.jugadores[t] || n)) || (n && e.dev && a.fase === 'trabajo')) {
        return [
          {
            t: 'reiniciar',
          },
        ];
      } else {
        return [];
      }
    case 'conduce':
      if (a.jugadores[t]?.rol && !a.pickup.chofer && trabajoTerminado(a)) {
        return [
          {
            t: 'conduce',
            id: t,
          },
        ];
      } else {
        return [];
      }
    case 'sube':
      if (
        a.jugadores[t]?.rol &&
        a.pickup.chofer &&
        a.pickup.chofer !== t &&
        !a.pickup.pasajeros.includes(t) &&
        a.pickup.pasajeros.length < 4
      ) {
        return [
          {
            t: 'sube',
            id: t,
          },
        ];
      } else {
        return [];
      }
    case 'baja':
      if (a.pickup.pasajeros.includes(t)) {
        return [
          {
            t: 'baja',
            id: t,
          },
        ];
      } else {
        return [];
      }
    case 'aparca':
      if (
        a.pickup.chofer === t &&
        [e.x, e.z, e.r].every(Number.isFinite) &&
        Math.abs(e.x) < 5000 &&
        Math.abs(e.z) < 5000
      ) {
        return [
          {
            t: 'aparca',
            x: e.x,
            z: e.z,
            r: e.r,
            gas: Number.isFinite(e.gas) ? Math.max(0, Math.min(a.pickup.gas, e.gas)) : a.pickup.gas,
          },
        ];
      } else {
        return [];
      }
    case 'reposta':
      if (a.pickup.chofer === t && a.pickup.gas < 1) {
        return [
          {
            t: 'reposta',
          },
        ];
      } else {
        return [];
      }
    case 'auto': {
      let i = pasoDe(a, e.paso);
      if (n && i?.auto && a.fase === 'trabajo' && !a.hechos[i.id] && i.fisico.every(o => a.hechos[o])) {
        return [
          {
            t: 'hecho',
            paso: i.id,
            rol: i.rol,
            limpio: true,
          },
        ];
      } else {
        return [];
      }
    }
    case 'intento': {
      let i = pasoDe(a, e.paso);
      if (!i || i.auto || a.fase !== 'trabajo' || a.hechos[i.id]) {
        return [];
      }
      let o = n && e.dev;
      let r = n && e.bot;
      let s = o ? i.rol : r ? e.rol : a.jugadores[t]?.rol;
      if (s !== i.rol || (r && !o && jugadorConRol(a, s))) {
        return [];
      }
      if (!i.fisico.every(c => a.hechos[c])) {
        return [];
      }
      let l = i.antes.find(c => !a.hechos[c]);
      if (l) {
        if (a.modo === 'aprendiz') {
          return [];
        } else {
          return [
            {
              t: 'falta',
              paso: i.id,
              rol: s,
              puntos: penalizacion(S1, a.modo),
              ref: PASOS[l].ref ?? i.ref,
              texto: `Faltaba \xAB${PASOS[l].nombre}\xBB antes de \xAB${i.nombre}\xBB.`,
            },
          ];
        }
      }
      if (i.opciones) {
        if (!Number.isInteger(e.opcion) || e.opcion < 0 || e.opcion >= i.opciones.length) {
          return [];
        }
        if (e.opcion !== 0) {
          return [
            {
              t: 'falta',
              paso: i.id,
              rol: s,
              puntos: penalizacion(i.puntos, a.modo),
              ref: i.ref,
              texto: i.porque,
            },
          ];
        }
      }
      return [
        {
          t: 'hecho',
          paso: i.id,
          rol: s,
          limpio: !a.fallos[i.id],
        },
      ];
    }
  }
  return [];
}
function pendientes(a, e) {
  return pasosActuales(a)
    .filter(t => t.rol === e && !t.auto && !a.hechos[t.id] && t.fisico.every(n => a.hechos[n]))
    .map(t => ({
      paso: t,
      bloqueo: PASOS[t.antes.find(n => !a.hechos[n])] ?? null,
    }));
}
const siguientePaso = a =>
  pasosActuales(a).find(e => !a.hechos[e.id] && e.fisico.every(t => a.hechos[t]) && e.antes.every(t => a.hechos[t])) ??
  null;
const trabajoTerminado = a =>
  a.fase === 'fin' || (a.fase === 'trabajo' && trabajoActual(a).libera.every(e => a.hechos[e]));
const puntajeSeguridad = a => Math.round(calcularSeguridad(a.eventos));
const estrellasSesion = a => estrellas(puntajeSeguridad(a));
function puntajePorRol(a) {
  let e = Object.fromEntries(Object.keys(ROLES).map(t => [t, 100]));
  for (let t of a.eventos) {
    if (t.tipo === 'falta' && t.rol in e) {
      e[t.rol] = restarSeguridad(e[t.rol], t.puntos);
    }
  }
  return e;
}
function ordenOpciones(a) {
  let e = [...a.id].reduce((n, i) => (n * 31 + i.charCodeAt(0)) >>> 0, 7);
  let t = a.opciones.map((n, i) => i);
  for (let n = t.length - 1; n > 0; n--) {
    e = (e * 1664525 + 1013904223) >>> 0;
    let i = e % (n + 1);
    [t[n], t[i]] = [t[i], t[n]];
  }
  return t;
}
const zh = (a, e) => {
  for (let t = 0; t < e.length; t++) {
    a = (a * 31 + e.charCodeAt(t)) | 0;
  }
  return a;
};
function crearSesion({ id, red, alEvento }) {
  let n = estadoInicial();
  let i = [];
  let o = 0;
  let r = [];
  let s = false;
  let l = -1000000000;
  let c = () => (red ? [id, ...red.estado.pares.keys()].sort()[0] : id);
  let u = () => c() === id;
  let d = () => !red || s || !!red.estado.presencia;
  function f(g) {
    i.push(g);
    o = zh(o, JSON.stringify(g));
    Lh(n, g);
    alEvento?.(g, n);
  }
  function p(g, S, A) {
    for (let T of T1(n, g, S, A)) {
      let v = o;
      f(T);
      red?.fiable({
        t: 'ev',
        n: n.n,
        h: v,
        ev: T,
      });
    }
  }
  function x(g) {
    if (d()) {
      if (u()) {
        p(g, id, true);
      } else {
        red.fiable({
          t: 'pro',
          pro: g,
        });
      }
    } else {
      r.push(g);
    }
  }
  function y() {
    if (r.length && d()) {
      let g = r;
      r = [];
      g.forEach(x);
    }
  }
  function m() {
    let g = Date.now();
    if (red && g - l > 1500) {
      l = g;
      red.fiable({
        t: 'pido',
      });
    }
  }
  let h = 0;
  function _(g, S, A) {
    if (A !== c() || (g === n.n && S === o)) {
      h = 0;
      return;
    }
    let T = Date.now();
    if (h) {
      if (T - h > 1000) {
        m();
      }
    } else {
      h = T;
    }
  }
  function b(g, S) {
    if (g?.t === 'pro') {
      if (u()) {
        p(g.pro, S, false);
      }
    } else if (g?.t === 'ev') {
      if (S !== c()) {
        return;
      }
      if (g.n === n.n + 1 && g.h === o) {
        f(g.ev);
      } else {
        m();
      }
    } else if (g?.t === 'pido') {
      if (i.length) {
        red.fiable({
          t: 'todo',
          evs: i,
        });
      }
    } else if (g?.t === 'todo') {
      if (!Array.isArray(g.evs) || !g.evs.length || g.evs.length > 5000) {
        return;
      }
      let A = g.evs.reduce((T, v) => zh(T, JSON.stringify(v)), 0);
      if (!(S === c() ? A !== o : !i.length)) {
        return;
      }
      n = estadoInicial();
      i = [];
      o = 0;
      for (let T of g.evs) {
        i.push(T);
        o = zh(o, JSON.stringify(T));
        Lh(n, T);
      }
      alEvento?.(null, n);
    }
  }
  return {
    get E() {
      return n;
    },
    get huella() {
      return o;
    },
    anfitrion: u,
    idAnfitrion: c,
    proponer: x,
    recibir: b,
    pedir: m,
    cada: y,
    latido: _,
    jugarSolo: () => {
      s = true;
    },
  };
}
export {
  crearSesion,
  estrellasSesion,
  jugadorConRol,
  ordenOpciones,
  pendientes,
  puntajePorRol,
  puntajeSeguridad,
  siguientePaso,
  trabajoTerminado,
};
