import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  Euler,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from 'three';
import { CURVAS, esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
const za = {
  x: -102,
  z: -6,
};
const ts = {
  x: -102.6,
  y: 6,
  z: -5.8,
};
const cu = 6.6;
const b5 = 1.6;
const GE = -3.2;
const er = {
  jugador: {
    x: -99.4,
    z: -5.2,
  },
  asistente: {
    x: -95.6,
    z: -3.9,
  },
  monitora: {
    x: -98,
    z: -1.6,
  },
};
const hx = {
  jugador: {
    x: -104.6,
    z: -5.5,
  },
  asistente: {
    x: -104,
    z: -6.2,
  },
  monitora: {
    x: -98,
    z: -1.6,
  },
};
const du = {
  oeste: {
    id: 'oeste',
    dir: {
      x: -0.977,
      z: 0.214,
    },
    texto: 'Hacia el pasto libre (oeste)',
  },
  suroeste: {
    id: 'suroeste',
    dir: {
      x: -0.6,
      z: 0.8,
    },
    texto: 'Hacia la acera (suroeste)',
  },
  este: {
    id: 'este',
    dir: {
      x: 1,
      z: 0,
    },
    texto: 'Hacia el lado del equipo (este)',
  },
};
function uu({ desde = ts, dir = du.oeste.dir, largo = cu, ancho = b5 } = {}) {
  let i = Math.hypot(dir.x, dir.z);
  let o = {
    x: dir.x / i,
    z: dir.z / i,
  };
  let r = {
    x: -o.z,
    z: o.x,
  };
  let s = ancho / 2;
  let l = (c, d) => ({
    x: desde.x + o.x * c + r.x * d,
    z: desde.z + o.z * c + r.z * d,
  });
  return {
    desde,
    dir: o,
    p: r,
    largo,
    ancho,
    esquinas: [l(0, -s), l(0, s), l(largo, s), l(largo, -s)],
  };
}
function Jh(a, e) {
  let t = a.x - e.desde.x;
  let n = a.z - e.desde.z;
  let i = t * e.dir.x + n * e.dir.z;
  let o = t * e.p.x + n * e.p.z;
  return i >= 0 && i <= e.largo && Math.abs(o) <= e.ancho / 2;
}
const v5 = (a, e) => a.esquinas.some(t => t.z > e);
function HE(a, e = er) {
  let t = uu({
    dir: a,
  });
  if (v5(t, GE)) {
    return {
      ok: false,
      motivo: 'La rama caería sobre la acera, por donde pasan personas. Elige otra dirección.',
    };
  } else if (Object.values(e).some(n => Jh(n, t))) {
    return {
      ok: false,
      motivo: 'La rama caería hacia el equipo. Elige otra dirección.',
    };
  } else {
    return {
      ok: true,
      motivo: '',
    };
  }
}
function qE(a, e) {
  if (a.some(t => Jh(t, e))) {
    return 'Ese punto está en la zona roja de caída';
  } else if (a.some(t => t.x < za.x + 1)) {
    return 'La ruta debe salir hacia el lado contrario a la caída';
  } else {
    return '';
  }
}
function VE(a) {
  let e = Math.hypot(a.x - za.x, a.z - za.z);
  if (a.z >= GE - 0.2) {
    return 'Ese punto está en la acera: los conos van en el pasto';
  } else if (e < 2) {
    return 'Muy cerca del árbol: aléjalo un poco del pie';
  } else if (e > 5.5) {
    return 'Demasiado lejos: acerca el cono al pie del árbol';
  } else {
    return '';
  }
}
function $E(a) {
  return a.length >= 4 && a.some(e => e.x < za.x - 1) && a.some(e => e.x > za.x + 1) && a.some(e => e.z < za.z - 1);
}
const Qh = a => Math.atan2(-a.z, a.x);
const Qt = (a, e, t) => new Vector3(a, e, t);
const Kh = a => {
  let e = a >>> 0 || 1;
  return () => {
    e ^= e << 13;
    e >>>= 0;
    e ^= e >>> 17;
    e ^= e << 5;
    e >>>= 0;
    return e / 4294967296;
  };
};
const y5 = [
  {
    id: 'careta',
    nombre: 'Careta de seguridad',
    icono: null,
  },
  {
    id: 'lentes',
    nombre: 'Lentes de seguridad',
    icono: 'lentes',
  },
  {
    id: 'auditiva',
    nombre: 'Protección auditiva',
    icono: null,
  },
  {
    id: 'cuerdas',
    nombre: 'Cuerdas de seguridad',
    icono: 'cuerda',
  },
  {
    id: 'casco',
    nombre: 'Casco ala ancha tipo II, de cuatro puntos, con barbiquejo',
    icono: 'casco',
  },
  {
    id: 'guantes',
    nombre: 'Guantes para riesgos mecánicos',
    icono: 'guantes',
  },
  {
    id: 'ropa',
    nombre: 'Ropa de trabajo institucional',
    icono: 'uniforme',
  },
  {
    id: 'calzado',
    nombre: 'Calzado de seguridad institucional',
    icono: 'botas',
  },
];
const E5 = new Map([['ropa', 'las mangas van sueltas: pueden enredarse en la motosierra o en la rama.']]);
const WE = {
  pos: [-90.6, 5.2, -0.6],
  mira: [-103.2, 4.2, -5.4],
};
const _5 = [
  {
    x: -106,
    z: -7.8,
  },
  {
    x: -103,
    z: -10,
  },
  {
    x: -99,
    z: -9,
  },
  {
    x: -98.4,
    z: -5.2,
  },
];
const S5 = [
  {
    x: -98.8,
    z: -5,
  },
  {
    x: -95.4,
    z: -4.4,
  },
];
const em = {
  x: -90,
  z: -1.2,
};
const XE = {
  x: -104.8,
  z: -4.6,
};
const M5 = Qt(-100.4, 0.05, -4.6);
function crearNivelPoda({ mundo, ui, J: t, falta, acierto, mezclar, SUELO }) {
  let { jugador, asistente, monitora, peaton } = mundo.personas;
  let p = mundo.escena;
  let u = {
    errarUsado: false,
    dir: null,
    zona: null,
    cuerda: null,
    grupo: null,
    equipo: null,
    mats: null,
    brazo: null,
    rama: null,
    zonaMesh: null,
    avispero: null,
  };
  function f() {
    return {
      corteza: new MeshStandardMaterial({
        color: 7032618,
        roughness: 0.95,
        flatShading: true,
      }),
      hoja: new MeshStandardMaterial({
        color: 16777215,
        roughness: 0.9,
        flatShading: true,
      }),
      geoHoja: new IcosahedronGeometry(0.42, 0),
      avispero: new MeshStandardMaterial({
        color: 13218698,
        roughness: 0.8,
        flatShading: true,
      }),
      careta: new MeshStandardMaterial({
        color: 12577279,
        transparent: true,
        opacity: 0.35,
        roughness: 0.2,
      }),
      marco: new MeshStandardMaterial({
        color: 1711394,
        roughness: 0.6,
      }),
      naranja: new MeshStandardMaterial({
        color: 15887137,
        roughness: 0.6,
      }),
      negro: new MeshStandardMaterial({
        color: 1777444,
        roughness: 0.5,
      }),
      cuerda: new MeshBasicMaterial({
        color: 16110592,
      }),
    };
  }
  let m = 0.2;
  function v(L, N, ve, Re, Te) {
    let Ve = N.clone().sub(L);
    let _e = new Mesh(new CylinderGeometry(Re, ve, Ve.length(), 6), Te);
    _e.position.copy(L).add(N).multiplyScalar(0.5);
    _e.quaternion.setFromUnitVectors(Qt(0, 1, 0), Ve.normalize());
    _e.castShadow = true;
    return _e;
  }
  function g(L, N, ve) {
    let Re = new InstancedMesh(u.mats.geoHoja, u.mats.hoja, L);
    let Te = new Matrix4();
    let Ve = new Quaternion();
    let _e = new Color();
    let Ne = [4095290, 5016383, 3107635];
    for (let De = 0; De < L; De++) {
      let Q = 0.8 + N() * 0.6;
      Ve.setFromEuler(new Euler(N() * 3, N() * 3, N() * 3));
      Te.compose(ve(N), Ve, Qt(Q, Q, Q));
      Re.setMatrixAt(De, Te);
      Re.setColorAt(De, _e.setHex(Ne[Math.floor(N() * Ne.length)]));
    }
    Re.instanceMatrix.needsUpdate = true;
    if (Re.instanceColor) {
      Re.instanceColor.needsUpdate = true;
    }
    return Re;
  }
  let h = (L, N) => ve =>
    L.clone()
      .lerp(N, ve())
      .add(Qt((ve() - 0.5) * 0.8, (ve() - 0.5) * 0.8, (ve() - 0.5) * 0.8));
  let _ = (L, N) => ve => Qt(L.x + (ve() * 2 - 1) * N.x, L.y + (ve() * 2 - 1) * N.y, L.z + (ve() * 2 - 1) * N.z);
  let M = null;
  let y = null;
  let T = null;
  function E() {
    let { mats } = u;
    let N = new Group();
    N.add(v(Qt(za.x, 0, za.z), Qt(za.x, 9.4, za.z), 0.42, 0.2, mats.corteza));
    let ve = new Group();
    ve.add(v(Qt(za.x, 8.4, za.z), Qt(-101.2, 9.4, 0.6), m, 0.07, mats.corteza));
    ve.add(g(24, Kh(11), h(Qt(za.x, 8.4, za.z), Qt(-101.2, 9.4, 0.6))));
    N.add(ve);
    let Re = new Group();
    Re.add(v(Qt(za.x, 3.6, za.z), Qt(-101.2, 3.2, -0.6), 0.14, 0.05, mats.corteza));
    Re.add(g(12, Kh(31), h(Qt(za.x, 3.6, za.z), Qt(-101.2, 3.2, -0.6))));
    N.add(Re);
    let Te = new Mesh(new IcosahedronGeometry(0.22, 1), mats.avispero);
    Te.position.set(-101.5, 2.75, -1.6);
    Te.castShadow = true;
    N.add(Te);
    u.avispero = Te;
    M = new Group();
    M.position.set(ts.x, ts.y, ts.z);
    M.rotation.y = Qh(du.oeste.dir);
    y = new Group();
    y.rotation.z = -0.106;
    y.add(v(Qt(0, 0, 0), Qt(cu, 0, 0), m, 0.06, mats.corteza));
    y.add(g(30, Kh(23), h(Qt(0, 0, 0), Qt(cu, 0, 0))));
    M.add(y);
    N.add(M);
    let Ve = g(170, Kh(7), _(Qt(-102.4, 10.6, -7.6), Qt(3.6, 2.2, 3)));
    Ve.castShadow = true;
    N.add(Ve);
    return N;
  }
  function z() {
    let { mats } = u;
    let N = {};
    N.careta = new Group();
    N.careta.position.set(0, -0.18, 0.17);
    N.careta.visible = false;
    let ve = new Mesh(new BoxGeometry(0.2, 0.13, 0.008), mats.careta);
    let Re = new Mesh(new BoxGeometry(0.22, 0.014, 0.02), mats.marco);
    Re.position.y = 0.07;
    N.careta.add(ve, Re);
    N.auditiva = new Group();
    N.auditiva.visible = false;
    for (let De of [-0.12, 0.12]) {
      let Q = new Mesh(new CylinderGeometry(0.045, 0.045, 0.05, 10), mats.naranja);
      Q.rotation.z = Math.PI / 2;
      Q.position.set(De, -0.19, 0);
      N.auditiva.add(Q);
    }
    N.motosierra = new Group();
    N.motosierra.position.set(0, -0.02, 0.16);
    let Te = new Mesh(new BoxGeometry(0.2, 0.12, 0.12), mats.naranja);
    let Ve = new Mesh(new BoxGeometry(0.05, 0.02, 0.5), mats.negro);
    Ve.position.set(0, 0.02, 0.36);
    let _e = new Mesh(new BoxGeometry(0.035, 0.012, 0.52), mats.negro);
    _e.position.set(0, 0, 0.36);
    let Ne = new Mesh(new BoxGeometry(0.14, 0.05, 0.08), mats.negro);
    Ne.position.set(0, 0.09, -0.06);
    N.motosierra.add(Te, Ve, _e, Ne);
    N.motosierra.visible = false;
    return N;
  }
  function x() {
    u.grupo = new Group();
    u.grupo.add(E());
    p.add(u.grupo);
    u.equipo.careta.position.copy(Qt(0, -0.18, 0.17));
    jugador.refs.cabeza.add(u.equipo.careta, u.equipo.auditiva);
    u.equipo.auditiva.position.set(0, 0, 0);
  }
  function S(L) {
    if (T) {
      p.remove(T);
      T.geometry.dispose();
      T.material.dispose();
      T = null;
    }
    let N = new PlaneGeometry(L.largo, L.ancho).rotateX(-Math.PI / 2);
    T = new Mesh(
      N,
      new MeshBasicMaterial({
        color: 15026253,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    );
    T.position.set(L.desde.x + (L.dir.x * L.largo) / 2, 0.03, L.desde.z + (L.dir.z * L.largo) / 2);
    T.rotation.y = Qh(L.dir);
    p.add(T);
  }
  function A() {
    if (T) {
      p.remove(T);
      T.geometry.dispose();
      T.material.dispose();
      T = null;
    }
  }
  let k = (L, N, ve) => mundo.mirarA(L, N, ve);
  function P() {
    mundo.colocar(jugador, er.jugador.x, er.jugador.z, 0, 0);
    k(jugador, za.x, za.z);
    mundo.colocar(asistente, er.asistente.x, er.asistente.z, 0, 0);
    k(asistente, za.x, za.z);
    mundo.colocar(monitora, er.monitora.x, er.monitora.z, 0, 0);
    k(monitora, za.x, za.z);
    [jugador, asistente, monitora].forEach(L => mundo.pose(L, 'idle'));
    peaton.raiz.visible = false;
  }
  let B = () => mundo.irCamara(WE.pos, WE.mira, 1.6);
  async function F(L, N, { puntos = 4, ref = NORMA.poda_planificar } = {}) {
    while (true) {
      let Te = ui.estado.auto && ui.estado.errar && !u.errarUsado ? L.find(Ne => Ne.id !== N) : null;
      if (Te) {
        u.errarUsado = true;
      }
      let Ve = await mundo.elegirEn3D(mezclar(L), {
        auto: ui.estado.auto ? (Te?.id ?? N) : null,
      });
      if (Ve === N) {
        return Ve;
      }
      let _e = L.find(Ne => Ne.id === Ve);
      falta(puntos, _e?.motivo || 'Elegiste una parte que no corresponde', ref);
    }
  }
  async function Z() {
    P();
    await mundo.irCamara([-92.4, 3.8, -2.2], [-100.4, 1.4, -5.2], 1.2);
    await ui.decir(
      'Marta',
      'Antes de podar, <b>revisa cada pieza</b>. Para poda, el GS-101 pide estas ocho: si una tiene defecto, no se usa.',
    );
    await ui.panelEPP(
      y5,
      E5,
      {
        falta: (L, N) => falta(L, N, /manga/i.test(N) ? NORMA.poda_mangas : NORMA.poda_epp),
        acierto,
        equipar: (L, N) => J(L, N),
      },
      {
        titulo: 'Inspecciona y colócate el equipo de poda',
      },
    );
  }
  function J(L, N) {
    if (L === 'careta') {
      u.equipo.careta.visible = N;
    } else if (L === 'auditiva') {
      u.equipo.auditiva.visible = N;
    } else if (['lentes', 'casco', 'guantes'].includes(L)) {
      jugador.equipar(L, N);
    }
  }
  async function W() {
    await Z();
  }
  async function ue() {
    P();
    await B();
    if (t.plantel) {
      await Z();
    }
    await ui.decir(
      'Marta',
      'Antes de cortar, el encargado valora con el grupo. Aquí <b>no se sube al árbol</b>: la rama se corta desde el suelo.',
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Planificación previa · GS-101 §5.6.10 h',
          titulo: '¿Qué hay que valorar antes de podar?',
          texto: 'Marca todo lo que hay que valorar con el grupo de trabajo.',
          items: mezclar([
            {
              t: 'Tipo y estado del árbol',
              mal: true,
            },
            {
              t: 'Condición del terreno',
              mal: true,
            },
            {
              t: 'Clima de la zona',
              mal: true,
            },
            {
              t: 'Bienes, personas o animales que se puedan afectar',
              mal: true,
            },
            {
              t: 'Insectos: abejas, avispas, hormigas bala',
              mal: true,
            },
            {
              t: 'Tráfico vehicular y peatonal',
              mal: true,
            },
            {
              t: 'Distancia con las líneas aéreas energizadas',
              mal: true,
            },
            {
              t: 'Solo el clima, si no llueve',
              mal: false,
            },
            {
              t: 'Nada: se corta y se revisa al terminar',
              mal: false,
            },
          ]),
          explicacion:
            'La planificación incluye el árbol, el terreno, el clima, lo que puede afectarse, los insectos, el tránsito y la distancia a la red.',
          ref: NORMA.poda_planificar,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Planificación previa: árbol, terreno, clima, personas, insectos, tránsito y líneas');
    } else {
      falta(4, 'Planificación incompleta: faltaron factores que el grupo debe valorar', NORMA.poda_planificar);
    }
    await ui.decir('Marta', 'Mira bien el árbol antes de tocar nada. Hay un <b>factor de riesgo</b> en la copa.');
    await F(
      [
        {
          id: 'avispero',
          pos: Qt(-101.5, 2.75, -1.6),
          texto: 'Revisar aquí',
          radio: 0.3,
        },
        {
          id: 'tronco',
          pos: Qt(za.x, 1.6, za.z),
          texto: 'Revisar aquí',
          radio: 0.3,
          motivo: 'La corteza está bien: el peligro está en otra parte de la copa.',
        },
        {
          id: 'pasto',
          pos: Qt(-99, 0.05, -8.2),
          texto: 'Revisar aquí',
          radio: 0.3,
          motivo: 'En el suelo no hay peligro. Mira hacia arriba, en la copa.',
        },
      ],
      'avispero',
      {
        puntos: 4,
        ref: NORMA.poda_planificar,
      },
    );
    ui.instruccion('Hay un avispero bajo la rama de la acera. Nadie se pone debajo de ella: se avisa al encargado.');
    await esperar(1.2);
    ui.callarDialogo();
    acierto(3, 'Avispero detectado: nadie se pone debajo y se avisa al encargado');
  }
  async function D() {
    P();
    await B();
    await ui.decir(
      'Marta',
      'Hay <b>tres redes</b> sobre la calle y tres ramas cerca de ellas. Antes de cortar, hay que saber qué está energizado.',
    );
    if (
      await ui.preguntar({
        kicker: 'Redes de la calle',
        titulo: '¿Qué redes de este poste están energizadas?',
        opciones: [
          {
            t: 'Las de cobre de media tensión y el cable negro del secundario: todas se consideran activas',
            ok: true,
          },
          {
            t: 'Solo la fibra telefónica, que es la que vamos a instalar',
            ok: false,
          },
          {
            t: 'Ninguna: el poste está desenergizado hoy',
            ok: false,
          },
          {
            t: 'Solo el cable de cobre de arriba: el de abajo no cuenta',
            ok: false,
          },
        ],
        explicacion: 'Todas las líneas eléctricas se consideran activas. La fibra telefónica no es energizada.',
        ref: NORMA.mt_activa,
      })
    ) {
      acierto(2, 'Redes energizadas identificadas: todas las líneas eléctricas se consideran activas');
    } else {
      falta(4, 'Se tomó una red eléctrica por desenergizada', NORMA.mt_activa);
    }
    await F(
      [
        {
          id: 'R1',
          pos: Qt(-101.6, 9.2, -2.7),
          texto: 'Rama',
          radio: 0.3,
        },
        {
          id: 'R2',
          pos: Qt(-105.8, 5.7, -5.1),
          texto: 'Rama',
          radio: 0.3,
          motivo: 'Esa rama está cerca de la línea, pero no sobre ella.',
        },
        {
          id: 'R3',
          pos: Qt(-101.6, 3.6, -3.6),
          texto: 'Rama',
          radio: 0.3,
          motivo: 'Esa rama pasa sobre la acera, bajo la línea de telefonía.',
        },
      ],
      'R1',
      {
        puntos: 4,
        ref: NORMA.poda_linea,
      },
    );
    acierto(2, 'Rama sobre la línea identificada');
    if (
      await ui.preguntar({
        kicker: 'Rama sobre la línea energizada',
        titulo: 'La rama está sobre la red eléctrica. ¿Qué se hace?',
        opciones: [
          {
            t: 'No se corta: se informa al Ejecutor del Proceso, que coordina con SST y el CLOR',
            ok: true,
          },
          {
            t: 'Se corta desde el suelo, con cuidado, sin tocar el cable',
            ok: false,
          },
          {
            t: 'Alguien sube al árbol para cortarla desde arriba',
            ok: false,
          },
          {
            t: 'Se corta rápido, antes de que llegue el equipo de electricidad',
            ok: false,
          },
        ],
        explicacion:
          'Una rama sobre la línea energizada no se corta. Se informa al Ejecutor del Proceso, que coordina con SST y el CLOR. Nadie sube al árbol.',
        ref: NORMA.poda_linea,
      })
    ) {
      acierto(6, 'Rama sobre la línea: no se corta y se coordina con el Ejecutor, SST y el CLOR');
    } else {
      falta(15, 'Se quiso cortar una rama que estaba sobre la línea energizada', NORMA.poda_linea);
    }
    await F(
      [
        {
          id: 'R1',
          pos: Qt(-101.6, 9.2, -2.7),
          texto: 'Rama',
          radio: 0.3,
          motivo: 'Esa rama está sobre la línea energizada: no se corta.',
        },
        {
          id: 'R2',
          pos: Qt(-105.8, 5.7, -5.1),
          texto: 'Rama',
          radio: 0.3,
        },
        {
          id: 'R3',
          pos: Qt(-101.6, 3.6, -3.6),
          texto: 'Rama',
          radio: 0.3,
          motivo: 'Esa rama queda sobre la acera: esta jornada no se corta.',
        },
      ],
      'R2',
      {
        puntos: 6,
        ref: NORMA.poda_distancias,
      },
    );
    ui.instruccion(
      'La rama de en medio está a 4,6 m de la línea (dato del escenario). Se corta con el procedimiento, y su caída va hacia el pasto libre.',
    );
    await esperar(1.6);
    ui.callarDialogo();
    acierto(3, 'Rama elegida para cortar: lejos de la línea y con procedimiento');
  }
  async function V() {
    P();
    await B();
    await ui.decir(
      'Marta',
      'Delimita el área del pie del árbol con <b>conos sobre el pasto</b> y cinta. Nadie pasa por debajo de la rama.',
    );
    let L = [];
    await new Promise(N => {
      let ve = Te => {
        let Ve = VE(Te);
        if (Ve) {
          ui.toast(Ve, 'info');
          return;
        }
        if (!(mundo.conos.length >= 8)) {
          mundo.ponerCono(Te.x, Te.z);
          L.push({
            x: Te.x,
            z: Te.z,
          });
          if ($E(L)) {
            Re();
            N();
          }
        }
      };
      let Re = mundo.clicsEnSuelo(ve);
      ui.instruccion(
        'Haz clic en el pasto para colocar conos: al menos 4, alrededor del pie del árbol. La acera no cuenta.',
      );
      if (ui.estado.auto) {
        _5.forEach((Te, Ve) => setTimeout(() => ve(Qt(Te.x, 0, Te.z)), (500 + Ve * 450) / reloj.velocidad));
      }
    });
    mundo.ponerCinta(Qt(za.x, 0, za.z));
    sonidos.cuerda();
    ui.callarDialogo();
    acierto(3, 'Área del árbol señalizada con conos y cinta, en el pasto');
    await esperar(0.5);
    await ui
      .preguntar({
        kicker: 'Señalización · personas',
        titulo: 'Pasan personas por la acera junto al árbol. ¿Qué se hace?',
        opciones: [
          {
            t: 'Se advierte a las personas y un compañero regula el paso, fuera de la zona de caída',
            ok: true,
          },
          {
            t: 'Se deja pasar a todos por debajo de la rama: la acera es pública',
            ok: false,
          },
          {
            t: 'Se espera a que no pase nadie, sin avisar a nadie',
            ok: false,
          },
          {
            t: 'Se deja que las personas se acerquen a mirar el corte',
            ok: false,
          },
        ],
        explicacion:
          'El encargado advierte a terceros y pone a una persona a regular el paso, fuera de la zona de caída.',
        ref: NORMA.poda_senal,
      })
      .then(N => {
        if (N) {
          acierto(3, 'Paso de personas regulado y advertido');
        } else {
          falta(6, 'Se dejó pasar a personas por debajo de la rama', NORMA.poda_senal);
        }
      });
  }
  async function re() {
    P();
    await B();
    await ui.decir('Marta', 'Antes de encender la motosierra: <b>el estado de la persona y del equipo</b>.');
    if (
      await ui.preguntar({
        kicker: 'Estado personal · GS-101 §5.6.10 g',
        titulo: 'El asistente tomó un medicamento que da sueño. ¿Quién opera la motosierra?',
        opciones: [
          {
            t: 'El asistente no la opera: la maneja Andrey, que está en condiciones',
            ok: true,
          },
          {
            t: 'El asistente la opera con cuidado: el medicamento no afecta',
            ok: false,
          },
          {
            t: 'El asistente la opera con descansos frecuentes',
            ok: false,
          },
          {
            t: 'El asistente la opera si Andrey le ayuda con el arranque',
            ok: false,
          },
        ],
        explicacion: 'No se opera maquinaria cansado ni con medicamentos que alteren el estado de conciencia.',
        ref: NORMA.poda_cansancio,
      })
    ) {
      acierto(3, 'Quien opera la motosierra está en condiciones');
    } else {
      falta(10, 'Un operador con medicamento que altera la conciencia iba a usar la motosierra', NORMA.poda_cansancio);
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Equipo de poda · GS-101 §5.6.10 p',
          titulo: 'Revisa el equipo antes de empezar',
          texto: 'Marca lo que hay que revisar: cuchillos, mecates y el equipo de corte.',
          items: mezclar([
            {
              t: 'Motosierra: estado y cadena',
              mal: true,
            },
            {
              t: 'Cuerdas de trabajo',
              mal: true,
            },
            {
              t: 'Mecates y otros dispositivos de la poda',
              mal: true,
            },
            {
              t: 'Cuchillos de poda',
              mal: true,
            },
            {
              t: 'Nada: el equipo se revisa al terminar',
              mal: false,
            },
          ]),
          explicacion:
            'Antes de iniciar, los trabajadores revisan el equipo de poda: cuchillos, mecates y otros dispositivos.',
          ref: NORMA.poda_equipo,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Equipo de poda revisado antes de iniciar');
    } else {
      falta(4, 'Se empezó sin revisar el equipo de poda', NORMA.poda_equipo);
    }
    u.equipo.motosierra.visible = true;
    jugador.refs.manoD.add(u.equipo.motosierra);
    mundo.pose(jugador, 'trabajar');
    ui.callarDialogo();
    sonidos.clic();
    await esperar(0.4);
  }
  async function $(L) {
    let N = (ve, Re) =>
      mundo.caminar(ve, Re.x, Re.z, {
        vel: 1.4,
        y: 0,
      });
    await Promise.all([N(jugador, L.jugador), N(asistente, L.asistente), N(monitora, L.monitora)]);
  }
  async function ne() {
    await B();
    await ui.decir(
      'Marta',
      'Elige la <b>dirección de caída</b> de la rama. Hoy el viento viene de la calle (14 km/h, dato del escenario): la rama puede desviarse.',
    );
    let L = null;
    while (!L) {
      let ve = await mundo.elegirEn3D(
        mezclar(
          Object.values(du).map(Ve => ({
            id: Ve.id,
            pos: Qt(
              Ve.id === 'oeste' ? -107.8 : Ve.id === 'suroeste' ? -104.6 : -98.6,
              0.05,
              Ve.id === 'oeste' ? -5 : Ve.id === 'suroeste' ? -1.6 : -6.6,
            ),
            texto: Ve.texto,
            radio: 0.3,
          })),
        ),
        {
          auto: ui.estado.auto ? 'oeste' : null,
        },
      );
      let Re = du[ve];
      let Te = HE(Re.dir);
      S(
        uu({
          dir: Re.dir,
        }),
      );
      if (!Te.ok) {
        ui.toast(Te.motivo, 'mal');
        sonidos.error();
        await esperar(1.4);
        A();
        continue;
      }
      L = Re.dir;
      u.dir = Re.dir;
    }
    S(
      uu({
        dir: u.dir,
      }),
    );
    u.zona = uu({
      dir: u.dir,
    });
    ui.toast('Zona roja: la línea de fuego de la rama. Nadie se para ahí.', 'info');
    let N = await ui.preguntar({
      kicker: 'Línea de fuego · GS-101 §5.6.10 o',
      titulo: '¿Dónde se para cada persona durante el corte?',
      opciones: [
        {
          t: 'Fuera de la zona roja: al lado del tronco, con la ruta de escape libre',
          ok: true,
        },
        {
          t: 'Debajo de la rama, para sostener la cuerda',
          ok: false,
        },
        {
          t: 'Dentro de la zona roja, para ver mejor la caída',
          ok: false,
        },
        {
          t: 'Detrás de la monitora, en la zona de caída',
          ok: false,
        },
      ],
      explicacion:
        'Nadie se para dentro de la línea de fuego ni bajo la rama. La zona se asegura con señalización y personal que regule el paso.',
      ref: NORMA.poda_trayectoria,
    });
    await $(
      N
        ? er
        : {
            jugador: hx.jugador,
            asistente: hx.asistente,
            monitora: er.monitora,
          },
    );
    if (N) {
      acierto(3, 'Equipo fuera de la línea de fuego, con la ruta de escape libre');
    }
    ui.callarDialogo();
  }
  async function be() {
    await B();
    if (
      await ui.preguntar({
        kicker: 'Cuerda de control · GS-101 §5.6.10 r',
        titulo: '¿Cómo se controla la dirección en que cae la rama?',
        opciones: [
          {
            t: 'Con una cuerda de trabajo atada a la rama, sujeta desde el suelo del lado contrario a la caída',
            ok: true,
          },
          {
            t: 'Sin cuerda: con el corte basta',
            ok: false,
          },
          {
            t: 'Con la cuerda atada al cable de la red eléctrica, para que la sostenga',
            ok: false,
          },
        ],
        explicacion:
          'La cuerda evita que la rama cambie de dirección al caer. Se sujeta desde el suelo, en el lado contrario a la caída.',
        ref: NORMA.poda_cuerdas,
      })
    ) {
      acierto(3, 'Cuerda de control atada a la rama y sujeta desde el suelo');
    } else {
      falta(6, 'La rama iba sin cuerda de control y podía cambiar de dirección al caer', NORMA.poda_cuerdas);
    }
    M.updateMatrixWorld(true);
    let N = y.localToWorld(Qt(cu, 0, 0));
    u.cuerda = mundo.tuboTemporal([N, M5], 16110592, 0.025);
    sonidos.cuerda();
    await esperar(0.6);
  }
  async function I() {
    await B();
    ui.instruccion(
      'Marca la <b>ruta de escape</b>: dos clics en el pasto, del lado contrario a la caída. Quien corta la identifica.',
    );
    let L = [];
    await new Promise(N => {
      let ve = Te => {
        let Ve = qE([...L, Te], u.zona);
        if (Ve) {
          ui.toast(Ve, 'info');
          return;
        }
        L.push({
          x: Te.x,
          z: Te.z,
        });
        if (L.length >= 2) {
          u.ruta = [mundo.tuboTemporal([Qt(L[0].x, 0.05, L[0].z), Qt(L[1].x, 0.05, L[1].z)], 16777215, 0.05)];
          Re();
          N();
        } else {
          ui.toast('Ruta: primer punto marcado. Marca el segundo, hacia donde se sale', 'info');
        }
      };
      let Re = mundo.clicsEnSuelo(ve);
      if (ui.estado.auto) {
        S5.forEach((Te, Ve) => setTimeout(() => ve(Qt(Te.x, 0, Te.z)), (500 + Ve * 450) / reloj.velocidad));
      }
    });
    ui.callarDialogo();
    acierto(3, 'Ruta de escape marcada por quien corta, fuera de la zona de caída');
    await esperar(0.4);
  }
  async function H(L) {
    let N = M.rotation.y;
    let ve = Qh(L) - N;
    ve = Math.atan2(Math.sin(ve), Math.cos(ve));
    await transicion(1.5, Re => {
      M.rotation.y = N + ve * CURVAS.suave(Math.min(1, Re * 1.4));
      y.rotation.z = -0.106 + CURVAS.suave(Re) * -0.9940000000000001;
    });
    sonidos.golpe();
  }
  async function w() {
    await B();
    if (
      await ui.preguntar({
        kicker: 'Antes del corte · GS-101 §5.6.10 q',
        titulo: '¿Qué se revisa antes de cada corte?',
        opciones: [
          {
            t: 'La distancia a lo energizado, la velocidad y dirección del viento y la vegetación que puede estorbar la caída',
            ok: true,
          },
          {
            t: 'Solo que la motosierra arranque al primer jalón',
            ok: false,
          },
          {
            t: 'Solo que el compañero tenga el casco puesto',
            ok: false,
          },
          {
            t: 'Nada: la experiencia dice cuándo se corta',
            ok: false,
          },
        ],
        explicacion:
          'Antes de cada corte se valora la distancia a lo energizado, el viento y la vegetación que puede interferir con la caída.',
        ref: NORMA.poda_viento,
      })
    ) {
      acierto(3, 'Antes del corte: distancia a la red, viento y vegetación');
    } else {
      falta(6, 'Se iba a cortar sin revisar la distancia, el viento y la vegetación', NORMA.poda_viento);
    }
    let N = await mundo.elegirEn3D(
      [
        {
          id: 'corte',
          pos: Qt(ts.x, ts.y, ts.z),
          texto: 'Punto de corte',
          radio: 0.32,
        },
      ],
      {
        auto: ui.estado.auto ? 'corte' : null,
      },
    );
    sonidos.motosierra();
    mundo.pose(jugador, 'trabajar');
    if (u.cuerda) {
      u.cuerda.quitar();
      u.cuerda = null;
    }
    await esperar(0.8);
    await H(u.dir);
    mundo.pose(jugador, 'idle');
    let ve = [
      ['Andrey', jugador],
      ['la asistente', asistente],
      ['la monitora', monitora],
    ].filter(([, Re]) => Jh(Re.raiz.position, u.zona));
    if (ve.length) {
      falta(
        10,
        `Alguien qued\xF3 en la l\xEDnea de fuego al cortar: ${ve.map(([Re]) => Re).join(', ')}`,
        NORMA.poda_trayectoria,
      );
    } else {
      acierto(4, 'Corte con cuerda de control y nadie en la línea de fuego');
    }
    ui.callarDialogo();
    u.rama = M;
    await esperar(0.4);
  }
  async function C(L) {
    let N = peaton;
    mundo.colocar(N, em.x, em.z, 0, 0);
    N.raiz.visible = true;
    await mundo.caminar(N, XE.x, XE.z, {
      vel: 1.5,
      tipo: 'celular',
      y: 0,
    });
    await t.evento('poda_peaton', L);
    await mundo.caminar(N, em.x, em.z, {
      vel: 1.8,
      y: 0,
    });
    N.raiz.visible = false;
    mundo.pose(N, 'idle');
  }
  async function q() {
    await B();
    let L = Qt(-104.6, 0.1, -4.9);
    await mundo.elegirEn3D(
      [
        {
          id: 'rama',
          pos: L,
          texto: 'Recoger la rama',
          radio: 0.4,
        },
      ],
      {
        auto: ui.estado.auto ? 'rama' : null,
      },
    );
    if (u.rama) {
      u.rama.visible = false;
    }
    if (u.ruta) {
      u.ruta.forEach(N => N.quitar());
      u.ruta = null;
    }
    A();
    mundo.quitarConos();
    sonidos.clic();
    acierto(2, 'Residuos recogidos: la rama no queda en la acera ni en la calle');
    ui.callarDialogo();
    await ui.decir(
      'Marta',
      'Esto pasó en un <b>caso real del ICE (2026)</b>. Una cuadrilla de electricidad hacía un descuaje con grúa. La rama que servía de anclaje iba cargada de agua en el follaje, y nadie valoró bien su peso. Cayó sobre un trabajador que estaba bajo la línea de fuego.',
    );
    await ui.decir(
      'Marta',
      '<b>¿Por qué no se hace así?</b> Porque nadie se para bajo la rama de anclaje ni bajo la línea de fuego, el peso de la rama se valora antes de cortar, y el corte se hace por tramos con cuerda de control. La grúa no llegó al punto de corte. Esta es una lección, no un procedimiento modelo.',
    );
    await ui.decir(
      'Marta',
      'Esta jornada no cierra el tema: <i>contenido en revisión por Salud Ocupacional</i>. GS-101 §5.6.10 u): los residuos se recogen para no dejar riesgo al personal ni a terceros.',
    );
  }
  function oe() {
    ge();
    u.mats = f();
    u.equipo = z();
    u.errarUsado = false;
    u.dir = null;
    u.zona = null;
    u.cuerda = null;
    u.rama = null;
    u.ruta = null;
    x();
  }
  function ge() {
    if (!u.grupo && !u.equipo) {
      return;
    }
    A();
    if (u.cuerda) {
      u.cuerda.quitar();
      u.cuerda = null;
    }
    if (u.ruta) {
      u.ruta.forEach(N => N.quitar());
      u.ruta = null;
    }
    let L = u.equipo;
    if (L) {
      for (let N of [L.careta, L.auditiva, L.motosierra]) {
        N.removeFromParent();
      }
    }
    if (u.grupo) {
      p.remove(u.grupo);
      pe(u.grupo);
    }
    if (L) {
      [L.careta, L.auditiva, L.motosierra].forEach(pe);
    }
    if (u.mats) {
      Object.values(u.mats).forEach(N => N.dispose?.());
    }
    peaton.raiz.visible = false;
    Object.assign(u, {
      grupo: null,
      equipo: null,
      mats: null,
      rama: null,
      avispero: null,
    });
    M = null;
    y = null;
    mundo.quitarConos();
  }
  function pe(L) {
    L.traverse(N => {
      N.geometry?.dispose();
      [].concat(N.material ?? []).forEach(ve => {
        ve.map?.dispose();
        ve.dispose?.();
      });
    });
  }
  function Me() {
    return [
      {
        pos: Qt(-101.5, 3.2, -1.6),
        texto: 'Avispero: nadie se pone debajo',
      },
      {
        pos: Qt(-101.2, 9.6, 0.6),
        texto: 'Rama sobre la línea energizada: no se corta',
      },
    ];
  }
  return {
    pasos: {
      epp: W,
      planificar: ue,
      lineas: D,
      senalizar: V,
      revisar: re,
      trayectoria: ne,
      cuerdas: be,
      escape: I,
      corte: w,
      evento: C,
      residuos: q,
    },
    centroArea: () => Qt(za.x, 0, za.z),
    peligros: Me,
    preparar: oe,
    limpiar: ge,
  };
}
export { crearNivelPoda };
