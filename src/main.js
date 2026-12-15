import './util/polyfills.js';
import {
  BoxGeometry,
  CircleGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RingGeometry,
  Vector3,
} from 'three';
import estilos from './estilos.css';
import logo from './recursos/logo.png';
import { fuentesListas } from './ui/fuentes.js';
import { ES_TACTIL, avisoGirar } from './dispositivo.js';
import {
  CURVAS,
  U1,
  alCuadro,
  animar,
  esperar,
  iniciarBucle,
  pausarPor,
  reloj,
  temporizador,
  transicion,
} from './motor/reloj.js';
import {
  activarMusica,
  alternarSilencio,
  fijarAmbiente,
  fijarCancion,
  fijarLluvia,
  fijarVolumen,
  iniciarAudio,
  sonidos,
} from './audio/sonido.js';
import { CAMION } from './escena/camion.js';
import { ANGULO_ESCALERA, CAM_X, CAM_Z, N_PELDANOS, PASO_PELDANO, crearMundo } from './escena/mundo.js';
import { PREFIJO, version } from './config.js';
import { CLAVE_DE_REFERENCIA, NORMA, categoriaDeFalta } from './datos/normativa.js';
import { COLORES_DIAMETRO, JORNADAS } from './datos/jornadas.js';
import { EPP } from './datos/epp.js';
import { PREGUNTAS } from './datos/preguntas.js';
import { PELIGROS } from './datos/peligros.js';
import {
  ANCLAJE_POSTE,
  ANCLAJE_RACK,
  ARGOLLAS_ARNES,
  ARGOLLA_FRENO_CUERDA,
  ARGOLLA_LINEA_VIDA,
} from './datos/anticaidas.js';
import { PREGUNTA_TRANSITO } from './jornadas/tareas.js';
import {
  eventosDurante,
  eventosLabor,
  paso,
  pasosDe,
  registrarModo,
  registrarTipo,
  registroDe,
  validarJornadas,
} from './jornadas/registro.js';
import { guardarEstrellas } from './progreso.js';
import { encolarPartida, enviarPendientes, pendientes } from './servidor/supabase.js';
import { crearInterfaz } from './ui/interfaz.js';
import { crearPlantel } from './niveles/plantel.js';
import { crearNivelDucto } from './niveles/ducto.js';
import { crearPresentacion } from './presentacion.js';
import { panelSala, pedirSala } from './sala.js';
import { abrirMarcador } from './marcador.js';
import { paginaVerificacion } from './verificar.js';
import { crearNivelTecho } from './niveles/techo.js';
import { crearNivelMedia } from './niveles/media-tension.js';
import { crearNivelPoste } from './niveles/poste.js';
import { crearNivelPoda } from './niveles/poda.js';
import { crearNivelGaleria } from './niveles/galeria.js';
import { crearNivelVial } from './niveles/vial.js';
import { crearNivelEri } from './niveles/eri.js';
import { crearNivelCala } from './niveles/cala.js';
import { crearNivelAts } from './niveles/ats.js';
import { crearNivelRecorrido } from './niveles/recorrido.js';
import { crearNivelSolar } from './niveles/solar.js';
import { crearNivelMediovano } from './niveles/mediovano.js';
import { crearNivelCielorraso } from './niveles/cielorraso.js';
import { crearNivelElectrico } from './niveles/electrico.js';
import { consejos, estrellas, m2, penalizacion, restarSeguridad, sumarSeguridad, x2 } from './puntaje.js';
const parametros = new URLSearchParams(location.search);
const $x = parametros.has('verificar');
if (parametros.has('semilla')) {
  Math.random = x2(+parametros.get('semilla') || 1);
}
const _2 = document.createElement('style');
_2.textContent = estilos;
document.head.appendChild(_2);
const raiz = document.createElement('div');
raiz.id = 'juego';
document.body.appendChild(raiz);
if (ES_TACTIL) {
  raiz.classList.add('tactil');
}
const Am = document.createElement('div');
Am.className = 'cargando';
Am.textContent = 'Preparando la cuadrilla…';
raiz.appendChild(Am);
if ($x) {
  paginaVerificacion(parametros.get('verificar')).catch(a => console.error(a));
}
const mundo = crearMundo(raiz);
const leerPreferencia = (a, e) => {
  try {
    return localStorage.getItem(PREFIJO + a) ?? e;
  } catch {
    return e;
  }
};
const guardarPreferencia = (a, e) => {
  try {
    localStorage.setItem(PREFIJO + a, e);
  } catch {}
};
const preferencias = {
  calidad: leerPreferencia('calidad', 'auto'),
  volumen: +leerPreferencia('volumen', 1),
  musica: leerPreferencia('musica', '1') === '1',
};
activarMusica(preferencias.musica);
fijarCancion('menu');
const ui = crearInterfaz(raiz, {
  autoInicio: parametros.has('auto') && !parametros.has('nivel'),
  errar: parametros.has('errar'),
  alCalidad: a => {
    preferencias.calidad = a;
    guardarPreferencia('calidad', a);
    qu = mundo.calidad(a);
  },
  alVolumen: a => {
    preferencias.volumen = a;
    guardarPreferencia('volumen', a);
    fijarVolumen(a);
  },
  alMarcador: () => abrirMarcador(ui),
});
ui.estado.capacitacion = parametros.has('capacitacion');
const { jugador, asistente, monitora, peaton } = mundo.personas;
const mezclar = a => {
  let e = [...a];
  for (let t = e.length - 1; t > 0; t--) {
    let n = Math.floor(Math.random() * (t + 1));
    [e[t], e[n]] = [e[n], e[t]];
  }
  return e;
};
const Bt = (a, e, t) => new Vector3(a, e, t);
const Wx = a => a.getWorldPosition(new Vector3());
const Ba = CAM_X;
const rn = CAM_Z;
const SUELO = mundo.NIVEL_SUELO;
const b2 = 2;
const juego = {
  nivel: null,
  seguridad: 100,
  metros: 0,
  tiempo: 0,
  corriendo: false,
  aciertos: [],
  faltas: [],
  eventos: [],
  riesgoConexion: false,
  eventoActivo: null,
  enAltura: false,
  herrajeY: 5.8,
  seguir: false,
  resultados: [],
  radarListo: true,
  tarea: -1,
  pausado: false,
  silencio: false,
  stats: {
    radar: 0,
    pistas: 0,
    stops: 0,
    stopsTarde: 0,
    prohibidos: 0,
    manualMal: 0,
  },
};
window.__juego = juego;
let Cm = null;
window.__mundo = mundo;
window.__ui = ui;
window.__reloj = reloj;
mundo.cargarNivel(JORNADAS[0]);
if (!$x) {
  iniciarBucle(mundo.render);
}
Am.remove();
U1(a => raiz.classList.toggle('en-pausa', a));
avisoGirar(raiz, a => {
  juego.girado = a;
  pausarPor('giro', a);
});
for (let a of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(a, e => e.preventDefault(), {
    passive: false,
  });
}
document.addEventListener(
  'touchmove',
  a => {
    if (a.touches.length > 1 || (a.scale ?? 1) !== 1) {
      a.preventDefault();
    }
  },
  {
    passive: false,
  },
);
addEventListener(
  'wheel',
  a => {
    if (a.ctrlKey) {
      a.preventDefault();
    }
  },
  {
    passive: false,
  },
);
addEventListener('keydown', a => {
  if ((a.ctrlKey || a.metaKey) && ['+', '-', '=', '0', 'Add', 'Subtract'].includes(a.key)) {
    a.preventDefault();
  }
});
document.addEventListener('visibilitychange', () => {
  pausarPor('oculta', document.hidden);
  if (!document.hidden && juego.corriendo && !juego.pausado && !ui.estado.auto) {
    Zx();
  }
});
{
  let a = mundo.renderer.domElement;
  let e = null;
  a.addEventListener('webglcontextlost', t => {
    t.preventDefault();
    pausarPor('contexto');
    e ??= Object.assign(document.createElement('div'), {
      className: 'aviso-contexto',
      innerHTML:
        '<b>Recuperando los gráficos…</b><span>El teléfono liberó memoria. Si esto tarda, toca para recargar la página.</span>',
    });
    e.onclick = () => location.reload();
    raiz.appendChild(e);
  });
  a.addEventListener('webglcontextrestored', () => {
    e?.remove();
    pausarPor('contexto', false);
  });
}
let qu = mundo.calidad(preferencias.calidad);
{
  let a = 0;
  let e = 0;
  let t = 0;
  alCuadro(() => {
    if (!reloj.pausa && !!reloj.real && !(++t < 90) && ((a += reloj.real), e++, e >= 120)) {
      let n = a / e;
      a = 0;
      e = 0;
      let i = mundo.pixelRatio;
      if (n > 1 / 38 && i > qu.min) {
        mundo.setPixelRatio(Math.max(qu.min, i - 0.2));
      } else if (n < 1 / 57 && i < qu.max) {
        mundo.setPixelRatio(Math.min(qu.max, i + 0.1));
      }
    }
  });
}
function falta(a, e, t = '') {
  let n = penalizacion(a, ui.estado.dificultad);
  juego.seguridad = restarSeguridad(juego.seguridad, n);
  let i = CLAVE_DE_REFERENCIA.get(t) ?? null;
  juego.faltas.push({
    texto: e,
    ref: t,
    clave: i,
    puntos: n,
  });
  juego.eventos.push({
    tipo: 'falta',
    puntos: n,
    ref: i,
    tema: categoriaDeFalta(i),
  });
  ui.toast(`\u2212${n} \xB7 ${e.split(':')[0].split('.')[0]}`, 'mal');
  sonidos.error();
  if (juego.tarea >= 0) {
    ui.marcarTarea(juego.tarea, 'falla');
  }
  ui.hud({
    seguridad: juego.seguridad,
  });
}
function acierto(a, e) {
  juego.seguridad = sumarSeguridad(juego.seguridad, a);
  juego.aciertos.push(e);
  juego.eventos.push({
    tipo: 'acierto',
    puntos: a,
  });
  ui.toast(`\u2713 ${e.split(':')[0].split('.')[0]}`, 'bien');
  sonidos.ok();
  ui.hud({
    seguridad: juego.seguridad,
  });
}
alCuadro(a => {
  if (juego.corriendo) {
    juego.tiempo += a;
    if (Math.floor(juego.tiempo * 4) !== juego._ultimoHud) {
      juego._ultimoHud = Math.floor(juego.tiempo * 4);
      ui.hud({
        tiempo: juego.tiempo,
      });
    }
  }
  if (juego.seguir) {
    let e = jugador.raiz.position;
    let t = Bt(e.x, e.y + 1.1, e.z);
    mundo.controles.target.lerp(t, 0.08);
    mundo.camara.position.lerp(Bt(t.x + 3.6, t.y + 0.7, t.z + 4.2), 0.04);
  }
});
let v2 = 0;
mundo.ciudad.alPitar(() => {
  let a = performance.now();
  if (a - v2 > 2500) {
    v2 = a;
    sonidos.bocina();
  }
});
mundo.ciudad.alAtropello(async (a, e) => {
  if (juego.atropellando) {
    return;
  }
  juego.atropellando = true;
  sonidos.golpe();
  mundo.destello.style.background = '#c00';
  mundo.destello.style.opacity = 0.5;
  falta(
    30,
    `${a === jugador ? 'Te atropelló un vehículo' : a === asistente ? 'Un vehículo atropelló a Andrey' : a === monitora ? 'Un vehículo atropelló a Marta' : 'Un vehículo atropelló a una persona'}: nadie vigil\xF3 el tr\xE1nsito antes de entrar a la calzada`,
    NORMA.demarcacion,
  );
  let n = a.raiz.position.clone();
  let i = e.dir;
  await transicion(0.5, o => {
    a.raiz.position.set(n.x + i * 2.2 * o, Math.sin(o * Math.PI) * 0.5 + n.y * (1 - o), n.z - o * 0.8);
    a.raiz.rotation.x = o * -1.5;
  });
  mundo.pose(a, 'tendido');
  mundo.destello.style.opacity = 0;
  await esperar(1.6);
  mundo.destello.style.background = '#fff';
  a.raiz.rotation.x = 0;
  mundo.colocar(a, n.x, 1.6, a.raiz.rotation.y, SUELO);
  mundo.pose(a, 'idle');
  juego.atropellando = false;
});
function Xx() {
  if (juego.pausado || !juego.corriendo) {
    return;
  }
  sonidos.stop();
  let a = ui.botones.stop;
  a.style.transform = 'scale(.9)';
  setTimeout(() => {
    a.style.transform = '';
  }, 120);
  if (juego.eventoActivo?.resolver) {
    juego.eventoActivo.resolver('stop');
    return;
  }
  ui.toast('STOP: no hay un peligro activo. ¡Bien por estar alerta!', 'info');
}
async function S2() {
  if (!juego.radarListo || !juego.corriendo || juego.pausado) {
    return;
  }
  juego.radarListo = false;
  juego.stats.radar++;
  ui.botones.radar.disabled = true;
  sonidos.alerta();
  await mundo.radar(_4());
  let a = 12;
  let e = () => {
    a--;
    ui.botones.radar.innerHTML = `<kbd>R</kbd> Radar (${a})`;
    if (a > 0) {
      temporizador(1, e);
    } else {
      juego.radarListo = true;
      ui.botones.radar.disabled = false;
      ui.botones.radar.innerHTML = '<kbd>R</kbd> Radar de peligros';
    }
  };
  temporizador(1, e);
}
function _4() {
  return registroDe(juego.nivel).peligros();
}
function M2() {
  let a = [
    {
      pos: Bt(1.2, mundo.secundarioY + 0.2, 0.25),
      texto: 'Secundario eléctrico: siempre energizado',
    },
    {
      pos: mundo.transformadorPos().add(Bt(0, 0.9, 0)),
      texto: 'Transformador: nunca tender cable sobre él',
    },
  ];
  if (mundo.escalera.est.montada) {
    a.push({
      pos: mundo.escalera.posPeldano(N_PELDANOS - 2),
      texto: 'Tres peldaños superiores: prohibidos',
    });
  }
  if (!mundo.conos.length) {
    a.push({
      pos: Bt(0, 0.8, 2.6),
      texto: 'Área de trabajo sin señalizar',
    });
  }
  a.push({
    pos: Bt(Ba + 2.2, 3.25, rn),
    texto: 'Techo del camión: 2,4 m = trabajo en altura',
  });
  let e = juego.eventoActivo?.tipo;
  if (e === 'peaton') {
    a.push({
      pos: peaton.raiz.position.clone().add(Bt(0, 1.9, 0)),
      texto: 'Persona dentro del área',
    });
  }
  if (e === 'companero') {
    a.push({
      pos: asistente.raiz.position.clone().add(Bt(0, 1.9, 0)),
      texto: 'Segundo trabajador en la escalera',
    });
  }
  if (e === 'vehiculo' && mundo.ciudad.autoEvento) {
    a.push({
      pos: mundo.ciudad.autoEvento.a.position.clone().add(Bt(0, 2.4, 0)),
      texto: 'Vehículo que no respeta el área',
    });
  }
  if (e === 'tormenta') {
    a.push({
      pos: Bt(-2, 8, 2),
      texto: 'Tormenta eléctrica y lluvia torrencial',
    });
  }
  return a;
}
function S4() {
  let a = [
    {
      pos: mundo.registros.A.centro.clone().add(Bt(0, 1, 0)),
      texto: 'Registro: espacio confinado (gases, poco oxígeno)',
    },
    {
      pos: Bt(mundo.registros.A.centro.x, 0.8, 5.2),
      texto: 'Tránsito junto a la acera',
    },
  ];
  if (!mundo.conos.length) {
    a.push({
      pos: mundo.registros.A.centro.clone().add(Bt(0, 0.6, 1.4)),
      texto: 'Registro sin señalizar',
    });
  }
  if (juego.eventoActivo?.tipo === 'registro') {
    a.push({
      pos: peaton.raiz.position.clone().add(Bt(0, 1.9, 0)),
      texto: 'Persona hacia el registro abierto',
    });
  }
  return a;
}
function Yx() {
  if (!juego.pausado && !!juego.corriendo) {
    juego.stats.pistas++;
    if (ui.estado.dificultad === 'tecnico') {
      juego.seguridad = restarSeguridad(juego.seguridad, 2);
      juego.eventos.push({
        tipo: 'pista',
        puntos: 2,
      });
      ui.hud({
        seguridad: juego.seguridad,
      });
    }
    ui.pedirPista();
  }
}
async function Zx() {
  if (juego.pausado) {
    return;
  }
  juego.pausado = true;
  let a = await ui.menuPausa({
    sonido: juego.silencio,
    calidad: preferencias.calidad,
    volumen: preferencias.volumen,
    musica: preferencias.musica,
  });
  if (a === 'musica') {
    preferencias.musica = activarMusica(!preferencias.musica);
    guardarPreferencia('musica', preferencias.musica ? '1' : '0');
    ui.toast(preferencias.musica ? '🎵 Música activada' : '🎵 Música desactivada', 'info');
  }
  juego.pausado = false;
  if (a === 'sonido') {
    juego.silencio = alternarSilencio();
    ui.botones.sonido.textContent = juego.silencio ? '🔇' : '🔊';
  }
  if (a === 'pista') {
    Yx();
  }
  if (a === 'reiniciar') {
    location.search = `?nivel=${juego.nivel?.id ?? 1}&dif=${ui.estado.dificultad}${juego.plantel ? '&plantel' : ''}${ui.estado.capacitacion ? '&capacitacion' : ''}`;
  }
  if (a === 'inicio' && ui.estado.capacitacion) {
    location.search = '?capacitacion';
    return;
  }
  if (a === 'inicio') {
    location.search = '';
  }
}
ui.botones.stop.onclick = Xx;
ui.botones.radar.onclick = S2;
ui.botones.pista.onclick = Yx;
ui.botones.pausa.onclick = Zx;
ui.botones.sonido.onclick = () => {
  juego.silencio = alternarSilencio();
  ui.botones.sonido.textContent = juego.silencio ? '🔇' : '🔊';
};
addEventListener('keydown', a => {
  if (a.repeat) {
    return;
  }
  let e = a.target;
  if (!(e instanceof HTMLElement) || (!e.isContentEditable && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))) {
    if (a.key === 'Escape') {
      if (!juego.pausado && juego.corriendo) {
        Zx();
      }
      return;
    }
    if (a.key.toLowerCase() === 'x') {
      Xx();
    }
    if (a.key.toLowerCase() === 'r') {
      S2();
    }
    if (a.key.toLowerCase() === 'h') {
      Yx();
    }
  }
});
const Jx = () => registroDe(juego.nivel).centroArea();
function Qx() {
  let a = Math.sin((ANGULO_ESCALERA * Math.PI) / 180);
  let e = juego.herrajeY - 1.6;
  let t = Math.round((e - SUELO) / (PASO_PELDANO * a) - 1);
  return [t - 1, t + 1];
}
const w2 = {
  frontal: 'der',
  lateral: 'der',
  dorsal: 'izq',
  porta: 'izq',
};
const M4 = (a = 1.4) => mundo.irCamara([Ba + 9, 2.5, rn + 6.6], [Ba + 4.2, 1.3, rn + 0.9], a);
async function w4(a = 1.4) {
  await mundo.irCamara([Ba + 3, 6.5, 13.5], [0, 3.2, 1.6], a);
}
const Kx = a => a.ajustes.nivelPreguntas;
const Vx = new Set();
function Tm(a, e) {
  let t = PREGUNTAS.filter(n => n.n === a && !Vx.has(n.p)).slice(0, e);
  t.forEach(n => Vx.add(n.p));
  return t;
}
const T4 = a => {
  Vx.clear();
  let e = Kx(a);
  if (e === 1) {
    return Tm(1, 3);
  } else {
    return [...Tm(e, 2), ...Tm(a.ajustes.nivelRepaso ?? e - 1, 1)];
  }
};
async function A4(a) {
  let [e] = Tm(Kx(a), 1);
  sonidos.alerta();
  if (
    await ui.preguntar({
      kicker: '⚡ Pregunta sorpresa · 12 s',
      titulo: e.p,
      opciones: e.o.map((n, i) => ({
        t: n,
        ok: i === 0,
      })),
      explicacion: `La respuesta es: <b>${e.o[0]}</b>.`,
      ref: e.ref,
      limite: 12,
    })
  ) {
    acierto(4, 'Pregunta sorpresa respondida a tiempo');
  } else {
    falta(4, `Pregunta sorpresa: \xAB${e.p}\xBB \u2192 ${e.o[0]}`, e.ref);
  }
}
async function charla(a) {
  await M4(1.8);
  await ui.decir('Marta', `\xA1Buenos d\xEDas, cuadrilla! ${a.intro}`);
  await ui.decir(
    'Marta',
    a.textoCharla ??
      `Charla de seguridad, <b>nivel ${Kx(a)}</b>: hoy las preguntas son m\xE1s exigentes. Y atentos: puede haber <b>preguntas sorpresa</b> en plena labor.`,
  );
  await preguntas(a);
}
async function preguntas(a) {
  let e = 0;
  let t = T4(a);
  for (let n of t) {
    if (
      await ui.preguntar({
        kicker: 'Charla de seguridad',
        titulo: n.p,
        opciones: n.o.map((o, r) => ({
          t: o,
          ok: r === 0,
        })),
        explicacion: `La respuesta es: <b>${n.o[0]}</b>.`,
        ref: n.ref,
      })
    ) {
      e++;
    } else {
      falta(3, `Charla: \xAB${n.p}\xBB \u2192 ${n.o[0]}`, n.ref);
    }
  }
  if (e === 3) {
    acierto(3, 'Charla de seguridad: 3 de 3 respuestas correctas');
  }
}
function defectosDelDia(a, { sin = [] } = {}) {
  let t = r => (r.defectos ? r.defectos[a.id % r.defectos.length] : r.defecto);
  let n = new Map();
  for (let r of a.defectosEPP) {
    let s = EPP.find(l => l.id === r);
    if (s && !s.alhaja && !sin.includes(r)) {
      n.set(r, t(s));
    }
  }
  let i = ui.estado.dificultad === 'tecnico' ? 2 : 1;
  let o = EPP.filter(r => !r.alhaja && !n.has(r.id) && !sin.includes(r.id));
  for (let r = 0; r < Math.min(i, o.length); r++) {
    let s = o[(a.id * 3 + r) % o.length];
    n.set(s.id, t(s));
  }
  return n;
}
async function epp(a) {
  await mundo.irCamara([Ba + 7.6, 1.9, rn + 3.6], [Ba + 4.6, 1.2, rn + 0.9], 1.2);
  await ui.decir(
    'Marta',
    'Ahora el equipo. Revisa <b>cada pieza antes de usarla</b>. Si algo tiene un defecto, no se usa: se reporta y se sustituye.',
  );
  await ui.panelEPP(EPP, defectosDelDia(a), {
    falta: (e, t) => falta(e, t, NORMA.epp),
    acierto,
    equipar: (e, t) => jugador.equipar(e, t),
  });
}
async function senalizacion() {
  let a = Jx();
  await mundo.irCamara([2, 9.5, a.z + 8.5], [0, 0, a.z - 0.4], 1.6);
  await ui.decir(
    'Marta',
    'Delimita el área: <b>perímetro mínimo de 2 m</b> alrededor de la escalera. Coloca los conos haciendo clic en el suelo; la cinta se pone cuando el área quede cerrada.',
  );
  let e = new Mesh(
    new RingGeometry(1.97, 2.03, 64),
    new MeshBasicMaterial({
      color: 15026253,
      transparent: true,
      opacity: 0.8,
    }),
  );
  e.rotation.x = -Math.PI / 2;
  e.position.set(a.x, SUELO + 0.01, a.z);
  mundo.escena.add(e);
  let t = new Mesh(
    new CircleGeometry(0.25, 24),
    new MeshBasicMaterial({
      color: 16766503,
      transparent: true,
      opacity: 0.8,
    }),
  );
  t.rotation.x = -Math.PI / 2;
  t.position.set(a.x, SUELO + 0.012, a.z);
  mundo.escena.add(t);
  let n = mundo.etiqueta('2 m mínimo desde la escalera', Bt(a.x + 2, 0.4, a.z), 'info');
  let i = mundo.etiqueta('Base de la escalera', Bt(a.x, 0.5, a.z), 'info');
  ui.instruccion(
    'Haz clic en el suelo para colocar conos <b>fuera del círculo rojo</b>, rodeando la escalera por todos los lados (mínimo 4).',
  );
  await new Promise(o => {
    let r = [];
    let s = () => {
      if (r.length < 4) {
        return false;
      }
      let d = [...r].sort((u, f) => u - f);
      let p = 0;
      for (let u = 0; u < d.length; u++) {
        p = Math.max(p, (d[(u + 1) % d.length] - d[u] + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2);
      }
      return p <= Math.PI * 0.72;
    };
    let l = d => {
      let p = Math.hypot(d.x - a.x, d.z - a.z);
      if (d.z < -3.1) {
        ui.toast('Ahí está la jardinería de la casa: coloca el cono sobre la acera o la calle', 'info');
        return;
      }
      if (p < 2) {
        ui.toast(`Muy cerca: ${Xt(p, 1)} m. El per\xEDmetro m\xEDnimo es 2 m`, 'mal');
        sonidos.error();
        return;
      }
      if (p > 4.5) {
        ui.toast('Demasiado lejos: acerca el cono al área de trabajo', 'info');
        return;
      }
      if (!(mundo.conos.length >= 8)) {
        mundo.ponerCono(d.x, d.z);
        r.push(Math.atan2(d.z - a.z, d.x - a.x));
        if (s()) {
          c();
          o();
        }
      }
    };
    let c = mundo.clicsEnSuelo(l);
    if (ui.estado.auto) {
      [45, 135, 225, 315].forEach((d, p) =>
        setTimeout(
          () => l(Bt(a.x + Math.cos((d * Math.PI) / 180) * 2.6, 0, a.z + Math.sin((d * Math.PI) / 180) * 2.6)),
          (500 + p * 450) / reloj.velocidad,
        ),
      );
    }
  });
  mundo.ponerCinta(a);
  sonidos.cuerda();
  mundo.escena.remove(e, t);
  e.geometry.dispose();
  e.material.dispose();
  t.geometry.dispose();
  t.material.dispose();
  n.quitar();
  i.quitar();
  ui.callarDialogo();
  acierto(3, 'Área delimitada con conos y cinta, a más de 2 m de la escalera');
  await esperar(0.6);
}
async function entorno(a) {
  await mundo.irCamara([3.6, 5.6, 5.4], [0, 5.9, 0.2], 1.6);
  await ui.decir(
    'Marta',
    'Miro el poste: es de concreto y <b>no veo daños visibles</b> (sin fisuras, base firme, sin inclinación). Ahora lo más delicado: la red eléctrica. Todas las líneas se consideran <b>energizadas</b>, y nunca se tiende cable sobre un transformador.',
  );
  await C2(a);
  await P4(a);
}
const eb = a => (a.cruce ? 5 : 4.5);
const R4 = a => Math.max(5, Math.ceil((eb(a) + a.vano * 0.015) * 20 - 0.000001) / 20);
async function C2(a, { repaso = false } = {}) {
  let t = R4(a);
  let n = eb(a);
  let i = a.vano * 0.015;
  let o = mundo.etiqueta('', () => Bt(0.35, (juego.herrajeY + mundo.secundarioY) / 2, 0.3), 'info');
  let r = mundo.etiqueta('Secundario eléctrico', Bt(-0.9, mundo.secundarioY + 0.25, 0.2), 'peligro');
  while (true) {
    let s = await ui.deslizador({
      kicker: 'Distancias del cable',
      titulo: 'Altura del herraje (gaza) para la fibra',
      texto: `La gaza va a <b>5 m o m\xE1s del suelo</b> y al menos <b>40 cm por debajo</b> del secundario el\xE9ctrico, medidos en vertical (Manual \xA76.2.8.8; nunca por encima de una l\xEDnea, \xA76.2.8.1 c). Piensa tambi\xE9n en la <b>flecha</b>: ${ui.estado.dificultad === 'aprendiz' ? `en este vano de ${a.vano} m el cable baja unos <b>${Xt(i, 2)} m</b> en el centro y debe quedar a <b>${Xt(n)} m o m\xE1s</b>.` : `en el centro del vano el cable debe quedar a <b>${Xt(n)} m o m\xE1s</b>.`}`,
      min: 4.6,
      max: 6.6,
      paso: 0.05,
      valor: repaso ? Math.max(juego.herrajeY, t) : a.herrajeInicial + a.ajustes.gazaExtra,
      formato: c => `${Xt(c, 2)} m`,
      evaluar: c => {
        let d = Math.round((mundo.secundarioY - c) * 100);
        if (c < 5) {
          return [false, `Muy bajo: ${Xt(c, 2)} m (m\xEDn. 5 m)`];
        } else if (c < t - 0.000001) {
          return [false, `Con la flecha, el cable quedar\xEDa a ${Xt(c - i, 2)} m (m\xEDn. ${Xt(n)} m)`];
        } else if (d < 0) {
          return [false, 'La gaza está por encima del secundario: no se permite'];
        } else {
          return [d >= 40, `Separaci\xF3n bajo el secundario: ${d} cm (m\xEDn. 40 cm)`];
        }
      },
      alCambiar: c => {
        juego.herrajeY = c;
        let d = mundo.mostrarRegla(c);
        o.el.textContent = `${Math.round(d * 100)} cm`;
        o.el.className = `etq3d ${d >= 0.4 && c >= 5 ? 'ok' : 'peligro'}`;
      },
      boton: 'Fijar altura',
      autoValor: 5.7,
    });
    let l = Math.round((mundo.secundarioY - s) * 100);
    if (l >= 40 && s >= t - 0.000001) {
      if (!repaso) {
        acierto(4, `Gaza a ${s.toFixed(2).replace('.', ',')} m del suelo y a ${l} cm del secundario el\xE9ctrico`);
      }
      break;
    }
    if (s < 5) {
      falta(8, `Gaza a solo ${Xt(s, 2)} m del suelo: el m\xEDnimo es 5 m`, NORMA.m_gaza);
    } else if (s < t - 0.000001) {
      falta(
        4,
        `Gaza a ${Xt(s, 2)} m: con la flecha del cable (${Xt(i, 2)} m) quedar\xEDa bajo los ${Xt(n)} m`,
        NORMA.m_altura,
      );
    } else {
      falta(
        12,
        l < 0
          ? 'Herraje por encima del secundario: no se permite'
          : `Herraje a solo ${l} cm por debajo del secundario: el m\xEDnimo es 40 cm`,
        NORMA.electrico,
      );
    }
    await ui.decir(
      'Marta',
      s < 5
        ? 'La gaza queda muy baja: se coloca a <b>5 m o más</b> del suelo.'
        : s < t - 0.000001
          ? `Ojo con la flecha: en un vano de ${a.vano} m el cable baja unos <b>${Xt(i, 2)} m</b> en el centro. Con la gaza a ${Xt(s, 2)} m quedar\xEDa a ${Xt(s - i, 2)} m, y el m\xEDnimo es <b>${Xt(n)} m</b>. Sube la gaza, sin acercarte a menos de 40 cm del secundario.`
          : l < 0
            ? '¡Alto! La gaza queda por encima del secundario. Bájala hasta tener <b>40 cm o más por debajo</b> del secundario.'
            : `\xA1Alto! A ${l} cm del secundario hay riesgo de contacto el\xE9ctrico. Baja el herraje hasta tener <b>40 cm o m\xE1s por debajo</b> del secundario.`,
    );
  }
  o.quitar();
  r.quitar();
  mundo.regla.visible = false;
}
async function P4(a) {
  let e = a.lluvia > 0;
  await ui
    .preguntar({
      kicker: 'Evaluación del clima',
      titulo: '¿Las condiciones permiten trabajar en altura?',
      texto: `Clima: <b>${a.clima}</b> \xB7 viento <b>${a.viento} km/h</b> \xB7 sin tormenta el\xE9ctrica.`,
      opciones: e
        ? [
            {
              t: 'No: con lluvia no se trabaja en altura; se espera a que pare',
              ok: true,
            },
            {
              t: 'Sí, con precaución: la llovizna es leve',
              ok: false,
            },
            {
              t: 'Sí, y aunque empiece a llover fuerte seguimos',
              ok: false,
            },
          ]
        : [
            {
              t: 'Sí: sin lluvia ni tormenta, y viento de menos de 40 km/h',
              ok: true,
            },
            {
              t: 'No: con viento de más de 10 km/h se suspende',
              ok: false,
            },
            {
              t: 'El clima no importa en trabajos en altura',
              ok: false,
            },
          ],
      explicacion:
        'Se suspende con tormenta eléctrica, con lluvia o con viento de más de 40 km/h (GS-98 §5.2.21; el análisis de riesgos F01-GS-25 prohíbe trabajar en altura con lluvia).',
      ref: NORMA.gs98_viento,
    })
    .then(t =>
      t
        ? acierto(2, 'Evaluaste bien las condiciones del clima')
        : falta(5, 'Evaluación del clima incorrecta', NORMA.altura),
    );
}
async function camion() {
  let a = Ba + 3.34;
  await mundo.irCamara([Ba + 8.6, 2.9, rn + 5.6], [Ba + 2.4, 1.7, rn], 1.6);
  mundo.escalera.enRack();
  await ui.decir(
    'Marta',
    'La escalera viaja en el <b>rack del camión</b>, a <b>2,4 m</b> del suelo. Y recuerda: <b>todo trabajo a más de 1,80 m es trabajo en altura</b>, también el techo del camión.',
  );
  if (
    !(await ui.preguntar({
      kicker: 'Antes de subir al camión',
      titulo: 'El rack está a 2,4 m del suelo. ¿Qué haces?',
      opciones: [
        {
          t: 'Es altura: arnés puesto, carrito conectado a la línea de vida y faja anclada al subir',
          ok: true,
        },
        {
          t: 'Son solo dos metros: subo rápido y sin conectarme',
          ok: false,
        },
        {
          t: 'Subo cargando la escalera para ahorrar tiempo',
          ok: false,
        },
        {
          t: 'Le pido a Andrey que suba sin arnés, él es más ligero',
          ok: false,
        },
      ],
      explicacion:
        'El techo del camión supera 1,80 m: se sube con arnés, el carrito en la línea de vida (para subir y bajar) y la faja anclada a un punto certificado mientras se maneja la escalera.',
      ref: NORMA.altura,
    }))
  ) {
    falta(6, 'Subestimaste el techo del camión: a más de 1,80 m es trabajo en altura', NORMA.altura);
  }
  await Promise.all([
    mundo.caminar(jugador, a, rn, {
      y: 0,
    }),
    mundo.caminar(asistente, Ba + 3.5, rn + 1.5, {
      y: 0,
    }),
  ]);
  jugador.raiz.rotation.y = -Math.PI / 2;
  mundo.pose(jugador, 'idle');
  mundo.mirarA(asistente, Ba + 3.3, rn);
  jugador.raiz.rotation.y = Math.PI * 0.3;
  await mundo.irCamara([a + 2.5, 1.3, rn + 1.9], [a, 0.98, rn], 1.2);
  ui.instruccion('Conecta el <b>carrito</b> de la línea de vida vertical a tu arnés: haz clic en el punto correcto.');
  let t = {
    frontal: jugador.refs.frontal,
    dorsal: jugador.refs.dorsal,
    lateral: jugador.refs.dIzq,
    porta: jugador.refs.porta,
  };
  while (true) {
    let o = await mundo.elegirEn3D(
      mezclar(ARGOLLA_LINEA_VIDA).map(s => ({
        id: s.id,
        pos: Wx(t[s.id]),
        texto: s.texto,
        radio: 0.12,
        lado: w2[s.id],
      })),
      {
        auto: ui.estado.auto ? 'frontal' : null,
      },
    );
    let r = ARGOLLA_LINEA_VIDA.find(s => s.id === o);
    if (r.ok) {
      mundo.sistema.carrito = true;
      sonidos.clip();
      acierto(4, 'Carrito conectado a la argolla frontal');
      jugador.raiz.rotation.y = -Math.PI / 2;
      await ui.decir('Marta', r.exp + ' Ahora sí: sube con tres puntos de apoyo.');
      break;
    }
    falta(8, `Conexi\xF3n incorrecta del carrito (${r.texto.toLowerCase()})`, NORMA.altura);
    await ui.decir('Marta', r.exp + ' Prueba otra vez.');
  }
  mundo.pose(jugador, 'escalar', 0);
  juego.seguir = true;
  juego.enAltura = true;
  let n = CAMION.N_RUNGS;
  await ui.escalada({
    total: n,
    inicio: -1,
    zona: [n - 1, n - 1],
    titulo: 'Sube al techo del camión',
    textoFijar: 'Subir al rack',
    alMover: o => {
      mundo.jugadorEnAcceso(o);
      mundo.fase(jugador, Math.PI / 2);
    },
  });
  ui.callarDialogo();
  juego.seguir = false;
  mundo.jugadorEnTecho();
  mundo.pose(jugador, 'idle');
  await mundo.irCamara([Ba + 6.2, 4.9, rn + 5.2], [Ba + 2.2, 2.9, rn - 0.1], 1.4);
  await ui.decir(
    'Marta',
    'Estás sobre el rack. Antes de mover la escalera, <b>ancla tu faja de posicionamiento</b> a un punto certificado.',
  );
  ui.instruccion('Haz clic en el punto donde anclas la faja.');
  let i = {
    ojal: CAMION.ojal,
    barandal: CAMION.barandal,
    escalera: CAMION.escaleraRack,
    espejo: CAMION.espejo,
  };
  while (true) {
    let o = await mundo.elegirEn3D(
      mezclar(ANCLAJE_RACK).map(s => ({
        id: s.id,
        pos: mundo.camionMundo(i[s.id]),
        texto: s.texto,
      })),
      {
        auto: ui.estado.auto ? 'ojal' : null,
      },
    );
    let r = ANCLAJE_RACK.find(s => s.id === o);
    if (r.ok) {
      mundo.sistema.fajaTecho = mundo.camionMundo(CAMION.ojal);
      sonidos.clip();
      acierto(4, 'Faja de posicionamiento anclada al ojal certificado del rack');
      await ui.decir('Marta', r.exp);
      break;
    }
    falta(8, `Anclaste la faja a un punto no certificado (${r.texto.toLowerCase()})`, NORMA.altura);
    if (r.id === 'barandal') {
      mundo.sistema.fajaTecho = mundo.camionMundo(CAMION.barandal);
      await ui.decir('Sistema', 'Mira lo que pasa cuando cargas peso en ese punto…', {
        boton: 'Ver simulación',
      });
      await mundo.simularCaida({
        detenida: true,
        piso: 0,
        escenario: 'techo',
        anclaje: mundo.camionMundo(Bt(3.1, 2.95, 0)),
      });
      await ui.decir(
        'Marta',
        r.exp +
          ' Esta vez te salvó el carrito conectado a la línea de vida: por eso existen <b>dos capas</b> de protección.',
        {
          boton: 'Intentarlo de nuevo',
        },
      );
      mundo.sistema.fajaTecho = null;
      jugador.raiz.rotation.x = 0;
      mundo.jugadorEnTecho();
      mundo.pose(jugador, 'idle');
    } else {
      await ui.decir('Marta', r.exp + ' Prueba otro punto.');
    }
  }
  await mundo.caminar(asistente, Ba + 1, 1.55, {
    y: SUELO,
  });
  mundo.mirarA(asistente, Ba + 1, rn);
  mundo.pose(asistente, 'sostener');
  await ui.decir(
    'Andrey',
    'Yo la recibo aquí abajo, en la acera. ¡Bájala <b>despacio con la cuerda</b>! No se deja caer.',
  );
  while (
    !(await ui.barraPrecision({
      kicker: 'Maniobra con la escalera',
      titulo: 'Baja la escalera con la cuerda',
      texto: 'Mantén el descenso controlado: suelta en el momento justo, sin golpes.',
      velocidad: 1,
      ancho: 0.2,
    }))
  ) {
    falta(3, 'La escalera bajó con un golpe: se baja controlada con cuerda, entre dos', NORMA.escaleras);
  }
  mundo.pose(jugador, 'sostener');
  await mundo.escalera.bajarDelRack();
  mundo.pose(jugador, 'idle');
  acierto(3, 'Escalera bajada del camión con cuerda y entre dos');
  await ui.decir(
    'Marta',
    'Desconectas la faja, <b>mantienes el carrito conectado</b> y bajas de frente, con tres puntos de apoyo.',
    {
      boton: 'Bajar',
    },
  );
  mundo.sistema.fajaTecho = null;
  mundo.jugadorEnAcceso(n - 1);
  mundo.pose(jugador, 'escalar', 0);
  juego.seguir = true;
  await ui.escalada({
    total: n,
    inicio: n - 1,
    bajar: true,
    titulo: 'Desciende del camión',
    alMover: o => {
      mundo.jugadorEnAcceso(o);
      mundo.fase(jugador, Math.PI / 2);
    },
  });
  ui.callarDialogo();
  juego.seguir = false;
  juego.enAltura = false;
  mundo.sistema.carrito = false;
  mundo.camion.carrito.position.set(3.1, 0.75, 0);
  sonidos.clip();
  mundo.colocar(jugador, Ba + 3.6, rn, Math.PI / 2, 0);
  mundo.pose(jugador, 'idle');
  acierto(3, 'Subida y bajada del camión con arnés, carrito y tres puntos de apoyo');
}
async function escalera(a) {
  await mundo.irCamara([Ba + 3.5, 3.6, 8.8], [Ba + 1.5, 1.2, 2], 1.4);
  let e = 'A';
  while (true) {
    let l = await ui.elegirEscalera(juego.escaleraDanada, {
      enAcera: e,
    });
    if (l.defecto) {
      falta(15, 'Elegiste una escalera con un peldaño doblado y el larguero fisurado', NORMA.escaleras);
      mundo.escalera.fueraServicio(l.id === e ? 'acera' : 'rack');
      await ui.decir(
        'Marta',
        'Esa escalera tiene un <b>peldaño doblado y el larguero fisurado</b>. Se marca fuera de servicio y se reporta. Elige otra.',
      );
      continue;
    }
    if (l.id !== e) {
      if (juego.escaleraDanada) {
        mundo.escalera.fueraServicio('acera');
      }
      await ui.decir('Andrey', 'Cambiamos: esta sube al rack y bajamos la otra, <b>con la cuerda y entre dos</b>.', {
        esperar: false,
      });
      await mundo.escalera.intercambiar();
      e = l.id;
      ui.callarDialogo();
    }
    if (l.inspeccionada) {
      acierto(2, 'Escalera inspeccionada antes de usarla');
    } else {
      falta(2, 'Usaste la escalera sin inspeccionarla antes', NORMA.escaleras);
    }
    break;
  }
  await ui.decir('Andrey', 'Yo te ayudo: <b>la escalera se maneja entre dos</b>, depositándola, nunca tirándola.');
  let t = mundo.escalera;
  let n = t.grupo;
  let i = () => n.position.x;
  await Promise.all([mundo.caminar(jugador, i() - 0.8, b2), mundo.caminar(asistente, i() + 6.6 + 0.8, b2)]);
  jugador.raiz.rotation.y = Math.PI / 2;
  asistente.raiz.rotation.y = -Math.PI / 2;
  mundo.pose(jugador, 'cargar', 9);
  mundo.pose(asistente, 'cargar', 9);
  await animar(
    n.position,
    {
      y: 1,
    },
    0.6,
  );
  mundo.irCamara([1.5, 3.4, 8.5], [-1, 1.2, 1.8], 3.4);
  let o = i();
  let r = -3.3;
  await transicion(3.4, l => {
    let c = o + (r - o) * l;
    n.position.x = c;
    jugador.raiz.position.x = c - 0.8;
    asistente.raiz.position.x = c + 7.4;
  });
  mundo.pose(jugador, 'idle');
  mundo.pose(asistente, 'idle');
  t.est.montada = true;
  await mundo.irCamara([6.5, 3.6, 5.4], [0, 2.4, 1.6], 1);
  await t.transicionA(14, 1.1);
  mundo.colocar(jugador, 0.55, t.baseZ(14) + 0.5, Math.PI);
  mundo.colocar(asistente, -0.7, t.baseZ(14) + 0.3, Math.PI * 0.85);
  await transicion(
    1.5,
    l => {
      t.poner(14 + l * 48);
      mundo.colocar(jugador, 0.55, t.baseZ(14 + l * 48) + 0.55, Math.PI);
      mundo.colocar(asistente, -0.7, t.baseZ(14 + l * 48) + 0.35, Math.PI * 0.85);
    },
    CURVAS.suave,
  );
  await mundo.irCamara([7.2, 3.4, 4.4], [0, 2.6, 1], 1.2);
  while (true) {
    let l = await ui.deslizador({
      kicker: 'Ángulo de la escalera',
      titulo: 'Ajusta el ángulo de apoyo',
      texto:
        'Prueba práctica: con las puntas de los pies en la base y los brazos estirados, los dedos deben tocar los peldaños.',
      min: 55,
      max: 85,
      paso: 0.5,
      valor: 62,
      formato: c => `${Xt(c, 1)}\xB0`,
      evaluar: c =>
        c < 73.5
          ? [false, 'Muy abierta: la base puede deslizarse']
          : c > 76.5
            ? [false, 'Muy vertical: puede volcarse hacia atrás']
            : [true, '✓ Prueba de brazos superada'],
      alCambiar: c => {
        t.poner(c);
        mundo.colocar(jugador, 0.55, t.baseZ(c) + 0.55);
        mundo.pose(jugador, c >= 73.5 && c <= 76.5 ? 'sostener' : 'idle');
      },
      boton: 'Fijar escalera',
      autoValor: ANGULO_ESCALERA,
    });
    if (l >= 73.5 && l <= 76.5) {
      t.poner(ANGULO_ESCALERA);
      acierto(3, 'Escalera apoyada a 75°');
      break;
    }
    falta(6, `Escalera a ${Xt(l, 1)}\xB0: el \xE1ngulo correcto es 75\xB0`, NORMA.amarre);
  }
  mundo.pose(jugador, 'idle');
  await mundo.irCamara([5.5, 4.2, 6.5], [0, 3.2, 0.8], 1.2);
  ui.instruccion(
    'Amarra la escalera al poste con la cuerda de seguridad: haz clic en los <b>dos puntos de amarre</b>.',
  );
  let s = [
    {
      id: 'sup',
      i: N_PELDANOS - 1,
      texto: 'Amarre superior (último peldaño)',
    },
    {
      id: 'med',
      i: 7,
      texto: 'Amarre en la parte media',
    },
  ];
  while (s.length) {
    let l = await mundo.elegirEn3D(
      s.map(d => ({
        id: d.id,
        pos: t.posPeldano(d.i).add(Bt(0.32, 0, 0)),
        texto: d.texto,
      })),
      {
        auto: ui.estado.auto ? s[0].id : null,
      },
    );
    let c = s.splice(
      s.findIndex(d => d.id === l),
      1,
    )[0];
    t.amarre(c.i);
    sonidos.cuerda();
    ui.toast('Nudo ballestrinque y ocho aplicado ✓', 'info');
  }
  ui.callarDialogo();
  acierto(3, 'Escalera amarrada al poste en dos puntos');
}
async function anticaidas(a) {
  await mundo.irCamara([5.2, 4.6, 7.2], [-0.3, 4.6, 0], 1.4);
  await ui.decir('Marta', '¿Dónde anclamos la <b>línea de vida</b>? Haz clic en el punto correcto.');
  let e = Qx();
  let t = {
    poste: Bt(0, 6.5, 0.3),
    telefono: Bt(-1.8, 4.65, 0.18),
    cintura: mundo.escalera.posPeldano(e[1] + 3).add(Bt(-0.32, 0, 0)),
    retenida: Bt(-2.1, 3.1, -1.25),
  };
  while (true) {
    let r = await mundo.elegirEn3D(
      mezclar(ANCLAJE_POSTE).map(l => ({
        id: l.id,
        pos: t[l.id],
        texto: l.texto,
      })),
      {
        auto: ui.estado.auto ? 'poste' : null,
      },
    );
    let s = ANCLAJE_POSTE.find(l => l.id === r);
    if (s.ok) {
      acierto(4, 'Línea de vida anclada por encima de la cabeza');
      await ui.decir('Marta', s.exp);
      break;
    }
    falta(8, `Anclaje incorrecto (${s.texto.toLowerCase()})`, NORMA.altura);
    await ui.decir('Marta', s.exp + ' Prueba otro punto.');
  }
  mundo.banda.visible = true;
  sonidos.cuerda();
  await mundo.irCamara([3.6, 2.6, 5.4], [0, 1.6, 2.2], 1.2);
  mundo.colocar(jugador, 0.5, mundo.escalera.baseZ(ANGULO_ESCALERA) + 0.7, Math.PI);
  let n = mundo.escalera.baseZ(ANGULO_ESCALERA) + 0.7;
  jugador.raiz.rotation.y = Math.PI * 0.5;
  await mundo.irCamara([3.6, 1.2, n + 1.9], [0.5, 1.1, n], 1.1);
  ui.instruccion(
    'Conecta el <b>freno para cuerda</b> de la línea de vida vertical a tu arnés: haz clic en el punto correcto.',
  );
  let i = {
    frontal: jugador.refs.frontal,
    dorsal: jugador.refs.dorsal,
    lateral: jugador.refs.dIzq,
    porta: jugador.refs.porta,
  };
  while (true) {
    let r = await mundo.elegirEn3D(
      mezclar(ARGOLLA_FRENO_CUERDA).map(l => ({
        id: l.id,
        pos: Wx(i[l.id]),
        texto: l.texto,
        radio: 0.12,
        lado: w2[l.id],
      })),
      {
        auto: ui.estado.auto ? 'frontal' : null,
      },
    );
    let s = ARGOLLA_FRENO_CUERDA.find(l => l.id === r);
    if (s.ok) {
      jugador.raiz.rotation.y = Math.PI;
      mundo.sistema.vida = true;
      sonidos.clip();
      acierto(4, 'Freno para cuerda conectado a la argolla frontal');
      ui.callarDialogo();
      break;
    }
    falta(8, `Conexi\xF3n incorrecta del freno (${s.texto.toLowerCase()})`, NORMA.freno);
    await ui.decir('Marta', s.exp + ' Prueba otra vez.');
  }
  await mundo.irCamara([3.6, 2.6, 5.4], [0, 1.6, 2.2], 1);
  if (
    await ui.decir(
      'Marta',
      'Freno en la <b>argolla frontal</b>; tu línea de vida de 0,90 m va en la <b>argolla dorsal</b> y la anclarás sobre tu cabeza al llegar arriba. ¿Reviso tu conexión antes de que subas?',
      {
        botones: [
          {
            t: 'No hace falta, ya subo',
            v: false,
          },
          {
            t: 'Sí, verifica mi conexión',
            v: true,
            auto: true,
          },
        ],
      },
    )
  ) {
    await mundo.caminar(monitora, 0.9, mundo.escalera.baseZ(ANGULO_ESCALERA) + 1);
    mundo.mirarA(monitora, jugador.raiz.position.x, jugador.raiz.position.z);
    if (a.conexionFalsa) {
      sonidos.alerta();
      await ui.decir(
        'Marta',
        '¡Espera! El seguro de tu conector <b>no cerró</b>: era una <b>conexión falsa</b>. Si caías, la línea de vida no te iba a sostener. Ya quedó bien cerrado.',
      );
      acierto(8, 'La verificación cruzada detectó una conexión falsa');
    } else {
      acierto(3, 'Verificación cruzada de la conexión antes de subir');
    }
    juego.riesgoConexion = false;
  } else {
    falta(6, 'Subiste sin que un compañero verificara tu conexión (conexión falsa)', NORMA.altura);
    juego.riesgoConexion = a.conexionFalsa;
  }
}
async function ascenso() {
  let a = mundo.escalera;
  let e = Qx();
  let t = N_PELDANOS - 3;
  a.marcar(e, [t]);
  await mundo.caminar(jugador, 0, a.baseZ(ANGULO_ESCALERA) + 0.35);
  mundo.jugadorEnPeldano(-1);
  mundo.pose(jugador, 'escalar', 0);
  mundo.colocar(asistente, -0.55, a.baseZ(ANGULO_ESCALERA) + 0.25, Math.PI * 0.8);
  mundo.pose(asistente, 'sostener');
  juego.seguir = true;
  juego.enAltura = true;
  let n = await ui.escalada({
    total: N_PELDANOS,
    inicio: -1,
    zona: e,
    prohibido: t,
    alMover: i => {
      mundo.jugadorEnPeldano(i);
      mundo.fase(jugador, Math.PI / 2);
    },
    alProhibido: () => {
      juego.stats.prohibidos++;
      falta(10, 'Subiste a los tres peldaños superiores, que están prohibidos', NORMA.escaleras);
    },
  });
  ui.callarDialogo();
  mundo.jugadorEnPeldano(n);
  mundo.pose(jugador, 'trabajar');
  mundo.sistema.lanyard = true;
  sonidos.clip();
  ui.toast('Línea de vida de 0,90 m anclada sobre tu cabeza (argolla dorsal)', 'info');
  juego.seguir = false;
  a.marcar(null, null);
  if (!juego.stats.prohibidos) {
    acierto(3, 'Ascenso con tres puntos de apoyo, sin pisar peldaños prohibidos');
  }
}
async function faja() {
  let a = async () => {
    let e = jugador.raiz.position;
    await mundo.irCamara([e.x + 2.3, e.y + 1.35, e.z + 0.45], [e.x - 0.1, e.y + 0.9, e.z - 0.4], 1.2);
  };
  for (await a(); ;) {
    let e = await ui.elegirPuntosArnes(ARGOLLAS_ARNES);
    if (e.includes('porta')) {
      let t = e.find(i => i !== 'porta');
      mundo.sistema.faja = [t === 'dDer' ? 'dDer' : 'dIzq', 'porta'];
      falta(
        20,
        'Conectaste la faja al portaganchos plástico: no es un punto de anclaje y no soporta el peso de una persona',
        NORMA.altura,
      );
      await ui.decir('Sistema', 'Mira lo que pasa cuando te desplazas hacia un costado…', {
        boton: 'Ver simulación',
      });
      await transicion(0.8, i => {
        jugador.raiz.position.x = i * -0.16;
      });
      let n = !juego.riesgoConexion;
      await mundo.irCamara(n ? [3.6, 3.6, 5.6] : [4.6, 2.6, 6.2], n ? [0, 3, 1.2] : [0, 1.2, 1.6], 0.9);
      await mundo.simularCaida({
        detenida: n,
      });
      {
        let i = jugador.raiz.position;
        await mundo.irCamara(
          n ? [i.x + 3.4, i.y + 1.6, i.z + 4.6] : [i.x + 3.6, 2.4, i.z + 4.4],
          [i.x, n ? i.y + 0.6 : 0.4, i.z],
          0.8,
        );
      }
      await ui.decir(
        'Sistema',
        `<b>Basado en un caso real del ICE (2026)</b>: una persona conect\xF3 un gancho al portaganchos pl\xE1stico, sin l\xEDnea de vida ni carrito, aunque ten\xEDa ese equipo disponible. El pl\xE1stico se rompi\xF3 al moverse de lado y cay\xF3 unos 4 m. Hubo lesiones graves.<br><br>${n ? 'En esta simulación <b>tu línea de vida bien anclada te detuvo</b>: por eso existen las capas de protección.' : 'En esta simulación <b>tu línea de vida tenía una conexión falsa</b> y no te sostuvo. Nadie revisó tu conexión antes de subir.'}`,
        {
          boton: 'Intentarlo de nuevo',
        },
      );
      jugador.raiz.rotation.x = 0;
      mundo.sistema.faja = null;
      mundo.sistema.fajaAbierta = 0;
      mundo.sistema.frenoBloqueado = null;
      mundo.jugadorEnPeldano(mundo.estJugador.peldano);
      mundo.pose(jugador, 'trabajar');
      await a();
      continue;
    }
    if (!e.includes('dIzq') || !e.includes('dDer')) {
      falta(6, 'La faja de posicionamiento va a las dos argollas D laterales del arnés', NORMA.altura);
      await ui.decir(
        'Marta',
        'La argolla <b>dorsal</b> es para la línea de vida de 0,90 m; la <b>frontal</b>, para el freno o el carrito de la línea vertical. La faja rodea el poste y se cierra en las <b>dos argollas D laterales</b>.',
      );
      continue;
    }
    mundo.sistema.faja = ['dIzq', 'dDer'];
    sonidos.metal();
    acierto(4, 'Faja de posicionamiento en las dos argollas D laterales');
    break;
  }
}
async function tb(a, e) {
  let t = PELIGROS[a];
  let n = Jx();
  let i = null;
  let o = null;
  if (a === 'peaton' || a === 'registro') {
    mundo.colocar(peaton, a === 'registro' ? -16 : -13, -1.4, Math.PI / 2);
    peaton.raiz.visible = true;
    mundo
      .caminar(peaton, n.x - 0.9, n.z - 0.9, {
        tipo: 'celular',
        vel: 1.5,
      })
      .then(s => {
        if (s !== false) {
          mundo.pose(peaton, 'celular', 0);
        }
      });
    await esperar(3.5);
  } else if (a === 'companero') {
    await mundo.caminar(asistente, 0, mundo.escalera.baseZ(ANGULO_ESCALERA) + 0.35);
    mundo.mirarA(asistente, 0, -5);
    mundo.pose(asistente, 'escalar', 0);
    asistente.raiz.position.y += 0.25;
    juego._burbuja = mundo.etiqueta(
      '¡Ya subo a pasarle el herraje!',
      () => asistente.raiz.position.clone().add(Bt(0, 2.2, 0)),
      'info',
    );
  } else if (a === 'vehiculo') {
    o = mundo.ciudad.lanzarAutoEvento();
    o.vel = 12;
    await mundo.irCamara([Ba + 4, 3.2, 9.5], [Ba - 1, 1.6, 4.2], 1);
    setTimeout(() => sonidos.bocina(), 900 / reloj.velocidad);
    await esperar(1.2);
  } else if (a === 'impaciente') {
    o = mundo.ciudad.lanzarAutoEvento();
    o.vel = 9;
    o.x = 30;
    o.a.position.x = 30;
    await mundo.irCamara([20, 3.4, 12], [8, 1.4, 6], 0.8);
    setTimeout(() => sonidos.bocina(), 500 / reloj.velocidad);
    await esperar(0.6);
  } else if (a === 'tormenta') {
    e.climaActual = 'Tormenta';
    e.vientoActual = 58;
    ui.hud({
      nivel: e,
    });
    mundo.clima.lluvia = 1;
    fijarLluvia(1);
    mundo.relampago();
    let s = () => {
      mundo.relampago();
      i = temporizador(2.6, s);
    };
    i = temporizador(2.6, s);
  }
  sonidos.alerta();
  let r = await new Promise(s => {
    juego.eventoActivo = {
      tipo: a,
      resolver: s,
    };
    esperar(a === 'vehiculo' || a === 'impaciente' ? 4.2 : 9).then(() => s('tarde'));
    if (ui.estado.auto) {
      setTimeout(() => Xx(), 1600 / reloj.velocidad);
    }
  });
  juego.eventoActivo = null;
  if (r === 'tarde') {
    juego.stats.stopsTarde++;
    if (o) {
      sonidos.bocina();
    }
    falta(15, `No detuviste la labor: ${t.titulo.toLowerCase()}`, t.ref);
    await ui.decir(
      'Marta',
      `<b>Consecuencia:</b> ${t.consecuencia}<br>Cuando veas un peligro no controlado, pulsa <b>STOP</b> (tecla X). Cualquiera de la cuadrilla puede detener la labor.`,
    );
    await ui.preguntar({
      kicker: 'Lección',
      titulo: t.titulo,
      texto: '¿Qué se debía hacer?',
      opciones: t.opciones,
      explicacion: t.explicacion,
      ref: t.ref,
    });
  } else {
    juego.stats.stops++;
    if (o) {
      o.vel = a === 'impaciente' ? 6 : 3.5;
    }
    if (a === 'impaciente') {
      mundo.pose(asistente, 'idle');
      asistente.raiz.position.z = Math.max(asistente.raiz.position.z, 11.9);
    }
    if (
      await ui.preguntar({
        kicker: 'STOP · Labor detenida',
        titulo: t.titulo,
        texto: 'Detuviste la labor. ¿Cómo controlas el peligro?',
        opciones: t.opciones,
        explicacion: t.explicacion,
        ref: t.ref,
      })
    ) {
      acierto(6, `STOP a tiempo: ${t.titulo.toLowerCase()}`);
    } else {
      falta(8, `Respuesta incorrecta ante: ${t.titulo.toLowerCase()}`, t.ref);
    }
  }
  if (a === 'peaton' || a === 'registro') {
    mundo.pose(asistente, 'idle');
    await mundo.caminar(asistente, n.x - 1.6, n.z - 0.3);
    mundo.pose(asistente, 'senalar');
    await Promise.all([
      mundo.caminar(peaton, -9, -1.6, {
        vel: 1.4,
      }),
      esperar(1.2).then(() => mundo.caminar(asistente, -0.6, n.z + 0.25)),
    ]);
    peaton.raiz.visible = false;
    mundo.mirarA(asistente, 0, -5);
    mundo.pose(asistente, a === 'registro' ? 'idle' : 'sostener');
  } else if (a === 'companero') {
    juego._burbuja?.quitar();
    asistente.raiz.position.y = SUELO;
    await mundo.caminar(asistente, -0.6, n.z + 0.3);
    mundo.mirarA(asistente, 0, -5);
    await R2();
    mundo.pose(asistente, 'sostener');
  } else if (a === 'vehiculo') {
    await mundo.caminar(asistente, Ba - 3, 3.2, {
      y: 0,
    });
    mundo.pose(asistente, 'senalar');
    await esperar(2.2);
    mundo.mirarA(asistente, 0, -5);
    await mundo.caminar(asistente, -0.6, n.z + 0.3);
    mundo.pose(asistente, 'sostener');
    let s = jugador.raiz.position;
    await mundo.irCamara([s.x + 3.8, s.y + 1.6, s.z + 4.2], [0, s.y + 1, 0.4], 1);
  } else if (a === 'impaciente') {
    await esperar(1.6);
    await ui.decir('Marta', 'Ya pasó. Retomamos el control: <b>ALTO de nuevo</b> y Andrey termina de pasar la guía.');
  } else if (a === 'tormenta') {
    await ui.decir(
      'Marta',
      'Bien hecho. Aseguramos las herramientas y bajamos. <b>Nadie trabaja en altura con rayería.</b>',
    );
    await P2(true);
    ui.toast('Esperando a que pase la tormenta…', 'info');
    i?.();
    await esperar(2.2);
    mundo.clima.lluvia = 0;
    fijarLluvia(0);
    e.climaActual = 'Nublado';
    e.vientoActual = 22;
    ui.hud({
      nivel: e,
    });
    await ui.decir(
      'Marta',
      '25 minutos después: dejó de llover, no hay rayería y el viento bajó a 22 km/h. Podemos retomar, <b>revisando de nuevo la escalera y los amarres</b>.',
    );
    await F4();
  }
}
async function R2() {
  let a = new Mesh(
    new BoxGeometry(0.22, 0.26, 0.14),
    new MeshStandardMaterial({
      color: 20118,
    }),
  );
  let e = asistente.raiz.position.clone().add(Bt(0, 1, 0));
  let t = Wx(jugador.refs.manoD);
  a.position.copy(e);
  mundo.escena.add(a);
  ui.toast('Andrey sube el material con la cuerda ✓', 'info');
  sonidos.cuerda();
  await transicion(1.4, n => a.position.lerpVectors(e, t, n));
  mundo.escena.remove(a);
  a.geometry.dispose();
  a.material.dispose();
}
async function P2(a = false) {
  let e = mundo.estJugador.peldano;
  mundo.sistema.faja = null;
  mundo.pose(jugador, 'escalar', 0);
  juego.seguir = true;
  if (a) {
    await transicion(Math.max(1, e * 0.18), t => {
      mundo.jugadorEnPeldano(e - (e + 1) * t);
      mundo.fase(jugador, 0.25);
    });
  } else {
    await ui.escalada({
      total: N_PELDANOS,
      inicio: e,
      bajar: true,
      alMover: t => {
        mundo.jugadorEnPeldano(Math.max(-1, t));
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
  }
  juego.seguir = false;
  mundo.colocar(jugador, 0.5, mundo.escalera.baseZ(ANGULO_ESCALERA) + 0.6, Math.PI);
  mundo.pose(jugador, 'idle');
  juego.enAltura = false;
}
async function F4() {
  let a = Qx()[0] + 1;
  mundo.jugadorEnPeldano(-1);
  mundo.pose(jugador, 'escalar', 0);
  juego.seguir = true;
  juego.enAltura = true;
  await transicion(a * 0.2, t => {
    mundo.jugadorEnPeldano(-1 + (a + 1) * t);
    mundo.fase(jugador, 0.25);
  });
  mundo.jugadorEnPeldano(a);
  juego.seguir = false;
  mundo.sistema.faja = ['dIzq', 'dDer'];
  mundo.pose(jugador, 'trabajar');
  let e = jugador.raiz.position;
  await mundo.irCamara([e.x + 3.8, e.y + 1.6, e.z + 4.2], [0, e.y + 1, 0.4], 1);
}
const y2 = (a, e, t, n, i = 0.25, o = 30) =>
  Array.from(
    {
      length: o + 1,
    },
    (r, s) => {
      let l = s / o;
      return Bt(a + (e - a) * l, t - n * Math.sin(Math.PI * l), i);
    },
  );
const Xt = (a, e = 1) => a.toFixed(e).replace('.', ',');
function B4(a, e) {
  let t = Infinity;
  let n = 0;
  for (let o of mundo.ciudad.autos) {
    if (o.dir !== a) {
      continue;
    }
    let r = (o.a.position.x - e) * (a === -1 ? 1 : -1) - o.largo / 2;
    if (r > -1 && r < t) {
      t = r;
      n = o.v;
    }
  }
  let i = n > 0.3 ? Math.max(0, t) / n : Infinity;
  return {
    distancia: t,
    v: n,
    tta: i,
    seguro: t > 40 || i > 4.5 || (n < 0.3 && t > 4),
  };
}
const N4 = () => mundo.ciudad.autos.every(a => a.a.position.x < -12 || a.a.position.x > 12);
const no = mundo.personas.supervisor;
async function cruce(a) {
  let e = juego.herrajeY;
  ui.fijarPista(
    () =>
      'Orden: conos de transición en ambos sentidos → bandereros con paleta → ALTO cuando haya brecha → zona libre → se pasa la guía → cable a 5 m o más → SIGA.',
  );
  await mundo.irCamara([16, 9, 18], [0, 1.5, 6], 1.6);
  if (
    !(await ui.preguntar({
      kicker: 'Cruce de calle · Planificación',
      titulo: PREGUNTA_TRANSITO.titulo,
      opciones: PREGUNTA_TRANSITO.opciones,
      explicacion: PREGUNTA_TRANSITO.explicacion,
      ref: NORMA.cuadrillas,
    }))
  ) {
    falta(6, 'El cruce de calle se planifica con conos de transición y un banderero por sentido', NORMA.cuadrillas);
  }
  await ui.decir(
    'Marta',
    'Primero los <b>conos de transición</b>, uno por sentido: haz clic en cada punto. Don Luis llegó a apoyarnos como segundo banderero.',
  );
  no.raiz.visible = true;
  no.equipar('casco');
  no.equipar('lentes');
  mundo.colocar(no, -15, 12.6, 0, SUELO);
  let i = [
    ...[
      {
        id: 'cerca',
        texto: 'Transición del carril cercano (tránsito que viene de la derecha)',
        pos: Bt(18, 0.3, 5.4),
        conos: [
          [20, 4.9],
          [18, 5.55],
          [16, 6.2],
        ],
      },
      {
        id: 'lejos',
        texto: 'Transición del carril lejano (tránsito que viene de la izquierda)',
        pos: Bt(-18, 0.3, 10.1),
        conos: [
          [-20, 10.6],
          [-18, 9.95],
          [-16, 9.3],
        ],
      },
    ],
  ];
  while (i.length) {
    let p = await mundo.elegirEn3D(
      i.map(f => ({
        id: f.id,
        pos: f.pos,
        texto: f.texto,
      })),
      {
        auto: ui.estado.auto ? i[0].id : null,
      },
    );
    let u = i.splice(
      i.findIndex(f => f.id === p),
      1,
    )[0];
    for (let [f, m] of u.conos) {
      mundo.ponerConoGrande(f, m);
      await esperar(0.25);
    }
  }
  acierto(3, 'Conos de transición en ambos sentidos');
  await Promise.all([
    mundo.caminar(monitora, 13, 4.95, {
      y: 0,
    }),
    mundo.caminar(no, -13, 11.25, {
      y: 0,
    }),
  ]);
  mundo.mirarA(monitora, 30, 4.95);
  mundo.mirarA(no, -30, 11.25);
  mundo.paleta(monitora, 'siga');
  mundo.paleta(no, 'siga');
  mundo.pose(monitora, 'banderero');
  mundo.pose(no, 'banderero');
  await mundo.irCamara([24, 4.5, 12], [6, 1.5, 6], 1.2);
  for (let [p, u, f, m, v] of [
    [monitora, 'Marta', -1, 13, 6.3],
    [no, 'don Luis', 1, -13, 8.9],
  ]) {
    let g = await ui.mirarTransito({
      texto: `<b>${u}</b> va a dar ALTO al carril ${f === -1 ? 'cercano' : 'lejano'}. Si lo da cuando un auto ya est\xE1 encima, no le da tiempo de frenar.`,
      leer: () => B4(f, m),
      boton: 'ALTO',
      titulo: `Elige el momento del ALTO \xB7 carril ${f === -1 ? 'cercano' : 'lejano'}`,
      ayuda: 'Da el ALTO cuando haya brecha: el conductor necesita distancia para frenar.',
    });
    mundo.paleta(p, 'alto');
    sonidos.alerta();
    mundo.puntoAlto(u, m + f * -0.2, v);
    if (g.seguro) {
      acierto(3, `ALTO a tiempo en el carril ${f === -1 ? 'cercano' : 'lejano'}`);
    } else {
      falta(
        8,
        `ALTO tard\xEDo: el veh\xEDculo estaba a ${Math.round(g.distancia)} m y a ${Math.round(g.v * 3.6)} km/h`,
        NORMA.cuadrillas,
      );
      ui.toast('El conductor frenó de golpe… demasiado cerca', 'mal');
    }
  }
  ui.instruccion('Esperando a que los vehículos que ya pasaron salgan de la zona del cruce…');
  await new Promise(p => {
    let u = setInterval(() => {
      if (N4()) {
        clearInterval(u);
        p();
      }
    }, 150);
  });
  ui.callarDialogo();
  let r = mundo.tuboTemporal([Bt(0, 1.2, 0.3), Bt(0, 1.2, 2.4)], 16766503, 0.012);
  let s = mundo.caminar(asistente, 0.35, 12.2, {
    vel: 1.3,
    y: SUELO,
  });
  let l = alCuadro(() => {
    let p = asistente.raiz.position;
    r.quitar();
    r = mundo.tuboTemporal([Bt(0, 1.2, 0.3), Bt(p.x, 1.1, p.z)], 16766503, 0.012);
  });
  await mundo.irCamara([10, 3.6, 16], [0, 1.2, 6.5], 1.2);
  for (let p of eventosDurante(a, 'cruce')) {
    await esperar(0.6);
    await tb(p.tipo, a);
  }
  await s;
  l();
  await mundo.irCamara([12, 6.5, 6.5], [0, 4.8, 6.3], 1.2);
  let c = 12.4;
  let d = null;
  while (true) {
    let p = await ui.deslizador({
      kicker: 'Cruce de calle · Altura del cable',
      titulo: 'Sube y tensa el cable del cruce',
      texto: `En los cruces de calle, el cable debe quedar a <b>5 m o m\xE1s</b> sobre la calzada en su flecha m\xE1xima (Manual \xA76.2.8.4). Gaza a ${Xt(e, 2)} m.`,
      min: 0.05,
      max: 1.4,
      paso: 0.01,
      valor: 1.2,
      formato: u => `flecha ${Xt(u, 2)} m`,
      evaluar: u => {
        let f = e - u;
        if (f < 5) {
          return [false, `Muy bajo: ${Xt(f, 2)} m sobre la calle (m\xEDn. 5 m)`];
        } else if (u < 0.12) {
          return [false, 'Demasiado tenso para un vano tan corto'];
        } else {
          return [true, `\u2713 ${Xt(f, 2)} m sobre la calzada`];
        }
      },
      alCambiar: u => {
        d?.quitar();
        d = mundo.tuboTemporal(
          Array.from(
            {
              length: 21,
            },
            (f, m) => {
              let v = m / 20;
              return Bt(0.02, e - u * Math.sin(Math.PI * v), 0.25 + v * c);
            },
          ),
          16777215,
          0.02,
        );
      },
      boton: 'Fijar el cruce',
      autoValor: Math.min(0.45, e - 5.2),
    });
    d?.quitar();
    d = null;
    if (e - p >= 5 && p >= 0.12) {
      mundo.tenderCruce(e, p);
      sonidos.tension();
      acierto(5, `Cruce instalado a ${Xt(e - p, 2)} m sobre la calzada`);
      break;
    }
    falta(
      p < 0.12 ? 4 : 8,
      p < 0.12
        ? 'Cable del cruce demasiado tenso'
        : `El cruce qued\xF3 a ${Xt(e - p, 2)} m: el m\xEDnimo sobre una calle es 5 m`,
      NORMA.m_altura,
    );
  }
  r.quitar();
  await mundo.caminar(asistente, -0.6, Jx().z + 0.3);
  for (let [p, u] of [
    [monitora, 'Marta'],
    [no, 'don Luis'],
  ]) {
    mundo.paleta(p, 'siga');
    mundo.puntoAlto(u, null);
    await esperar(0.5);
  }
  ui.toast('SIGA: se libera el tránsito en ambos sentidos', 'bien');
  acierto(3, 'Tránsito liberado con SIGA, después de terminar el cruce');
  await esperar(1.2);
  mundo.paleta(monitora, null);
  mundo.paleta(no, null);
  mundo.pose(monitora, 'idle');
  mundo.pose(no, 'idle');
  await mundo.caminar(monitora, Ba + 3.6, rn - 1.4, {
    y: 0,
  });
}
async function j4() {
  ui.fijarPista(
    () =>
      'En un cruce de calle van calcomanías reflectivas a cada lado del cruce, directamente sobre el cable: así los vehículos altos lo ven.',
  );
  await mundo.irCamara([7, 5.6, 6.5], [0, 5, 6], 1.2);
  await ui.decir(
    'Andrey',
    'Falta señalizar el cruce: <b>calcomanías reflectivas a cada lado, sobre el cable</b>, para que lo vean los camiones altos.',
  );
  ui.callarDialogo();
  let a = new Set();
  while (a.size < 2) {
    let e = [
      {
        id: 'a',
        pos: Bt(0.04, mundo.yCruce(1.6), 1.6),
        texto: 'Sobre el cable, del lado de este poste',
      },
      {
        id: 'b',
        pos: Bt(0.04, mundo.yCruce(11), 11),
        texto: 'Sobre el cable, del lado del poste de enfrente',
      },
      {
        id: 'poste',
        pos: Bt(0.3, 3.2, 0.2),
        texto: 'En el poste, a la altura de los ojos',
      },
      {
        id: 'conos',
        pos: Bt(18, 0.9, 5.5),
        texto: 'En los conos de transición',
      },
    ].filter(i => !a.has(i.id));
    let t = await mundo.elegirEn3D(mezclar(e), {
      auto: ui.estado.auto ? e.find(i => i.id === 'a' || i.id === 'b').id : null,
    });
    let n = e.find(i => i.id === t);
    if (t === 'a' || t === 'b') {
      a.add(t);
      mundo.ponerCalco(0, n.pos);
    } else {
      juego.stats.manualMal++;
      falta(3, 'Las calcomanías del cruce van sobre el cable, a cada lado del cruce', NORMA.m_balona);
    }
  }
  acierto(3, 'Cruce señalizado con calcomanías reflectivas a cada lado');
}
const ab = {
  cruce,
  async preformado(a) {
    let e = a.cable;
    let t = ui.estado.dificultad === 'aprendiz';
    ui.fijarPista(
      () => `Compara el di\xE1metro del cable (${Xt(e.diam)} mm) con el rango de cada preformado (Anexo 3 del manual).`,
    );
    if (
      await ui.preguntar({
        kicker: 'Tendido · Remate con preformado',
        titulo: '¿Qué preformado (remate) usas?',
        texto: `<b>${e.nombre}</b> \xB7 di\xE1metro del cable <b>${Xt(e.diam)} mm</b> \xB7 vano ${e.vano} m.<br>Elige el color del preformado seg\xFAn el Anexo 3 del manual.`,
        opciones: e.opciones.map(i => ({
          t: `<span class="chip-color" style="background:${COLORES_DIAMETRO[i].hex}"></span><b>${i}</b>${t ? ` <small>(cables de ${COLORES_DIAMETRO[i].rango})</small>` : ''}`,
          ok: i === e.preformado,
        })),
        explicacion: `El preformado ${e.preformado} cubre cables de ${COLORES_DIAMETRO[e.preformado].rango}: el tuyo mide ${Xt(e.diam)} mm. Un preformado que no corresponde no sujeta bien el cable y la falla se da justo en el remate.`,
        ref: NORMA.m_preform,
      })
    ) {
      acierto(3, `Preformado ${e.preformado} correcto para un cable de ${Xt(e.diam)} mm`);
    } else {
      juego.stats.manualMal++;
      falta(5, `Preformado incorrecto: para ${Xt(e.diam)} mm corresponde el ${e.preformado}`, NORMA.m_preform);
    }
    mundo.herraje.visible = true;
    mundo.herraje.position.y = juego.herrajeY;
    sonidos.metal();
  },
  async tension(a) {
    let e = a.vano;
    let t = (e * 95.3) / 120.5;
    let n = eb(a);
    let i = null;
    let o = () => ((juego.herrajeY - n) * 100) / e;
    if (o() < 1.2) {
      await ui.decir(
        'Marta',
        `Con la gaza a ${Xt(juego.herrajeY, 2)} m, ninguna tensi\xF3n deja el cable a ${Xt(n)} m sin pasarse de tenso. <b>Hay que subir la gaza</b> antes de tensar.`,
        {
          boton: 'Ajustar la gaza',
        },
      );
      await mundo.irCamara([3.6, 5.6, 5.4], [0, 5.9, 0.2], 1.2);
      await C2(a, {
        repaso: true,
      });
      mundo.irCamara([-e / 2, 5.5, 12], [-e / 3, 4.8, 0], 1.2);
    }
    ui.fijarPista(
      () =>
        `La flecha ideal es el 1,5 % del vano (${Xt(e * 0.015, 2)} m): ni muy floja ni m\xE1s de 250 kgf. ${a.cruce ? 'En el cruce de calle el cable debe quedar a 5 m o más.' : 'Sobre la acera, 4,5 m o más.'}`,
    );
    mundo.irCamara([-e / 2, 5.5, 12], [-e / 3, 4.8, 0], 1.4);
    while (true) {
      let r = await ui.deslizadores({
        kicker: `Tendido \xB7 Tensi\xF3n del cable (${a.cruce ? 'cruce de calle' : 'sobre la acera'})`,
        titulo: 'Tensa con el pull-lift',
        texto: `Flecha ideal \u2248 <b>1,5 % del vano</b>. Sin datos del fabricante, la tensi\xF3n m\xE1xima es <b>250 kgf</b>. El cable debe quedar a <b>${Xt(n)} m o m\xE1s</b> del suelo en su flecha m\xE1xima.`,
        controles: [
          {
            id: 't',
            etiqueta: 'Tensión aplicada',
            min: 10,
            max: 300,
            paso: 1,
            valor: 12,
            formato: d => `${Math.round(d)} kgf`,
            banda:
              ui.estado.dificultad === 'aprendiz'
                ? [Math.ceil((t * 1.5) / o()), Math.min(250, Math.floor((t * 1.5) / 1.2))]
                : null,
          },
        ],
        evaluar: d => {
          let p = (t * 1.5) / d.t;
          let u = (e * p) / 100;
          let f = juego.herrajeY - u;
          if (d.t > 250) {
            return [false, '¡Sobretensión! Máximo 250 kgf'];
          } else if (f < n) {
            return [false, `Muy floja: queda a ${Xt(f, 2)} m (m\xEDn. ${Xt(n)} m)`];
          } else if (p < 1.2) {
            return [false, 'Muy tensa: riesgo de dañar la fibra'];
          } else {
            return [true, `\u2713 Flecha ${Xt(p)} % \xB7 altura m\xEDnima ${Xt(f, 2)} m`];
          }
        },
        visual: d =>
          `<svg viewBox="0 0 300 70"><rect x="6" y="6" width="8" height="56" rx="3" fill="#9A9488"/><rect x="286" y="6" width="8" height="56" rx="3" fill="#9A9488"/><path d="M14 10 Q150 ${10 + Math.min(46, ((t * 1.5) / d.t) * 9) * 2} 286 10" stroke="#004E96" stroke-width="4" fill="none"/><line x1="14" y1="10" x2="286" y2="10" stroke="#B8CDE8" stroke-dasharray="5 5"/></svg>`,
        alCambiar: d => {
          i?.quitar();
          i = mundo.tuboTemporal(y2(-e, 0, juego.herrajeY, (e * ((t * 1.5) / d.t)) / 100), 16777215, 0.02);
        },
        boton: 'Fijar tensión',
        autoValores: {
          t,
        },
      });
      i?.quitar();
      i = null;
      let s = (t * 1.5) / r.t;
      let l = (e * s) / 100;
      let c = juego.herrajeY - l;
      if (r.t <= 250 && c >= n && s >= 1.2) {
        await mundo.tenderFibra(juego.herrajeY, l);
        sonidos.tension();
        acierto(4, `Cable tensado a ${Math.round(r.t)} kgf, flecha ${Xt(s)} % y ${Xt(c, 2)} m de altura m\xEDnima`);
        break;
      }
      juego.stats.manualMal++;
      if (r.t > 250) {
        falta(10, 'Sobretensión: más de 250 kgf puede dañar el cable y el remate', NORMA.m_tension);
      } else if (c < n) {
        falta(8, `Cable demasiado flojo: queda a ${Xt(c, 2)} m y el m\xEDnimo es ${Xt(n)} m`, NORMA.m_altura);
      } else {
        falta(5, 'Cable demasiado tenso para su flecha', NORMA.m_tension);
      }
    }
  },
  async calcomanias(a) {
    if (a.cruce) {
      return j4();
    }
    ui.fijarPista(
      () =>
        'Dos calcomanías amarillas, una a cada lado del poste, directamente sobre la fibra (no sobre el preformado ni la retenida).',
    );
    await mundo.irCamara([0, 6.2, 5.2], [0, 5.6, 0], 1.2);
    await ui.decir(
      'Andrey',
      'Falta señalizar el poste: <b>dos calcomanías reflectivas amarillas</b>, una a cada lado, <b>directamente sobre la fibra</b>.',
    );
    ui.callarDialogo();
    let e = new Set();
    let t = n => mundo.yFibraEn(n);
    while (e.size < 2) {
      let n = [
        {
          id: 'izq',
          pos: Bt(-1.3, t(-1.3), 0.27),
          texto: 'Sobre la fibra, a la izquierda del poste',
        },
        {
          id: 'der',
          pos: Bt(1.3, t(1.3), 0.27),
          texto: 'Sobre la fibra, a la derecha del poste',
        },
        {
          id: 'pref',
          pos: Bt(-0.55, t(-0.55) + 0.1, 0.27),
          texto: 'Sobre el preformado',
        },
        {
          id: 'ret',
          pos: Bt(-2.1, 3.1, -1.25),
          texto: 'Sobre la retenida',
        },
      ].filter(o => !e.has(o.id));
      let i = await mundo.elegirEn3D(mezclar(n), {
        auto: ui.estado.auto ? n.find(o => o.id === 'izq' || o.id === 'der').id : null,
      });
      if (i === 'izq' || i === 'der') {
        e.add(i);
        mundo.ponerCalco(i === 'izq' ? -1.3 : 1.3);
      } else {
        juego.stats.manualMal++;
        falta(
          3,
          'Las calcomanías van directamente sobre la fibra, no sobre el preformado ni la retenida',
          NORMA.m_calco,
        );
      }
    }
    acierto(3, 'Dos calcomanías reflectivas sobre la fibra, una a cada lado del poste');
  },
  async ruta(a) {
    ui.fijarPista(
      () =>
        'Nunca se tiende cable sobre techos ni sobre un transformador o línea eléctrica: la ruta correcta sigue los postes de la acera.',
    );
    await mundo.irCamara([-6, 7.5, 14], [-8, 5, -2], 1.4);
    await ui.decir(
      'Marta',
      'Antes de tender, definimos la <b>ruta</b>. Hay tres opciones sobre el plano: elige la correcta.',
    );
    ui.callarDialogo();
    let e = juego.herrajeY;
    let t = mundo.transformadorPos();
    let n = y2(-a.vano, 0, e, 0.5);
    let i = [
      Bt(0, e, 0.25),
      Bt(-a.vano * 0.3, e - 0.6, -3),
      Bt(-a.vano * 0.55, 4, -8),
      Bt(-a.vano * 0.8, e - 0.4, -3),
      Bt(-a.vano, e, 0.25),
    ];
    let o = [Bt(0, e, 0.25), Bt(a.vano * 0.4, e + 1.2, 0.3), Bt(a.vano, t.y + 0.9, 0.3)];
    let r = [
      mundo.tuboTemporal(n, 2864755, 0.04),
      mundo.tuboTemporal(i, 16096779, 0.04),
      mundo.tuboTemporal(o, 15026253, 0.04),
    ];
    let s = [
      {
        id: 'A',
        pos: n[Math.floor(n.length / 2)],
        texto: 'Ruta A · por los postes de la acera',
        ok: true,
        exp: 'Correcto: el cable sigue los postes, sin pasar sobre techos, transformadores ni líneas eléctricas.',
      },
      {
        id: 'B',
        pos: i[2],
        texto: 'Ruta B · cruzando sobre los techos',
        exp: 'Los cables no se instalan por encima de techos u otras estructuras, ni siquiera en la propiedad del cliente (excepto con aprobación de Operación y Mantenimiento).',
      },
      {
        id: 'C',
        pos: o[1],
        texto: 'Ruta C · pasando sobre el transformador',
        exp: 'En ningún caso se instala un cable sobre un transformador o una línea eléctrica.',
      },
    ];
    while (true) {
      let l = await mundo.elegirEn3D(
        mezclar(s).map(d => ({
          id: d.id,
          pos: d.pos,
          texto: d.texto,
        })),
        {
          auto: ui.estado.auto ? 'A' : null,
        },
      );
      let c = s.find(d => d.id === l);
      if (c.ok) {
        acierto(3, 'Ruta del cable por los postes de la acera');
        await ui.decir('Marta', c.exp);
        break;
      }
      juego.stats.manualMal++;
      falta(6, `Ruta incorrecta: ${c.texto.split('·')[1].trim()}`, NORMA.m_prep);
      await ui.decir('Marta', c.exp + ' Elige otra ruta.');
    }
    r.forEach(l => l.quitar());
  },
  async curvatura(a) {
    let e = a.cable.diam;
    let t = Math.ceil(e * 2);
    for (ui.fijarPista(() => `Radio m\xEDnimo = 20 veces el di\xE1metro: 20 \xD7 ${Xt(e)} mm = ${Xt(e * 2)} cm.`); ;) {
      let n = await ui.deslizador({
        kicker: 'Tendido · Cambio de dirección',
        titulo: 'Radio de la curva del cable',
        texto: `El cable (${Xt(e)} mm) no debe curvarse con un radio menor a <b>20 veces su di\xE1metro</b> (Manual \xA76.2.2).`,
        min: 5,
        max: 60,
        paso: 1,
        valor: 12,
        formato: i => `${i} cm`,
        evaluar: i =>
          i < t
            ? [false, `Muy cerrada: da\xF1as la fibra (m\xEDn. ${t} cm)`]
            : [true, `\u2713 Radio seguro (m\xEDn. ${t} cm)`],
        alCambiar: null,
        boton: 'Dar la curva',
        autoValor: t + 4,
      });
      if (n >= t) {
        acierto(3, `Curva con radio de ${n} cm, mayor al m\xEDnimo de ${t} cm`);
        break;
      }
      juego.stats.manualMal++;
      falta(6, `Curva demasiado cerrada (${n} cm): el m\xEDnimo es 20 veces el di\xE1metro (${t} cm)`, NORMA.m_radio);
    }
    sonidos.cuerda();
  },
  async empalme() {
    ui.fijarPista(() => 'Código EIA/TIA-598: 1 Azul · 2 Naranja · 3 Verde · 4 Café · 5 Gris · 6 Blanco…');
    await ui.decir(
      'Marta',
      'Hora del <b>empalme por fusión</b>. Cada fibra va con su par del mismo color: sigue el código EIA/TIA-598.',
    );
    let a = await ui.ordenFibras({
      kicker: 'Tendido · Empalme por fusión',
      titulo: 'Código de colores de las fibras',
      texto: 'Toca la fibra que corresponde al número que se pide, en orden.',
      n: 6,
    });
    if (a.errores === 0) {
      acierto(3, 'Fibras empalmadas sin errores según el código de colores EIA/TIA-598');
    } else {
      juego.stats.manualMal++;
      falta(
        Math.min(8, a.errores * 2),
        `Te equivocaste ${a.errores} ${a.errores === 1 ? 'vez' : 'veces'} con el c\xF3digo de colores de las fibras`,
        NORMA.m_colores,
      );
    }
    sonidos.metal();
  },
  async rollo() {
    ui.fijarPista(() => 'Rollo de reserva: a 75 cm del poste y con un diámetro de 40 a 50 cm.');
    await mundo.irCamara([0, 5.2, 6.2], [0, 4.8, 0], 1.2);
    while (true) {
      let a = await ui.deslizadores({
        kicker: 'Tendido · Rollo de reserva',
        titulo: 'Coloca el rollo junto al poste',
        texto:
          'Los rollos de reserva van a <b>75 cm del poste</b> (Manual §6.2.8.24), con un diámetro de <b>40 a 50 cm</b> (Manual §6.2.8.1 d).',
        controles: [
          {
            id: 'd',
            etiqueta: 'Distancia al poste',
            min: 20,
            max: 150,
            paso: 5,
            valor: 30,
            formato: e => `${e} cm`,
          },
          {
            id: 'o',
            etiqueta: 'Diámetro del rollo',
            min: 20,
            max: 80,
            paso: 5,
            valor: 70,
            formato: e => `${e} cm`,
          },
        ],
        evaluar: e =>
          e.d !== 75
            ? [false, `Distancia ${e.d} cm: debe ser 75 cm`]
            : e.o < 40 || e.o > 50
              ? [false, `Di\xE1metro ${e.o} cm: debe estar entre 40 y 50 cm`]
              : [true, '✓ Rollo bien ubicado'],
        alCambiar: e => mundo.ponerRollos(e.d / 100, e.o / 100),
        boton: 'Fijar rollo',
        autoValores: {
          d: 75,
          o: 45,
        },
      });
      if (a.d === 75 && a.o >= 40 && a.o <= 50) {
        acierto(3, 'Rollos de reserva a 75 cm del poste con 40–50 cm de diámetro');
        break;
      }
      juego.stats.manualMal++;
      falta(
        4,
        `Rollo de reserva mal ubicado (${a.d} cm del poste, ${a.o} cm de di\xE1metro)`,
        a.d !== 75 ? NORMA.m_reserva : NORMA.m_rollo_poste,
      );
    }
  },
  async presion() {
    ui.fijarPista(
      () =>
        'El cierre de empalme se prueba a 8 psi (560 g/cm²). Mantén el botón hasta llegar a la zona verde y confirma.',
    );
    await ui.decir(
      'Andrey',
      'Último paso del empalme: probar la <b>hermeticidad del cierre</b>. Se presuriza a <b>8 psi</b> y la prueba dura máximo 15 minutos.',
    );
    ui.callarDialogo();
    let a = 0;
    while (true) {
      let e = await ui.medidorPresion({
        kicker: 'Tendido · Cierre de empalme',
        titulo: 'Presuriza el cierre a 8 psi',
        texto: 'Mantén el botón para inflar. Si te pasas de presión puedes dañar el sello.',
        objetivo: 8,
        tolerancia: 0.6,
      });
      a++;
      if (e.ok) {
        acierto(3, 'Cierre de empalme presurizado a 8 psi');
        break;
      }
      juego.stats.manualMal++;
      falta(3, `Presi\xF3n de prueba incorrecta (${Xt(e.psi)} psi): el cierre se presuriza a 8 psi`, NORMA.m_cierre);
      if (a >= 3) {
        break;
      }
    }
  },
};
async function tendido(a) {
  if (juego.plantel && juego.cargados) {
    for (let [n, i] of [
      ['herrajes', 'la caja de herrajes (gazas, preformados y tecle)'],
      ['bobina', 'la bobina de cable'],
    ]) {
      if (!juego.cargados.has(n)) {
        sonidos.alerta();
        await ui.decir('Andrey', `\xA1No trajimos ${i}! Hay que ir y volver al plantel\u2026`, {
          boton: 'Ir por ella',
        });
        falta(8, `Saliste del plantel sin ${i}: la cuadrilla perdi\xF3 25 minutos`, NORMA.general);
        juego.tiempo += 1500;
        ui.hud({
          tiempo: juego.tiempo,
        });
      }
    }
  }
  let e = jugador.raiz.position;
  await mundo.irCamara([e.x + 3.8, e.y + 1.6, e.z + 4.2], [0, e.y + 1, 0.4], 1.2);
  await ui.decir('Andrey', 'Te subo el herraje con la cuerda. ¡Nada de lanzar herramientas!');
  ui.callarDialogo();
  await R2();
  let t = a.labores.length;
  for (let [n, i] of a.labores.entries()) {
    for (let o of eventosLabor(a, i)) {
      await tb(o.tipo, a);
    }
    ui.callarDialogo();
    await Cm?.paso(a, 'labor:' + i);
    await ab[i](a);
    if (n === 0 && a.preguntaSorpresa) {
      await A4(a);
    }
    juego.metros = Math.round((a.metros * (n + 1)) / t);
    ui.hud({
      metros: juego.metros,
    });
    if (i === 'tension') {
      ui.toast(`\xA1${a.metros} m de fibra tendidos!`, 'bien');
      sonidos.logro();
    }
  }
  await mundo.irCamara([-a.vano * 0.45, 6.5, 16], [-a.vano * 0.3, 4.5, 0], 1.6);
  await esperar(0.6);
}
async function G4(a) {
  ui.fijarPista(
    () =>
      'Empalme: máximo 0,33 dB en un sentido. Conector: máximo 0,9 dB. Atenuación: máx. 0,40 dB/km a 1310 nm y 0,30 dB/km a 1550 nm.',
  );
  await ui.decir(
    'Marta',
    'El tendido terminó, pero falta la <b>prueba de aceptación</b> con el OTDR. Revisa las lecturas del enlace.',
  );
  let e = a.otdr.lecturas.map(n => ({
    ...n,
  }));
  if (
    (
      await ui.seleccionMultiple({
        kicker: 'Pruebas de aceptación · OTDR',
        titulo: 'Marca las lecturas que NO cumplen',
        texto:
          'Valores del manual: empalme ≤ 0,33 dB (en un sentido) · conector ≤ 0,9 dB · atenuación ≤ 0,40 dB/km (1310 nm) y ≤ 0,30 dB/km (1550 nm).',
        items: e,
        explicacion: 'Las lecturas fuera de rango se repiten antes de entregar el enlace.',
        ref: NORMA.m_pruebas,
        boton: 'Verificar',
      })
    ).ok
  ) {
    acierto(3, 'Pruebas de aceptación OTDR interpretadas correctamente');
  } else {
    juego.stats.manualMal++;
    falta(4, 'Interpretaste mal las lecturas del OTDR', NORMA.m_pruebas);
  }
}
async function cierre(a) {
  let e = jugador.raiz.position;
  await mundo.irCamara([e.x + 3.8, e.y + 1.2, e.z + 4.2], [0, e.y + 0.6, 0.5], 1);
  await P2(false);
  if (a.otdr) {
    await G4(a);
  }
  await w4(1.2);
  await ui.decir(
    'Marta',
    'Excelente. Retiramos la línea de vida y los amarres, bajamos la escalera entre dos y recogemos la señalización: <b>sitio limpio y ordenado</b>.',
    {
      boton: 'Ordenar el sitio',
    },
  );
  mundo.sistema.vida = false;
  mundo.sistema.lanyard = false;
  mundo.banda.visible = false;
  mundo.escalera.est.montada = false;
  mundo.escalera.enRack();
  ui.toast('Escalera guardada en el rack del camión, entre dos', 'info');
  for (let t of [...mundo.conos]) {
    await animar(
      t.scale,
      {
        x: 0.01,
        y: 0.01,
        z: 0.01,
      },
      0.15,
    );
  }
  mundo.quitarConos();
  mundo.colocar(jugador, Ba + 4.6, rn + 0.9, Math.PI / 2, 0);
  mundo.colocar(asistente, Ba + 5.3, rn - 0.6, -Math.PI / 2, 0);
  mundo.colocar(monitora, Ba + 3.4, rn + 1.9, -Math.PI * 0.75, 0);
  [jugador, asistente, monitora].forEach(t => mundo.pose(t, 'idle'));
  acierto(2, 'Sitio limpio y ordenado al terminar');
  await mundo.irCamara([Ba + 9, 2.5, rn + 7], [Ba + 2, 2, rn], 1.6);
}
const plantel = crearPlantel({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  charla: preguntas,
  CAM_X,
  CAM_Z,
  SUELO,
  defectosDelDia,
});
const os = crearNivelDucto({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  curvatura: a => ab.curvatura(a),
  SUELO,
});
const Ni = crearNivelTecho({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  SUELO,
});
const Iu = crearNivelMedia({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  SUELO,
});
const Lu = crearNivelPoste({
  mundo,
  ui,
  falta,
  acierto,
});
const Du = crearNivelPoda({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  SUELO,
});
const ku = crearNivelGaleria({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  preguntas,
});
const Fu = crearNivelEri({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  SUELO,
});
const Bu = crearNivelVial({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
  SUELO,
  plantel,
  preguntas,
});
juego.evento = tb;
registrarTipo('aereo', {
  pasos: {
    charla,
    epp,
    senalizacion,
    entorno,
    camion,
    escalera,
    anticaidas,
    ascenso,
    faja,
    tendido,
    cierre,
  },
  centroArea: () => Bt(0, 0, mundo.escalera.baseZ(ANGULO_ESCALERA)),
  peligros: M2,
});
registrarTipo('ducto', {
  pasos: {
    charla,
    epp,
    senalizacion,
    abrir: os.tAbrir,
    limpieza: os.tLimpieza,
    ingreso: os.tIngreso,
    ducto: os.tDucto,
    halado: os.tHalado,
    reserva: os.tReserva,
    salida: os.tSalida,
    orden: os.tOrden,
  },
  centroArea: () => mundo.registros.A.centro.clone().setY(0),
  peligros: S4,
});
registrarTipo('techo', {
  pasos: {
    charla,
    epp,
    evaluar: Ni.pasos.evaluar,
    escalera: Ni.pasos.escalera,
    senalizacion: Ni.pasos.senalizacion,
    anclaje: Ni.pasos.anclaje,
    ascenso: Ni.pasos.ascenso,
    ruta: Ni.pasos.ruta,
    trabajo: Ni.pasos.trabajo,
    descenso: Ni.pasos.descenso,
    orden: Ni.pasos.orden,
  },
  centroArea: Ni.centroArea,
  peligros: Ni.peligros,
  preparar: Ni.preparar,
  limpiar: Ni.limpiar,
});
registrarTipo('media', {
  pasos: Iu.pasos,
  centroArea: Iu.centroArea,
  peligros: Iu.peligros,
  preparar: Iu.preparar,
  limpiar: Iu.limpiar,
});
registrarTipo('poste', {
  pasos: {
    charla,
    epp,
    ...Lu.pasos,
  },
  centroArea: Lu.centroArea,
  peligros: Lu.peligros,
  preparar: Lu.preparar,
  limpiar: Lu.limpiar,
});
registrarTipo('poda', {
  pasos: {
    charla,
    ...Du.pasos,
  },
  centroArea: Du.centroArea,
  peligros: Du.peligros,
  preparar: Du.preparar,
  limpiar: Du.limpiar,
});
registrarTipo('galeria', {
  pasos: ku.pasos,
  centroArea: ku.centroArea,
  peligros: ku.peligros,
  preparar: ku.preparar,
  limpiar: ku.limpiar,
});
registrarTipo('eri', {
  pasos: {
    charla,
    ...Fu.pasos,
  },
  centroArea: Fu.centroArea,
  peligros: Fu.peligros,
  preparar: Fu.preparar,
  limpiar: Fu.limpiar,
});
registrarTipo('vial', {
  pasos: Bu.pasos,
  centroArea: Bu.centroArea,
  peligros: Bu.peligros,
  preparar: Bu.preparar,
  limpiar: Bu.limpiar,
});
const q4 = crearNivelAts({
  ui,
  falta,
  acierto,
});
registrarTipo('ats', {
  pasos: {
    charla,
    ...q4.pasos,
  },
  centroArea: () => Bt(0, 0, mundo.escalera.baseZ(ANGULO_ESCALERA)),
  peligros: M2,
});
const Nu = crearNivelRecorrido({
  mundo,
  ui,
  falta,
  acierto,
});
registrarTipo('recorrido', {
  pasos: {
    charla,
    ...Nu.pasos,
  },
  centroArea: Nu.centroArea,
  peligros: Nu.peligros,
  preparar: Nu.preparar,
  limpiar: Nu.limpiar,
});
const Ou = crearNivelSolar({
  mundo,
  ui,
  falta,
  acierto,
  mezclar,
  preguntas,
});
registrarTipo('solar', {
  pasos: Ou.pasos,
  centroArea: Ou.centroArea,
  peligros: Ou.peligros,
  preparar: Ou.preparar,
  limpiar: Ou.limpiar,
});
const ju = crearNivelMediovano({
  mundo,
  ui,
  falta,
  acierto,
  SUELO,
});
registrarTipo('mediovano', {
  pasos: {
    charla,
    epp,
    ...ju.pasos,
  },
  centroArea: ju.centroArea,
  peligros: ju.peligros,
  preparar: ju.preparar,
  limpiar: ju.limpiar,
});
const Uu = crearNivelCala({
  mundo,
  ui,
  J: juego,
  falta,
  acierto,
  mezclar,
});
registrarTipo('cala', {
  pasos: {
    charla,
    epp,
    ...Uu.pasos,
  },
  centroArea: Uu.centroArea,
  peligros: Uu.peligros,
  preparar: Uu.preparar,
  limpiar: Uu.limpiar,
});
const Gu = crearNivelCielorraso({
  mundo,
  ui,
  falta,
  acierto,
  mezclar,
  preguntas,
});
registrarTipo('cielorraso', {
  pasos: Gu.pasos,
  centroArea: Gu.centroArea,
  peligros: Gu.peligros,
  preparar: Gu.preparar,
  limpiar: Gu.limpiar,
});
const Hu = crearNivelElectrico({
  mundo,
  ui,
  falta,
  acierto,
});
registrarTipo('electrico', {
  pasos: {
    charla,
    ...Hu.pasos,
  },
  centroArea: Hu.centroArea,
  peligros: Hu.peligros,
  preparar: Hu.preparar,
  limpiar: Hu.limpiar,
});
registrarModo('plantel', {
  pasos: plantel.pasos,
});
registrarModo('llegada', {
  pasos: {
    llegada: plantel.tLlegada,
  },
});
const erroresRegistro = validarJornadas(JORNADAS, {
  labores: Object.keys(ab),
});
if (erroresRegistro.length) {
  throw new Error(`Registro de jornadas:
${erroresRegistro.join(`
`)}`);
}
const consejosFinales = () =>
  consejos({
    faltas: juego.faltas,
    stats: juego.stats,
    dificultad: ui.estado.dificultad,
  });
async function jugarNivel(a) {
  Object.assign(juego, {
    nivel: a,
    seguridad: 100,
    metros: 0,
    tiempo: 0,
    aciertos: [],
    faltas: [],
    eventos: [],
    riesgoConexion: false,
    eventoActivo: null,
    herrajeY: a.herrajeInicial,
    tarea: -1,
    stats: {
      radar: 0,
      pistas: 0,
      stops: 0,
      stopsTarde: 0,
      prohibidos: 0,
      manualMal: 0,
    },
  });
  a.climaActual = a.clima;
  a.vientoActual = a.viento;
  ui.estado.errarPendiente = true;
  ui.estado.sePaso = false;
  ui.estado.fibraErr = false;
  mundo.cargarNivel(a);
  fijarAmbiente(a);
  fijarCancion(a.clave);
  juego.cargados = null;
  juego.nivel = a;
  juego.escaleraDanada = !!a.escaleraDanada;
  registroDe(a).preparar?.(a);
  let e = juego.plantel && !a.inicioPropio;
  let t = pasosDe(a, {
    plantel: e,
  }).map(i => ({
    fn: paso(i),
    T: i.T,
    id: i.id,
  }));
  ui.checklist(t.map(i => i.T));
  ui.hud({
    nivel: a,
    seguridad: 100,
    metros: 0,
    tiempo: 0,
  });
  ui.mostrarHUD(true);
  if (e) {
    plantel.preparar();
  } else if (!a.inicioPropio) {
    await mundo.irCamara([Ba + 9, 3.5, rn + 9.5], [Ba + 1, 2.2, rn], 2);
  }
  juego.corriendo = true;
  for (let [i, { fn, T: r, id }] of t.entries()) {
    juego.tarea = i;
    ui.marcarTarea(i, 'activa');
    ui.objetivo({
      n: i + 1,
      total: t.length,
      titulo: r.nombre,
      texto: r.objetivo,
      dato: r.dato,
    });
    ui.fijarPista(() => r.pista);
    let l = juego.faltas.length;
    await Cm?.paso(a, id);
    await fn(a);
    ui.marcarTarea(i, juego.faltas.length > l ? 'falla' : 'hecha');
    ui.callarDialogo();
  }
  juego.corriendo = false;
  juego.tarea = -1;
  registroDe(a).limpiar?.(a);
  let n = estrellas(juego.seguridad);
  return {
    nivel: a,
    estrellas: n,
    seguridad: juego.seguridad,
    metros: juego.metros,
    tiempo: juego.tiempo,
    aciertos: juego.aciertos,
    faltas: juego.faltas,
    insignias: consejosFinales(),
    clave: a.clave,
    dificultad: ui.estado.dificultad,
    eventos: juego.eventos,
    porTema: m2(juego.eventos, a.temas),
    version,
  };
}
async function iniciar() {
  await fuentesListas;
  if (parametros.get('sala')) {
    juego.sala = (await pedirSala(ui, parametros.get('sala').toUpperCase()))
      ? parametros.get('sala').toUpperCase()
      : null;
  }
  ui.estado.sala = juego.sala;
  let a = parametros.has('nivel') ? (parametros.has('auto') ? 'demo' : 'jugar') : await ui.inicio();
  if (juego.sala) {
    ui.estado.dificultad = 'tecnico';
  }
  if (parametros.has('dif')) {
    ui.estado.dificultad = parametros.get('dif');
  }
  fijarVolumen(preferencias.volumen);
  juego.plantel = parametros.has('plantel') || !!ui.estado.plantel;
  ui.estado.plantel = juego.plantel;
  iniciarAudio();
  if (a === 'demo') {
    ui.estado.auto = true;
    reloj.velocidad = parametros.has('vel') ? +parametros.get('vel') : parametros.has('rapido') ? 6 : 1.7;
  }
  if (ui.estado.capacitacion) {
    ui.estado.dificultad = 'tecnico';
    await ui.datosParticipante({
      obligatorio: true,
    });
  }
  let e = parametros.has('nivel')
    ? Math.max(0, Math.min(JORNADAS.length - 1, +parametros.get('nivel') - 1))
    : (ui.estado.jornada ?? 0);
  let t = parametros.has('hasta') ? Math.min(JORNADAS.length, +parametros.get('hasta')) : JORNADAS.length;
  for (let i = e; i < t; i++) {
    let o = await jugarNivel(JORNADAS[i]);
    let r = await ui.reporte({
      ...o,
      ultimo: i === t - 1,
      sesion: [...juego.resultados.filter((s, l) => s && l !== i), o],
    });
    juego.plantel = !!ui.estado.plantel;
    if (r === 'repetir') {
      i--;
      continue;
    }
    juego.resultados[i] = o;
    guardarEstrellas(JORNADAS[i].id, o.estrellas);
    if (juego.sala && !ui.estado.auto && !['errar', 'semilla', 'dif'].some(s => parametros.has(s))) {
      let s = juego.sala;
      encolarPartida(s, o).then(l =>
        ui.toast(
          l
            ? l.error
              ? `Sala ${s}: ${l.error}`
              : `Sala ${s}: ${Math.round(l.seguridad)} puntos registrados`
            : 'Sin señal: el resultado se envía cuando vuelva',
          l && !l.error ? 'bien' : 'mal',
        ),
      );
    }
  }
  ui.mostrarHUD(false);
  fijarLluvia(0);
  window.__juego.terminado = true;
  let n = juego.resultados.filter(Boolean);
  fijarCancion('menu');
  await ui.final({
    resultados: n,
  });
}
const MODO_PRESENTACION = parametros.has('presentacion');
if (MODO_PRESENTACION) {
  Cm = crearPresentacion({
    raiz,
    parametros,
    ui,
    J: juego,
    reloj,
    mundo,
    jugarNivel,
    pausarPor,
    alCuadro,
    iniciarAudio,
    fijarVolumen,
    logo,
    volumen: preferencias.volumen,
  });
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
if (pendientes()) {
  enviarPendientes();
}
addEventListener('online', () => {
  if (pendientes()) {
    enviarPendientes();
  }
});
const PEDIR_SALA = parametros.has('sala') && !parametros.get('sala');
(MODO_PRESENTACION
  ? Cm.correr()
  : $x
    ? Promise.resolve()
    : PEDIR_SALA
      ? fuentesListas.then(() =>
          panelSala({
            raiz,
          }),
        )
      : iniciar()
).catch(a => {
  console.error(a);
  ui.toast('Error: ' + a.message, 'mal');
});
