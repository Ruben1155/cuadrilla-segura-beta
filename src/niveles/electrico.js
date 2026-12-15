import { BoxGeometry, CircleGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { reloj } from '../motor/reloj.js';
import { NORMA } from '../datos/normativa.js';
import { elegirOpcion } from '../ui/opciones.js';
import { im, om } from './recorrido.js';
const r2 = {
  x: -73,
  z: -7.5,
};
const fa = ([a, e, t]) => [a + r2.x, e, t + r2.z];
const s2 = {
  x0: -2.8,
  x1: 2.8,
  z0: -3.4,
  z1: 0.4,
  alto: 2.5,
};
const yn = {
  x: -5.3,
  y: 1.45,
  z: 1.15,
};
const Js = {
  x: -7,
  z: 1.45,
};
const Ru = {
  x: -3.7,
  z: 1.65,
};
const Pu = {
  x: 0.9,
  z: 1.75,
  rx: 1.35,
  rz: 0.85,
};
const Qs = {
  x: 0.35,
  z: 1.8,
};
const Zs = {
  x: -2.7,
  y: 1.2,
  z: 0.42,
};
const Ks = {
  x0: 2.8,
  x1: 6,
  z: 0.7,
};
const Ac = {
  x: 4.4,
  z: 2.7,
};
const zu = {
  x: 6.6,
  z: -0.2,
};
const Co = {
  intruso: {
    x: -4.55,
    z: 1.95,
    mira: [-5.3, 1.15],
  },
  mojado: {
    x: 1.55,
    z: 1.45,
    mira: [1, -1.5],
  },
  electricista: {
    x: 7.4,
    z: 1.35,
    mira: [6.6, -0.2],
  },
  marta: {
    x: -0.9,
    z: 4.6,
    mira: [-0.5, 0],
  },
};
const l2 = {
  camara: fa([0.6, 6.2, 15.5]),
  mira: fa([0, 1, 0]),
  camaraMovil: fa([0.6, 5.4, 13.2]),
  miraMovil: fa([0, 1.2, 0]),
};
const Gx = [
  {
    nombre: 'Tablero y medidor provisional',
    camara: fa([-1.2, 3.7, 10.8]),
    mira: fa([-5, 1.5, 1.3]),
    camaraMovil: fa([-1.6, 3.4, 9.4]),
    miraMovil: fa([-5, 1.7, 1.3]),
    fin: fa([-2.3, 0.35, 3.2]),
    limite: 60,
    puntos: [
      {
        id: 'tablero',
        pos: fa([yn.x - 0.3, yn.y, yn.z + 0.05]),
        riesgo: true,
        puntos: 5,
        texto: 'El tablero provisional está abierto y sin identificar.',
        corto: 'tablero abierto y sin identificar',
        decision: '¿Qué haces con el tablero abierto?',
        ref: NORMA.el_tablero,
        acciones: [
          {
            t: 'STOP: nadie lo usa así; lo reportas y el técnico eléctrico lo tapa, lo identifica y lo cierra',
            ok: true,
          },
          {
            t: 'Lo cierras tú con un alambre y sigues',
            ok: false,
          },
          {
            t: 'Lo dejas abierto: así se ven los interruptores',
            ok: false,
          },
          {
            t: 'Lo anotas para la inspección del próximo mes',
            ok: false,
          },
        ],
        explicacion:
          'Tableros y cajas eléctricas van tapados, identificados y cerrados (art. 114, capacitación, diap. 22). Lo corrige el personal autorizado: intervenir sin autorización es un acto inseguro (diap. 51).',
      },
      {
        id: 'intruso',
        pos: fa([Co.intruso.x + 0.2, 2.2, Co.intruso.z]),
        riesgo: true,
        puntos: 6,
        texto: 'Un trabajador sin autorización mete las manos en el tablero.',
        corto: 'persona sin autorización en el tablero',
        decision: '¿Qué haces con quien interviene el tablero?',
        ref: NORMA.el_autorizacion,
        acciones: [
          {
            t: 'STOP: lo detienes, se aleja del tablero y lo reportas; solo interviene el técnico eléctrico',
            ok: true,
          },
          {
            t: 'Que siga, pero con guantes de cuero',
            ok: false,
          },
          {
            t: 'Que termine rápido, mientras nadie usa la corriente',
            ok: false,
          },
          {
            t: 'Le ayudas a terminar la conexión',
            ok: false,
          },
        ],
        explicacion:
          'Intervenir sin autorización es un acto inseguro (capacitación, diap. 51). Los guantes de cuero no son para trabajos en presencia de tensión (GS-101 §5.3.4 b, p. 15).',
      },
      {
        id: 'medidor',
        pos: fa([Js.x, 0.65, Js.z]),
        riesgo: true,
        puntos: 4,
        texto: 'El medidor provisional está en el suelo, sobre bloques sueltos y junto al agua.',
        corto: 'medidor sin base estable ni protección del agua',
        decision: '¿Qué haces con el medidor provisional?',
        ref: NORMA.el_medidor,
        acciones: [
          {
            t: 'Lo reportas: el técnico eléctrico lo instala sobre una base estable y protegido del agua',
            ok: true,
          },
          {
            t: 'Lo tapas con un saco y sigues',
            ok: false,
          },
          {
            t: 'Nada: es provisional',
            ok: false,
          },
        ],
        explicacion:
          'Los medidores eléctricos provisionales deben tener base estable y protección del agua (art. 112, capacitación, diap. 22).',
      },
      {
        id: 'bidon',
        pos: fa([Ru.x, 0.45, Ru.z]),
        riesgo: true,
        puntos: 4,
        texto: 'Hay un bidón de gasolina junto al tablero abierto.',
        corto: 'combustible junto al tablero',
        decision: '¿Qué haces con el bidón de gasolina?',
        ref: NORMA.el_combustible,
        acciones: [
          {
            t: 'Lo retiras de la zona del tablero',
            ok: true,
          },
          {
            t: 'Lo dejas: está bien tapado',
            ok: false,
          },
          {
            t: 'Lo pones detrás del tablero, para que no estorbe',
            ok: false,
          },
        ],
        explicacion:
          'El Anexo B cuenta los materiales combustibles o explosivos donde puede haber arco eléctrico entre las condiciones peligrosas (capacitación, diap. 31). El arco es un fuego repentino, con metal fundido y partículas disparadas (diap. 5).',
      },
      {
        id: 'entubado',
        pos: fa([yn.x + 0.1, 3.35, yn.z - 0.05]),
        riesgo: false,
        puntos: 2,
        texto: 'La acometida llega al tablero entubada.',
        ref: NORMA.el_provisional,
      },
    ],
  },
  {
    nombre: 'Extensiones y cables',
    camara: fa([2.6, 3.9, 11.6]),
    mira: fa([2.4, 0.9, 0.9]),
    camaraMovil: fa([2.6, 3.5, 10.2]),
    miraMovil: fa([2.4, 1.1, 0.9]),
    fin: fa([8.3, 0.35, 3.3]),
    limite: 60,
    puntos: [
      {
        id: 'extension',
        pos: fa([Qs.x, 0.3, Qs.z]),
        riesgo: true,
        puntos: 5,
        texto: 'Una extensión con el tomacorriente quebrado y amarrado con cinta está en el charco.',
        corto: 'extensión deteriorada en el agua',
        decision: '¿Qué haces con la extensión?',
        ref: NORMA.el_condiciones,
        acciones: [
          {
            t: 'STOP: se saca de servicio y se reporta; no se usa hasta que la reemplacen',
            ok: true,
          },
          {
            t: 'Le pones más cinta y sigues usándola',
            ok: false,
          },
          {
            t: 'La subes a un bloque y sigues trabajando',
            ok: false,
          },
        ],
        explicacion:
          'Enchufes deteriorados y uniones deterioradas o sin aislamiento son condiciones inseguras (capacitación, diap. 46–48). Si dudas del aislamiento de un equipo, se reporta a la jefatura antes de usarlo (GS-101 §5.2 r, p. 11).',
      },
      {
        id: 'mojado',
        pos: fa([Co.mojado.x, 2.2, Co.mojado.z]),
        riesgo: true,
        puntos: 6,
        texto: 'Un trabajador usa el taladro con las manos mojadas y los pies en el charco.',
        corto: 'trabajo con manos y pies mojados',
        decision: '¿Qué haces con el compañero del taladro?',
        ref: NORMA.el_mojado,
        acciones: [
          {
            t: 'STOP: deja el taladro y sale del agua; no se trabaja con manos o pies mojados',
            ok: true,
          },
          {
            t: 'Que se seque las manos en el pantalón y siga',
            ok: false,
          },
          {
            t: 'Que siga: el taladro es pequeño',
            ok: false,
          },
        ],
        explicacion:
          'Trabajar con manos o pies mojados es un acto inseguro (capacitación, diap. 51): la piel húmeda tiene menor resistencia (diap. 13).',
      },
      {
        id: 'paso',
        pos: fa([Ac.x, 0.3, Ks.z]),
        riesgo: true,
        puntos: 4,
        texto: 'Un cable cruza el paso de la carretilla, sin ninguna protección.',
        corto: 'cable sin protección en el paso',
        decision: '¿Qué haces con el cable del paso?',
        ref: NORMA.el_conductores,
        acciones: [
          {
            t: 'Lo reportas para que el técnico eléctrico lo proteja o lo reubique; mientras tanto, nadie pasa sobre él',
            ok: true,
          },
          {
            t: 'Que la carretilla pase despacio sobre el cable',
            ok: false,
          },
          {
            t: 'Lo tapas con tierra para que no se vea',
            ok: false,
          },
        ],
        explicacion:
          'Los conductores se protegen de los daños mecánicos de la construcción: maquinaria, vehículos, agua y químicos (art. 115, capacitación, diap. 27).',
      },
      {
        id: 'toma_ok',
        pos: fa([Zs.x, Zs.y + 0.1, Zs.z + 0.15]),
        riesgo: false,
        puntos: 2,
        texto: 'Tomacorriente fijo en la pared: tapado, identificado y cerrado.',
        ref: NORMA.el_tablero,
      },
      {
        id: 'epp_ok',
        pos: fa([Co.electricista.x, 2.2, Co.electricista.z]),
        riesgo: false,
        puntos: 2,
        texto: 'El técnico eléctrico usa su protección dieléctrica.',
        ref: NORMA.el_epp,
      },
    ],
  },
];
const el = {
  titulo: '¿Con qué equipo te acercas al tablero energizado?',
  texto: 'Marca todo lo que usas para acompañar al técnico eléctrico.',
  items: [
    {
      t: 'Casco de seguridad clase E',
      mal: true,
    },
    {
      t: 'Anteojos de seguridad',
      mal: true,
    },
    {
      t: 'Guantes dieléctricos clase 00 o 0, revisados y con guante de cuero encima',
      mal: true,
    },
    {
      t: 'Calzado de seguridad',
      mal: true,
    },
    {
      t: 'Solo guantes de cuero, sin los dieléctricos',
      mal: false,
    },
    {
      t: 'Camiseta sintética debajo del uniforme',
      mal: false,
    },
  ],
  explicacion:
    'Cerca de energía eléctrica se usa protección dieléctrica (art. 117, capacitación, diap. 27). GS-101: casco clase E (§5.3.1 a, p. 13), anteojos ante posible arco (§5.3.2 a, p. 14), guantes dieléctricos 00 o 0 revisados y con cuero encima (§5.3.4 e–g, pp. 15–16), calzado de seguridad (§5.3.5 a, p. 16). El cuero solo no sirve con tensión (§5.3.4 b) y bajo el uniforme va solo algodón (§5.3.6 d, p. 16).',
  ref: NORMA.el_epp,
};
const c2 = {
  quien: {
    titulo: '¿Con quién aplicas la lista de verificación del Anexo C?',
    texto: 'El Código Eléctrico de Costa Rica trae en su Anexo C una lista para verificar instalaciones eléctricas.',
    opciones: [
      {
        t: 'En conjunto con el técnico eléctrico de la obra',
        ok: true,
      },
      {
        t: 'Solo, desde la oficina, con las fotos del celular',
        ok: false,
      },
      {
        t: 'Con el trabajador que conectó las extensiones',
        ok: false,
      },
      {
        t: 'Con nadie: la lista es solo para obras grandes',
        ok: false,
      },
    ],
    explicacion: 'La lista del Anexo C se aplica en conjunto con el técnico eléctrico (capacitación, diap. 32).',
    ref: NORMA.el_anexo_c,
  },
};
const d2 = {
  clasificar: {
    titulo: '¿Cómo clasificas esta instalación según el Anexo B?',
    texto:
      'Se acerca una tormenta con rayos. El agua del charco llega a la extensión quebrada y el tablero sigue abierto.',
    opciones: [
      {
        t: 'Peligro inminente o alto riesgo: el accidente puede pasar antes de estudiar el problema a fondo',
        ok: true,
      },
      {
        t: 'Riesgo bajo: se anota para la próxima inspección',
        ok: false,
      },
      {
        t: 'Normal en una obra: siempre hay extensiones en el suelo',
        ok: false,
      },
      {
        t: 'Solo sería de alto riesgo si alguien ya se hubiera lastimado',
        ok: false,
      },
    ],
    explicacion:
      'El Anexo B considera de peligro inminente o alto riesgo la instalación sin protección frente al contacto con partes energizadas o el cortocircuito. Conexiones defectuosas, lluvia y tormentas eléctricas son condiciones peligrosas, y el peligro es inminente si el accidente puede ocurrir antes de estudiar el problema a fondo (capacitación, diap. 30–31).',
    ref: NORMA.el_anexo_b,
  },
  actuar: {
    titulo: '¿Qué haces ahora?',
    texto: 'Es una condición de peligro inminente.',
    opciones: [
      {
        t: 'Suspender el trabajo en la zona, alejar a todos del agua y del tablero, y reportarlo al coordinador de cuadrilla y a SST',
        ok: true,
      },
      {
        t: 'Pedir que terminen rápido antes de que llueva más',
        ok: false,
      },
      {
        t: 'Tapar la extensión con un plástico y seguir',
        ok: false,
      },
      {
        t: 'Sacar tú la extensión del agua, con las manos mojadas',
        ok: false,
      },
    ],
    explicacion:
      'Ante un peligro no controlado se suspende la labor, y se sigue cuando el peligro esté controlado (GS-101 §5.2 q, p. 11). Toda anomalía se informa al coordinador de cuadrilla y/o a SST (GS-101 §3.5 b, p. 4).',
    ref: NORMA.suspender,
  },
};
const Mm = (a, e, t) => new Vector3(a, e, t);
const E4 = a => ({
  ...a,
  fin: Mm(...a.fin),
  puntos: a.puntos.map(e => ({
    ...e,
    pos: Mm(...e.pos),
  })),
});
function crearNivelElectrico({ mundo, ui, falta, acierto }) {
  let { reg, vaciar, fijarArbol } = mundo.recursos;
  let s = () => document.getElementById('juego') ?? document.body;
  let l = Gx.flatMap(im);
  if (l.length) {
    throw new Error(`Jornada 20 (caza de riesgos):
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
  let p = D => (window.innerHeight < 500 ? [D.camaraMovil, D.miraMovil] : [D.camara, D.mira]);
  let u = (D, V = 0.8) =>
    reg(
      new MeshStandardMaterial({
        color: D,
        roughness: V,
      }),
    );
  function f(D, [V, re, $], [ne, be, I], H, w = true) {
    let C = new Mesh(reg(new BoxGeometry(V, re, $)), u(H));
    C.position.set(...fa([ne, be, I]));
    C.castShadow = w;
    D.add(C);
    return C;
  }
  function m(D) {
    let { x0, x1, z0, z1, alto } = s2;
    f(D, [x1 - x0, alto, 0.15], [(x0 + x1) / 2, alto / 2, z0], 13222581);
    f(D, [0.15, alto, z1 - z0], [x0, alto / 2, (z0 + z1) / 2], 13222581);
    f(D, [0.15, alto, z1 - z0], [x1, alto / 2, (z0 + z1) / 2], 13222581);
    f(D, [x1 - x0 + 0.3, 0.12, z1 - z0 + 0.3], [(x0 + x1) / 2, alto + 0.06, (z0 + z1) / 2], 7042176);
  }
  function v(D) {
    f(D, [0.7, 0.9, 0.22], [yn.x, yn.y, yn.z], 10134445);
    f(D, [0.56, 0.76, 0.02], [yn.x, yn.y, yn.z + 0.12], 1974823, false);
    [-0.18, 0, 0.18].forEach((re, $) =>
      f(D, [0.1, 0.16, 0.04], [yn.x + re, yn.y + 0.15, yn.z + 0.14], [14034984, 3055183, 14034984][$], false),
    );
    let V = new Mesh(reg(new CylinderGeometry(0.11, 0.12, 4.2, 10).translate(0, 2.1, 0)), u(9067060, 0.9));
    V.position.set(...fa([yn.x - 0.55, 0, yn.z - 0.35]));
    V.castShadow = true;
    D.add(V);
    f(D, [0.03, 0.03, 1], [yn.x - 0.1, 3.35, yn.z - 0.2], 2236962, false);
  }
  function g(D) {
    [-0.35, 0.35].forEach(V => f(D, [0.3, 0.5, 0.3], [Js.x + V, 0.25, Js.z], 9206630));
    f(D, [0.36, 0.3, 0.16], [Js.x, 0.65, Js.z], 15133164, false);
  }
  function h(D) {
    let V = new Mesh(reg(new CylinderGeometry(0.2, 0.2, 0.9, 14)), u(12597547, 0.5));
    V.position.set(...fa([Ru.x, 0.45, Ru.z]));
    V.castShadow = true;
    D.add(V);
  }
  function _(D) {
    let V = new CircleGeometry(1, 28).rotateX(-Math.PI / 2).scale(Pu.rx, 1, Pu.rz);
    let re = new Mesh(
      reg(V),
      reg(
        new MeshStandardMaterial({
          color: 2772334,
          roughness: 0.08,
          metalness: 0.3,
          transparent: true,
          opacity: 0.85,
        }),
      ),
    );
    re.position.set(...fa([Pu.x, 0.01, Pu.z]));
    D.add(re);
  }
  function M(D) {
    f(D, [0.5, 0.12, 0.1], [Qs.x, 0.3, Qs.z], 2829099, false);
    f(D, [0.12, 0.14, 0.11], [Qs.x - 0.15, 0.3, Qs.z], 14926363, false);
    f(D, [0.12, 0.14, 0.05], [Zs.x, Zs.y, Zs.z], 15724527, false);
    f(D, [Ks.x1 - Ks.x0, 0.05, 0.05], [(Ks.x0 + Ks.x1) / 2, 0.03, Ks.z], 1118481, false);
  }
  function y(D) {
    f(D, [0.8, 0.35, 0.55], [Ac.x, 0.45, Ac.z], 4161471);
    let V = new Mesh(reg(new CylinderGeometry(0.18, 0.18, 0.06, 14).rotateZ(Math.PI / 2)), u(2236962));
    V.position.set(...fa([Ac.x, 0.18, Ac.z - 0.3]));
    D.add(V);
    f(D, [0.9, 1, 0.9], [zu.x, 0.5, zu.z], 8019006);
    let re = new Mesh(reg(new CylinderGeometry(0.4, 0.4, 0.8, 16)), u(10395294, 0.5));
    re.position.set(...fa([zu.x, 1.3, zu.z]));
    re.castShadow = true;
    D.add(re);
  }
  function T(D, V, re = []) {
    let [$, , ne] = fa([V.x, 0, V.z]);
    mundo.colocar(D, $, ne, 0, mundo.alturaSuelo($, ne));
    let [be, , I] = fa([V.mira[0], 0, V.mira[1]]);
    mundo.mirarA(D, be, I);
    mundo.pose(D, 'idle');
    D.raiz.visible = true;
    for (let H of ['casco', 'lentes', 'guantes', 'arnes', 'reloj']) {
      D.equipar(H, re.includes(H));
    }
  }
  function E() {
    let { jugador, asistente, monitora, peaton, supervisor } = mundo.personas;
    jugador.raiz.visible = false;
    T(peaton, Co.intruso);
    T(asistente, Co.mojado, ['lentes']);
    T(supervisor, Co.electricista, ['casco', 'lentes', 'guantes']);
    T(monitora, Co.marta);
  }
  function z(D) {
    for (let V of ['total', 'encontrados', 'escapes', 'falsos']) {
      d.conteo[V] += D[V];
    }
  }
  function x(D) {
    if (!ui.estado.auto || !ui.estado.errar) {
      return ui.preguntar(D);
    }
    let V = D.opciones.find($ => !$.ok);
    let re = ui.preguntar(D);
    setTimeout(() => {
      [...document.querySelectorAll('.modal .opcion')].find(ne => ne.textContent.includes(V.t))?.click();
    }, 500 / reloj.velocidad);
    return re;
  }
  async function S(D, { falla, logro, puntos = 4 }) {
    let ne = await x(D);
    if (ne) {
      acierto(2, logro);
    } else {
      falta(puntos, falla, D.ref);
    }
    return ne;
  }
  async function A() {
    await mundo.irCamara(...p(l2), 1.2);
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Protección dieléctrica',
          titulo: el.titulo,
          texto: el.texto,
          items: el.items,
          explicacion: el.explicacion,
          ref: el.ref,
        })
      ).ok
    ) {
      acierto(3, 'Protección dieléctrica elegida para acercarte al tablero');
    } else {
      falta(5, 'Equipo dieléctrico incompleto o equivocado para la proximidad al tablero', el.ref);
    }
  }
  async function k(D, V) {
    let re = Gx[D];
    await mundo.irCamara(...p(re), 1.4);
    await ui.decir(
      'Marta',
      `${V} Tienes <b>${re.limite} segundos</b> para tocar cada punto donde veas un riesgo. Luego decides qu\xE9 haces con cada uno.`,
    );
    ui.callarDialogo();
    z(await c.correr(E4(re)));
  }
  let P = () => k(0, 'Revisa el tablero provisional y su entorno.');
  let B = () => k(1, 'Ahora las extensiones, los cables y los tomacorrientes.');
  async function F() {
    let D = c2.quien;
    await S(
      {
        kicker: 'Anexo C · lista de verificación',
        titulo: D.titulo,
        texto: D.texto,
        opciones: D.opciones,
        explicacion: D.explicacion,
        ref: D.ref,
      },
      {
        falla: 'La lista de verificación se aplicó con la persona equivocada',
        logro: 'Lista de verificación aplicada con el técnico eléctrico',
      },
    );
  }
  async function Z() {
    let { clasificar, actuar } = d2;
    await S(
      {
        kicker: 'Anexo B · peligro inminente',
        titulo: clasificar.titulo,
        texto: clasificar.texto,
        opciones: clasificar.opciones,
        explicacion: clasificar.explicacion,
        ref: clasificar.ref,
      },
      {
        falla: 'Condición mal clasificada según el Anexo B',
        logro: 'Peligro inminente identificado (Anexo B)',
        puntos: 5,
      },
    );
    await S(
      {
        kicker: 'Anexo B · qué se hace',
        titulo: actuar.titulo,
        texto: actuar.texto,
        opciones: actuar.opciones,
        explicacion: actuar.explicacion,
        ref: actuar.ref,
      },
      {
        falla: 'Se siguió el trabajo ante un peligro no controlado',
        logro: 'Trabajo suspendido y reportado',
        puntos: 6,
      },
    );
  }
  async function J() {
    let { total, encontrados, escapes, falsos } = d.conteo;
    let ne = falsos
      ? `, y tocaste ${falsos} punto${falsos > 1 ? 's' : ''} que s\xED cumpl\xEDa${falsos > 1 ? 'n' : ''}`
      : '';
    let be = escapes ? `. Se te escaparon ${escapes}` : '';
    await ui.decir(
      'Marta',
      `Encontraste <b>${encontrados} de ${total}</b> riesgos${ne}${be}. Lo corrige el t\xE9cnico el\xE9ctrico, y el trabajo se reanuda cuando el peligro est\xE9 controlado (GS-101 \xA75.2 q). <i>Contenido en revisi\xF3n por Salud Ocupacional.</i>`,
    );
  }
  function W() {
    ue();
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
    d.guardado = [jugador, asistente, monitora, peaton, supervisor].map(I => ({
      p: I,
      x: I.raiz.position.x,
      y: I.raiz.position.y,
      z: I.raiz.position.z,
      yaw: I.raiz.rotation.y,
      visible: I.raiz.visible,
      eq: new Set(I.equipado),
    }));
    mundo.postesTrabajo.forEach(I => {
      I.visible = false;
    });
    let be = new Group();
    mundo.escena.add(be);
    d.grupo = be;
    m(be);
    v(be);
    g(be);
    h(be);
    _(be);
    M(be);
    y(be);
    fijarArbol(be);
    E();
  }
  function ue() {
    mundo.postesTrabajo.forEach(D => {
      D.visible = true;
    });
    if (d.grupo) {
      vaciar(d.grupo);
      mundo.escena.remove(d.grupo);
      d.grupo = null;
    }
    for (let D of d.guardado ?? []) {
      mundo.colocar(D.p, D.x, D.z, D.yaw, D.y);
      D.p.raiz.visible = D.visible;
      for (let V of ['casco', 'lentes', 'guantes', 'arnes', 'reloj']) {
        D.p.equipar(V, D.eq.has(V));
      }
      mundo.pose(D.p, 'idle');
    }
    d.guardado = null;
    if (d.camara) {
      mundo.camara.position.copy(d.camara.p);
      mundo.controles.target.copy(d.camara.t);
      d.camara = null;
    }
  }
  return {
    pasos: {
      dielectrico: A,
      tablero: P,
      cables: B,
      lista: F,
      inminente: Z,
      cierre: J,
    },
    preparar: W,
    limpiar: ue,
    centroArea: () => Mm(...fa([0, 0, 0])),
    peligros: () => [
      {
        pos: Mm(...fa([yn.x, 1.45, yn.z])),
        texto: 'Tablero provisional abierto',
      },
    ],
  };
}
export { crearNivelElectrico };
