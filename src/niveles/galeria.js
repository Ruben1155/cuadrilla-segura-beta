import {
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Euler,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PointLight,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';
import { esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
const Fs = {
  x: 0,
  y: -3,
  z: -160,
};
const pc = {
  x0: -9,
  x1: 9,
  z0: -1.7,
  z1: 1.7,
  alto: 2.3,
  techo: 2.6,
  plaza: 3,
};
const To = {
  x: -6.8,
  z: 0,
  lado: 1,
};
const yi = {
  x0: 0.5,
  x1: 3.5,
  zPared: -1.7,
};
const mx = [1.2, 1.5, 1.8, 2.1];
const yr = {
  min: 20,
  max: 25,
};
const ZE = 0.2;
const Er = 1.6;
const fc = 2;
const gx = 1.55;
const tm = {
  pletinas: [-8.4, -4.8, 0.8, 4.4],
  rollo: {
    x0: 5.2,
    x1: 8.6,
  },
};
const wn = {
  acceso: {
    bien: {
      x: -5.2,
      y: pc.plaza,
      z: 0,
    },
    lejos: {
      x: -9,
      y: pc.plaza,
      z: 2.1,
    },
  },
  rollo: {
    bien: {
      x: 2.9,
      y: fc,
      z: 1.55,
    },
    piso: {
      x: 2.9,
      y: 0.6,
      z: 1.55,
    },
    mdf: {
      x: 2.3,
      y: 1.2,
      z: -1.55,
    },
  },
  pletina1: {
    bien: {
      x: -2.5,
      y: Er,
      z: 1.55,
    },
    extremo: {
      x: -6.6,
      y: Er,
      z: 1.55,
    },
    piso: {
      x: -2.5,
      y: 0.4,
      z: 1.55,
    },
  },
  pletina2: {
    bien: {
      x: -1,
      y: Er,
      z: 1.55,
    },
    lejos: {
      x: -4.2,
      y: Er,
      z: 1.55,
    },
  },
  placas: {
    bien: {
      x: 2.9,
      y: fc,
      z: 1.1,
    },
    suelo: {
      x: 2.9,
      y: 0.1,
      z: 1.1,
    },
  },
  detector: {
    lampara: {
      x: -4.6,
      y: 1,
      z: -1.2,
    },
  },
};
function evaluar(a) {
  if (a < yr.min) {
    return [false, `Muy corto: el m\xEDnimo es ${yr.min} m`];
  } else if (a > yr.max) {
    return [false, `Demasiado: el m\xE1ximo es ${yr.max} m`];
  } else {
    return [true, `\u2713 Rollo dentro del rango (${yr.min} a ${yr.max} m)`];
  }
}
const as = a => ({
  x: Fs.x + a.x,
  y: Fs.y + a.y,
  z: Fs.z + a.z,
});
const bx = (a, e, t) => new Vector3(a, e, t);
const ns = a => {
  let e = as(a);
  return bx(e.x, e.y, e.z);
};
const xx = wn.acceso;
const T5 = [
  {
    id: 'casco',
    nombre: 'Casco de seguridad con barbiquejo',
    icono: 'casco',
  },
  {
    id: 'lentes',
    nombre: 'Anteojos de seguridad claros',
    icono: 'lentes',
  },
  {
    id: 'respirador',
    nombre: 'Respirador con filtros (escasa ventilación)',
    icono: null,
  },
  {
    id: 'guantes',
    nombre: 'Guantes de trabajo',
    icono: 'guantes',
  },
  {
    id: 'ropa',
    nombre: 'Ropa de trabajo institucional',
    icono: 'uniforme',
  },
  {
    id: 'calzado',
    nombre: 'Calzado de seguridad (botas de hule si el piso lo exige)',
    icono: 'botas',
  },
];
const A5 = new Map([
  ['respirador', 'Los filtros están saturados: se cambian antes de usar el respirador.'],
  ['calzado', 'La suela está despegada en la punta.'],
]);
const QE = {
  charla: {
    pos: {
      x: -4.6,
      y: 1.7,
      z: -1.1,
    },
    mira: {
      x: 0.4,
      y: 1.2,
      z: 0.6,
    },
  },
  plaza: {
    pos: {
      x: -5.6,
      y: 5.8,
      z: -2.2,
    },
    mira: {
      x: -6.8,
      y: 2.6,
      z: 0.2,
    },
  },
  detector: {
    pos: {
      x: -2.6,
      y: 1.6,
      z: -0.9,
    },
    mira: {
      x: -4.6,
      y: 0.9,
      z: -1.2,
    },
  },
  ingreso: {
    pos: {
      x: -4.6,
      y: 2,
      z: -0.3,
    },
    mira: {
      x: -6.8,
      y: 0.9,
      z: 0,
    },
  },
  ruta: {
    pos: {
      x: -4,
      y: 1.5,
      z: -1,
    },
    mira: {
      x: 1,
      y: 1.5,
      z: 1.5,
    },
  },
  pletinas: {
    pos: {
      x: -4.4,
      y: 1.4,
      z: -1,
    },
    mira: {
      x: -2,
      y: 1.5,
      z: 1.55,
    },
  },
  rollo: {
    pos: {
      x: 0.6,
      y: 1.6,
      z: -0.9,
    },
    mira: {
      x: 3,
      y: 1.8,
      z: 1.55,
    },
  },
  sellado: {
    pos: {
      x: 0.9,
      y: 1.3,
      z: 0.4,
    },
    mira: {
      x: 2,
      y: 1.8,
      z: -1.5,
    },
  },
  placas: {
    pos: {
      x: 0.2,
      y: 1.6,
      z: -0.6,
    },
    mira: {
      x: 3,
      y: 1.9,
      z: 1.4,
    },
  },
  salida: {
    pos: {
      x: -4.6,
      y: 1.8,
      z: -0.4,
    },
    mira: {
      x: -6.8,
      y: 1.6,
      z: 0,
    },
  },
};
const ki = pc.plaza;
const KE = pc.plaza;
function crearNivelGaleria({ mundo, ui, J: t, falta, acierto, mezclar, preguntas }) {
  let { jugador, asistente, monitora } = mundo.personas;
  let d = mundo.escena;
  let p = mundo.camara;
  let u = mundo.controles;
  let f = {
    grupo: null,
    guardado: null,
    equipo: null,
    lid: null,
    espuma: null,
    ruta: null,
    placas: null,
    errarUsado: false,
  };
  function m() {
    let I = new Group();
    I.position.set(Fs.x, Fs.y, Fs.z);
    let H = {
      hormigon: new MeshStandardMaterial({
        color: 16777215,
        map: v('#A7A49C', 7, 500),
        roughness: 0.95,
      }),
      piso: new MeshStandardMaterial({
        color: 16777215,
        map: v('#6E6B65', 11, 600),
        roughness: 1,
      }),
      techo: new MeshStandardMaterial({
        color: 16777215,
        map: v('#8F8C85', 3, 400),
        roughness: 0.95,
      }),
      metal: new MeshStandardMaterial({
        color: 12172996,
        roughness: 0.4,
        metalness: 0.6,
      }),
      mdf: new MeshStandardMaterial({
        color: 3884112,
        roughness: 0.6,
        metalness: 0.3,
      }),
      panel: new MeshStandardMaterial({
        color: 5792368,
        roughness: 0.7,
      }),
      pvc: new MeshStandardMaterial({
        color: 14276300,
        roughness: 0.6,
      }),
      espuma: new MeshStandardMaterial({
        color: 15921382,
        roughness: 0.9,
      }),
      cobre: new MeshStandardMaterial({
        color: 12088115,
        roughness: 0.5,
        metalness: 0.4,
      }),
      fibra: new MeshStandardMaterial({
        color: 5593439,
        roughness: 0.6,
      }),
      placa: new MeshStandardMaterial({
        color: 16120058,
        roughness: 0.3,
      }),
      negro: new MeshStandardMaterial({
        color: 1777444,
        roughness: 0.5,
      }),
      lampara: new MeshBasicMaterial({
        color: 16773320,
      }),
      verde: new MeshBasicMaterial({
        color: 3073418,
      }),
      tapa: new MeshStandardMaterial({
        color: 3817286,
        roughness: 0.5,
        metalness: 0.5,
      }),
    };
    let w = [1988280, 16088095, 2005845, 8014370];
    let C = new TorusGeometry(0.26, 0.03, 6, 12);
    let q = Q => {
      Q.castShadow = false;
      Q.receiveShadow = false;
      I.add(Q);
      return Q;
    };
    let oe = (Q, He, Ze, U, b, Y, j) => {
      let K = new Mesh(new BoxGeometry(Q, He, Ze), U);
      K.position.set(b, Y, j);
      return q(K);
    };
    let ge = (Q, He, Ze, U, b, Y) => {
      let j = new Mesh(new CylinderGeometry(b, b, He - Q, 6), Y);
      j.rotation.z = Math.PI / 2;
      j.position.set((Q + He) / 2, Ze, U);
      return q(j);
    };
    let pe = (Q, He, Ze, U, b, Y) => {
      let j = new Mesh(new CylinderGeometry(b, b, Math.abs(U - Ze), 10), Y);
      j.rotation.x = Math.PI / 2;
      j.position.set(Q, He, (Ze + U) / 2);
      return q(j);
    };
    let Me = (Q, He, Ze, U, b, Y, j, K = true) => {
      let ae = K ? [To.x - 0.5, To.x + 0.5, -0.5, 0.5] : null;
      let fe = [];
      let he = (le, me, we, Ce) => {
        if (me - le > 0.000001 && Ce - we > 0.000001) {
          fe.push([le, me, we, Ce]);
        }
      };
      if (ae) {
        he(Q, ae[0], Ze, U);
        he(ae[1], He, Ze, U);
        he(ae[0], ae[1], Ze, ae[2]);
        he(ae[0], ae[1], ae[3], U);
      } else {
        he(Q, He, Ze, U);
      }
      fe.forEach(([le, me, we, Ce]) => oe(me - le, Y - b, Ce - we, j, (le + me) / 2, (b + Y) / 2, (we + Ce) / 2));
    };
    let { x0, x1, z0, z1, alto, techo, plaza } = pc;
    oe(x1 - x0 + 0.3, 0.2, z1 - z0 + 0.3, H.piso, 0, -0.1, 0);
    oe(x1 - x0 + 0.3, alto, 0.15, H.hormigon, 0, alto / 2, z0 - 0.075);
    oe(x1 - x0 + 0.3, alto, 0.15, H.hormigon, 0, alto / 2, z1 + 0.075);
    oe(0.15, alto, z1 - z0 + 0.3, H.hormigon, x0 - 0.075, alto / 2, 0);
    oe(0.15, alto, z1 - z0 + 0.3, H.hormigon, x1 + 0.075, alto / 2, 0);
    Me(x0 - 0.15, x1 + 0.15, z0 - 0.15, z1 + 0.15, alto, techo, H.techo);
    Me(-9.5, -4.1, -2.5, 2.5, techo, plaza, H.hormigon);
    for (let Q of [-4, 0, 4, 8]) {
      oe(1.2, 0.05, 0.4, H.lampara, Q, alto - 0.03, 0);
    }
    for (let Q of [-0.35, 0.35]) {
      oe(0.04, plaza, 0.04, H.metal, To.x, plaza / 2, Q);
    }
    for (let Q = 0; Q < 9; Q++) {
      oe(0.05, 0.03, 0.7, H.metal, To.x, 0.3 + Q * 0.3, 0);
    }
    w.forEach((Q, He) =>
      ge(
        x0,
        x1,
        1.12 + He * 0.07,
        gx,
        0.03,
        new MeshStandardMaterial({
          color: Q,
          roughness: 0.6,
        }),
      ),
    );
    ge(x0, x1, 0.85, gx - 0.03, 0.045, H.cobre);
    for (let Q of tm.pletinas) {
      oe(0.04, 0.2, 0.02, H.metal, Q, 1.22, 1.68);
    }
    ((Q, He, Ze, U, b) => {
      let Y = Math.max(8, Math.round((He - Q) / 0.085));
      let j = new InstancedMesh(C, b, Y);
      let K = new Quaternion().setFromEuler(new Euler(0, Math.PI / 2, 0));
      let ae = new Matrix4();
      for (let fe = 0; fe < Y; fe++) {
        ae.compose(bx(Q + ((fe + 0.5) * (He - Q)) / Y, Ze, U), K, bx(1, 1, 1));
        j.setMatrixAt(fe, ae);
      }
      j.instanceMatrix.needsUpdate = true;
      j.castShadow = false;
      return q(j);
    })(tm.rollo.x0, tm.rollo.x1, 1.95, 1.45, H.fibra);
    oe(yi.x1 - yi.x0, 1.9, 0.4, H.mdf, (yi.x0 + yi.x1) / 2, 0.95, yi.zPared + 0.2);
    oe(yi.x1 - yi.x0 - 0.2, 1.6, 0.02, H.panel, (yi.x0 + yi.x1) / 2, 0.95, yi.zPared + 0.42);
    for (let Q of mx) {
      pe(Q, 2.1, yi.zPared, yi.zPared + 0.3, 0.06, H.pvc);
    }
    oe(0.32, 0.9, 0.22, H.negro, wn.detector.lampara.x, 0.45, wn.detector.lampara.z);
    let De = new Mesh(new SphereGeometry(0.07, 10, 8), H.verde);
    De.position.set(wn.detector.lampara.x, wn.detector.lampara.y, wn.detector.lampara.z);
    q(De);
    f.lid = oe(1, 0.06, 1, H.tapa, To.x, plaza - 0.03, 0);
    I.add(new HemisphereLight(15265525, 3947062, 1.1));
    I.userData.M = H;
    return I;
  }
  function v(I, H, w) {
    let C = document.createElement('canvas');
    C.width = C.height = 128;
    let q = C.getContext('2d');
    q.fillStyle = I;
    q.fillRect(0, 0, 128, 128);
    let oe = H;
    let ge = () => {
      oe = (oe * 16807) % 2147483647;
      return oe / 2147483647;
    };
    for (let Me = 0; Me < w; Me++) {
      q.fillStyle = `rgba(${ge() < 0.5 ? '0,0,0' : '255,255,255'},${(ge() * 0.08).toFixed(3)})`;
      q.fillRect(ge() * 128, ge() * 128, 2 + ge() * 3, 1 + ge() * 2);
    }
    let pe = new CanvasTexture(C);
    pe.colorSpace = SRGBColorSpace;
    pe.wrapS = pe.wrapT = RepeatWrapping;
    pe.repeat.set(3, 2);
    return pe;
  }
  function g() {
    let I = f.grupo.userData.M;
    let H = new Mesh(new BoxGeometry(0.13, 0.07, 0.06), I.negro);
    H.position.set(0, -0.14, 0.14);
    H.visible = false;
    let w = new PointLight(16773584, 3.2, 7, 1.4);
    w.position.set(0, 0.05, 0.3);
    w.visible = false;
    jugador.refs.cabeza.add(H, w);
    return {
      respirador: H,
      linterna: w,
    };
  }
  let h = (I, H, w = null) => {
    let C = as(H);
    mundo.colocar(I, C.x, C.z, 0, C.y);
    if (w) {
      let q = as(w);
      mundo.mirarA(I, q.x, q.z);
    }
  };
  function _() {
    h(
      jugador,
      {
        x: -7.6,
        y: ki,
        z: -1.6,
      },
      {
        x: -6.8,
        y: ki,
        z: 0,
      },
    );
    h(
      asistente,
      {
        x: -5.3,
        y: ki,
        z: 0.2,
      },
      {
        x: -6.8,
        y: ki,
        z: 0,
      },
    );
    h(
      monitora,
      {
        x: -8.8,
        y: ki,
        z: 1.4,
      },
      {
        x: -6.8,
        y: ki,
        z: 0,
      },
    );
    [jugador, asistente, monitora].forEach(I => mundo.pose(I, 'idle'));
  }
  let M = I => {
    let H = as(I);
    return [H.x, H.y, H.z];
  };
  let y = (I, H = 1.2) => {
    T();
    return mundo.irCamara(M(QE[I].pos), M(QE[I].mira), H);
  };
  function T() {
    if (!f.guardado) {
      f.guardado = {
        niebla: {
          near: d.fog.near,
          far: d.fog.far,
          color: d.fog.color.clone(),
        },
        fondo: d.background,
        entorno: d.environmentIntensity,
        luces: d.children.filter(I => I.isLight).map(I => [I, I.visible]),
        camFar: p.far,
        maxDistancia: u.maxDistance,
      };
      f.guardado.luces.forEach(([I]) => {
        I.visible = false;
      });
      d.fog.near = 2;
      d.fog.far = 30;
      d.fog.color.set(724240);
      d.background = new Color(461068);
      d.environmentIntensity = 0.25;
      p.far = 40;
      p.updateProjectionMatrix();
      u.maxDistance = 4.5;
    }
  }
  async function E(I, { puntos = 4, ref }) {
    while (true) {
      let C = await mundo.elegirEn3D(
        mezclar(
          I.map(oe => ({
            ...oe,
            pos: ns(oe.lugar),
            radio: 0.2,
          })),
        ),
        {
          auto: ui.estado.auto ? 'gal_ok' : null,
        },
      );
      if (C === 'gal_ok') {
        return;
      }
      let q = I.find(oe => oe.id === C);
      falta(puntos, q?.motivo || 'Ese lugar no corresponde', q?.ref ?? ref);
    }
  }
  function z(I) {
    let H = as({
      x: I,
      y: Er,
      z: 1.66,
    });
    let w = new Mesh(new BoxGeometry(0.04, ZE, 0.02), f.grupo.userData.M.metal);
    w.position.set(H.x, H.y, H.z);
    w.castShadow = false;
    f.grupo.parent.add(w);
    f.pletinas.push(w);
  }
  async function x(I) {
    _();
    await y('charla');
    await ui.decir('Marta', `\xA1Buenos d\xEDas, cuadrilla! ${I.intro}`);
    await ui.decir('Marta', I.textoCharla);
    await preguntas(I);
  }
  async function S() {
    _();
    await y('plaza');
    await ui.decir(
      'Marta',
      'Antes de bajar, <b>revisa cada pieza</b>. Si una tiene defecto, no se usa: se reporta y se sustituye.',
    );
    await ui.panelEPP(
      T5,
      A5,
      {
        falta: (I, H) => falta(I, H, /filtro/i.test(H) ? NORMA.gal_respirador : NORMA.gal_epp),
        acierto,
        equipar: (I, H) => A(I, H),
      },
      {
        titulo: 'Inspecciona y colócate el EPP de la galería',
      },
    );
  }
  function A(I, H) {
    if (I === 'respirador') {
      f.equipo.respirador.visible = H;
    } else if (['casco', 'lentes', 'guantes'].includes(I)) {
      jugador.equipar(I, H);
    }
  }
  async function k() {
    await y('plaza');
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Antes de tocar los cables · MNO §4.1.6–4.1.7',
          titulo: '¿Qué se hace antes de intervenir la galería?',
          texto: 'Marca todo lo que corresponde antes de tocar los cables existentes.',
          items: mezclar([
            {
              t: 'Avisar al Centro de Operaciones de Redes y Servicios de la zona',
              mal: true,
            },
            {
              t: 'Gestionar la autorización en SASET antes de intervenir fibras en operación',
              mal: true,
            },
            {
              t: 'Avisar solo a quien está en la tapa',
              mal: false,
            },
            {
              t: 'Nada: se entra y se informa al terminar',
              mal: false,
            },
          ]),
          explicacion:
            'Los cambios en la infraestructura existente se informan al Centro de Operaciones. Y cada vez que hay que intervenir fibras en operación, la autorización se gestiona en SASET.',
          ref: NORMA.gal_autorizacion,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Aviso al Centro de Operaciones y autorización en SASET antes de tocar los cables');
    } else {
      falta(
        6,
        'Se iba a tocar la galería sin avisar al Centro de Operaciones o sin gestionar SASET',
        NORMA.gal_autorizacion,
      );
    }
  }
  async function P() {
    await y('plaza');
    if (
      await ui.preguntar({
        kicker: 'Acceso señalizado · MNO §6.2.1.1 a)',
        titulo: '¿Cómo se delimita la tapa de acceso?',
        opciones: [
          {
            t: 'Con conos y cinta de seguridad en todo el perímetro, para que nadie se acerque a la tapa abierta',
            ok: true,
          },
          {
            t: 'Sin señalización: es una tapa pequeña en la acera',
            ok: false,
          },
          {
            t: 'Solo una cinta, sin nadie que atienda a los peatones',
            ok: false,
          },
          {
            t: 'La tapa queda abierta sin vigilancia mientras se trabaja',
            ok: false,
          },
        ],
        explicacion:
          'El perímetro del área de trabajo se asegura con señalización de seguridad vial y peatonal antes de intervenir.',
        ref: NORMA.gal_senal,
      })
    ) {
      acierto(3, 'Acceso señalizado con conos y cinta');
    } else {
      falta(6, 'Acceso sin señalizar o tapa abierta sin vigilancia', NORMA.gal_senal);
    }
    await E(
      [
        {
          id: 'gal_ok',
          lugar: xx.bien,
          texto: 'Aquí',
        },
        {
          id: 'lejos',
          lugar: xx.lejos,
          texto: 'Aquí',
          motivo: 'Desde lejos no se ve la tapa ni a quien baja: el compañero se pone junto a la tapa.',
          ref: NORMA.gal_vigia,
        },
      ],
      {
        puntos: 4,
        ref: NORMA.gal_vigia,
      },
    );
    h(asistente, xx.bien, {
      x: -6.8,
      y: ki,
      z: 0,
    });
    acierto(3, 'Compañero afuera, junto a la tapa, atento a quien baja');
  }
  async function B() {
    await y('detector');
    if (ui.estado.auto && ui.estado.errar && !f.errarUsado) {
      f.errarUsado = true;
      setTimeout(() => document.querySelectorAll('.velo .modal .opcion')[1]?.click(), 700 / reloj.velocidad);
    }
    if (
      await ui.preguntar({
        kicker: 'Detector de gases · espacio confinado',
        titulo: 'El detector de la galería marca verde. ¿Qué se hace antes de bajar?',
        opciones: [
          {
            t: 'Se baja con el detector a la vista: si suena, no se avanza, se sale y se avisa a la jefatura',
            ok: true,
          },
          {
            t: 'Se entra igual: el detector a veces suena de más',
            ok: false,
          },
          {
            t: 'Se baja rápido: el detector no se mira en la galería',
            ok: false,
          },
          {
            t: 'No se usa el detector: la galería es un lugar conocido',
            ok: false,
          },
        ],
        explicacion:
          'Una galería es un espacio confinado: con aberturas limitadas y poca ventilación pueden acumularse contaminantes o faltar oxígeno. La fuente no describe el procedimiento de atmósfera: si el detector suena, lo correcto es no entrar y avisar (ventilar, duda abierta).',
        ref: NORMA.gal_atmosfera,
        mezclarOpciones: false,
      })
    ) {
      acierto(3, 'Detector revisado: si suena, no se entra');
    } else {
      falta(8, 'Se iba a entrar a un espacio confinado con el detector en alarma o sin revisarlo', NORMA.gal_atmosfera);
    }
  }
  async function F() {
    await B();
    if (
      !(await ui.preguntar({
        kicker: 'Ingreso a la galería · MNO §6.2.1.1 c',
        titulo: '¿Cómo se baja a la galería?',
        opciones: [
          {
            t: 'Por la escalera metálica, de frente y con tres puntos de apoyo',
            ok: true,
          },
          {
            t: 'Saltando: son solo 3 m',
            ok: false,
          },
          {
            t: 'Apoyándose en los cables existentes',
            ok: false,
          },
          {
            t: 'Con la escalera de 28 pies del camión',
            ok: false,
          },
        ],
        explicacion:
          'El ingreso se hace por escalera metálica cuando la profundidad lo amerita. Nunca se apoya uno en los cables existentes.',
        ref: NORMA.gal_ingreso,
      }))
    ) {
      falta(5, 'Ingreso inseguro a la galería', NORMA.gal_ingreso);
    }
    await transicion(1.2, H => {
      f.lid.position.x = To.x - H * 1.4;
    });
    f.equipo.linterna.visible = true;
    sonidos.metal();
    h(
      jugador,
      {
        x: To.x,
        y: ki,
        z: To.z,
      },
      {
        x: To.x + 1,
        y: ki,
        z: 0,
      },
    );
    mundo.pose(jugador, 'escalar', 0);
    await y('ingreso', 1);
    await ui.escalada({
      total: 6,
      inicio: 5,
      bajar: true,
      titulo: 'Baja a la galería',
      alMover: H => {
        jugador.raiz.position.y = ki - ((5 - H) / 6) * KE;
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    h(
      jugador,
      {
        x: -6.2,
        y: 0,
        z: 0.2,
      },
      {
        x: 2,
        y: 0,
        z: 0,
      },
    );
    mundo.pose(jugador, 'trabajar');
    acierto(2, 'Bajada ordenada por la escalera, con la compañera o el compañero arriba');
  }
  async function Z() {
    await y('ruta');
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Ruta del cable · MNO §6.2.1.1 a), §6.2.2, §6.2.7.2',
          titulo: 'Antes de pasar el cable nuevo, ¿qué se revisa en la galería?',
          texto: 'Marca lo que corresponde. Hay cables de cobre en servicio: no se pueden dañar.',
          items: mezclar([
            {
              t: 'No dañar los cables existentes al pasar el cable nuevo',
              mal: true,
            },
            {
              t: 'Respetar el radio mínimo de curvatura del cable',
              mal: true,
            },
            {
              t: 'Si hay cobre en servicio, reubicar las fijaciones existentes en lugar de quitarlas',
              mal: true,
            },
            {
              t: 'Quitar las fijaciones de los cobres en servicio para ganar espacio',
              mal: false,
            },
          ]),
          explicacion:
            'Los cables existentes no se dañan al limpiar ni al pasar el cable nuevo. Si hay cobre en servicio, las fijaciones se reubican: no se quitan. El radio mínimo de curvatura no se excede nunca.',
          ref: NORMA.gal_cables,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Ruta revisada: cables existentes a salvo y radio de curvatura');
    } else {
      falta(
        6,
        'Ruta del cable sin revisar los cables existentes o las fijaciones de cobre en servicio',
        NORMA.gal_cables,
      );
    }
    f.ruta = mundo.tuboTemporal(
      [
        ns({
          x: -8.6,
          y: Er,
          z: 1.45,
        }),
        ns({
          x: 4.3,
          y: Er,
          z: 1.45,
        }),
      ],
      16088095,
      0.03,
    );
  }
  async function J(I) {
    await y('pletinas');
    await E(
      [
        {
          id: 'gal_ok',
          lugar: wn.pletina1.bien,
          texto: 'Aquí',
        },
        {
          id: 'extremo',
          lugar: wn.pletina1.extremo,
          texto: 'Aquí',
          motivo: 'La primera pletina va al centro del tramo: desde el extremo el cable queda suelto.',
          ref: NORMA.gal_pletinas,
        },
        {
          id: 'piso',
          lugar: wn.pletina1.piso,
          texto: 'Aquí',
          motivo: 'Las pletinas van en la pared, a la altura del cable, no en el piso.',
          ref: NORMA.gal_pletinas,
        },
      ],
      {
        puntos: 4,
        ref: NORMA.gal_pletinas,
      },
    );
    z(wn.pletina1.bien.x);
    await E(
      [
        {
          id: 'gal_ok',
          lugar: wn.pletina2.bien,
          texto: 'Aquí',
        },
        {
          id: 'lejos',
          lugar: wn.pletina2.lejos,
          texto: 'Aquí',
          motivo: 'La siguiente pletina va junto a la del centro, hacia afuera, no lejos.',
          ref: NORMA.gal_pletinas,
        },
      ],
      {
        puntos: 3,
        ref: NORMA.gal_pletinas,
      },
    );
    z(wn.pletina2.bien.x);
    acierto(3, 'Pletinas de 20 cm: primero el centro del tramo, luego hacia afuera');
    await t.evento('galeria_vigia', I);
  }
  async function W() {
    await y('rollo');
    await E(
      [
        {
          id: 'gal_ok',
          lugar: wn.rollo.bien,
          texto: 'Aquí',
        },
        {
          id: 'piso',
          lugar: wn.rollo.piso,
          texto: 'Aquí',
          motivo: 'La reserva va a la mayor altura posible, no en el piso.',
          ref: NORMA.gal_reserva,
        },
        {
          id: 'mdf',
          lugar: wn.rollo.mdf,
          texto: 'Aquí',
          motivo:
            'En la pared del MDF hay que dejar 50 cm libres desde la salida de los ductos: aquí no queda ese espacio.',
          ref: NORMA.gal_50cm,
        },
      ],
      {
        puntos: 6,
        ref: NORMA.gal_reserva,
      },
    );
    acierto(3, 'Pared opuesta al MDF, a la mayor altura y junto al rollo existente');
    while (true) {
      let I = await ui.deslizador({
        kicker: 'Longitud del rollo · MNO §6.2.7 b)',
        titulo: 'Longitud del rollo de reserva',
        texto: 'En la galería el rollo mide entre 20 y 25 m, según las condiciones del sitio.',
        min: 10,
        max: 35,
        paso: 1,
        valor: 12,
        formato: H => `${H} m`,
        evaluar,
        boton: 'Dejar el rollo',
        autoValor: 22,
      });
      if (I >= yr.min && I <= yr.max) {
        acierto(3, `Rollo de reserva de ${I} m en la galer\xEDa`);
        break;
      }
      t.stats.manualMal++;
      falta(4, `Reserva de ${I} m: en la galer\xEDa va de 20 a 25 m`, NORMA.gal_reserva);
    }
    f.rollo = mundo.tuboTemporal(
      [
        ns({
          x: 1.7,
          y: fc,
          z: 1.55,
        }),
        ns({
          x: 4.1,
          y: fc,
          z: 1.55,
        }),
      ],
      1777444,
      0.14,
    );
  }
  async function ue() {
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Placas de identificación · MNO §6.4.2.3 a) y e)',
          titulo: '¿Qué información lleva la placa del cable?',
          texto: 'Marca lo que debe llevar cada placa acrílica.',
          items: mezclar([
            {
              t: 'Origen y destino: primero la central de origen, luego la de destino',
              mal: true,
            },
            {
              t: 'Fabricante, número de fibras y tipo (dispersión normal o no cero)',
              mal: true,
            },
            {
              t: 'En el rollo de reserva, dos placas',
              mal: true,
            },
            {
              t: 'Solo el color del cable',
              mal: false,
            },
            {
              t: 'Solo la fecha de la instalación',
              mal: false,
            },
          ]),
          explicacion:
            'La placa indica el enlace (origen y destino), el fabricante, el número de fibras y el tipo. En los rollos de reserva se colocan dos placas.',
          ref: NORMA.gal_placas,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(2, 'Placas con origen, destino y datos del cable');
    } else {
      falta(4, 'Placas de identificación incompletas', NORMA.gal_placas);
    }
    await E(
      [
        {
          id: 'gal_ok',
          lugar: wn.placas.bien,
          texto: 'Aquí',
        },
        {
          id: 'suelo',
          lugar: wn.placas.suelo,
          texto: 'Aquí',
          motivo: 'Las placas van en el cable, en el rollo, no en el suelo.',
          ref: NORMA.gal_placas,
        },
      ],
      {
        puntos: 3,
        ref: NORMA.gal_placas,
      },
    );
    f.placas = [1.9, 4].map(H => {
      let w = as({
        x: H,
        y: fc,
        z: 1.1,
      });
      let C = new Mesh(new BoxGeometry(0.22, 0.13, 0.012), f.grupo.userData.M.placa);
      C.position.set(w.x, w.y, w.z);
      f.grupo.parent.add(C);
      return C;
    });
  }
  async function D() {
    await y('sellado');
    if (
      await ui.preguntar({
        kicker: 'Sellado de ductos · Anexo 1',
        titulo: 'Los ductos que salen del MDF, ¿cómo se sellan en la galería?',
        opciones: [
          {
            t: 'Con espuma expandible reentrable, que se adhiera a la cubierta del cable y no la dañe; los subductos, con tapones de hule',
            ok: true,
          },
          {
            t: 'Con cinta adhesiva común, para que se pueda quitar fácil',
            ok: false,
          },
          {
            t: 'Solo los ductos que quedan vacíos; los que tienen cable se dejan abiertos',
            ok: false,
          },
          {
            t: 'No se sellan: la galería necesita el aire de los ductos',
            ok: false,
          },
        ],
        explicacion:
          'Se deben sellar los ductos en la galería de cables. El material es espuma expandible reentrable, y los subductos se sellan con tapones de hule.',
        ref: NORMA.gal_sellado,
      })
    ) {
      acierto(3, 'Ductos sellados con espuma reentrable y tapones de hule');
    } else {
      falta(5, 'Ductos de la galería sin sellar con el material indicado', NORMA.gal_sellado);
    }
    f.espuma = new Group();
    for (let H of mx) {
      let w = as({
        x: H,
        y: 2.1,
        z: yi.zPared + 0.3,
      });
      let C = new Mesh(new TorusGeometry(0.09, 0.035, 6, 12), f.grupo.userData.M.espuma);
      C.position.set(w.x, w.y, w.z);
      C.castShadow = false;
      f.espuma.add(C);
    }
    f.grupo.parent.add(f.espuma);
  }
  async function V(I) {
    mundo.pose(jugador, 'escalar', 0);
    t.seguir = false;
    await y('salida');
    await ui.escalada({
      total: 6,
      inicio: -1,
      zona: [5, 5],
      titulo: 'Sube a la superficie',
      textoFijar: 'Salir',
      alMover: w => {
        jugador.raiz.position.y = ki - ((5 - Math.max(-1, w)) / 6) * KE;
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    h(
      jugador,
      {
        x: -7.6,
        y: ki,
        z: -1.6,
      },
      {
        x: -6.8,
        y: ki,
        z: 0,
      },
    );
    mundo.pose(jugador, 'sostener');
    mundo.pose(asistente, 'sostener');
    await transicion(1, w => {
      f.lid.position.x = To.x - (1 - w) * 1.4;
    });
    mundo.pose(jugador, 'idle');
    mundo.pose(asistente, 'idle');
    f.equipo.linterna.visible = false;
    if (
      !(await ui.preguntar({
        kicker: 'Cierre de la galería · MNO §6.2.5',
        titulo: 'Terminado el trabajo, ¿qué se hace con la tapa?',
        opciones: [
          {
            t: 'Se coloca asegurada, con sus dispositivos de seguridad; si faltan o están dañados, se reporta',
            ok: true,
          },
          {
            t: 'Se deja apoyada: otra cuadrilla la asegura',
            ok: false,
          },
          {
            t: 'Se deja abierta para que se siga ventilando',
            ok: false,
          },
          {
            t: 'Se tapa con los conos',
            ok: false,
          },
        ],
        explicacion:
          'Las tapas se colocan debidamente aseguradas con sus dispositivos de seguridad. Los casos sin dispositivos o con dispositivos dañados se reportan.',
        ref: NORMA.m_tapas,
      }))
    ) {
      falta(5, 'La tapa de la galería debe quedar asegurada con sus dispositivos', NORMA.m_tapas);
    }
    acierto(2, 'Tapa asegurada');
    await y('plaza', 1);
    await ui.decir(
      'Marta',
      '¡Excelente trabajo! Retiramos la señalización <b>solo después</b> de asegurar la tapa. Sitio limpio y ordenado.',
    );
    acierto(2, 'Sitio ordenado y señalización retirada');
    ui.callarDialogo();
    await esperar(0.6);
  }
  function re() {
    $();
    f.grupo = m();
    d.add(f.grupo);
    f.equipo = g();
    f.pletinas = [];
    f.errarUsado = false;
    f.ruta = null;
    f.rollo = null;
    f.placas = null;
    f.espuma = null;
    _();
  }
  function $() {
    if (!!f.grupo || !!f.guardado) {
      if (f.guardado) {
        let I = f.guardado;
        d.fog.near = I.niebla.near;
        d.fog.far = I.niebla.far;
        d.fog.color.copy(I.niebla.color);
        d.background = I.fondo;
        d.environmentIntensity = I.entorno;
        I.luces.forEach(([H, w]) => {
          H.visible = w;
        });
        p.far = I.camFar;
        p.updateProjectionMatrix();
        u.maxDistance = I.maxDistancia;
      }
      if (f.equipo) {
        f.equipo.respirador.removeFromParent();
        f.equipo.linterna.removeFromParent();
      }
      if (f.ruta) {
        f.ruta.quitar();
        f.ruta = null;
      }
      if (f.rollo) {
        f.rollo.quitar();
        f.rollo = null;
      }
      if (f.espuma) {
        f.espuma.removeFromParent();
        ne(f.espuma);
        f.espuma = null;
      }
      (f.pletinas ?? []).forEach(I => {
        I.removeFromParent();
        ne(I);
      });
      (f.placas ?? []).forEach(I => {
        I.removeFromParent();
        ne(I);
      });
      if (f.grupo) {
        f.grupo.removeFromParent();
        ne(f.grupo);
      }
      Object.assign(f, {
        grupo: null,
        guardado: null,
        equipo: null,
        lid: null,
        pletinas: [],
        placas: null,
        espuma: null,
        ruta: null,
        rollo: null,
      });
    }
  }
  function ne(I) {
    I.traverse(H => {
      H.geometry?.dispose();
      [].concat(H.material ?? []).forEach(w => {
        w.map?.dispose();
        w.dispose?.();
      });
    });
  }
  function be() {
    return [
      {
        pos: ns(wn.detector.lampara),
        texto: 'Espacio confinado: el detector manda, no entres si suena',
      },
      {
        pos: ns({
          x: 1,
          y: Er,
          z: 1.55,
        }),
        texto: 'Cobre en servicio: no dañar los cables existentes',
      },
    ];
  }
  return {
    pasos: {
      charla: x,
      epp: S,
      autorizar: k,
      acceso: P,
      ingreso: F,
      ruta: Z,
      pletinas: J,
      rollo: W,
      placas: ue,
      sellado: D,
      salida: V,
    },
    centroArea: () =>
      ns({
        x: 0,
        y: 0,
        z: 0,
      }),
    peligros: be,
    preparar: re,
    limpiar: $,
  };
}
export { crearNivelGaleria };
