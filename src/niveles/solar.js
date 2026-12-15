import {
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Euler,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  PlaneGeometry,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
} from 'three';
import { reloj, temporizador, transicion } from '../motor/reloj.js';
import { fijarLluvia } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import {
  ACCESO,
  ALTURA_EJE,
  ALTURA_RIEL,
  ARBOLES,
  ARBUSTOS,
  CABLE,
  CAMINOS_Z,
  CAMINO_ANCHO,
  CASETA,
  CERCA,
  CERROS,
  CINTAS,
  CONOS,
  DANADO,
  DISPOSICION_SOLAR,
  FILAS_Z,
  HALLAZGOS,
  INCLINACION,
  INVERSORES,
  LARGO_PLANTA,
  LIMPIEZA,
  N_MODULOS,
  ORIGEN,
  PUERTA,
  SUBIR,
  xModulo,
} from './solar-disposicion.js';
const Ws = (a, e, t) => new Vector3(a, e, t);
const Tc = (a, e, t) => Ws(ORIGEN.x + a, e, ORIGEN.z + t);
const Mc = ([a, e, t]) => [ORIGEN.x + a, e, ORIGEN.z + t];
const N_ = new Color(0.55, 0.5, 0.44);
const Q5 = new Color(1, 1, 1);
const K5 = new Color(5660779);
const D_ = {
  general: [
    [-34, 14, 36],
    [0, 1.5, 2],
  ],
  porton: [
    [-6, 3.6, 37],
    [0, 1.4, 22],
  ],
  epp: [
    [-5, 2.3, 24.8],
    [-0.4, 1.2, 21.6],
  ],
  entrada: [
    [-9, 3.4, 26],
    [-1, 0.9, 19],
  ],
  fila: [
    [-10, 11, 24],
    [-10, 0.8, 1.5],
  ],
  sombra: [
    [-23, 2.4, 14],
    [-27, 1.4, 6],
  ],
  tormenta: [
    [-30, 10, 34],
    [0, 2, 2],
  ],
  inversor: [
    [-19.8, 2.3, 5.2],
    [-16.5, 1.2, 0],
  ],
};
const k_ = a => [
  [-13, 3, a + 3.2],
  [-2.5, 1, a - 1.2],
];
const e4 = [
  {
    id: 'casco',
    nombre: 'Casco de seguridad con barbiquejo',
    icono: 'casco',
  },
  {
    id: 'lentes',
    nombre: 'Anteojos de seguridad',
    icono: 'lentes',
  },
  {
    id: 'guantes',
    nombre: 'Guantes de trabajo',
    icono: 'guantes',
  },
  {
    id: 'botas',
    nombre: 'Calzado de seguridad institucional',
    icono: 'botas',
  },
];
const t4 = new Map([
  ['lentes', 'Micas rayadas que impiden ver con claridad.'],
  ['guantes', 'Un corte en la palma: el guante ya no protege la mano.'],
]);
function Xs(a, e, t) {
  let n = document.createElement('canvas');
  n.width = a;
  n.height = e;
  t(n.getContext('2d'), a, e);
  let i = new CanvasTexture(n);
  i.colorSpace = SRGBColorSpace;
  i.anisotropy = 4;
  return i;
}
function O_(a) {
  let e = a;
  return () => (e = (e * 16807) % 2147483647) / 2147483647;
}
const j_ = (a, e) => {
  a.wrapS = a.wrapT = RepeatWrapping;
  a.repeat.set(e, e);
  return a;
};
const a4 = () =>
  j_(
    Xs(256, 256, (a, e, t) => {
      a.fillStyle = '#9a9f5e';
      a.fillRect(0, 0, e, t);
      let n = O_(7);
      for (let i = 0; i < 1800; i++) {
        let o = n();
        a.fillStyle = o < 0.35 ? 'rgba(98,112,52,.35)' : o < 0.7 ? 'rgba(196,184,118,.3)' : 'rgba(132,120,78,.25)';
        a.fillRect(n() * e, n() * t, 2 + n() * 4, 1 + n() * 3);
      }
    }),
    40,
  );
const n4 = () =>
  j_(
    Xs(256, 256, (a, e, t) => {
      a.fillStyle = '#9d907b';
      a.fillRect(0, 0, e, t);
      let n = O_(11);
      for (let i = 0; i < 2600; i++) {
        let o = n();
        a.fillStyle = o < 0.4 ? '#7d7262' : o < 0.8 ? '#c2b59c' : '#8a7f6c';
        a.beginPath();
        a.arc(n() * e, n() * t, 0.8 + n() * 1.8, 0, 7);
        a.fill();
      }
    }),
    1,
  );
const i4 = () =>
  Xs(2, 256, (a, e, t) => {
    let n = a.createLinearGradient(0, 0, 0, t);
    n.addColorStop(0, '#2E353D');
    n.addColorStop(1, '#6B747E');
    a.fillStyle = n;
    a.fillRect(0, 0, e, t);
  });
