import '../util/polyfills.js';
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  Clock,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SunLight } from 'three/addons/lights/SunLight.js';
import terrenoBin from '../recursos/terreno-cr.bin';
import { crearCielo } from './graficos/cielo.js';
import { VISUAL, perfilDispositivo } from '../dispositivo.js';
import { escaparHtml } from '../util/html.js';
import { SABANA } from './datos/sabana.js';
import { meta } from './datos/terreno-meta.js';
import { crearVia } from './via.js';
import { crearColisiones } from './colisiones.js';
import { crearBarrioSabana, jd } from './escena/barrio.js';
import { crearTerreno } from './terreno/terreno.js';
import { crearCarreteras, crearLineasVia } from './terreno/carreteras.js';
import { crearVegetacion } from './escena/vegetacion.js';
import { ACCIONES_AVATAR, SOMBRAS_REALES, crearAvatar, crearAvatares, crearSombrasSuelo } from './escena/avatares.js';
import { crearPickup } from './escena/pickup.js';
import { LUGARES, RUTAS, VOLCANES, latLonAXZ } from './mapa/lugares.js';
import { crearGrafoRutas, crearMapa, rutaEntre } from './mapa/mapa.js';
import { crearPueblos, crearRotulos } from './escena/pueblos.js';
import { crearCascosUrbanos, crearGasolineras } from './escena/gasolineras.js';
import { sonidos } from '../audio/sonido.js';
import { crearTraficoBarrio, crearTraficoRutas } from './vida/trafico.js';
import { crearFlota } from '../escena/ciudad.js';
import { crearEntrada } from './entrada.js';
import { crearCapaUi, crearDiagnostico } from './ui/diagnostico.js';
import { NORMA } from '../datos/normativa.js';
import { conectarSala } from './red.js';
import { M1, PASOS, ROLES, TRABAJOS, cargaPendiente, oo, pasosActuales, trabajoActual } from './sesion/trabajos.js';
import {
  crearSesion,
  jugadorConRol,
  ordenOpciones,
  pendientes,
  puntajeSeguridad,
  siguientePaso,
  trabajoTerminado,
} from './sesion/sesion.js';
import { crearObra } from './obra.js';
import { crearBots } from './bots.js';
import { CONTROLES, crearInterfazMundo } from './ui/interfaz.js';
import { crearMusicaMundo } from './audio/musica-mundo.js';
import { ajustes, guardarAjustes } from './ajustes.js';
VISUAL.variante = 'nuevo';
const parametros = new URLSearchParams(location.search);
const lo = perfilDispositivo();
const Yh = parametros.has('demo');
const Y1 = parametros.get('luz') !== 'base';
const rm = (a, e) => (Number.isFinite(parseInt(parametros.get(a))) ? parseInt(parametros.get(a)) : e);
const wu = (...a) => a.every(Number.isFinite);
const alturasTerreno = new Int16Array(await (await fetch(new URL(terrenoBin, import.meta.url))).arrayBuffer());
const renderer = new WebGLRenderer({
  antialias: lo.antialias,
  powerPreference: 'high-performance',
});
let Fi = lo.pixelRatio;
renderer.setPixelRatio(Fi);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = SOMBRAS_REALES;
document.body.append(renderer.domElement);
const escena = new Scene();
escena.background = new Color(10997738);
escena.fog = new Fog(11850728, 220, 4200);
const sm = new Vector3(0.45, 0.78, 0.32).normalize();
const Bu = Y1 ? crearCielo(sm, new Color(5215194)) : null;
if (Bu) {
  escena.add(Bu.malla);
  escena.background = null;
}
{
  let a = new PMREMGenerator(renderer);
  let e = new RoomEnvironment();
  escena.environment = a.fromScene(e, 0.04).texture;
  escena.environmentIntensity = 0.22;
  a.dispose();
  e.dispose();
}
const camara = new PerspectiveCamera(62, innerWidth / innerHeight, 0.2, 7000);
escena.add(new HemisphereLight(14084607, 7043669, 1.15));
const Ou = Y1 && SOMBRAS_REALES;
const Xn = Ou ? new SunLight(16773590, 2.7) : new DirectionalLight(16773590, 2.7);
Xn.castShadow = true;
Xn.shadow.mapSize.setScalar(lo.sombra);
if (Ou) {
  Xn.position.copy(sm);
  Xn.shadow.camera.far = 200;
}
const Ru = SOMBRAS_REALES ? 32 : 48;
if (!Ou) {
  Object.assign(Xn.shadow.camera, {
    left: -Ru,
    right: Ru,
    top: Ru,
    bottom: -Ru,
    near: 1,
    far: 260,
  });
}
Xn.shadow.bias = SOMBRAS_REALES ? -0.0004 : -0.0006;
Xn.shadow.normalBias = 0.04;
Xn.shadow.radius = 2;
escena.add(Xn);
if (Xn.target) {
  escena.add(Xn.target);
}
addEventListener('resize', () => {
  camara.aspect = innerWidth / innerHeight;
  camara.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
const via = crearVia(SABANA.eje);
const barrio = crearBarrioSabana(SABANA, via);
const lugares = Object.entries(LUGARES).map(([a, e]) => {
  let [t, n] = latLonAXZ(meta, e.lat, e.lon);
  return {
    k: a,
    n: e.n,
    x: t,
    z: n,
    r: e.r,
  };
});
const lugar = Object.fromEntries(lugares.map(a => [a.k, a]));
const terreno = crearTerreno(
  alturasTerreno,
  meta,
  via,
  lugares.filter(a => a.r > 0),
  VOLCANES.map(a => ({
    ...a,
    x: lugar[a.k].x,
    z: lugar[a.k].z,
  })),
);
const Cu = a => {
  let e = via.en(via.largo, a);
  return [e.x, e.z];
};
const carreteras = crearCarreteras(
  RUTAS.map(a => ({
    n: a.n,
    y0: a.p[0][0] === '@' ? 0 : undefined,
    puntos: a.p.flatMap(e =>
      e === '@oeste'
        ? [Cu(-barrio.BORDE), Cu(-barrio.BORDE - 60)]
        : e === '@este'
          ? [Cu(barrio.BORDE), Cu(barrio.BORDE + 60)]
          : [typeof e == 'string' ? [lugar[e].x, lugar[e].z] : latLonAXZ(meta, e[0], e[1])],
    ),
  })),
  terreno.alturaBase,
  terreno.MAR,
  lugares.filter(a => a.r > 0),
);
const D1 = (a, e, t, n) => {
  let i = Math.ceil(Math.hypot(e - a, n - t) / 8);
  let o = [];
  let r = [];
  for (let s = 0; s <= i; s++) {
    let l = via.en(a + ((e - a) * s) / i, t + ((n - t) * s) / i, {});
    o.push(l.x);
    r.push(l.z);
  }
  return {
    X: o,
    Z: r,
  };
};
const Z1 = [D1(-14, via.largo, 0, 0), D1(via.largo, via.largo, -barrio.BORDE, barrio.BORDE)];
const vT = crearGrafoRutas([...carreteras.rutas, ...Z1]);
const K1 = crearLineasVia(carreteras);
const Q1 = crearVegetacion(terreno, carreteras, meta);
const mapa = crearMapa(alturasTerreno, meta, carreteras, Z1);
const pueblos = crearPueblos(lugares, terreno, carreteras);
const rotulos = crearRotulos(carreteras);
terreno.listo(carreteras, (a, e) => {
  K1.rehacer(a, e, 420);
  Q1.rehacer(a, e);
  pueblos.actualizar(a, e);
  Hu.actualizar(a, e);
});
const Pu = {};
const Gu = (a, e) =>
  Math.abs(a) < 320 &&
  Math.abs(e) < 360 &&
  (via.aVia(a, e, Pu), Math.abs(Pu.a) <= barrio.BORDE && Pu.d >= barrio.D0 && Pu.d <= barrio.D1);
const altura = (a, e) => (Gu(a, e) ? barrio.altura(a, e) : Math.max(terreno.altura(a, e), terreno.MAR - 1));
const lm = new Group();
const flota = crearFlota(rm('autos', 20) + 19 + 26, lm, {
  vidrio: new MeshStandardMaterial({
    color: 2109503,
    roughness: 0.1,
    metalness: 0.55,
  }),
  reja: new MeshStandardMaterial({
    color: 1382428,
    roughness: 0.45,
    metalness: 0.5,
  }),
});
lm.traverse(a => {
  if (a.isMesh) {
    a.castShadow = SOMBRAS_REALES;
  }
});
const trafico = crearTraficoBarrio(via, barrio, rm('autos', 20), flota);
const resolver = crearColisiones(via, barrio.cajas, barrio.circulos, {
  d0: -1000000000,
  d1: 1000000000,
  a: 1000000000,
});
const avatares = crearAvatares(escena, altura);
const _l = crearSombrasSuelo(96);
const pickup = crearPickup(altura, barrio.estacionado);
const Hu = crearCascosUrbanos(carreteras, altura, lugares, Gu);
Hu.inclinar('guapiles', 2, 9);
const gasolineras = crearGasolineras({
  carreteras,
  lugar,
  lugares,
  via,
  barrio,
});
const yT = [
  ...new Set(
    Object.values(TRABAJOS)
      .map(a => a.sitio)
      .filter(Boolean),
  ),
];
const obra = crearObra({
  via,
  barrio,
  carrete: pickup.camion.carrete,
  rutas: Object.fromEntries(yT.map(a => [a, Hu.tramo(a)])),
});
const vedado = (a, e) => Gu(a, e) || lugares.some(t => t.r > 0 && Math.hypot(a - t.x, e - t.z) < t.r + 30);
const vida = crearTraficoRutas({
  escena,
  carreteras,
  terreno,
  meta,
  flota,
  vedado,
});
const ET = new Color(10997738);
const kh = new Color(8293529);
const ST = new Color(11850728);
escena.add(
  terreno.grupo,
  K1.malla,
  Q1.grupo,
  pueblos.grupo,
  Hu.grupo,
  rotulos,
  barrio.grupo,
  gasolineras.grupo,
  lm,
  _l.malla,
  obra.grupo,
  pickup.grupo,
);
const U1 = [11879996, 3960757, 5216859, 9068464, 13666862, 4869975];
const MT = Array.from(
  {
    length: rm('gente', 5),
  },
  (a, e) => ({
    id: 'p' + e,
    d: 30 + ((e * 83) % (via.largo - 60)),
    a: e % 2 ? 4.4 : -4.3,
    s: e % 2 ? 1 : -1,
    v: 1.15 + (e % 3) * 0.15,
    op: {
      camisa: U1[e % U1.length],
      uniforme: false,
    },
  }),
);
const Vh = {};
const cn = new Vector3();
const Zh = {
  dist: 0,
};
const Kh = a => ({
  camisa: ROLES[a].camisa,
  uniforme: true,
  arnes: a === 'liniero',
});
let si = null;
function Qh(a) {
  if (si) {
    escena.remove(si.raiz);
  }
  si = crearAvatar(
    a
      ? {
          camisa: ROLES[a].camisa,
          uniforme: true,
        }
      : {},
  );
  si.equipar('casco');
  if (a === 'liniero') {
    si.equipar('arnes');
  }
  escena.add(si.raiz);
}
Qh(null);
const O1 = via.en(barrio.inicio.d, barrio.inicio.a);
const jugador = {
  x: O1.x,
  z: O1.z,
  y: 0.15,
  vx: 0,
  vz: 0,
  rumbo: Math.PI,
  fase: 0,
  guinada: Math.PI,
  cabeceo: -0.12,
  dist: 4.2,
  primera: false,
  d: 0,
  a: 0,
};
const Vu = crearCapaUi();
const Zr = crearEntrada(renderer.domElement, Vu);
const tb = crearDiagnostico(Vu, parametros.has('diag') || ajustes.diag);
if (parametros.has('dev')) {
  ajustes.dev = true;
}
const sonido = crearMusicaMundo();
const nb = Object.assign(document.createElement('div'), {
  className: 'mu-chip',
  textContent: '🔇 Toca la pantalla o pulsa una tecla para activar el sonido',
});
Vu.append(nb);
ajustes.resolucion ||= Fi;
function ab() {
  sonido.volumen(ajustes.musica, ajustes.efectos);
  Zr.mirada.sensibilidad = ajustes.sensibilidad;
  Zr.mirada.invertir = ajustes.invertir;
  Fi = ajustes.resolucion;
  renderer.setPixelRatio(Fi);
  tb.mostrar(ajustes.diag || parametros.has('diag'));
  colisiones.visible = ajustes.colisiones;
}
const Mn = (() => {
  try {
    return (localStorage['mundo:id'] ??= Math.random().toString(36).slice(2, 10));
  } catch {
    return Math.random().toString(36).slice(2, 10);
  }
})();
let Yr = (parametros.get('sala') || '')
  .toLowerCase()
  .replace(/[^a-z0-9]/g, '')
  .slice(0, 12);
if (!Yr) {
  Yr = Array.from(
    {
      length: 4,
    },
    () => 'abcdefghjkmnpqrstuvwxyz'[Math.floor(Math.random() * 23)],
  ).join('');
  parametros.set('sala', Yr);
  history.replaceState(null, '', '?' + parametros);
}
const enlace = `${location.origin}${location.pathname}?sala=${Yr}`;
let rol = null;
let conectado = parametros.has('sinred');
let G1 = 0;
const li = () => sesion.E.jugadores[Mn]?.rol ?? null;
const ui = crearInterfazMundo(Vu, {
  nombre: a => {
    let e = sesion.E.jugadores[Mn];
    if (e && e.nombre !== (a || 'Jugador')) {
      sesion.proponer({
        t: 'entra',
        nombre: a,
      });
    }
  },
  rol: a => {
    let e = sesion.E.jugadores[Mn];
    rol = e?.rol === a ? null : a;
    if (!e) {
      sesion.proponer({
        t: 'entra',
        nombre: ui.nombre,
      });
    }
    sesion.proponer({
      t: 'rol',
      rol,
    });
  },
  modo: a =>
    sesion.proponer({
      t: 'modo',
      modo: a,
    }),
  trabajo: a =>
    sesion.proponer({
      t: 'trabajo',
      trabajo: a,
    }),
  empezar: () =>
    sesion.proponer({
      t: 'empezar',
    }),
  unirse: a => {
    location.search = '?sala=' + encodeURIComponent(a.toLowerCase());
  },
  intento: (a, e) =>
    sesion.proponer({
      t: 'intento',
      paso: a,
      opcion: e,
    }),
  reiniciar: () =>
    sesion.proponer({
      t: 'reiniciar',
    }),
  ajuste: (a, e) => {
    let t = {
      musica: [0, 1, 0.1],
      efectos: [0, 1, 0.1],
      sensibilidad: [0.3, 3, 0.1],
      resolucion: [0.5, 2, 0.25],
      tiempo: [1, 8, 0],
    };
    if (a === 'lluvia') {
      ajustes.lluvia = {
        auto: 'sí',
        sí: 'no',
        no: 'auto',
      }[ajustes.lluvia];
    } else if (a === 'tiempo') {
      ajustes.tiempo = e > 0 ? Math.min(8, ajustes.tiempo * 2) : Math.max(1, ajustes.tiempo / 2);
    } else if (t[a]) {
      let [n, i, o] = t[a];
      ajustes[a] = Math.round(Math.max(n, Math.min(i, ajustes[a] + e * o)) * 100) / 100;
    } else if (a in ajustes) {
      ajustes[a] = !ajustes[a];
    }
    guardarAjustes();
    ab();
    ui.pausa(ajustes, um, sesion.E);
    sonidos.clic();
  },
  dev: (a, e) => {
    if (a === 'reporte') {
      let t = JSON.stringify(
        {
          fecha: new Date().toISOString(),
          info: (({ texto, ...i }) => i)(info()),
          estado: sesion.E,
          huella: sesion.huella,
          eventos: sesion.E.n,
          entrada: qa,
          navegador: navigator.userAgent,
          pantalla: [innerWidth, innerHeight, devicePixelRatio],
        },
        null,
        1,
      );
      navigator.clipboard?.writeText(t).then(
        () => {
          e.textContent = '📋 Reporte copiado ✓ (pégalo en el chat)';
        },
        () => {
          console.log(t);
          e.textContent = '📋 No se pudo copiar: está en la consola';
        },
      );
      return;
    }
    if (!sesion.anfitrion()) {
      ui.avisar('Solo el anfitrión de la sala puede cambiar el trabajo', 'falta');
      return;
    }
    if (a === 'reiniciar') {
      sesion.proponer({
        t: 'reiniciar',
        dev: true,
      });
    } else if (sesion.E.fase === 'trabajo') {
      for (let t = 0; t < (a === 'todo' ? 40 : 1) && sesion.E.fase === 'trabajo'; t++) {
        let n = siguientePaso(sesion.E);
        if (!n) {
          break;
        }
        sesion.proponer(
          n.auto
            ? {
                t: 'auto',
                paso: n.id,
              }
            : {
                t: 'intento',
                paso: n.id,
                opcion: 0,
                dev: true,
              },
        );
      }
    }
    ui.cerrar();
  },
  reporte: () => ui.fin(sesion.E),
  ir: a => {
    let e = a === 'poste' ? obra.zonas.poste : a === 'pickup' ? pickup.local(2.2, 0, 0, new Vector3()) : lugar[a];
    if (e) {
      jugador.x = e.x + (lugar[a] ? 12 : 0);
      jugador.z = e.z;
      jugador.vx = jugador.vz = 0;
    }
  },
  radio: a => {
    red?.fiable({
      t: 'radio',
      i: a,
    });
    ib(a, Mn);
  },
});
ui.mini.addEventListener('pointerdown', a => {
  a.preventDefault();
  Zr.pulsar('mapa');
});
ui.aviso.addEventListener('pointerdown', a => {
  a.preventDefault();
  Zr.pulsar('accion');
});
function AT(a, e) {
  if (Number.isInteger(a.n)) {
    sesion.latido(a.n, a.h, e);
  }
  let t = sesion.E;
  let n = t.jugadores[e]?.rol;
  if (n) {
    if (wu(a.x, a.z, a.r) && Math.abs(a.x) < 5000 && Math.abs(a.z) < 5000) {
      avatares.fijar('j:' + e, a.x, a.z, a.r, Kh(n), wu(a.y) ? Math.max(-80, Math.min(300, a.y)) : undefined, a.o);
    }
  } else {
    avatares.quitar('j:' + e);
  }
  if (
    Array.isArray(a.c) &&
    e === t.pickup.chofer &&
    wu(...a.c.slice(0, 4)) &&
    Math.abs(a.c[0]) < 5000 &&
    Math.abs(a.c[1]) < 5000
  ) {
    pickup.remoto(a.c[0], a.c[1], a.c[2], a.c[3]);
  }
  if (Array.isArray(a.b) && e === sesion.idAnfitrion()) {
    for (let i of a.b.slice(0, 8)) {
      if (Array.isArray(i) && Object.hasOwn(ROLES, i[0]) && wu(i[1], i[2], i[3], i[4]) && !jugadorConRol(t, i[0])) {
        avatares.fijar('b:' + i[0], i[1], i[2], i[4], Kh(i[0]), Math.max(-80, Math.min(300, i[3])), i[5]);
      }
    }
  }
}
function ib(a, e) {
  let t = sesion.E.jugadores[e];
  let n = trabajoActual(sesion.E).frases[a];
  if (!!t && !!n) {
    sonidos.alerta();
    ui.avisar(
      `\u{1F4FB} <b>${escaparHtml(t.rol ? ROLES[t.rol].corto : 'Sin rol')}</b> (${escaparHtml(t.nombre)}): ${escaparHtml(n)}`,
      'radio',
    );
  }
}
const red = parametros.has('sinred')
  ? null
  : conectarSala({
      sala: Yr,
      id: Mn,
      alMensaje: (a, e) => {
        if (a?.t === 'p') {
          AT(a, e);
        } else if (a?.t === 'radio') {
          ib(a.i, e);
        } else {
          sesion.recibir(a, e);
        }
      },
      alPar: (a, e) => {
        if (e) {
          sesion.pedir();
        } else {
          avatares.quitar('j:' + a);
          if (sesion.anfitrion()) {
            sesion.proponer({
              t: 'sale',
              id: a,
            });
          }
        }
      },
    });
const sesion = crearSesion({
  id: Mn,
  red,
  alEvento,
});
const bots = crearBots({
  sesion,
  obra,
  resolver,
  altura,
  pickup,
});
function jh() {
  let a = li();
  if (!a) {
    return;
  }
  let e = obra.puesto(a, sesion.E.hechos.llegada ? 'poste' : 'pickup');
  jugador.x = e.x;
  jugador.z = e.z;
  jugador.vx = jugador.vz = 0;
}
function dm() {
  let a = sesion.E;
  if (!Yh) {
    if (a.fase !== 'fin' && ui.abierto === 'fin') {
      ui.cerrar();
    }
    if (a.fase === 'sala' || (a.fase === 'trabajo' && !li())) {
      if (!ui.abierto || ui.abierto === 'sala') {
        ui.sala(a, Mn, {
          codigo: Yr,
          enlace,
          conectado,
          pares: red?.estado.pares.size ?? 0,
          donde: e =>
            e.sitio ? [lugar[e.sitio].n, Math.hypot(lugar[e.sitio].x, lugar[e.sitio].z)] : ['Sabana Norte', 0],
        });
      }
    } else if (ui.abierto === 'sala') {
      ui.cerrar();
    }
  }
}
function alEvento(a, e) {
  if (a) {
    if (a.t === 'rol') {
      if (a.id === Mn) {
        Qh(a.rol);
        if (a.rol && e.fase === 'trabajo') {
          jh();
        }
      } else {
        avatares.quitar('j:' + a.id);
      }
      if (a.rol) {
        avatares.quitar('b:' + a.rol);
      }
    } else if (a.t === 'sale') {
      avatares.quitar('j:' + a.id);
    } else if (a.t === 'empezar') {
      ui.cerrar();
      jh();
    } else if (a.t === 'reposta') {
      Ra = null;
      tm = false;
    } else if (a.t === 'reiniciar') {
      if (Math.hypot(jugador.x - barrio.estacionado.x, jugador.z - barrio.estacionado.z) > 150) {
        jh();
        jugador.y = altura(jugador.x, jugador.z);
      }
      bots.B.clear();
    } else if ((a.t === 'baja' && a.id === Mn) || (a.t === 'aparca' && Lu >= 0)) {
      let [t, , n] = Uu[Lu] ?? Uu[0];
      pickup.local(Math.sign(t) * 1.8, 0, n, cn);
      jugador.x = cn.x;
      jugador.z = cn.z;
      Lu = -1;
    } else if (a.t === 'hecho') {
      ui.avisar(`\u2713 <b>${escaparHtml(ROLES[a.rol]?.corto)}</b>: ${escaparHtml(PASOS[a.paso]?.nombre)}`);
      (RT[a.paso] ?? sonidos.ok)();
      if (a.paso === trabajoActual(e).viaje && e.pickup.chofer === Mn) {
        ob();
      } else if (a.paso === trabajoActual(e).viaje && li() && !e.pickup.pasajeros.includes(Mn) && Wr('camion') > 150) {
        let t = obra.puesto(li(), 'camion');
        jugador.x = t.x;
        jugador.z = t.z;
        jugador.y = altura(jugador.x, jugador.z);
        jugador.vx = jugador.vz = 0;
      }
      if (PASOS[a.paso]?.dicta) {
        ui.avisar(
          `\u{1F4FB} <b>${escaparHtml(ROLES[a.rol]?.corto)}</b>: ${escaparHtml(PASOS[a.paso].dicta)}`,
          'radio',
          12,
        );
      }
      if (e.fase === 'fin') {
        setTimeout(sonidos.logro, 600);
      }
      if ((e.fase === 'fin' || M1(e, a.paso)) && li() === 'liniero') {
        jugador.x = obra.zonas.poste.x;
        jugador.z = obra.zonas.poste.z;
        jugador.y = altura(jugador.x, jugador.z);
      }
      if (ui.paso?.id === a.paso) {
        ui.cerrar();
      }
    } else if (a.t === 'falta') {
      sonidos.error();
      ui.avisar(
        `\u26A0 <b>${escaparHtml(ROLES[a.rol]?.corto)}</b>: ${escaparHtml(a.texto)}<small>${escaparHtml(a.ref)}</small>`,
        'falta',
        9,
      );
      ui.fallo(a, e);
    }
  } else {
    for (let t of [...avatares.mapa.keys()]) {
      if (/^[jb]:/.test(t)) {
        avatares.quitar(t);
      }
    }
    if (rol && e.jugadores[Mn]?.rol !== rol) {
      if (!e.jugadores[Mn]) {
        sesion.proponer({
          t: 'entra',
          nombre: ui.nombre,
        });
      }
      sesion.proponer({
        t: 'rol',
        rol,
      });
    }
    Qh(li());
  }
  dm();
}
const Jr = new Clock();
const yl = new Vector3(1000000000, 0, 0);
const qr = [];
const ro = new Proxy(
  {},
  {
    get: (a, e) => CONTROLES[e]?.accion ?? 'E',
  },
);
const Iu = {
  mesa: 'la mesa de empalme',
  bobina: 'la bobina, junto a P04,',
  calle: 'el cruce de la calle',
  pickup: 'el pick-up',
  poste: 'el poste',
  camion: 'el pick-up',
  carrete: 'la bobina, antes de P1,',
  poste1: 'P1',
  poste2: 'P2',
  poste3: 'P3',
  poste4: 'P4',
};
const RT = {
  e_senal: sonidos.cono,
  e_bajar: sonidos.cuerda,
  e_fusion: sonidos.clip,
  e_refusion: sonidos.clip,
  e_cierre: sonidos.metal,
  e_fijar: sonidos.clip,
  t_conos: sonidos.cono,
  t_guia: sonidos.cuerda,
  t_cruzar: sonidos.cuerda,
  t_polea: sonidos.metal,
  t_tension: sonidos.cuerda,
  t_preformado: sonidos.clip,
  t_subir: sonidos.clip,
  perimetro: sonidos.cono,
  cuerda_extension: sonidos.cuerda,
  tensar: sonidos.cuerda,
  amarre_medio: sonidos.cuerda,
  colocar: sonidos.metal,
  tomar: sonidos.metal,
  carrito: sonidos.clip,
  faja: sonidos.clip,
  linea_vida: sonidos.clip,
  llegada: sonidos.metal,
};
const um = [
  ['pickup', 'El pick-up'],
  ['poste', 'El poste de trabajo'],
  ...['cartago', 'limon', 'liberia', 'fortuna', 'puntarenas', 'sanisidro', 'penasblancas', 'canoas'].map(a => [
    a,
    LUGARES[a].n.split(' · ')[0],
  ]),
];
let H1 = 0;
let Lu = -1;
const CT = 6000;
let Ra = null;
let Ii = 0;
let tm = false;
const Uu = [
  [-0.45, 0, 1.75],
  [0.45, 0, 1.05],
  [-0.45, 0, 1.05],
  [-0.15, 0, 1.05],
];
const k1 = [0.45, 0, 1.75];
function ob() {
  sesion.proponer({
    t: 'aparca',
    x: +pickup.st.x.toFixed(2),
    z: +pickup.st.z.toFixed(2),
    r: +pickup.st.rumbo.toFixed(3),
    gas: +(Ra ?? sesion.E.pickup.gas).toFixed(3),
  });
  Ii = 0;
  pickup.local(1.8, 0, 1.75, cn);
  jugador.x = cn.x;
  jugador.z = cn.z;
}
let Fu = 0;
let $h = 0;
let qh = 0;
let V1 = 0;
let nm = 0;
let rb = 0;
let qa = '';
let j1 = '';
let $r = -1;
let donde = '';
const Wh = (a, e) => Math.atan2(Math.sin(e - a), Math.cos(e - a));
const PT = a => {
  let e = jugadorConRol(sesion.E, a);
  return avatares.mapa.get(e ? 'j:' + e : 'b:' + a);
};
const Do = a => (a === li() ? jugador : (sesion.anfitrion() && bots.B.get(a)) || PT(a));
const am = (a, e) => Math.hypot(a.x - obra.zonas[e].x, a.z - obra.zonas[e].z);
const Wr = a => am(jugador, a);
function IT() {
  let a = lugares[0];
  let e = Infinity;
  for (let n of lugares) {
    let i = Math.hypot(jugador.x - n.x, jugador.z - n.z);
    if (i < e) {
      e = i;
      a = n;
    }
  }
  return (
    (carreteras.cerca(jugador.x, jugador.z, Zh).dist < 9 ? carreteras.rutas[Zh.ruta].n + ' · ' : '') +
    (e < Math.max(90, a.r + 40)
      ? a.n
      : `${a.n} a ${e < 1000 ? Math.round(e / 10) * 10 + ' m' : (e / 1000).toFixed(1).replace('.', ',') + ' km'}`)
  );
}
let oa = null;
let nav = null;
let Xh = '';
let $1 = 0;
let im = 0;
let om = 0;
let q1 = 0;
let W1 = 0;
const pm = a =>
  oa ??
  (trabajoActual(a).sitio &&
  a.fase === 'trabajo' &&
  Math.hypot(jugador.x - obra.zonas.poste1.x, jugador.z - obra.zonas.poste1.z) > 25
    ? obra.zonas.poste1
    : null);
function Sl(a, e, t) {
  let n = pm(a);
  if (!n) {
    nav = null;
    Xh = '';
    return;
  }
  let i = n.x + ',' + n.z;
  if (t || i !== Xh || (e - $1 > 2 && Math.hypot(jugador.x - im, jugador.z - om) > 30)) {
    Xh = i;
    $1 = e;
    im = jugador.x;
    om = jugador.z;
    nav = rutaEntre(vT, jugador.x, jugador.z, n.x, n.z);
  }
}
const sb = a => {
  let e = pm(a);
  if (nav && e) {
    return [[jugador.x, jugador.z], ...nav.pts, [e.x, e.z]];
  } else {
    return null;
  }
};
const X1 = a => (a >= 1000 ? (a / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(a) + ' m');
function FT(a) {
  let e = pm(a);
  if (!e) {
    return 'Toca o haz clic en el mapa para marcar un destino.';
  }
  let t = nav ? Math.max(0, nav.dist - Math.hypot(jugador.x - im, jugador.z - om)) : 0;
  return `${oa ? 'Destino marcado' : 'Destino del trabajo'}: ${nav ? 'por carretera ' + X1(t) : 'sin ruta por carretera'} (en l\xEDnea recta ${X1(Math.hypot(jugador.x - e.x, jugador.z - e.z))})`;
}
function abrirMapa() {
  mapa.reiniciar();
  Sl(sesion.E, Jr.elapsedTime, true);
  ui.mapa({
    pintar: a => mapa.dibujar(a, cb(sesion.E), sb(sesion.E)),
    texto: () => FT(sesion.E),
    zoom: mapa.zoom,
    pan: mapa.pan,
    clic: (a, e) => {
      oa = oa && mapa.toca(a, e, oa) ? null : mapa.aMundo(a, e);
      Sl(sesion.E, Jr.elapsedTime, true);
    },
    quitar: () => {
      oa = null;
      Sl(sesion.E, Jr.elapsedTime, true);
    },
  });
}
function cb(a) {
  let e = [
    {
      x: jugador.x,
      z: jugador.z,
      color: '#FFD627',
      rumbo: jugador.rumbo,
    },
    {
      x: pickup.st.x,
      z: pickup.st.z,
      color: '#fff',
    },
  ];
  for (let t in ROLES) {
    let n = t !== li() && Do(t);
    if (n) {
      e.push({
        x: n.x,
        z: n.z,
        color: '#' + ROLES[t].camisa.toString(16).padStart(6, '0'),
      });
    }
  }
  if (trabajoActual(a).sitio && a.fase === 'trabajo') {
    e.push({
      x: obra.zonas.poste1.x,
      z: obra.zonas.poste1.z,
      color: '#FF5A1F',
    });
  }
  for (let t of gasolineras.lista) {
    e.push({
      x: t.x,
      z: t.z,
      icono: '⛽',
    });
  }
  if (oa) {
    e.push({
      x: oa.x,
      z: oa.z,
      color: '#FF2FA0',
      pin: true,
    });
  }
  return e;
}
terreno.cada(jugador.x, jugador.z, true);
document.getElementById('cargando')?.remove();
function db() {
  requestAnimationFrame(db);
  let a = Math.min(0.05, Jr.getDelta()) * ajustes.tiempo;
  let e = Jr.elapsedTime;
  let t = performance.now();
  let n = Zr.leer(a);
  qa = n.origen;
  sesion.cada();
  let i = sesion.E;
  let o = li();
  let r = !!ui.abierto;
  let s = i.pickup;
  let l = s.chofer === Mn;
  let c = s.pasajeros.indexOf(Mn);
  let u = l || c >= 0;
  ui.navegar(n);
  ui.mando(n, a);
  let d = i.fase === 'trabajo' && !!trabajoActual(i).viaje && siguientePaso(i)?.id === trabajoActual(i).viaje;
  let f = Math.hypot(pickup.st.x - barrio.estacionado.x, pickup.st.z - barrio.estacionado.z) > 25;
  let p =
    d && !f
      ? Object.keys(ROLES).filter(C => {
          let $ = jugadorConRol(i, C);
          if ($) {
            return $ !== s.chofer && !s.pasajeros.includes($);
          } else {
            return Do(C)?.pose !== 'o';
          }
        })
      : [];
  if (r) {
    if ((n.mapa && ui.abierto === 'mapa') || (n.pausa && ui.abierto === 'pausa')) {
      ui.cerrar();
    }
    n.mx = n.mz = n.gx = n.gy = 0;
    n.accion = n.vista = false;
    if (i.fase === 'sala') {
      jugador.guinada += a * 0.05;
    }
  } else if (n.pausa) {
    ui.pausa(ajustes, um, sesion.E);
  } else if (n.radio && i.fase === 'trabajo' && o) {
    ui.radio(i);
  } else if (n.mapa && i.fase !== 'sala') {
    abrirMapa();
  }
  if (!l) {
    Ra = null;
  }
  if (l) {
    if (p.length && Math.abs(pickup.st.v) < 0.5) {
      n.mz = 0;
    }
    let C = Gu(pickup.st.x, pickup.st.z) || carreteras.cerca(pickup.st.x, pickup.st.z, Zh).dist < 5;
    if (Ra === null) {
      Ra = s.gas;
    }
    pickup.conducir(a, n, C, terreno.limites, Ra <= 0);
    Ra = Math.max(0, Ra - (Math.abs(pickup.st.v) * a) / CT);
    if (Ra < 0.15 && !tm) {
      tm = true;
      ui.avisar('⛽ <b>Queda poco combustible</b>: busca una gasolinera (⛽ en el mapa)', 'falta', 6);
      sonidos.alerta();
    }
    resolver(pickup.st, 1.3);
    pueblos.empujar(pickup.st, 1.4);
  } else if (s.chofer) {
    pickup.seguir(a);
  } else if (s.x === null && obra.parqueo && i.fase === 'trabajo' && i.hechos[trabajoActual(i).viaje]) {
    pickup.fijar(obra.parqueo.x, obra.parqueo.z, obra.parqueo.r);
  } else if (s.x === null) {
    pickup.fijar(barrio.estacionado.x, barrio.estacionado.z, barrio.estacionado.rumbo);
  } else {
    pickup.fijar(s.x, s.z, s.r);
  }
  pickup.asentar();
  if (n.vista) {
    jugador.primera = !jugador.primera;
  }
  jugador.guinada -= n.gx;
  jugador.cabeceo = Math.max(
    jugador.primera ? -1.3 : -1.05,
    Math.min(jugador.primera ? 1.3 : 0.55, jugador.cabeceo + n.gy),
  );
  if (l && !n.gx && Math.abs(pickup.st.v) > 0.5) {
    jugador.guinada += Wh(jugador.guinada, pickup.st.rumbo + Math.PI) * Math.min(1, a * 2.5);
  }
  let x = Math.sin(jugador.guinada);
  let y = Math.cos(jugador.guinada);
  let m = n.correr ? 3.9 : 1.7;
  let h = 1 - Math.exp(-a * 10);
  let _ = obra.cargando(i) && /^auxiliar/.test(o ?? '');
  let b = _ ? 'c' : 'i';
  let g = 0;
  if (u) {
    pickup.local(...(l ? k1 : Uu[c]), cn);
    jugador.x = cn.x;
    jugador.z = cn.z;
    jugador.y = pickup.st.y;
    jugador.vx = jugador.vz = 0;
    jugador.rumbo = pickup.st.rumbo;
    b = 'o';
    if (!l && Math.abs(pickup.st.v) > 0.5 && !n.gx) {
      jugador.guinada += Wh(jugador.guinada, pickup.st.rumbo + Math.PI) * Math.min(1, a * 2.5);
    }
    Lu = l ? -1 : c;
  } else if (o === 'liniero' && oo(i) && i.fase === 'trabajo') {
    let C = obra.puestoLiniero();
    jugador.x = C.x;
    jugador.z = C.z;
    jugador.y = C.y;
    jugador.vx = jugador.vz = 0;
    jugador.rumbo = obra.rumbo;
    jugador.fase = C.fase;
    b = C.pose;
  } else {
    let C = _ ? Math.min(m, 1.7) : ajustes.volar ? m * 6 : m;
    let $ = terreno.limites;
    jugador.vx += ((y * n.mx - x * n.mz) * C - jugador.vx) * h;
    jugador.vz += ((-x * n.mx - y * n.mz) * C - jugador.vz) * h;
    jugador.x = Math.max($.x0, Math.min($.x1, jugador.x + jugador.vx * a));
    jugador.z = Math.max($.z0, Math.min($.z1, jugador.z + jugador.vz * a));
    if (!ajustes.volar) {
      resolver(jugador, 0.32);
      pickup.empujar(jugador, 0.32);
      pueblos.empujar(jugador, 0.32);
    }
    obra.restringir(i, o, jugador, Do);
    jugador.y += (altura(jugador.x, jugador.z) - jugador.y) * Math.min(1, a * 14);
    g = Math.hypot(jugador.vx, jugador.vz);
    if (jugador.primera) {
      jugador.rumbo = Math.atan2(-x, -y);
    } else if (g > 0.3) {
      jugador.rumbo += Wh(jugador.rumbo, Math.atan2(jugador.vx, jugador.vz)) * Math.min(1, a * 12);
    }
    jugador.fase += g * a * (n.correr ? 3.1 : 4.19);
    if (Math.floor(jugador.fase / Math.PI) !== H1) {
      H1 = Math.floor(jugador.fase / Math.PI);
      if (g > 0.4) {
        sonidos.paso();
      }
    }
  }
  via.aVia(jugador.x, jugador.z, jugador);
  si.raiz.position.set(jugador.x, jugador.y, jugador.z);
  si.raiz.rotation.y = jugador.rumbo;
  si.pose({
    tipo: ACCIONES_AVATAR[b] ?? (g > 0.25 ? 'caminar' : 'idle'),
    fase: jugador.fase,
    t: e,
    dt: a,
  });
  jugador.dist += ((jugador.primera ? 0 : u ? 8.5 : 4.2) - jugador.dist) * Math.min(1, a * 9);
  let S = Math.cos(jugador.cabeceo);
  let A = (u ? 0 : 0.45) * Math.min(1, jugador.dist);
  if (u) {
    let [C, , $] = l ? k1 : Uu[c];
    pickup.local(jugador.primera ? C : 0, jugador.primera ? 2 : 2.7, jugador.primera ? $ : 0, cn);
  } else {
    cn.set(jugador.x, jugador.y + 1.62, jugador.z);
  }
  camara.rotation.set(jugador.cabeceo, jugador.guinada, 0, 'YXZ');
  camara.position.set(
    cn.x + x * S * jugador.dist + y * A,
    cn.y - Math.sin(jugador.cabeceo) * jugador.dist,
    cn.z + y * S * jugador.dist - x * A,
  );
  camara.position.y = Math.max(camara.position.y, altura(camara.position.x, camara.position.z) + 0.4);
  camara.updateMatrixWorld();
  si.raiz.visible = jugador.dist > 0.7 && !u;
  terreno.cada(jugador.x, jugador.z);
  for (let C of MT) {
    C.d += C.s * C.v * a;
    if (C.d > via.largo - 8) {
      C.s = -1;
    } else if (C.d < 8) {
      C.s = 1;
    }
    via.en(C.d, C.a, Vh);
    avatares.fijar(C.id, Vh.x, Vh.z, undefined, C.op);
  }
  bots.cada(a, i, Do);
  for (let C of bots.B.values()) {
    if (sesion.anfitrion()) {
      avatares.fijar('b:' + C.rol, C.x, C.z, C.rumbo, Kh(C.rol), C.y, C.pose);
    } else {
      let $ = avatares.mapa.get('b:' + C.rol);
      if ($) {
        C.x = $.x;
        C.z = $.z;
        C.y = $.y;
        C.rumbo = $.rumbo;
      }
    }
  }
  avatares.cada(a, e, camara);
  qr.length = 0;
  qr.push(jugador);
  for (let C of avatares.mapa.values()) {
    via.aVia(C.x, C.z, C);
    qr.push(C);
  }
  trafico.cada(a, qr);
  let T = vida.cada(
    a,
    camara,
    jugador.x,
    jugador.z,
    [jugador, pickup.st],
    ajustes.lluvia === 'auto' ? null : ajustes.lluvia === 'sí' ? 1 : 0,
  );
  flota.actualizar();
  let v = Math.max(T.lluvia * 0.8, T.niebla);
  escena.fog.far = 4200 - v * 3700;
  escena.fog.near = 220 - v * 180;
  if (Bu) {
    Bu.cada(camara, v, kh);
  } else {
    escena.background.copy(ET).lerp(kh, v);
  }
  escena.fog.color.copy(ST).lerp(kh, v);
  Xn.intensity = 2.7 - T.lluvia * 1.6;
  let E = cargaPendiente(i);
  if (sesion.anfitrion() && E && obra.llego(Do)) {
    sesion.proponer({
      t: 'auto',
      paso: E[2],
    });
  }
  let M = d ? trabajoActual(i).viaje : null;
  if (
    M &&
    sesion.anfitrion() &&
    ((am(pickup.st, 'poste1') < 25 && Math.abs(pickup.st.v) < 2) || !Object.values(i.jugadores).some(C => C.rol))
  ) {
    sesion.proponer({
      t: 'auto',
      paso: M,
    });
  }
  obra.cada(a, e, i, Do, pickup);
  let I = '';
  let P = null;
  let G = false;
  let N = null;
  let L = null;
  if (c >= 0) {
    I = `De pasajero \xB7 ${Math.round(Math.abs(pickup.st.v) * 3.6)} km/h`;
    P = Math.abs(pickup.st.v) < 2 ? `${ro[qa]} \xB7 Bajar del pick-up` : null;
    if (n.accion && P) {
      sesion.proponer({
        t: 'baja',
      });
    }
  } else if (l) {
    I = `Al volante \xB7 ${Math.round(Math.abs(pickup.st.v) * 3.6)} km/h`;
    P = Math.abs(pickup.st.v) < 2 ? `${ro[qa] ?? 'E'} \xB7 Bajar del pick-up` : null;
    if (Math.abs(pickup.st.v) < 0.5 && (Ra ?? s.gas) < 0.99 && gasolineras.cerca(pickup.st.x, pickup.st.z)) {
      if (Ii) {
        P = null;
        I = 'Llenando el tanque…';
        Ii += a;
        if (Ii >= 3) {
          Ii = 0;
          sesion.proponer({
            t: 'reposta',
          });
          sonidos.ok();
          ui.avisar(`\u26FD Tanque lleno<small>${escaparHtml(NORMA.sv_revision)}</small>`, '', 6);
        }
      } else {
        P = `${ro[qa] ?? 'E'} \xB7 Llenar el tanque`;
        if (n.accion) {
          Ii = 0.001;
          sonidos.presion();
          n.accion = false;
        }
      }
    } else {
      Ii = 0;
    }
    if (p.length) {
      I += ` \xB7 espera: faltan ${p.length} por subir (${p.map($ => ROLES[$].corto).join(', ')})`;
    } else if (M) {
      I += ` \xB7 a ${Iu.poste1} en ${lugar[trabajoActual(i).sitio].n}: ${Math.round(am(pickup.st, 'poste1'))} m, y detente ah\xED`;
      N = 'poste1';
    }
    if (n.accion && P) {
      ob();
    }
  } else if (i.fase === 'trabajo' && o) {
    let C = Re => (Re.lugar === 'arriba' ? o === 'liniero' && obra.subida >= 1 : Wr(Re.lugar) < 4.2);
    let $ = pendientes(i, o);
    let le = $.find(Re => !Re.bloqueo);
    L = $.find(Re => Re.paso.id === 'perimetro' && !Re.bloqueo);
    let be = $.find(Re => !Re.bloqueo && C(Re.paso) && Re !== L) ?? $.find(Re => C(Re.paso) && Re !== L);
    let Oe = L && !r ? obra.conoCerca(jugador.x, jugador.z) : -1;
    if (Oe >= 0) {
      P = `${ro[qa] ?? 'E'} \xB7 Poner un cono aqu\xED`;
      if (n.accion) {
        sonidos.cono();
        if (obra.ponerCono(Oe) === 4) {
          ui.decision(L.paso, i);
        }
        n.accion = false;
      }
    } else if (L && !r && obra.conosPuestos === 4 && Wr('poste') < 6) {
      Oe = 4;
      P = `${ro[qa] ?? 'E'} \xB7 Tender la cinta`;
      if (n.accion) {
        ui.decision(L.paso, i);
        n.accion = false;
      }
    }
    if (M && s.chofer) {
      I = `S\xFAbete al pick-up: la cuadrilla viaja junta a ${lugar[trabajoActual(i).sitio].n}${p.length > 1 ? ` \xB7 faltan ${p.length}` : ''}`;
    } else if (M) {
      I = `Maneja el pick-up con la cuadrilla hasta ${Iu.poste1} en ${lugar[trabajoActual(i).sitio].n} y detente ah\xED \xB7 ${Math.round(Wr('poste1'))} m (M: mapa)`;
      N = 'poste1';
    } else if (_) {
      I = `Lleva la escalera a ${Iu[E[3]]} con tu compa\xF1ero \xB7 ${Math.round(Wr(E[3]))} m`;
      N = E[3];
    } else if (le) {
      let Re = C(le.paso) || le.paso.lugar === 'arriba';
      I = `Tu tarea: ${le.paso.nombre}${Re ? '' : ` \xB7 ${Iu[le.paso.lugar]} est\xE1 a ${Math.round(Wr(le.paso.lugar))} m`}`;
      N = Re ? null : le.paso.lugar;
      if (le === L) {
        I += ' · pon un cono en cada esquina marcada';
      }
    } else {
      let Re = siguientePaso(i);
      I = Re ? `Espera: ${ROLES[Re.rol].corto} \u2192 ${Re.nombre}` : 'Trabajo terminado';
    }
    if (be && !r && Oe < 0) {
      if (be.bloqueo && i.modo === 'aprendiz') {
        P = `\u{1F512} Antes: ${be.bloqueo.nombre} (${ROLES[be.bloqueo.rol].corto})`;
        G = true;
      } else {
        P = `${ro[qa] ?? 'E'} \xB7 ${be.paso.accion}`;
      }
      if (n.accion) {
        if (G) {
          ui.avisar(
            `\u{1F512} Primero: <b>${escaparHtml(be.bloqueo.nombre)}</b> (${escaparHtml(ROLES[be.bloqueo.rol].corto)})`,
            '',
            3,
          );
        } else if (be.paso.opciones && !be.bloqueo) {
          ui.decision(be.paso, i);
        } else {
          sesion.proponer({
            t: 'intento',
            paso: be.paso.id,
          });
        }
      }
    }
  } else if (i.fase === 'trabajo') {
    I = 'Observando: los compañeros automáticos hacen el trabajo';
  } else if (i.fase === 'fin') {
    I = 'Trabajo terminado';
  }
  obra.armar(!!L);
  if (
    !u &&
    !P &&
    !r &&
    o &&
    s.chofer &&
    s.pasajeros.length < 4 &&
    Math.hypot(jugador.x - pickup.st.x, jugador.z - pickup.st.z) < 3.6 &&
    Math.abs(pickup.st.v) < 2
  ) {
    P = `${ro[qa]} \xB7 Subir al pick-up`;
    if (n.accion) {
      sesion.proponer({
        t: 'sube',
      });
    }
  }
  if (
    !u &&
    !P &&
    !r &&
    o &&
    trabajoTerminado(i) &&
    !s.chofer &&
    (o !== 'liniero' || !oo(i) || i.fase !== 'trabajo') &&
    !_ &&
    Math.hypot(jugador.x - pickup.st.x, jugador.z - pickup.st.z) < 3.6
  ) {
    P = `${ro[qa] ?? 'E'} \xB7 Manejar el pick-up`;
    if (n.accion) {
      sesion.proponer({
        t: 'conduce',
      });
    }
  }
  obra.marcar(N);
  let V = l ? Math.min(1, (Ra ?? s.gas) + (Ii ? ((1 - (Ra ?? s.gas)) * Ii) / 3 : 0)) : null;
  let Y = `${i.n}|${I}|${P}|${o}|${donde}|${V === null ? '' : Math.round(V * 50)}`;
  if (i.fase === 'sala') {
    ui.ocultarTablero();
  } else if (Y !== j1) {
    j1 = Y;
    ui.tablero(i, o, I, P, G, donde, V);
  }
  if (i.fase === 'fin') {
    if ($r < 0) {
      $r = e;
    }
    if ($r !== null && e - $r > 3.5 && !ui.abierto && !Yh) {
      ui.fin(i);
      $r = null;
    }
  } else {
    $r = -1;
  }
  let U = [];
  if (i.fase !== 'sala') {
    for (let C in ROLES) {
      if (C === o) {
        continue;
      }
      let $ = Do(C);
      if (!$) {
        continue;
      }
      cn.set($.x, ($.y ?? 0.15) + 2.02, $.z);
      let le = cn.distanceTo(camara.position);
      cn.project(camara);
      let be = jugadorConRol(i, C);
      U.push({
        visible: !r && cn.z < 1 && le < 45 && Math.abs(cn.x) < 1.05 && (!be || be !== s.chofer) && $.pose !== 'o',
        x: ((cn.x + 1) / 2) * innerWidth,
        y: ((1 - cn.y) / 2) * innerHeight,
        texto: `${ROLES[C].icono} ${ROLES[C].corto}${be ? ' · ' + i.jugadores[be].nombre : ''}`,
      });
    }
  }
  ui.etiquetas(U);
  sonido.cada(l || s.chofer ? pickup.st.v : null);
  nb.hidden = sonido.activo;
  if (l && n.bocina) {
    sonidos.bocina();
  }
  let W = 0;
  if (!SOMBRAS_REALES) {
    for (let C of qr) {
      if (C !== jugador || !u) {
        _l.fijar(W++, C.x, altura(C.x, C.z), C.z, 0.62);
      }
    }
  }
  if (!SOMBRAS_REALES) {
    for (let C of trafico.todos) {
      _l.fijar(W++, C.x, 0, C.z, 2.3, 4.9, C.rumbo);
    }
  }
  if (!SOMBRAS_REALES) {
    _l.fijar(W++, pickup.st.x, pickup.st.y, pickup.st.z, 2.6, 6.4, pickup.st.rumbo);
  }
  _l.listo(W);
  if (!Ou && Math.hypot(jugador.x - yl.x, jugador.z - yl.z) > (SOMBRAS_REALES ? 5 : 14)) {
    yl.set(jugador.x, jugador.y, jugador.z);
    Xn.target.position.copy(yl);
    Xn.position.copy(yl).addScaledVector(sm, 120);
    Xn.target.updateMatrixWorld();
    renderer.shadowMap.needsUpdate = true;
  }
  if (red && e - V1 > 0.1) {
    V1 = e;
    let C = {
      t: 'p',
      x: +jugador.x.toFixed(2),
      z: +jugador.z.toFixed(2),
      y: +jugador.y.toFixed(2),
      r: +jugador.rumbo.toFixed(2),
      o: b,
    };
    if (l) {
      C.c = [+pickup.st.x.toFixed(2), +pickup.st.z.toFixed(2), +pickup.st.rumbo.toFixed(3), +pickup.st.v.toFixed(1)];
    }
    if (sesion.anfitrion()) {
      C.n = i.n;
      C.h = sesion.huella;
      if (bots.B.size) {
        C.b = [...bots.B.values()].map($ => [
          $.rol,
          +$.x.toFixed(2),
          +$.z.toFixed(2),
          +$.y.toFixed(2),
          +$.rumbo.toFixed(2),
          $.pose,
        ]);
      }
    }
    if (o || sesion.anfitrion()) {
      red.enviar(C);
    }
  }
  if (e - q1 > 0.1) {
    q1 = e;
    if (oa && Math.hypot(jugador.x - oa.x, jugador.z - oa.z) < 25) {
      oa = null;
      ui.avisar('🏁 Llegaste al destino que marcaste');
    }
    Sl(i, e, false);
    ui.mini.hidden = r || i.fase === 'sala';
    if (!ui.mini.hidden) {
      mapa.mini(ui.mini, u ? 400 : 150, jugador, cb(i), sb(i), jugador.guinada);
      W1 = jugador.guinada;
    }
  }
  if (!ui.mini.hidden) {
    ui.mini.style.transform = `rotate(${jugador.guinada - W1}rad)`;
  }
  renderer.render(escena, camara);
  $h += performance.now() - t;
  Fu++;
  if (e - qh >= 1) {
    nm = Fu / (e - qh);
    rb = $h / Fu;
    Fu = 0;
    $h = 0;
    qh = e;
    if (nm < 27 && Fi > lo.minPixelRatio) {
      Fi = Math.max(lo.minPixelRatio, Fi - 0.15);
      renderer.setPixelRatio(Fi);
    }
    donde = IT();
    tb.escribir(info().texto);
    if (red && !red.estado.presencia && e > 6) {
      sesion.jugarSolo();
    }
    let C = !red || red.estado.presencia || e > 6;
    let $ = red?.estado.pares.size ?? 0;
    if (C !== conectado || $ !== G1) {
      conectado = C;
      G1 = $;
      dm();
    }
    if (Yh && i.fase === 'sala' && sesion.anfitrion()) {
      if (parametros.has('trabajo')) {
        sesion.proponer({
          t: 'trabajo',
          trabajo: parametros.get('trabajo'),
        });
      }
      sesion.proponer({
        t: 'empezar',
        demo: true,
      });
    }
  }
}
function info() {
  let a = renderer.info.render;
  let e = red ? [...red.estado.pares.values()] : [];
  let t = e.filter(o => o.directo);
  let n = sesion.E;
  let i = {
    fps: Math.round(nm),
    ms: +rb.toFixed(1),
    llamadas: a.calls,
    triangulos: a.triangles,
    pixeles: +Fi.toFixed(2),
    entrada: qa,
    vista: jugador.primera ? '1.ª persona' : '3.ª persona',
    x: jugador.x,
    z: jugador.z,
    y: jugador.y,
    d: jugador.d,
    a: jugador.a,
    donde,
    red: red?.estado.ws ?? 'apagada',
    rtt: red?.estado.rtt,
    pares: e.length,
    directos: t.length,
    personas: qr.length,
    autos: trafico.todos.length,
    fase: n.fase,
    rol: li(),
    hechos: Object.keys(n.hechos).length,
    trabajo: n.trabajo,
    pasos: pasosActuales(n).length,
    seguridad: puntajeSeguridad(n),
    faltas: n.eventos.filter(o => o.tipo === 'falta').length,
    anfitrion: sesion.anfitrion(),
    panel: ui.abierto,
    clima: `${vida.clima.region}${vida.clima.lluvia > 0.1 ? ', lloviendo' : ''}${vida.clima.niebla > 0.2 ? ', neblina' : ''}`,
    autosRuta: vida.autos.filter(o => o.vivo).length,
    chofer: n.pickup.chofer === Mn,
    pasajero: n.pickup.pasajeros.includes(Mn),
    velocidad: pickup.st.v,
  };
  i.texto = [
    'Cuadrilla Segura · Mundo',
    `${i.fps} cuadros/s \xB7 ${i.ms} ms por cuadro (CPU)`,
    `${i.llamadas} llamadas de dibujo \xB7 ${Math.round(i.triangulos / 1000)} mil tri\xE1ngulos`,
    `resoluci\xF3n \xD7${i.pixeles} \xB7 sombra ${lo.sombra} \xB7 ${lo.movil ? (lo.bajo ? 'teléfono modesto' : 'teléfono') : 'escritorio'}`,
    `${i.personas} personas \xB7 ${i.autos} autos \xB7 ${i.vista} \xB7 ${i.entrada}`,
    `red: ${i.red}${i.rtt != null ? ` \xB7 ida y vuelta ${Math.round(i.rtt)} ms` : ''}${i.anfitrion ? ' · anfitrión' : ''}`,
    `otros jugadores: ${i.pares}${i.pares ? ` (${i.directos} con enlace directo${t[0]?.rtt != null ? `, ${Math.round(t[0].rtt)} ms` : ''})` : ''}`,
    `trabajo: ${i.fase} \xB7 ${i.hechos}/${i.pasos} pasos \xB7 seguridad ${i.seguridad}`,
    `clima: ${i.clima} \xB7 ${i.autosRuta} veh\xEDculos en las rutas`,
    `\u{1F4CD} ${i.donde} \xB7 ${Math.round(i.x)}, ${Math.round(i.z)} \xB7 altura ${i.y.toFixed(1)} m`,
  ].join(`
`);
  return i;
}
const colisiones = (() => {
  let a = [];
  let e = {};
  let t = (o, r) => {
    via.en(o, r, e);
    return [e.x, 0.3, e.z];
  };
  for (let o of barrio.cajas) {
    let r = [t(o.d0, o.a0), t(o.d1, o.a0), t(o.d1, o.a1), t(o.d0, o.a1)];
    for (let s = 0; s < 4; s++) {
      a.push(...r[s], ...r[(s + 1) % 4]);
    }
  }
  for (let o of barrio.circulos) {
    for (let r = 0; r < 8; r++) {
      let s = (r * Math.PI) / 4;
      let l = s + Math.PI / 4;
      a.push(
        o.x + Math.cos(s) * o.r,
        0.3,
        o.z + Math.sin(s) * o.r,
        o.x + Math.cos(l) * o.r,
        0.3,
        o.z + Math.sin(l) * o.r,
      );
    }
  }
  let n = new BufferGeometry();
  n.setAttribute('position', new Float32BufferAttribute(a, 3));
  let i = new LineSegments(
    n,
    new LineBasicMaterial({
      color: 16723285,
      depthTest: false,
    }),
  );
  i.renderOrder = 9;
  i.visible = false;
  escena.add(i);
  return i;
})();
ab();
document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && !ui.abierto && sesion.E.fase !== 'sala') {
    ui.pausa(ajustes, um, sesion.E);
  }
});
globalThis.__mundo = {
  vida,
  J: jugador,
  info,
  renderer,
  gasolineras,
  ajustes,
  sonido,
  colisiones,
  pueblos,
  rotulos,
  pendientes,
  ordenOpciones,
  red,
  avatares,
  entrada: Zr,
  via,
  barrio,
  trafico,
  obra,
  bots,
  ui,
  terreno,
  carreteras,
  pickup,
  lugar,
  altura,
  camara,
  CARRIL: jd,
  mapa,
  abrirMapa,
  fijarDestino: (a, e) => {
    oa =
      a == null
        ? null
        : {
            x: a,
            z: e,
          };
    Sl(sesion.E, Jr.elapsedTime, true);
  },
  get nav() {
    return nav;
  },
  get sesion() {
    return sesion;
  },
  get E() {
    return sesion.E;
  },
};
dm();
db();
