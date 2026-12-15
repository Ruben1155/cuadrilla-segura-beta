import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NORMA } from '../datos/normativa.js';
import { elegirOpcion } from '../ui/opciones.js';
const is = [-1.7, 0, 0];
const fu = [-0.2, 6.3, 0];
const M_ = Math.hypot(fu[0] - is[0], fu[1] - is[1]);
const w_ = [(fu[0] - is[0]) / M_, (fu[1] - is[1]) / M_];
const Ec = {
  x: 0,
  alto: 7.2,
  radio: 0.16,
};
const Ax = 15;
const Gs = a => [is[0] + w_[0] * 0.4 * a, is[1] + w_[1] * 0.4 * a, 0];
const C_ = is;
const R_ = fu;
const T_ = 2.2;
const vc = a => [is[0] + T_ * Math.cos((a * Math.PI) / 180), 0, T_ * Math.sin((a * Math.PI) / 180)];
const P_ = [0, 60, 120, 240, 300];
const am = 13;
const Cx = 5;
const hu = [-0.9, 1.4];
const Hs = [2.2, 2.6];
const mu = [1.2, 1.9];
const gu = [2.5, -1.3];
const Rx = [-3.6, 3.2];
const [G5, H5] = Gs(am);
const [q5, V5] = Gs(Cx);
const A_ = 1.1;
const yc = 0.45;
const nm = [
  {
    nombre: 'Escalera y perímetro',
    camara: [1.7, 6.3, 18.8],
    mira: [-0.95, 5, 0.2],
    camaraMovil: [1.29, 6.35, 15.95],
    miraMovil: [-0.95, 5.5, 0.2],
    fin: [2.6, 0.6, 3.2],
    limite: 60,
    puntos: [
      {
        id: 'peldano',
        pos: [G5, H5 + A_, yc],
        riesgo: true,
        puntos: 6,
        texto: 'Un trabajador está en uno de los tres peldaños superiores de la escalera.',
        corto: 'trabajador en un peldaño prohibido',
        decision: '¿Qué haces con el trabajador del peldaño prohibido?',
        ref: NORMA.t_escalera_tres,
        acciones: [
          {
            t: 'STOP: lo haces bajar del peldaño y se corrige antes de seguir',
            ok: true,
          },
          {
            t: 'Le pides que tenga cuidado y lo dejas terminar la subida',
            ok: false,
          },
          {
            t: 'Lo anotas para conversarlo al final del día',
            ok: false,
          },
          {
            t: 'Lo reportas en el F07-GS-52 y el trabajo sigue',
            ok: false,
          },
        ],
        explicacion:
          'Se prohíbe el uso de los tres peldaños superiores (GS-101 §5.6.4, p. 22). Si hay un peligro inminente para las personas, se interrumpe la actividad (p. 23).',
      },
      {
        id: 'dos',
        pos: [q5, V5 + A_, yc],
        riesgo: true,
        puntos: 5,
        texto: 'Hay dos trabajadores sobre la misma escalera.',
        corto: 'dos personas sobre la escalera',
        decision: '¿Qué haces con dos personas sobre la escalera?',
        ref: NORMA.t_escalera_sola,
        acciones: [
          {
            t: 'STOP: baja uno de los dos y se queda un solo trabajador sobre la escalera',
            ok: true,
          },
          {
            t: 'Que suban los dos con cuidado, juntos',
            ok: false,
          },
          {
            t: 'Que el de abajo siga en la escalera, un peldaño más abajo',
            ok: false,
          },
        ],
        explicacion: 'Se permite un solo trabajador sobre la escalera portátil (GS-101 §5.6.4 i, p. 23).',
      },
      {
        id: 'perimetro',
        pos: [vc(180)[0], 0.3, vc(180)[2]],
        riesgo: true,
        puntos: 5,
        texto: 'Falta un cono: el perímetro de 2 m alrededor de la escalera está abierto.',
        corto: 'perímetro abierto',
        decision: '¿Qué haces con el perímetro abierto?',
        ref: NORMA.t_escalera_base,
        acciones: [
          {
            t: 'STOP: no se sigue trabajando hasta cerrar el perímetro de 2 m',
            ok: true,
          },
          {
            t: 'Seguir: el hueco queda lejos del tránsito',
            ok: false,
          },
          {
            t: 'Cerrarlo cuando termine el trabajo',
            ok: false,
          },
        ],
        explicacion:
          'El perímetro mínimo es de 2 m, con cinta y conos, vallas o barricadas (GS-101 §5.6.4 g, pp. 22–23).',
      },
      {
        id: 'casco',
        pos: [hu[0], 1.7, hu[1]],
        riesgo: true,
        puntos: 4,
        texto: 'Un compañero junto a la escalera no lleva casco.',
        corto: 'compañero sin casco',
        decision: '¿Qué haces con el compañero sin casco?',
        ref: NORMA.epp,
        acciones: [
          {
            t: 'Conversar: retroalimentación correctiva, registro en el F02-CSCON-SST-00-25 con su firma, y aviso a la jefatura inmediata',
            ok: true,
          },
          {
            t: 'Nada: no está subiendo a la escalera',
            ok: false,
          },
          {
            t: 'Seguir: el casco es solo para subir',
            ok: false,
          },
        ],
        explicacion:
          'El casco es obligatorio en labores técnicas y de supervisión (GS-101 §5.3.1 b, p. 13). La retroalimentación y el registro siguen la diapositiva 68 de Liderazgo en seguridad.',
      },
      {
        id: 'cono_ok',
        pos: [vc(60)[0], 0.55, vc(60)[2]],
        riesgo: false,
        puntos: 2,
        texto: 'Cono del perímetro bien colocado.',
        ref: NORMA.t_escalera_base,
      },
    ],
  },
  {
    nombre: 'Acopio y bobina',
    camara: [7, 4.3, 9.9],
    mira: [1.4, 0.9, 0.9],
    camaraMovil: [5.5, 3.4, 7.5],
    miraMovil: [1.4, 0.9, 0.9],
    fin: [4.2, 0.4, 4.4],
    limite: 40,
    puntos: [
      {
        id: 'carga',
        pos: [mu[0], 1.1, mu[1]],
        riesgo: true,
        puntos: 6,
        texto: 'Un trabajador levanta solo una bobina pesada, sin ayuda ni equipo.',
        corto: 'carga levantada sin ayuda',
        decision: '¿Qué haces con quien levanta la bobina sola?',
        ref: NORMA.carga,
        acciones: [
          {
            t: 'STOP: no la levanta solo; pide ayuda o usa equipo para izar',
            ok: true,
          },
          {
            t: 'Que la levante rápido para terminar antes',
            ok: false,
          },
          {
            t: 'Conversarlo al final del día, si no pasó nada',
            ok: false,
          },
        ],
        explicacion:
          'El límite de carga manual es de 25 kg para un trabajador y 20 kg para una trabajadora. Si el objeto no se puede manejar con seguridad por un solo trabajador, se usa ayuda o equipo para izar (GS-101 §5.2 u) y p. 12).',
      },
      {
        id: 'epp_ok',
        pos: [gu[0], 1.2, gu[1]],
        riesgo: false,
        puntos: 2,
        texto: 'Compañero con casco, lentes y guantes puestos.',
        ref: NORMA.epp,
      },
    ],
  },
];
const qs = {
  titulo: '¿Qué formulario y a quién se reporta?',
  texto: 'Mientras revisabas, la escalera se corrió unos centímetros y casi cae. Nadie se cayó ni se lastimó.',
  opciones: [
    {
      t: 'F06-GS-52, ficha de casi incidente, y se informa al coordinador de cuadrilla o a SST',
      ok: true,
    },
    {
      t: 'F07-GS-52, aviso inmediato, a la jefatura',
      ok: false,
    },
    {
      t: 'Ningún formulario: como nadie se lastimó, no se reporta',
      ok: false,
    },
    {
      t: 'F01-GS-52, solo si alguien se lastimó',
      ok: false,
    },
  ],
  explicacion:
    'Un casi incidente sin lesión se reporta con el F06-GS-52 (el F01-GS-52 es para los casi incidentes graves). Cualquier anomalía va al coordinador de cuadrilla o a SST (GS-101 §3.5 b). El F07-GS-52 es para los accidentes, y va a la jefatura antes de terminar la jornada.',
  ref: NORMA.rec_cuasi,
};
const $5 = (a, e) => a.filter(t => t.riesgo && !e.includes(t.id));
function W5(a, e) {
  return (e ? a.slice(0, -1) : a)[0]?.id ?? 'fin';
}
function im(a) {
  let e = [];
  let t = a?.nombre ?? '(sin nombre)';
  if (!a?.nombre) {
    e.push('estación sin nombre');
  }
  if (!(a?.limite > 0)) {
    e.push(`${t}: limite debe ser segundos mayores que 0`);
  }
  for (let i of ['camara', 'mira', 'fin']) {
    if (!Array.isArray(a?.[i]) || a[i].length !== 3) {
      e.push(`${t}: ${i} debe ser [x, y, z]`);
    }
  }
  if (!Array.isArray(a?.puntos) || !a.puntos.length) {
    return [...e, `${t}: sin puntos`];
  }
  let n = new Set();
  for (let i of a.puntos) {
    let o = `${t}/${i.id}`;
    if (!i.id || i.id === 'fin' || n.has(i.id)) {
      e.push(`${o}: id vac\xEDo, repetido o reservado (\xABfin\xBB)`);
    }
    n.add(i.id);
    if (!Array.isArray(i.pos) || i.pos.length !== 3) {
      e.push(`${o}: pos debe ser [x, y, z]`);
    }
    if (!i.texto) {
      e.push(`${o}: falta texto`);
    }
    if (!i.ref) {
      e.push(`${o}: falta ref (texto de REF)`);
    }
    if (!(i.puntos > 0)) {
      e.push(`${o}: puntos debe ser mayor que 0`);
    }
    if (typeof i.riesgo != 'boolean') {
      e.push(`${o}: riesgo debe ser true o false`);
    }
    if (i.riesgo === true && ((i.acciones ?? []).length < 2 || (i.acciones ?? []).filter(r => r.ok).length !== 1)) {
      e.push(`${o}: acciones: dos o m\xE1s, con una sola correcta`);
    }
  }
  if (!a.puntos.some(i => i.riesgo)) {
    e.push(`${t}: sin riesgos`);
  }
  return e;
}
function om({ mundo, ui, falta, acierto, elegirOpcion, raiz }) {
  async function s(c, d, p) {
    if (
      (
        await elegirOpcion({
          raiz: raiz(),
          auto: ui.estado.auto,
          errarAuto: p,
          kicker: `Riesgo \xB7 ${d.nombre}`,
          titulo: c.decision ?? '¿Qué haces con este riesgo?',
          texto: c.texto,
          opciones: c.acciones,
          explicacion: c.explicacion ?? '',
          ref: c.ref,
        })
      ).ok
    ) {
      acierto(3, `Acci\xF3n correcta: ${c.corto ?? c.texto}`);
    } else {
      falta(c.puntos, `Acci\xF3n incorrecta ante: ${c.texto}`, c.ref);
    }
  }
  async function l(c) {
    let d = !!ui.estado.auto;
    let p = d && !!ui.estado.errar;
    let u = [];
    let f = c.limite * 1000;
    let m = 0;
    let v = false;
    let g = 0;
    let h = () => Math.max(0, f - (m ? Date.now() - m : 0));
    let _ = d ? null : X5(raiz());
    let M = _
      ? setInterval(() => {
          _.textContent = `\u23F1 ${Math.ceil(h() / 1000)} s`;
        }, 250)
      : 0;
    try {
      while (true) {
        let E = c.puntos.filter(P => !u.includes(P.id));
        let z = E.filter(P => P.riesgo);
        if (!z.length || (!d && h() <= 0)) {
          break;
        }
        let x = [
          ...E.map(P => ({
            id: P.id,
            pos: P.pos,
            radio: 0.42,
          })),
          {
            id: 'fin',
            pos: c.fin,
            texto: 'Terminé',
            radio: 0.42,
          },
        ];
        m = Date.now();
        let S = await mundo.elegirEn3D(
          x,
          d
            ? {
                auto: W5(z, p),
              }
            : {
                limite: h() / 1000,
              },
        );
        f = h();
        m = 0;
        if (S === null || S === 'fin') {
          break;
        }
        u.push(S);
        let A = E.find(P => P.id === S);
        if (!A.riesgo) {
          g++;
          falta(A.puntos, `Eso no es un riesgo: ${A.texto}`, A.ref);
          continue;
        }
        acierto(2, `Riesgo encontrado: ${A.texto}`);
        let k = p && !v;
        if (k) {
          v = true;
        }
        await s(A, c, k);
      }
    } finally {
      clearInterval(M);
      _?.remove();
    }
    let y = $5(c.puntos, u);
    for (let E of y) {
      falta(E.puntos, `Se te escap\xF3: ${E.texto}`, E.ref);
    }
    let T = c.puntos.filter(E => E.riesgo).length;
    return {
      total: T,
      encontrados: T - y.length,
      escapes: y.length,
      falsos: g,
    };
  }
  return {
    correr: l,
  };
}
function X5(a) {
  let e = document.createElement('div');
  e.className = 'caza-tiempo';
  a.appendChild(e);
  return e;
}
const rm = (a, e, t) => new Vector3(a, e, t);
const Y5 = {
  prohibidos: 3,
};
const z_ = a => ({
  ...a,
  fin: rm(...a.fin),
  puntos: a.puntos.map(e => ({
    ...e,
    pos: rm(...e.pos),
  })),
});
function crearNivelRecorrido({ mundo, ui, falta, acierto }) {
  let { reg, vaciar, fijarArbol } = mundo.recursos;
  let s = () => document.getElementById('juego') ?? document.body;
  let l = nm.flatMap(im);
  if (l.length) {
    throw new Error(`Jornada 15 (caza de riesgos):
${l.join(`
`)}`);
  }
  let c = om({
    mundo,
    ui,
    falta,
    acierto,
    elegirOpcion,
    raiz: s,
  });
  let d = {
    grupo: null,
    guardado: null,
    camara: null,
    conteo: null,
  };
  function p(A) {
    let [k, P] = [C_, R_];
    let B = P[0] - k[0];
    let F = P[1] - k[1];
    let Z = Math.hypot(B, F);
    let J = -Math.atan2(B, F);
    for (let V of [-0.22, 0.22]) {
      let re = new Mesh(
        reg(new BoxGeometry(0.06, Z, 0.06)),
        reg(
          new MeshStandardMaterial({
            color: 12107976,
            roughness: 0.45,
            metalness: 0.5,
          }),
        ),
      );
      re.position.set((k[0] + P[0]) / 2, (k[1] + P[1]) / 2, V);
      re.rotation.z = J;
      re.castShadow = true;
      A.add(re);
    }
    let W = [];
    let ue = [];
    for (let V = 1; V <= Ax; V++) {
      let [re, $] = Gs(V);
      let ne = new CylinderGeometry(0.017, 0.017, 0.46, 8);
      ne.applyMatrix4(new Matrix4().makeRotationX(Math.PI / 2).setPosition(re, $, 0));
      (V > Ax - Y5.prohibidos ? ue : W).push(ne);
    }
    for (let [V, re] of [
      [W, 7042176],
      [ue, 14034984],
    ]) {
      let $ = new Mesh(
        reg(mergeGeometries(V)),
        reg(
          new MeshStandardMaterial({
            color: re,
            roughness: 0.6,
          }),
        ),
      );
      $.castShadow = true;
      A.add($);
    }
    let D = new Mesh(
      reg(new CylinderGeometry(Ec.radio, Ec.radio + 0.02, Ec.alto, 14)),
      reg(
        new MeshStandardMaterial({
          color: 9067060,
          roughness: 0.9,
        }),
      ),
    );
    D.position.set(Ec.x, Ec.alto / 2, 0);
    D.castShadow = true;
    A.add(D);
  }
  function u(A) {
    let k = P_.map(B => {
      let [F, , Z] = vc(B);
      return new ConeGeometry(0.2, 0.62, 12).translate(F, 0.31, Z);
    });
    let P = new Mesh(
      reg(mergeGeometries(k)),
      reg(
        new MeshStandardMaterial({
          color: 16734730,
          roughness: 0.6,
        }),
      ),
    );
    P.castShadow = true;
    A.add(P);
  }
  function f(A) {
    d.bobina = new Mesh(
      reg(new CylinderGeometry(0.42, 0.42, 0.55, 18)),
      reg(
        new MeshStandardMaterial({
          color: 3817291,
          roughness: 0.8,
        }),
      ),
    );
    d.bobina.position.set(Hs[0], 0.275, Hs[1]);
    d.bobina.castShadow = true;
    d.bobina.visible = false;
    A.add(d.bobina);
  }
  function m() {
    let { jugador, asistente, monitora, peaton, supervisor } = mundo.personas;
    jugador.raiz.visible = false;
    asistente.raiz.visible = true;
    supervisor.raiz.visible = true;
    monitora.raiz.visible = true;
    d.bobina.visible = false;
    let [Z, J] = Gs(am);
    let [W, ue] = Gs(Cx);
    mundo.colocar(asistente, Z, yc, Math.PI, J);
    mundo.pose(asistente, 'escalar', 0);
    mundo.colocar(supervisor, W, yc, Math.PI, ue);
    mundo.pose(supervisor, 'escalar', 0);
    peaton.raiz.visible = true;
    peaton.equipar('casco', false);
    mundo.colocar(peaton, hu[0], hu[1], Math.PI, mundo.NIVEL_SUELO);
    mundo.pose(peaton, 'idle');
    mundo.colocar(monitora, Rx[0], Rx[1], 0, mundo.NIVEL_SUELO);
    mundo.mirarA(monitora, -1.2, 0);
    mundo.pose(monitora, 'idle');
  }
  function v() {
    let { asistente, peaton, supervisor } = mundo.personas;
    peaton.raiz.visible = false;
    asistente.raiz.visible = true;
    supervisor.raiz.visible = true;
    d.bobina.visible = true;
    mundo.colocar(supervisor, mu[0], mu[1], 0, mundo.NIVEL_SUELO);
    mundo.mirarA(supervisor, Hs[0], Hs[1]);
    mundo.pose(supervisor, 'cargar', 9);
    mundo.colocar(asistente, gu[0], gu[1], 0, mundo.NIVEL_SUELO);
    mundo.mirarA(asistente, Hs[0], Hs[1]);
    mundo.pose(asistente, 'idle');
    for (let B of ['casco', 'lentes', 'guantes']) {
      asistente.equipar(B, true);
    }
  }
  function g(A) {
    for (let k of ['total', 'encontrados', 'escapes', 'falsos']) {
      d.conteo[k] += A[k];
    }
  }
  let h = A => (window.innerHeight < 500 ? [A.camaraMovil, A.miraMovil] : [A.camara, A.mira]);
  async function _() {
    let A = nm[0];
    m();
    await mundo.irCamara(...h(A), 1.4);
    await ui.decir(
      'Marta',
      `Recorre el sitio conmigo. Tienes <b>${A.limite} segundos</b> para tocar cada punto donde veas un riesgo. Luego decides qu\xE9 haces con cada uno.`,
    );
    ui.callarDialogo();
    g(await c.correr(z_(A)));
  }
  async function M() {
    let A = nm[1];
    v();
    await mundo.irCamara(...h(A), 1.4);
    await ui.decir('Marta', `Ahora el acopio. Tienes <b>${A.limite} segundos</b>. Mira lo que hace cada compa\xF1ero.`);
    ui.callarDialogo();
    g(await c.correr(z_(A)));
  }
  async function y() {
    let A = !!ui.estado.auto && !!ui.estado.errar;
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          errarAuto: A,
          kicker: 'Casi accidente · reporte',
          titulo: qs.titulo,
          texto: qs.texto,
          opciones: qs.opciones,
          explicacion: qs.explicacion,
          ref: qs.ref,
        })
      ).ok
    ) {
      acierto(3, 'Casi accidente reportado con el F06-GS-52 y a SST');
    } else {
      falta(5, 'Formulario o destinatario equivocados para un casi accidente', qs.ref);
    }
  }
  async function T() {
    let { total, encontrados, escapes, falsos } = d.conteo;
    let F = falsos
      ? `, y tocaste ${falsos} punto${falsos > 1 ? 's' : ''} que s\xED cumpl\xEDa${falsos > 1 ? 'n' : ''}`
      : '';
    let Z = escapes ? `. Se te escaparon ${escapes}` : '';
    await ui.decir(
      'Marta',
      `Encontraste <b>${encontrados} de ${total}</b> riesgos${F}${Z}. Lo que conversaste se registra en el <b>F02-CSCON-SST-00-25</b> con la firma del trabajador. Lo que sigue lo define el procedimiento GS-35, que no est\xE1 en este juego.`,
    );
  }
  function E() {
    z();
    d.conteo = {
      total: 0,
      encontrados: 0,
      escapes: 0,
      falsos: 0,
    };
    d.camara = {
      p: mundo.camara.position.clone(),
      t: mundo.controles.target.clone(),
    };
    let { jugador, asistente, monitora, peaton, supervisor } = mundo.personas;
    d.guardado = [jugador, asistente, monitora, peaton, supervisor].map(J => ({
      p: J,
      x: J.raiz.position.x,
      y: J.raiz.position.y,
      z: J.raiz.position.z,
      yaw: J.raiz.rotation.y,
      visible: J.raiz.visible,
      eq: new Set(J.equipado),
    }));
    mundo.postesTrabajo.forEach(J => {
      J.visible = false;
    });
    let Z = new Group();
    mundo.escena.add(Z);
    d.grupo = Z;
    p(Z);
    u(Z);
    f(Z);
    fijarArbol(Z);
  }
  function z() {
    mundo.postesTrabajo.forEach(A => {
      A.visible = true;
    });
    if (d.grupo) {
      vaciar(d.grupo);
      mundo.escena.remove(d.grupo);
      d.grupo = null;
    }
    for (let A of d.guardado ?? []) {
      mundo.colocar(A.p, A.x, A.z, A.yaw, A.y);
      A.p.raiz.visible = A.visible;
      for (let k of ['casco', 'lentes', 'guantes', 'arnes', 'reloj']) {
        A.p.equipar(k, A.eq.has(k));
      }
      mundo.pose(A.p, 'idle');
    }
    d.guardado = null;
    if (d.camara) {
      mundo.camara.position.copy(d.camara.p);
      mundo.controles.target.copy(d.camara.t);
      d.camara = null;
    }
  }
  let [x, S] = Gs(am);
  return {
    pasos: {
      escalera: _,
      calle: M,
      cuasi: y,
      cierre: T,
    },
    preparar: E,
    limpiar: z,
    centroArea: () => rm(-1.2, 0, 0),
    peligros: () => [
      {
        pos: rm(x, S + 1, yc),
        texto: 'Escalera: peldaños superiores prohibidos',
      },
    ],
  };
}
export { crearNivelRecorrido, im, om };