const F_ = (a = false) =>
  Xs(256, 512, (e, t, n) => {
    e.fillStyle = '#c4cbd4';
    e.fillRect(0, 0, t, n);
    let i = 9;
    let o = (t - i * 2) / 6;
    let r = (n - i * 2) / 12;
    for (let s = 0; s < 6; s++) {
      for (let l = 0; l < 12; l++) {
        let c = i + s * o;
        let d = i + l * r;
        let p = e.createLinearGradient(c, d, c + o, d + r);
        p.addColorStop(0, '#22457a');
        p.addColorStop(1, '#0c2145');
        e.fillStyle = p;
        e.fillRect(c + 1, d + 1, o - 2, r - 2);
      }
    }
    e.strokeStyle = 'rgba(200,215,230,.5)';
    e.lineWidth = 1;
    for (let s = 0; s <= 6; s++) {
      e.beginPath();
      e.moveTo(i + s * o, i);
      e.lineTo(i + s * o, n - i);
      e.stroke();
    }
    if (a) {
      e.strokeStyle = 'rgba(245,250,255,.92)';
      e.lineWidth = 2.2;
      e.beginPath();
      e.moveTo(t * 0.45, n * 0.5);
      e.lineTo(t * 0.3, n * 0.3);
      e.lineTo(t * 0.52, n * 0.14);
      e.moveTo(t * 0.45, n * 0.5);
      e.lineTo(t * 0.7, n * 0.62);
      e.lineTo(t * 0.62, n * 0.9);
      e.stroke();
    }
  });
const o4 = () => {
  let a = Xs(64, 64, e => {
    e.strokeStyle = '#ffffff';
    e.lineWidth = 3;
    e.beginPath();
    e.moveTo(0, 0);
    e.lineTo(64, 64);
    e.moveTo(64, 0);
    e.lineTo(0, 64);
    e.stroke();
  });
  a.wrapS = a.wrapT = RepeatWrapping;
  a.colorSpace = NoColorSpace;
  return a;
};
const r4 = (a, e) =>
  Xs(512, 192, (t, n, i) => {
    t.fillStyle = '#f4f1e8';
    t.fillRect(0, 0, n, i);
    t.strokeStyle = '#1d3557';
    t.lineWidth = 10;
    t.strokeRect(8, 8, n - 16, i - 16);
    t.fillStyle = '#1d3557';
    t.textAlign = 'center';
    t.textBaseline = 'middle';
    t.font = '800 58px system-ui, Arial, sans-serif';
    t.fillText(a, n / 2, i * 0.4);
    t.font = '600 36px system-ui, Arial, sans-serif';
    t.fillText(e, n / 2, i * 0.74);
  });
const s4 = () =>
  Xs(256, 256, (a, e, t) => {
    a.fillStyle = '#e9ecef';
    a.fillRect(0, 0, e, t);
    a.fillStyle = '#f5c400';
    a.fillRect(0, 0, e, 74);
    a.fillStyle = '#1a1a1a';
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    a.font = '900 44px system-ui, Arial, sans-serif';
    a.fillText('PELIGRO', e / 2, 38);
    a.font = '700 26px system-ui, Arial, sans-serif';
    a.fillText('EQUIPO ENERGIZADO', e / 2, 118);
    a.font = '600 20px system-ui, Arial, sans-serif';
    a.fillText('Solo personal calificado', e / 2, 160);
    a.fillStyle = '#9aa3ad';
    for (let n = 190; n < 240; n += 8) {
      a.fillRect(40, n, e - 80, 3);
    }
  });
