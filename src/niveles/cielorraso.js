import {
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DoubleSide,
  Euler,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  PointLight,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
const Wn = {
  x: 0,
  y: 0,
  z: -1000,
};
const ym = {
  x0: -3,
  x1: 3,
  z0: -2.4,
  z1: 2.4,
  cielo: 2.7,
};
const Bi = 2.9;
const Q_ = [-2.1, -1.2, -0.3, 0.6, 1.5, 2.4];
const Ys = -0.3;
const Wa = {
  x: -0.75,
  z: -2.05,
  lado: 0.6,
};
const fn = {
  zPared: ym.z0,
  tope: 3,
  angulo: 75,
  peldanos: 10,
};
fn.base = fn.zPared + fn.tope / Math.tan((fn.angulo * Math.PI) / 180);
fn.largo = fn.tope / Math.sin((fn.angulo * Math.PI) / 180);
const K_ = [6, 6];
const e2 = 7;
const x4 = a => Math.min(1, Math.max(0, a));
function t2(a) {
  let e = x4((a + 1) / fn.peldanos);
  let t = e * fn.largo;
  let n = (fn.angulo * Math.PI) / 180;
  return {
    x: Wa.x,
    y: t * Math.sin(n),
    z: fn.base - t * Math.cos(n),
  };
}
const a2 = (a, e) => Math.hypot(a - Wa.x, e - fn.base);
const Em = [
  {
    id: 'c1',
    x: 1.9,
    z: -1.6,
    valido: true,
  },
  {
    id: 'c2',
    x: -0.75,
    z: 0.6,
    valido: true,
  },
  {
    id: 'c3',
    x: 1.4,
    z: 0.6,
    valido: true,
  },
  {
    id: 'c4',
    x: 0.2,
    z: 1.2,
    valido: true,
  },
  {
    id: 'i1',
    x: -0.75,
    z: -1,
    valido: false,
  },
  {
    id: 'i2',
    x: -1.6,
    z: -1.3,
    valido: false,
  },
  {
    id: 'i3',
    x: 0.1,
    z: -1.9,
    valido: false,
  },
];
const Cu = {
  B: {
    x: 2.75,
    z: -2.3,
  },
  A: {
    x: 2.25,
    z: -2.3,
  },
};
const n2 = [
  {
    x: -0.3,
    z: -1,
  },
  {
    x: -1.2,
    z: -1,
  },
  {
    x: 0.6,
    z: -1,
  },
];
const Ux = {
  x: Ys,
  z: -1.4,
};
const _m = {
  x: Ys,
  z: 1.6,
};
const va = (a, e, t) => new Vector3(Wn.x + a, Wn.y + e, Wn.z + t);
const i2 = (a, e, t) => [Wn.x + a, Wn.y + e, Wn.z + t];
const b4 = a => a.toFixed(1).replace('.', ',');
const Sm = {
  oficina: {
    p: [2.2, 1.75, 2.3],
    m: [-0.2, 1.3, -1],
  },
  piso: {
    p: [1.2, 1.5, 1.5],
    m: [-0.75, 2.8, -2],
  },
  atico: {
    p: [0.9, 3.9, 0.8],
    m: [-0.6, 2.8, -1.4],
  },
  escalera: {
    p: [0.6, 1.6, 4.4],
    m: [0, 0, -1.2],
  },
  escalada: {
    p: [1.5, 1.6, 0.6],
    m: [-0.75, 1.6, -1.9],
  },
  caminar: {
    p: [1, 3.7, 1],
    m: [-0.8, 3, -1.2],
  },
  trabajo: {
    p: [1.2, 3.8, 2.6],
    m: [-0.3, 2.9, 0.4],
  },
  orden: {
    p: [2.4, 1.8, 2.2],
    m: [0, 1, -1],
  },
};
const v4 = [
  {
    id: 'lentes',
    nombre: 'Anteojos de seguridad',
    icono: 'lentes',
  },
  {
    id: 'casco',
    nombre: 'Casco con barbiquejo',
    icono: 'casco',
  },
  {
    id: 'linterna',
    nombre: 'Linterna del casco',
    icono: null,
  },
  {
    id: 'ropa',
    nombre: 'Ropa de trabajo institucional',
    icono: 'uniforme',
  },
  {
    id: 'calzado',
    nombre: 'Calzado de seguridad',
    icono: 'botas',
  },
  {
    id: 'guantes',
    nombre: 'Guantes dieléctricos (clase 00 o 0)',
    icono: 'guantes',
  },
  {
    id: 'rodilleras',
    nombre: 'Rodilleras',
    icono: null,
  },
  {
    id: 'arnes',
    nombre: 'Arnés de cuerpo completo',
    icono: 'arnes',
  },
];
const y4 = new Map([['linterna', 'La linterna del casco no enciende: se reporta y se sustituye.']]);
function crearNivelCielorraso({ mundo, ui, falta, acierto, mezclar, preguntas }) {
  let { jugador, asistente, monitora } = mundo.personas;
  let c = mundo.escena;
  let d = mundo.camara;
  let p = mundo.controles;
  let u = () => !!ui.estado.auto;
  let f = () => !!ui.estado.auto && !!ui.estado.errar;
  let m = {
    grupo: null,
    guardado: null,
    tapa: null,
    escB: null,
    escA: null,
    linterna: null,
  };
  function v(w, { errar = false } = {}) {
    let q = ui.preguntar(w);
    if (errar && f()) {
      let oe = w.opciones.find(ge => !ge.ok);
      setTimeout(
        () => [...document.querySelectorAll('.modal .opcion')].find(ge => ge.textContent.includes(oe.t))?.click(),
        500 / reloj.velocidad,
      );
    }
    return q;
  }
  let g = (w, C = null) =>
    mundo.elegirEn3D(w, {
      auto: u() ? C : null,
    });
  let h = (w, C = 1.2) => mundo.irCamara(i2(...Sm[w].p), i2(...Sm[w].m), C);
  let _ = (w, C = {}) =>
    new MeshStandardMaterial({
      color: w,
      roughness: 0.85,
      ...C,
    });
  function M() {
    let w = document.createElement('canvas');
    w.width = w.height = 128;
    let C = w.getContext('2d');
    C.fillStyle = '#F4F2EC';
    C.fillRect(0, 0, 128, 128);
    C.strokeStyle = '#B5B0A2';
    C.lineWidth = 5;
    C.strokeRect(0, 0, 128, 128);
    let q = new CanvasTexture(w);
    q.colorSpace = SRGBColorSpace;
    q.wrapS = q.wrapT = RepeatWrapping;
    return q;
  }
  let y = (w, C, q) => new Mesh(new TubeGeometry(new CatmullRomCurve3(w, false, 'catmullrom', 0), 24, C, 6, false), q);
  function T(w, C) {
    let q = new Group();
    let oe = _(
      w,
      C
        ? {
            metalness: 0.7,
            roughness: 0.35,
          }
        : {
            roughness: 0.6,
          },
    );
    let ge = fn.largo;
    for (let pe of [-0.2, 0.2]) {
      let Me = new Mesh(new BoxGeometry(0.05, ge, 0.05), oe);
      Me.position.set(pe, ge / 2, 0);
      q.add(Me);
    }
    for (let pe = 0; pe < fn.peldanos; pe++) {
      let Me = new Mesh(new BoxGeometry(0.42, 0.03, 0.05), oe);
      Me.position.set(0, ((pe + 1) / fn.peldanos) * ge, 0);
      q.add(Me);
    }
    return q;
  }
  function E() {
    let w = new Group();
    let C = [];
    let q = (b, Y, j, K, ae, { rot = null, dinamica = false } = {}) => {
      let le = new Mesh(b, Y);
      le.position.copy(va(j, K, ae));
      if (rot) {
        le.rotation.set(...rot);
      }
      w.add(le);
      if (!dinamica) {
        C.push(le);
      }
      return le;
    };
    let { x0, x1, z0, z1, cielo } = ym;
    q(
      new PlaneGeometry(x1 - x0, z1 - z0),
      _(12167306, {
        roughness: 0.9,
      }),
      (x0 + x1) / 2,
      0.002,
      (z0 + z1) / 2,
      {
        rot: [-Math.PI / 2, 0, 0],
      },
    );
    let N = _(15591126, {
      roughness: 0.95,
    });
    q(new BoxGeometry(x1 - x0 + 0.12, cielo, 0.1), N, 0, cielo / 2, z0 - 0.05);
    q(new BoxGeometry(0.1, cielo, z1 - z0), N, x0 - 0.05, cielo / 2, (z0 + z1) / 2);
    q(new BoxGeometry(0.1, cielo, z1 - z0), N, x1 + 0.05, cielo / 2, (z0 + z1) / 2);
    q(
      new BoxGeometry(1.3, 1, 0.04),
      _(10274020, {
        roughness: 0.2,
      }),
      2,
      1.5,
      z0 + 0.02,
    );
    let ve = Wa.x - Wa.lado / 2;
    let Re = Wa.x + Wa.lado / 2;
    let Te = Wa.z - Wa.lado / 2;
    let Ve = Wa.z + Wa.lado / 2;
    for (let [b, Y, j, K] of [
      [x0, x1, z0, Te],
      [x0, x1, Ve, z1],
      [x0, ve, Te, Ve],
      [Re, x1, Te, Ve],
    ]) {
      let ae = Y - b;
      let fe = K - j;
      let he = M();
      he.repeat.set(ae / 0.6, fe / 0.6);
      q(
        new PlaneGeometry(ae, fe),
        new MeshStandardMaterial({
          map: he,
          roughness: 0.9,
          side: DoubleSide,
        }),
        b + ae / 2,
        cielo,
        j + fe / 2,
        {
          rot: [Math.PI / 2, 0, 0],
        },
      );
    }
    let _e = _(8018490, {
      roughness: 0.8,
    });
    for (let b of Q_) {
      q(new BoxGeometry(0.09, 0.2, z1 - z0 + 0.1), _e, b, 2.8, 0);
    }
    let Ne = new MeshStandardMaterial({
      map: M(),
      roughness: 0.9,
    });
    m.tapa = q(new BoxGeometry(Wa.lado, 0.04, Wa.lado), Ne, Wa.x, 2.68, Wa.z, {
      dinamica: true,
    });
    q(
      new BoxGeometry(0.8, 0.04, 0.5),
      _(16777215, {
        emissive: 16774362,
        emissiveIntensity: 0.9,
      }),
      0,
      2.68,
      0.2,
    );
    let De = new PointLight(16770751, 6, 10, 1.2);
    De.position.copy(va(0, 2.5, 0.2));
    w.add(De);
    let Q = new HemisphereLight(16773854, 2760984, 0.6);
    w.add(Q);
    let He = _(12088115, {
      metalness: 0.8,
      roughness: 0.35,
    });
    let Ze = _(1973790, {
      roughness: 0.6,
    });
    q(new BoxGeometry(0.04, 0.02, 0.05), _(4473924), -1.2, 2.97, -2.2);
    w.add(y([va(-1.2, 2.93, -2.2), va(-1.05, 2.8, -2.16), va(-0.93, 2.5, -2.12), va(-0.9, 2.32, -2.1)], 0.012, Ze));
    q(new CylinderGeometry(0.012, 0.012, 0.07, 8), He, -0.9, 2.24, -2.1);
    w.add(
      y(
        [va(-1.2, 2.94, -0.2), va(-1.2, 2.94, 0.9)],
        0.014,
        _(14254635, {
          roughness: 0.5,
        }),
      ),
    );
    let U = _(9071178, {
      roughness: 0.7,
    });
    q(new BoxGeometry(1.2, 0.04, 0.6), U, 1.1, 0.74, -1.1);
    for (let [b, Y] of [
      [0.55, -1.4],
      [1.65, -1.4],
      [0.55, -0.8],
      [1.65, -0.8],
    ]) {
      q(new BoxGeometry(0.04, 0.72, 0.04), U, b, 0.36, Y);
    }
    q(new BoxGeometry(0.5, 0.32, 0.03), _(2830134), 1.1, 1, -1.28);
    q(new BoxGeometry(0.44, 0.06, 0.44), _(3817291), 1.1, 0.46, -0.4);
    q(new BoxGeometry(0.44, 0.5, 0.05), _(3817291), 1.1, 0.75, -0.2);
    q(
      new BoxGeometry(0.5, 1.2, 0.45),
      _(14275783, {
        roughness: 0.6,
      }),
      -2.45,
      0.6,
      -1.95,
    );
    q(new CylinderGeometry(0.15, 0.15, 0.3, 12), _(11822650), -2.6, 0.15, -1);
    q(new SphereGeometry(0.3, 12, 10), _(4094522), -2.6, 0.6, -1);
    m.escB = T(15246141, false);
    m.escA = T(13225686, true);
    for (let [b, Y] of [
      [m.escA, 'A'],
      [m.escB, 'B'],
    ]) {
      b.position.set(Cu[Y].x + Wn.x, 0.06, Cu[Y].z + Wn.z);
      b.rotation.x = Math.PI / 2;
      b.matrixAutoUpdate = true;
      w.add(b);
    }
    w.userData.fijas = C;
    return w;
  }
  function z(w) {
    w.traverse(C => {
      C.geometry?.dispose();
      [].concat(C.material ?? []).forEach(q => {
        q.map?.dispose();
        q.dispose();
      });
    });
  }
  async function x(w) {
    let C = m.tapa;
    let q = C.position.clone();
    let oe = w ? va(Wa.x - 0.55, 3.48, Wa.z) : va(Wa.x, 2.68, Wa.z);
    C.matrixAutoUpdate = true;
    await transicion(0.9, ge => C.position.lerpVectors(q, oe, ge));
  }
  async function S(w) {
    let C = w.position.clone();
    let q = w.quaternion.clone();
    let oe = va(Wa.x, 0, fn.base);
    let ge = new Quaternion().setFromEuler(new Euler(-(Math.PI / 2 - (fn.angulo * Math.PI) / 180), 0, 0));
    await transicion(1, pe => {
      w.position.lerpVectors(C, oe, pe);
      w.quaternion.slerpQuaternions(q, ge, pe);
    });
  }
  let A = w => {
    let C = t2(w);
    return va(C.x, C.y, C.z + 0.4);
  };
  async function k(w) {
    await h('oficina', 1);
    await ui.decir('Marta', `\xA1Buenos d\xEDas, cuadrilla! ${w.intro}`);
    await ui.decir('Marta', w.textoCharla);
    await preguntas(w);
  }
  async function P() {
    await h('oficina', 0.8);
    await ui.decir(
      'Marta',
      'Antes del cielorraso, el equipo: <b>anteojos, casco con barbiquejo y linterna</b>, ropa, calzado, <b>guantes dieléctricos</b>, rodilleras y <b>arnés</b>. Revisa <b>cada pieza</b>.',
    );
    await ui.panelEPP(
      v4.map(w => ({
        ...w,
      })),
      y4,
      {
        falta: (w, C) => falta(w, C, /arn[eé]s/i.test(C) ? NORMA.cr_arnes : NORMA.cr_epp),
        acierto,
        equipar: (w, C) => jugador.equipar(w, C),
      },
      {
        titulo: 'Inspecciona y colócate el equipo del cielorraso',
      },
    );
  }
  async function B() {
    await h('piso', 1);
    await ui.decir(
      'Marta',
      'Antes de subir, <b>observa el cielorraso desde abajo</b> y pregúntale a la encargada de la oficina.',
    );
    if (
      !(await v({
        kicker: 'Antes de subir · GS-101 §5.6.8 a) y b)',
        titulo: '¿Qué haces antes de subir al cielorraso?',
        opciones: [
          {
            t: 'Le pregunto a la encargada cómo están el cielorraso y la estructura, y si ha visto cables, goteras o avispas',
            ok: true,
          },
          {
            t: 'No pregunto: si desde abajo se ve bien, se sube',
            ok: false,
          },
          {
            t: 'Pregunto solo a qué hora se puede subir',
            ok: false,
          },
          {
            t: 'Espero a que la encargada se vaya, para subir sin molestar',
            ok: false,
          },
        ],
        explicacion:
          'Antes de iniciar se observan las condiciones de la superficie y se pregunta al cliente por el estado del cielorraso.',
        ref: NORMA.cr_cliente,
      }))
    ) {
      falta(4, 'Ibas a subir al cielorraso sin preguntar a la encargada por su estado', NORMA.cr_cliente);
    }
    await ui.decir('Encargada', '«Hace poco vi avispas cerca de la tapa. Del cielorraso no sé más.»');
    ui.instruccion('Haz clic en la <b>tapa</b> para abrirla y mirar dentro.');
    await g(
      [
        {
          id: 'tapa',
          pos: va(Wa.x, 2.62, Wa.z),
          radio: 0.32,
          texto: 'Abrir la tapa',
        },
      ],
      'tapa',
    );
    await x(true);
    sonidos.metal();
    await h('atico', 1.2);
    await ui.decir('Marta', 'Mira las vigas desde arriba. Toca cada una para <b>revisarla</b>.');
    let C = n2.map((oe, ge) => ({
      id: 'v' + ge,
      pos: va(oe.x, Bi + 0.08, oe.z),
      radio: 0.26,
      texto: 'Viga',
    }));
    while (C.length) {
      let oe = await g(C, C[0].id);
      C = C.filter(ge => ge.id !== oe);
      ui.toast('Viga revisada: estable, sin corrosión avanzada ni madera descompuesta', 'bien');
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Estructura · GS-101 §5.6.8 c)',
          titulo: '¿Qué debe cumplir la estructura del cielorraso?',
          texto: 'Marca todo lo que la estructura debe cumplir.',
          items: mezclar([
            {
              t: 'No tener daños por corrosión avanzada',
              mal: true,
            },
            {
              t: 'No tener madera con descomposición',
              mal: true,
            },
            {
              t: 'Verse estable',
              mal: true,
            },
            {
              t: 'Tener pintura nueva',
              mal: false,
            },
            {
              t: 'Tener el mismo color que la pared',
              mal: false,
            },
          ]),
          explicacion:
            'La estructura debe observarse sin daños por avanzado estado de corrosión, sin deterioro por descomposición (en madera) y estable.',
          ref: NORMA.cr_estructura,
        })
      ).ok
    ) {
      acierto(3, 'Estructura revisada: sin corrosión avanzada, sin madera descompuesta y estable');
    } else {
      falta(
        4,
        'La estructura no se revisó según el GS-101: corrosión, descomposición y estabilidad',
        NORMA.cr_estructura,
      );
    }
  }
  async function F() {
    await ui.decir(
      'Marta',
      'La roseta nueva queda <b>detrás del cielorraso</b>. Antes de subir, hay que ver si una extensión de fibra la alcanza sin pasar por ahí.',
    );
    if (
      await v({
        kicker: 'Subir o extensión · GS-101 §5.6.8 f)',
        titulo: '¿Hace falta subir al cielorraso?',
        texto: 'La fibra tiene que llegar a la roseta del fondo, que está detrás del cielorraso.',
        opciones: [
          {
            t: 'Sí: ninguna extensión llega sin pasar por el cielorraso, así que hay que subir con el procedimiento',
            ok: true,
          },
          {
            t: 'No: se tiende una extensión desde el pasillo, sin subir',
            ok: false,
          },
          {
            t: 'Se sube sin valorar la extensión: es más rápido',
            ok: false,
          },
          {
            t: 'Se decide cuando ya estés arriba',
            ok: false,
          },
        ],
        explicacion:
          'Antes de subir se valora si una extensión de fibra evita hacerlo. Aquí la roseta queda detrás del cielorraso y no hay ruta sin pasar por él.',
        ref: NORMA.cr_extension,
      })
    ) {
      acierto(2, 'Extensión valorada: no hay ruta sin pasar por el cielorraso, así que se sube');
    } else {
      falta(5, 'Se decidió subir sin valorar antes si una extensión de fibra evitaba hacerlo', NORMA.cr_extension);
    }
  }
  async function Z() {
    await h('piso', 1);
    if (
      !(await v({
        kicker: 'Avispas · GS-101 §5.6.8 g)',
        titulo: '¿Cuándo se revisa que no haya colmenas de avispas?',
        opciones: [
          {
            t: 'Desde el suelo, antes de subir al cielorraso',
            ok: true,
          },
          {
            t: 'Ya arriba, cuando se vea el cielorraso',
            ok: false,
          },
          {
            t: 'Solo si se ven avispas volando',
            ok: false,
          },
          {
            t: 'Al terminar el trabajo',
            ok: false,
          },
        ],
        explicacion:
          'Al ingresar se verifica desde el suelo que no haya colmenas de avispas o similares, antes de trabajar en altura.',
        ref: NORMA.cr_avispas,
      }))
    ) {
      falta(5, 'La revisión de avispas no se hace desde el suelo, antes de subir', NORMA.cr_avispas);
    }
    await ui.decir('Marta', 'Revisamos <b>desde aquí</b>, por la tapa abierta: junto a la tapa, sin subir.');
    let C = [
      {
        id: 'n1',
        pos: va(-0.75, 2.8, -2.05),
        radio: 0.24,
        texto: 'Zona de la tapa',
      },
      {
        id: 'n2',
        pos: va(-0.55, 2.8, -1.85),
        radio: 0.24,
        texto: 'Zona de la tapa',
      },
      {
        id: 'n3',
        pos: va(-0.95, 2.8, -2.25),
        radio: 0.24,
        texto: 'Zona de la tapa',
      },
    ];
    while (C.length) {
      let q = await g(C, C[0].id);
      C = C.filter(oe => oe.id !== q);
      ui.toast('Sin colmenas ni nidos en esta zona', 'bien');
    }
    acierto(3, 'Revisión desde el suelo: sin colmenas de avispas ni nidos');
  }
  async function J() {
    await h('atico', 1);
    await ui.decir(
      'Marta',
      'Revisa <b>todo el cielorraso</b>. Si hay <b>cable eléctrico expuesto</b>, con el cobre al aire, no se toca: lo que se pide es el corte.',
    );
    let w = [
      {
        id: 'expuesto',
        pos: va(-0.9, 2.3, -2.1),
        radio: 0.22,
        texto: 'Cable',
      },
      {
        id: 'forro',
        pos: va(-1.2, 3.02, 0.3),
        radio: 0.22,
        texto: 'Cable',
      },
    ];
    while ((await g(w, 'expuesto')) !== 'expuesto') {
      ui.toast('Ese cable tiene el forro íntegro: busca el que tiene el cobre al aire', 'info');
    }
    acierto(2, 'Cable eléctrico expuesto identificado');
    if (
      await v(
        {
          kicker: 'Cable expuesto · GS-101 §5.6.8 d)',
          titulo: '¿Qué se hace con el cable eléctrico expuesto?',
          opciones: [
            {
              t: 'Se le pide a la encargada que desconecte la electricidad del cielorraso antes de subir',
              ok: true,
            },
            {
              t: 'Se sube con cuidado, sin tocar el cable',
              ok: false,
            },
            {
              t: 'Se sube con guantes de cuero, que protegen las manos',
              ok: false,
            },
            {
              t: 'Se sube con guantes dieléctricos, sin pedir el corte',
              ok: false,
            },
          ],
          explicacion:
            'Si hay cable expuesto, el cliente desconecta la electricidad antes de subir. Solo si no es posible, se sube con guantes dieléctricos tras revisar la zona. Los guantes de cuero no son para trabajar con tensión.',
          ref: NORMA.cr_electrico,
        },
        {
          errar: true,
        },
      )
    ) {
      acierto(3, 'Corte de la electricidad pedido al cliente antes de subir');
    } else {
      falta(10, 'Ibas a subir con el cable expuesto sin pedir antes el corte de la electricidad', NORMA.cr_electrico);
    }
    await ui.decir('Encargada', 'Ya desconecté la electricidad del cielorraso.');
    ui.toast('Cable sin corriente: la revisión sigue, con el mismo cuidado', 'bien');
  }
  async function W() {
    await h('escalera', 1);
    await ui.decir('Marta', 'Elige la escalera para el cielorraso. Hay dos de abrir en la oficina.');
    let w = [
      {
        id: 'A',
        pos: va(Cu.A.x, 0.5, -0.8),
        radio: 0.24,
        texto: 'Escalera de aluminio',
      },
      {
        id: 'B',
        pos: va(Cu.B.x, 0.5, -0.8),
        radio: 0.24,
        texto: 'Escalera de fibra de vidrio',
      },
    ];
    let C = true;
    let q;
    do {
      q = await g(w, C && f() ? 'A' : 'B');
      C &&= false;
      if (q === 'A') {
        falta(
          6,
          'Escalera de aluminio donde hay cable expuesto: el aluminio solo se usa donde no hay riesgo eléctrico',
          NORMA.cr_escalera_tipo,
        );
      }
    } while (q !== 'B');
    await S(m.escB);
    sonidos.metal();
    acierto(2, 'Escalera de abrir de fibra de vidrio, en buen estado');
    ui.instruccion('Señaliza el <b>perímetro de 2 m</b> alrededor de la base: haz clic en tres lugares a 2 m o más.');
    let oe = new Set();
    let ge = 0;
    while (ge < 3) {
      let pe = Em.filter(ve => !oe.has(ve.id)).map(ve => ({
        id: ve.id,
        pos: va(ve.x, 0.3, ve.z),
        radio: 0.22,
        texto: 'Cono',
      }));
      let Me = Em.find(ve => ve.valido && !oe.has(ve.id));
      let L = await g(pe, Me.id);
      let N = Em.find(ve => ve.id === L);
      oe.add(L);
      if (N.valido) {
        mundo.ponerCono(Wn.x + N.x, Wn.z + N.z);
        ge++;
        sonidos.cono();
      } else {
        ui.toast(`Muy cerca: ${b4(a2(N.x, N.z))} m. El per\xEDmetro m\xEDnimo es 2 m`, 'mal');
        sonidos.error();
      }
    }
    mundo.ponerCinta(va(Wa.x, 0, fn.base));
    acierto(3, 'Perímetro de 2 m señalizado alrededor de la escalera');
  }
  async function ue() {
    await ui.decir(
      'Marta',
      'Sube con <b>tres puntos de apoyo</b>, una sola persona en la escalera, y no pases de la zona de trabajo.',
    );
    await h('escalada', 1);
    let w = A(-1);
    mundo.colocar(jugador, w.x, w.z, Math.PI, 0);
    mundo.pose(jugador, 'escalar', 0);
    await ui.escalada({
      total: fn.peldanos,
      inicio: -1,
      zona: K_,
      prohibido: e2,
      titulo: 'Sube con tres puntos de apoyo',
      textoFijar: 'Subir a la altura de trabajo',
      alMover: oe => {
        let ge = A(oe);
        jugador.raiz.position.copy(ge);
        mundo.fase(jugador, Math.PI / 2);
      },
      alProhibido: () =>
        falta(
          6,
          'Te subiste a los tres peldaños superiores: no se usan en una escalera de abrir',
          NORMA.t_escalera_tres,
        ),
    });
    ui.callarDialogo();
    let C = jugador.raiz.position.clone();
    let q = va(Ys, Bi, Wa.z);
    await transicion(0.9, oe => jugador.raiz.position.lerpVectors(C, q, oe));
    mundo.colocar(jugador, q.x, q.z, Math.PI, Bi);
    mundo.pose(jugador, 'idle');
    m.linterna.visible = true;
    acierto(2, 'Subida con tres puntos de apoyo y un solo trabajador en la escalera');
  }
  async function D() {
    await h('caminar', 1);
    await ui.decir(
      'Marta',
      'Ya estás en la estructura. Camina <b>sobre la viga</b>, no sobre el cielorraso. Marca el paso.',
    );
    let w;
    do {
      w = await g(
        [
          {
            id: 'viga',
            pos: va(Ux.x, Bi + 0.08, Ux.z),
            radio: 0.26,
            texto: 'Viga',
          },
          {
            id: 'panel',
            pos: va(-1.7, ym.cielo + 0.04, -1.4),
            radio: 0.26,
            texto: 'Cielorraso',
          },
        ],
        'viga',
      );
      if (w === 'panel') {
        falta(5, 'Pisaste el cielorraso: no es lugar para caminar; se camina sobre la estructura', NORMA.cr_caminar);
      }
    } while (w !== 'viga');
    let C = va(_m.x, Bi, _m.z);
    await mundo.caminar(jugador, C.x, C.z, {
      y: Bi,
      directo: true,
      vel: 1.1,
      alto: () => Bi,
    });
    acierto(3, 'Caminaste por la viga firme hasta el punto de trabajo');
  }
  async function V() {
    await h('trabajo', 1);
    await ui.decir('Marta', 'Tendemos la fibra <b>por la viga firme</b>, desde la tapa hasta el punto de trabajo.');
    mundo.pose(jugador, 'trabajar');
    let w = y(
      [va(Ys, Bi + 0.06, Wa.z), va(Ys, Bi + 0.06, _m.z)],
      0.012,
      _(1554639, {
        roughness: 0.4,
      }),
    );
    m.grupo.add(w);
    sonidos.cuerda();
    await esperar(1.4);
    mundo.pose(jugador, 'idle');
    acierto(3, 'Fibra tendida por la estructura, hasta el punto de trabajo');
  }
  async function re() {
    let w = va(Ys, Bi, Wa.z);
    await mundo.caminar(jugador, w.x, w.z, {
      y: Bi,
      directo: true,
      vel: 1.1,
      alto: () => Bi,
    });
    await h('orden', 1);
    await ui.decir('Marta', 'Bajamos con <b>tres puntos de apoyo</b>. La escalera se <b>deposita</b>, no se tira.');
    let C = jugador.raiz.position.clone();
    let q = A(6);
    await transicion(0.6, ge => jugador.raiz.position.lerpVectors(C, q, ge));
    mundo.pose(jugador, 'escalar', 0);
    await ui.escalada({
      total: fn.peldanos,
      inicio: 6,
      bajar: true,
      titulo: 'Bajada con tres puntos de apoyo',
      alMover: ge => {
        jugador.raiz.position.copy(A(ge));
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    let oe = A(-1);
    mundo.colocar(jugador, oe.x, oe.z, Math.PI, 0);
    mundo.pose(jugador, 'idle');
    m.linterna.visible = false;
    await x(false);
    m.escB.visible = false;
    mundo.quitarConos();
    sonidos.cono();
    await ui.decir(
      'Marta',
      'Sitio limpio: la escalera queda depositada, los conos se retiran y la tapa vuelve a su lugar.',
    );
    acierto(2, 'Sitio ordenado: escalera depositada, conos retirados y tapa en su lugar');
  }
  function $() {
    m.guardado ||= {
      niebla: {
        near: c.fog.near,
        far: c.fog.far,
        color: c.fog.color.clone(),
      },
      fondo: c.background,
      entorno: c.environmentIntensity,
      luces: c.children.filter(w => w.isLight).map(w => [w, w.visible]),
      camFar: d.far,
      maxDistancia: p.maxDistance,
      camPos: d.position.clone(),
      target: p.target.clone(),
    };
  }
  function ne() {
    let w = m.guardado;
    if (w) {
      c.fog.near = w.niebla.near;
      c.fog.far = w.niebla.far;
      c.fog.color.copy(w.niebla.color);
      c.background = w.fondo;
      c.environmentIntensity = w.entorno;
      w.luces.forEach(([C, q]) => {
        C.visible = q;
      });
      d.far = w.camFar;
      d.updateProjectionMatrix();
      p.maxDistance = w.maxDistancia;
      d.position.copy(w.camPos);
      p.target.copy(w.target);
      m.guardado = null;
    }
  }
  function be() {
    I();
    $();
    m.guardado.luces.forEach(([w]) => {
      w.visible = false;
    });
    c.fog.near = 4;
    c.fog.far = 30;
    c.fog.color.set(724240);
    c.background = new Color(724240);
    c.environmentIntensity = 0.35;
    d.far = 60;
    d.updateProjectionMatrix();
    p.maxDistance = 9;
    m.grupo = E();
    m.grupo.traverse(w => {
      w.matrixAutoUpdate = true;
    });
    c.add(m.grupo);
    m.grupo.updateMatrixWorld(true);
    m.grupo.userData.fijas.forEach(w => {
      w.matrixAutoUpdate = false;
    });
    m.linterna = new PointLight(16773584, 2.4, 6, 1.6);
    m.linterna.position.set(0, 0.1, 0.3);
    m.linterna.visible = false;
    jugador.refs.cabeza.add(m.linterna);
    mundo.colocar(jugador, Wn.x + 0.9, Wn.z + 2, Math.PI, 0);
    mundo.pose(jugador, 'idle');
    mundo.colocar(monitora, Wn.x - 2.2, Wn.z + 2, Math.PI, 0);
    mundo.pose(monitora, 'idle');
    mundo.colocar(asistente, Wn.x - 1.3, Wn.z + 2.1, Math.PI, 0);
    mundo.pose(asistente, 'idle');
    d.position.copy(va(...Sm.oficina.p));
    p.target.copy(va(...Sm.oficina.m));
  }
  function I() {
    if (!!m.grupo || !!m.guardado) {
      ne();
      if (m.linterna) {
        m.linterna.removeFromParent();
        m.linterna = null;
      }
      ['casco', 'lentes', 'guantes', 'arnes', 'linterna', 'ropa', 'calzado', 'rodilleras'].forEach(w =>
        jugador.equipar(w, false),
      );
      mundo.quitarConos();
      if (m.grupo) {
        m.grupo.removeFromParent();
        z(m.grupo);
      }
      Object.assign(m, {
        grupo: null,
        tapa: null,
        escB: null,
        escA: null,
      });
    }
  }
  function H() {
    return [
      {
        pos: va(-0.9, 2.6, -2.1),
        texto: 'Cable eléctrico expuesto: no se toca',
      },
    ];
  }
  return {
    pasos: {
      charla: k,
      epp: P,
      evaluar: B,
      decidir: F,
      nido: Z,
      cableado: J,
      escalera: W,
      ascenso: ue,
      avanzar: D,
      trabajo: V,
      orden: re,
    },
    centroArea: () => va(Wa.x, 0, fn.base),
    peligros: H,
    preparar: be,
    limpiar: I,
  };
}
export { crearNivelCielorraso };