function l4(a) {
  let { MODULO, N_MODULOS, FILAS_Z } = DISPOSICION_SOLAR;
  let i = He => new MeshStandardMaterial(He);
  let o = new Mesh(
    new PlaneGeometry(420, 420),
    i({
      map: a4(),
      roughness: 1,
    }),
  );
  o.rotation.x = -Math.PI / 2;
  o.receiveShadow = true;
  a.add(o);
  let r = i({
    map: n4(),
    roughness: 1,
  });
  let s = [
    ...CAMINOS_Z.map(He => [0, He, LARGO_PLANTA * 2, CAMINO_ANCHO]),
    [0, 15, LARGO_PLANTA * 2, 2.4],
    [ACCESO.x, (ACCESO.z0 + ACCESO.z1) / 2, ACCESO.ancho, ACCESO.z1 - ACCESO.z0],
  ];
  for (let [He, Ze, U, b] of s) {
    let Y = new PlaneGeometry(U, b);
    let j = Y.attributes.uv;
    for (let ae = 0; ae < j.count; ae++) {
      j.setXY(ae, (j.getX(ae) * U) / 4, (j.getY(ae) * b) / 4);
    }
    let K = new Mesh(Y, r);
    K.rotation.x = -Math.PI / 2;
    K.position.set(He, 0.012, Ze);
    K.receiveShadow = true;
    a.add(K);
  }
  let l = new InstancedMesh(
    new IcosahedronGeometry(0.5, 1),
    i({
      color: 6258501,
      roughness: 1,
      flatShading: true,
    }),
    CERROS.length,
  );
  let c = new Matrix4();
  let d = new Quaternion();
  CERROS.forEach(([He, Ze, U, b, Y], j) => l.setMatrixAt(j, c.compose(Ws(He, 0, Ze), d, Ws(U, b * 2, Y))));
  a.add(l);
  let p = new BoxGeometry(MODULO.ancho - 0.04, MODULO.grosor, MODULO.largo);
  let u = p.attributes.uv;
  for (let He = 0; He < u.count; He++) {
    if (He < 8 || He > 11) {
      u.setXY(He, 0.015, 0.015);
    }
  }
  let f = new InstancedMesh(
    p,
    i({
      map: F_(),
      roughness: 0.3,
      metalness: 0.3,
    }),
    FILAS_Z.length * N_MODULOS,
  );
  f.castShadow = f.receiveShadow = true;
  let m = new Quaternion().setFromEuler(new Euler(INCLINACION, 0, 0));
  let v = new Matrix4();
  let g = Ws(1, 1, 1);
  let h = Ws(0, 0, 0);
  let _ = Ws(0, 0, 0);
  let M = [];
  FILAS_Z.forEach((He, Ze) => {
    for (let U = 0; U < N_MODULOS; U++) {
      let b = Ze * N_MODULOS + U;
      let Y = Ze === DANADO.fila && U === DANADO.i;
      _.set(xModulo(U), ALTURA_EJE, He);
      v.compose(_, m, Y ? h : g);
      f.setMatrixAt(b, v);
      f.setColorAt(b, N_);
      if (Y) {
        M.push([_.clone()]);
      }
    }
  });
  f.instanceMatrix.needsUpdate = true;
  f.instanceColor.needsUpdate = true;
  a.add(f);
  for (let [He] of M) {
    let Ze = new Mesh(
      p,
      i({
        map: F_(true),
        roughness: 0.3,
        metalness: 0.3,
      }),
    );
    Ze.position.copy(He);
    Ze.quaternion.copy(m);
    Ze.castShadow = true;
    a.add(Ze);
  }
  let y = i({
    color: 12173255,
    metalness: 0.6,
    roughness: 0.4,
  });
  let T = [...Array(11).keys()].map(He => He * 2).concat([N_MODULOS - 1]);
  let E = new InstancedMesh(new CylinderGeometry(0.04, 0.04, ALTURA_RIEL, 6), y, FILAS_Z.length * T.length);
  let z = new InstancedMesh(new BoxGeometry(N_MODULOS * MODULO.ancho + 0.4, 0.07, 0.1), y, FILAS_Z.length);
  let x = 0;
  FILAS_Z.forEach((He, Ze) => {
    T.forEach(U => {
      _.set(xModulo(U), ALTURA_RIEL / 2, He);
      v.compose(_, new Quaternion(), g);
      E.setMatrixAt(x++, v);
    });
    _.set(0, ALTURA_RIEL, He);
    v.compose(_, new Quaternion(), g);
    z.setMatrixAt(Ze, v);
  });
  E.castShadow = z.castShadow = true;
  a.add(E, z);
  let S = i({
    color: 15198958,
    roughness: 0.55,
    metalness: 0.1,
  });
  let A = i({
    map: s4(),
    roughness: 0.6,
  });
  let k = i({
    color: 11775394,
    roughness: 1,
  });
  let P = i({
    color: 13817821,
    roughness: 0.5,
    metalness: 0.2,
  });
  for (let He of INVERSORES) {
    let Ze = new Mesh(new BoxGeometry(1.7, 0.12, 1.3), k);
    Ze.position.set(He.x, 0.06, He.z);
    Ze.receiveShadow = true;
    a.add(Ze);
    let U = new Mesh(new BoxGeometry(1, 1.9, 0.6), [S, S, S, S, A, S]);
    U.position.set(He.x, 1.07, He.z);
    U.castShadow = U.receiveShadow = true;
    a.add(U);
    if (He.puerta) {
      let b = new Group();
      b.position.set(He.x - 0.5, 1.07, He.z + 0.31);
      b.rotation.y = -1.15;
      let Y = new Mesh(new BoxGeometry(0.9, 1.7, 0.04), P);
      Y.position.set(0.45, 0, 0);
      Y.castShadow = true;
      b.add(Y);
      a.add(b);
    }
  }
  let B = new CatmullRomCurve3(CABLE.map(([He, Ze]) => Ws(He, 0.035, Ze)));
  a.add(
    new Mesh(
      new TubeGeometry(B, 28, 0.032, 6, false),
      i({
        color: 1381653,
        roughness: 0.8,
      }),
    ),
  );
  let F = new Mesh(
    new CylinderGeometry(0.03, 0.03, 0.09, 8),
    i({
      color: 12088115,
      metalness: 0.9,
      roughness: 0.35,
    }),
  );
  let Z = CABLE[CABLE.length - 1];
  F.rotation.z = Math.PI / 2;
  F.position.set(Z[0] - 0.05, 0.035, Z[1]);
  a.add(F);
  let { x0, x1, z0, z1 } = CERCA;
  let V = PUERTA.media;
  let re = (He, Ze) => {
    let U = [];
    for (let b = He; b < Ze; b += 3) {
      U.push(b);
    }
    return [...U, Ze];
  };
  let $ = [];
  for (let He of re(x0, x1)) {
    $.push([He, z0]);
    if (Math.abs(He) > V) {
      $.push([He, z1]);
    }
  }
  for (let He of re(z0, z1).slice(1, -1)) {
    $.push([x0, He], [x1, He]);
  }
  let ne = new InstancedMesh(new CylinderGeometry(0.035, 0.035, 2.3, 6), y, $.length);
  $.forEach(([He, Ze], U) => {
    _.set(He, 1.15, Ze);
    v.compose(_, new Quaternion(), g);
    ne.setMatrixAt(U, v);
  });
  a.add(ne);
  let be = i({
    map: o4(),
    alphaTest: 0.5,
    side: DoubleSide,
    color: 12107977,
    roughness: 0.6,
    metalness: 0.3,
  });
  let I = (He, Ze, U, b = 0) => {
    let Y = new PlaneGeometry(He, 2.2);
    let j = Y.attributes.uv;
    for (let ae = 0; ae < j.count; ae++) {
      j.setXY(ae, (j.getX(ae) * He) / 1.6, (j.getY(ae) * 2.2) / 1.6);
    }
    let K = new Mesh(Y, be);
    K.position.set(Ze, 1.1, U);
    K.rotation.y = b;
    a.add(K);
  };
  I(x1 - x0, 0, z0);
  I(z1 - z0, x0, (z0 + z1) / 2, Math.PI / 2);
  I(z1 - z0, x1, (z0 + z1) / 2, Math.PI / 2);
  I(-V - x0, (x0 - V) / 2, z1);
  I(x1 - V, (x1 + V) / 2, z1);
  for (let He of [-V - 0.05, V + 0.05]) {
    let Ze = new Mesh(new CylinderGeometry(0.07, 0.07, 2.7, 8), y);
    Ze.position.set(He, 1.35, z1);
    a.add(Ze);
  }
  let H = new Mesh(new BoxGeometry(V * 2 + 0.3, 0.08, 0.08), y);
  H.position.set(0, 2.5, z1);
  a.add(H);
  let w = new Mesh(
    new PlaneGeometry(2.8, 1.05),
    i({
      map: r4('PLANTA SOLAR', 'ACCESO CON AUTORIZACIÓN'),
    }),
  );
  w.position.set(0, 1.9, z1 + 0.05);
  a.add(w);
  let C = CASETA;
  let q = i({
    color: 15856110,
    roughness: 0.8,
  });
  let oe = new Mesh(new BoxGeometry(C.ancho, C.alto, C.prof), q);
  oe.position.set(C.x, C.alto / 2, C.z);
  oe.castShadow = oe.receiveShadow = true;
  a.add(oe);
  let ge = new Mesh(
    new BoxGeometry(C.ancho + 0.5, 0.2, C.prof + 0.5),
    i({
      color: 3818576,
      roughness: 0.7,
    }),
  );
  ge.position.set(C.x, C.alto + 0.1, C.z);
  ge.castShadow = true;
  a.add(ge);
  let pe = new Mesh(
    new BoxGeometry(0.9, 2.1, 0.05),
    i({
      color: 3108773,
    }),
  );
  pe.position.set(C.x + 1.2, 1.05, C.z + C.prof / 2 + 0.03);
  a.add(pe);
  let Me = new Mesh(
    new BoxGeometry(1.5, 1, 0.05),
    i({
      color: 7245736,
      roughness: 0.3,
      metalness: 0.2,
    }),
  );
  Me.position.set(C.x - 1.2, 1.9, C.z + C.prof / 2 + 0.03);
  a.add(Me);
  let L = new Mesh(
    new BoxGeometry(1.4, 0.6, 0.9),
    i({
      color: 13225942,
    }),
  );
  L.position.set(C.x - 1.2, C.alto + 0.5, C.z);
  L.castShadow = true;
  a.add(L);
  let N = new Mesh(new BoxGeometry(C.ancho + 1.6, 0.1, C.prof + 1.6), k);
  N.position.set(C.x, 0.05, C.z);
  N.receiveShadow = true;
  a.add(N);
  let ve = ARBOLES.length;
  let Re = new InstancedMesh(
    new CylinderGeometry(0.11, 0.16, 2.3, 6),
    i({
      color: 7032627,
      roughness: 0.9,
    }),
    ve,
  );
  let Te = new InstancedMesh(
    new IcosahedronGeometry(1.55, 1),
    i({
      color: 8227916,
      roughness: 0.9,
      flatShading: true,
    }),
    ve,
  );
  ARBOLES.forEach(([He, Ze], U) => {
    _.set(He, 1.15, Ze);
    v.compose(_, new Quaternion(), g);
    Re.setMatrixAt(U, v);
    _.set(He, 3.1, Ze);
    v.compose(_, new Quaternion(), g);
    Te.setMatrixAt(U, v);
  });
  Te.castShadow = true;
  a.add(Re, Te);
  let Ve = new InstancedMesh(
    new IcosahedronGeometry(0.42, 0),
    i({
      color: 10127962,
      roughness: 1,
      flatShading: true,
    }),
    ARBUSTOS.length,
  );
  ARBUSTOS.forEach(([He, Ze], U) => {
    _.set(He, 0.3, Ze);
    v.compose(_, new Quaternion(), g);
    Ve.setMatrixAt(U, v);
  });
  a.add(Ve);
  let _e = new Group();
  _e.visible = false;
  let Ne = i({
    color: 16738835,
    roughness: 0.6,
  });
  let De = i({
    color: 16119285,
    roughness: 0.5,
  });
  for (let [He, Ze] of CONOS) {
    let U = new Mesh(new ConeGeometry(0.2, 0.75, 14), Ne);
    U.position.set(He, 0.38, Ze);
    let b = new Mesh(new CylinderGeometry(0.13, 0.16, 0.08, 14), De);
    b.position.set(He, 0.42, Ze);
    let Y = new Mesh(new BoxGeometry(0.5, 0.05, 0.5), Ne);
    Y.position.set(He, 0.025, Ze);
    _e.add(U, b, Y);
  }
  let Q = i({
    color: 16765952,
    roughness: 0.6,
    side: DoubleSide,
  });
  for (let [[He, Ze], [U, b]] of CINTAS) {
    let Y = new Mesh(new PlaneGeometry(Math.hypot(U - He, b - Ze), 0.08), Q);
    Y.position.set((He + U) / 2, 0.62, (Ze + b) / 2);
    Y.rotation.y = Math.atan2(Ze - b, U - He);
    _e.add(Y);
  }
  a.add(_e);
  return {
    paneles: f,
    conos: _e,
  };
}
function c4(a) {
  a.traverse(e => {
    if (e.isInstancedMesh) {
      e.dispose();
    }
    e.geometry?.dispose();
    [].concat(e.material ?? []).forEach(t => {
      t.map?.dispose();
      t.dispose?.();
    });
  });
}
const wc = Object.fromEntries(
  Object.entries(HALLAZGOS).map(([a, e]) => [
    a,
    {
      ...e,
      pos: Tc(...e.pos),
    },
  ]),
);
const B_ = {
  ...SUBIR,
  pos: Tc(...SUBIR.pos),
};
function crearNivelSolar({ mundo, ui, falta, acierto, mezclar, preguntas }) {
  let r = mundo.escena;
  let s = mundo.camara;
  let l = mundo.controles;
  let { jugador, asistente, monitora } = mundo.personas;
  let u = {
    grupo: null,
    guardado: null,
    paneles: null,
    conos: null,
    badge: null,
    rayos: null,
    texTormenta: null,
    errarPasos: new Set(),
  };
  let f = () => !!ui.estado.auto && !!ui.estado.errar;
  let m = J => (!f() || u.errarPasos.has(J) ? false : (u.errarPasos.add(J), true));
  let v = J => [...document.querySelectorAll('.modal .opcion')].find(W => W.textContent.includes(J))?.click();
  function g(J, W) {
    let ue = ui.preguntar(J);
    if (W) {
      let D = J.opciones.find(V => !V.ok);
      setTimeout(() => v(D.t), 500 / reloj.velocidad);
    }
    return ue;
  }
  async function h(J, W = 1.2) {
    let [ue, D] = D_[J];
    await mundo.irCamara(Mc(ue), Mc(D), W);
  }
  async function _(J) {
    await h('general');
    await ui.decir('Marta', `\xA1Buenos d\xEDas, cuadrilla! ${J.intro}`);
    await ui.decir('Marta', J.textoCharla);
    await preguntas(J);
  }
  async function M() {
    await h('porton');
    await ui.decir(
      'Marta',
      'Llegamos al portón. <b>Nadie entra a una planta solar sin avisar</b>: hay equipo energizado y un encargado responsable.',
    );
    if (
      await g(
        {
          kicker: 'Ingreso · DEMO',
          titulo: '¿Cómo entran a la planta?',
          opciones: [
            {
              t: 'Pedir autorización al encargado de la planta y coordinar el ingreso',
              ok: true,
            },
            {
              t: 'Entrar directo: la oficina ya nos avisó',
              ok: false,
            },
            {
              t: 'Pasar por un lado de la cerca, para no hacer fila',
              ok: false,
            },
            {
              t: 'Abrir el portón y dejar que entre el camión',
              ok: false,
            },
          ],
          explicacion:
            'El ingreso se coordina con el encargado de la planta. Regla supuesta: el manual oficial de la planta aún no existe.',
          ref: NORMA.demo_generacion_autorizacion,
        },
        m('ingreso'),
      )
    ) {
      acierto(3, 'Ingreso coordinado con el encargado de la planta');
    } else {
      falta(8, 'Entraste sin coordinar con el encargado de la planta', NORMA.demo_generacion_autorizacion);
    }
    await Promise.all([
      mundo.caminar(jugador, ORIGEN.x - 2, ORIGEN.z + 21, {
        y: 0,
      }),
      mundo.caminar(asistente, ORIGEN.x + 1.2, ORIGEN.z + 21.6, {
        y: 0,
      }),
      mundo.caminar(monitora, ORIGEN.x - 0.6, ORIGEN.z + 22.4, {
        y: 0,
      }),
    ]);
  }
  async function y() {
    await h('epp');
    await ui.decir(
      'Marta',
      'Antes de entrar a la fila, <b>revisa cada pieza</b> del equipo. Lo que tenga defecto no se usa: se reporta y se sustituye.',
    );
    let J = (W, ue) => {
      jugador.equipar(W, ue);
      asistente.equipar(W, ue);
    };
    await ui.panelEPP(
      e4,
      t4,
      {
        falta: (W, ue) => falta(W, ue, NORMA.epp),
        acierto,
        equipar: J,
      },
      {
        titulo: 'Revisa y colócate el EPP (tú y Andrey)',
      },
    );
  }
  async function T() {
    await h('entrada');
    await ui.decir('Marta', 'Antes de entrar a la fila, <b>se marca el área</b> para que quien pase la vea.');
    if (
      await g(
        {
          kicker: 'Demarcación · GS-101',
          titulo: '¿Cómo se marca el área de trabajo?',
          opciones: [
            {
              t: 'Con conos y cinta en la entrada de la fila, a la vista de quien pase',
              ok: true,
            },
            {
              t: 'Sin marcas: el área es de la cuadrilla',
              ok: false,
            },
            {
              t: 'Solo con un letrero en la caseta, lejos de la fila',
              ok: false,
            },
            {
              t: 'Con la cinta sobre los paneles, para que se vea mejor',
              ok: false,
            },
          ],
          explicacion:
            'GS-101 §5.2 l): todo trabajador delimita el área de trabajo con la señalización necesaria (§5.6.2: cinta amarilla y conos). Cómo se marca en esta planta es supuesto (DEMO).',
          ref: NORMA.demarcacion,
        },
        false,
      )
    ) {
      acierto(2, 'Área demarcada a la vista de quien pase');
    } else {
      falta(6, 'Área sin demarcar bien: quien pase no la ve', NORMA.demarcacion);
    }
    u.conos.visible = true;
  }
  async function E() {
    await h('fila');
    await ui.decir(
      'Marta',
      'Recorremos la fila <b>marcando lo que veamos</b>: daños y peligros. Y no nos subimos a la estructura: los paneles no se pisan ni se apoyan.',
    );
    ui.instruccion('Marca cada <b>daño o peligro</b> que veas en la fila.');
    let J = Object.keys(wc);
    let W = m('recorrido');
    while (J.length) {
      let ue = [
        ...J.map(V => ({
          id: V,
          pos: wc[V].pos,
          texto: wc[V].texto,
          lado: wc[V].lado,
        })),
        {
          id: 'subir',
          pos: B_.pos,
          texto: B_.texto,
        },
      ];
      let D = await mundo.elegirEn3D(mezclar(ue), {
        auto: ui.estado.auto ? (W ? 'subir' : J[0]) : null,
      });
      if (D === 'subir') {
        W = false;
        falta(12, 'Te subiste a la estructura de los paneles', NORMA.demo_generacion_no_pisar);
        continue;
      }
      J.splice(J.indexOf(D), 1);
      acierto(2, `Marcado: ${wc[D].texto.toLowerCase()}`);
    }
    await ui.decir('Marta', 'Bien: <b>vidrio, cable y puerta</b>. Lo dañado se reporta y no se toca.');
  }
  async function z(J) {
    let W = J * N_MODULOS;
    let ue = new Color();
    await transicion(1.4, D => {
      ue.copy(N_).lerp(Q5, D);
      for (let V = 0; V < N_MODULOS; V++) {
        u.paneles.setColorAt(W + V, ue);
      }
      u.paneles.instanceColor.needsUpdate = true;
    });
  }
  async function x() {
    let [J] = LIMPIEZA;
    await mundo.irCamara(...k_(J.puesto[1]).map(Mc), 1.2);
    await ui.decir(
      'Marta',
      'Ahora la limpieza. <b>Se trabaja desde el camino</b>, a la altura del panel. Nunca se entra entre los paneles.',
    );
    let W = m('limpieza');
    for (let [ue, { fila, puesto }] of LIMPIEZA.entries()) {
      let re = FILAS_Z[fila];
      if (ue) {
        await mundo.irCamara(...k_(puesto[1]).map(Mc), 1);
      }
      ui.instruccion(`Fila ${ue + 1} de ${LIMPIEZA.length}: \xBFdesde d\xF3nde se limpia?`);
      let $ = [
        {
          id: 'camino',
          pos: Tc(puesto[0], 0.9, puesto[1]),
          texto: 'Limpiar desde el camino',
        },
        {
          id: 'entre',
          pos: Tc(puesto[0], 1.9, re),
          texto: 'Entrar entre los paneles',
        },
      ];
      while (
        (await mundo.elegirEn3D(mezclar($), {
          auto: ui.estado.auto ? (W ? 'entre' : 'camino') : null,
        })) !== 'camino'
      ) {
        W = false;
        falta(12, 'Entraste entre los paneles para limpiar', NORMA.demo_generacion_no_pisar);
      }
      mundo.colocar(jugador, ORIGEN.x + puesto[0], ORIGEN.z + puesto[1] - 0.9, Math.PI, 0);
      mundo.pose(jugador, 'trabajar');
      acierto(2, 'Fila limpiada desde el camino');
      await z(fila);
      mundo.pose(jugador, 'idle');
    }
  }
  async function S() {
    await h('sombra');
    await ui.decir(
      'Marta',
      'Ya hace bastante sol. <b>El calor también es un riesgo</b>: cuidarse es parte del trabajo.',
    );
    if (
      await g(
        {
          kicker: 'Sol y calor · DEMO',
          titulo: 'Llevan un rato bajo el sol. ¿Qué hacen?',
          opciones: [
            {
              t: 'Tomar agua y descansar a la sombra con frecuencia',
              ok: true,
            },
            {
              t: 'Seguir sin parar: el agua se toma al final',
              ok: false,
            },
            {
              t: 'Quitarse el casco para refrescarse',
              ok: false,
            },
          ],
          explicacion:
            'Hidratarse y descansar a la sombra es la práctica supuesta de la planta. Regla supuesta: el manual oficial aún no existe.',
          ref: NORMA.demo_generacion_calor,
        },
        false,
      )
    ) {
      acierto(2, 'Agua y sombra a tiempo');
    } else {
      falta(5, 'Seguiste sin agua ni sombra con el sol fuerte', NORMA.demo_generacion_calor);
    }
    for (let [W, ue, D] of [
      [jugador, -28.2, 5.4],
      [asistente, -29.2, 4.9],
      [monitora, -28.7, 6.3],
    ]) {
      mundo.colocar(W, ORIGEN.x + ue, ORIGEN.z + D, 0, 0);
      mundo.mirarA(W, ORIGEN.x - 23, ORIGEN.z + 14);
      mundo.pose(W, 'idle');
    }
  }
  function A(J) {
    let W = u.guardado;
    if (!W) {
      return;
    }
    let ue = J ? 0.45 : 1;
    for (let [D, V] of W.luces) {
      D.intensity = V * ue;
    }
    mundo.clima.luzBase = W.luzBase * ue;
    r.environmentIntensity = W.entorno * ue;
    r.fog.color.copy(J ? K5 : W.niebla.color);
    u.texTormenta?.dispose();
    u.texTormenta = J ? i4() : null;
    r.background = u.texTormenta ?? W.fondo;
  }
  async function k(J) {
    J.climaActual = 'Tormenta';
    ui.hud({
      nivel: J,
    });
    mundo.clima.lluvia = 1;
    fijarLluvia(1);
    A(true);
    let W = () => {
      mundo.relampago();
      u.rayos = temporizador(2.6, W);
    };
    u.rayos = temporizador(2.6, W);
    mundo.relampago();
    await h('tormenta');
    let ue = await ui.decisionRapida({
      ico: '⛈️',
      titulo: 'Se acerca una tormenta eléctrica',
      texto: 'Hay rayería cerca. Decide ya.',
      limite: 12,
      errar: m('tormenta'),
      opciones: mezclar([
        {
          t: 'Suspendo y nos resguardamos en la caseta',
          ok: true,
        },
        {
          t: 'Termino la fila antes de parar',
          ok: false,
        },
        {
          t: 'Sigo: la lluvia todavía es leve',
          ok: false,
        },
      ]),
    });
    if (ue.ok) {
      acierto(4, 'Suspendiste el trabajo al aire libre a tiempo');
    } else {
      falta(
        15,
        ue.tarde ? 'No suspendiste a tiempo, con la tormenta encima' : 'Seguiste trabajando con tormenta eléctrica',
        NORMA.sol_clima,
      );
    }
    u.rayos?.();
    u.rayos = null;
    mundo.clima.lluvia = u.guardado.lluvia;
    fijarLluvia(u.guardado.lluvia);
    A(false);
    J.climaActual = J.clima;
    ui.hud({
      nivel: J,
    });
    let D = Tc(CASETA.x - 1.5, 0, CASETA.z + 3);
    [jugador, asistente, monitora].forEach((V, re) => mundo.colocar(V, D.x - re * 0.8, D.z - re * 0.4, 0, 0));
    await ui.decir(
      'Marta',
      'Pasó la tormenta. <b>Nadie trabaja al aire libre con rayería</b>: así lo indica el GS-101 (§5.1 e), p. 9.',
    );
  }
  async function P() {
    await h('inversor');
    await ui.decir(
      'Marta',
      'Encontramos un <b>vidrio roto</b>, un cable suelto y una puerta abierta. Antes de cerrar, el reporte.',
    );
    if (
      await g(
        {
          kicker: 'Reporte del daño · DEMO',
          titulo: '¿A quién le reportas el daño?',
          opciones: [
            {
              t: 'Al encargado de la planta: dónde está y qué es, sin tocarlo',
              ok: true,
            },
            {
              t: 'A nadie: si no es grave, no se reporta',
              ok: false,
            },
            {
              t: 'Lo arreglo yo al terminar, sin avisar',
              ok: false,
            },
            {
              t: 'Lo dejo para la próxima visita, sin avisar',
              ok: false,
            },
          ],
          explicacion:
            'Los daños se reportan al encargado de la planta, con su ubicación. Regla supuesta: el manual oficial aún no existe.',
          ref: NORMA.demo_generacion_danos,
        },
        false,
      )
    ) {
      acierto(3, 'Daño reportado al encargado de la planta');
    } else {
      falta(6, 'El daño no se reportó a quien corresponde', NORMA.demo_generacion_danos);
    }
  }
  async function B() {
    await h('general');
    await ui.decir(
      'Marta',
      'Esta jornada es una <b>demostración</b>: el contenido es supuesto y espera el manual oficial de la planta; <i>contenido en revisión por Salud Ocupacional</i>.',
    );
    await ui.decir(
      'Marta',
      'Para llevarse: <b>coordinar el ingreso, revisar el EPP, marcar el área, no pisar los paneles y suspender con tormenta</b>. Salud Ocupacional lo revisará con el manual oficial de la planta.',
    );
  }
  return {
    pasos: {
      charla: _,
      ingreso: M,
      epp: y,
      senalizacion: T,
      recorrido: E,
      limpieza: x,
      calor: S,
      tormenta: k,
      reporte: P,
      cierre: B,
    },
    centroArea: () => Tc(0, 0, 0),
    peligros: () =>
      Object.values(wc).map(J => ({
        pos: J.pos,
        texto: J.texto,
      })),
    preparar: F,
    limpiar: Z,
  };
  function F() {
    Z();
    let J = new Group();
    J.position.set(ORIGEN.x, 0, ORIGEN.z);
    Object.assign(u, l4(J));
    r.add(J);
    u.grupo = J;
    J.updateMatrixWorld(true);
    J.traverse(D => {
      D.matrixAutoUpdate = false;
    });
    u.guardado = {
      camFar: s.far,
      camPos: s.position.clone(),
      maxDistancia: l.maxDistance,
      objetivo: l.target.clone(),
      niebla: {
        near: r.fog.near,
        far: r.fog.far,
        color: r.fog.color.clone(),
      },
      lluvia: mundo.clima.lluvia,
      fondo: r.background,
      luzBase: mundo.clima.luzBase,
      entorno: r.environmentIntensity,
      luces: r.children.filter(D => D.isDirectionalLight || D.isHemisphereLight).map(D => [D, D.intensity]),
    };
    r.fog.near = 45;
    r.fog.far = 175;
    s.far = 300;
    s.updateProjectionMatrix();
    l.maxDistance = 90;
    u.errarPasos = new Set();
    for (let [D, V, re] of [
      [jugador, -2, 30.5],
      [asistente, 1.2, 31],
      [monitora, -0.6, 32],
    ]) {
      mundo.colocar(D, ORIGEN.x + V, ORIGEN.z + re, 0, 0);
      mundo.mirarA(D, ORIGEN.x, ORIGEN.z + 10);
      mundo.pose(D, 'idle');
    }
    let [W, ue] = D_.general;
    s.position.set(...Mc(W));
    l.target.set(...Mc(ue));
    u.badge = document.createElement('div');
    u.badge.className = 'solar-demo';
    u.badge.textContent = 'DEMO · contenido supuesto, sin certificado';
    document.getElementById('juego')?.appendChild(u.badge);
  }
  function Z() {
    let J = u.guardado;
    u.rayos?.();
    u.rayos = null;
    if (J) {
      A(false);
      r.fog.near = J.niebla.near;
      r.fog.far = J.niebla.far;
      s.far = J.camFar;
      s.position.copy(J.camPos);
      s.updateProjectionMatrix();
      l.maxDistance = J.maxDistancia;
      l.target.copy(J.objetivo);
      mundo.clima.lluvia = J.lluvia;
    }
    u.badge?.remove();
    u.badge = null;
    if (u.grupo) {
      u.grupo.removeFromParent();
      c4(u.grupo);
    }
    Object.assign(u, {
      grupo: null,
      guardado: null,
      paneles: null,
      conos: null,
    });
  }
}
export { crearNivelSolar };
