import {
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three';
import { constructorGeometria } from '../graficos/constructor.js';
import { Od, azar } from '../util/azar.js';
import { texturasBase } from '../../graficos/texturas.js';
import { Lr, Zs, crearPoste } from './postes.js';
const Ks = 16777215;
const Ct = {
  asfalto: 3882564,
  pintura: 15329244,
  amarillo: 14924079,
  acera: 12433838,
  cordon: 9736330,
  lote: 7314520,
  pasto: 6064713,
  concreto: 11117980,
  madera: 7035723,
  metal: 9212569,
  losa: 7630955,
  zinc: 9325370,
};
const Sg = [
  14273972, 13219740, 14934230, 12109004, 14203296, 13620930, 14731686, 11122630, 14257247, 10275252, 15254106,
  14919328, 9418968, 13097354, 11565658,
];
const Mg = [
  'Farmacia La Salud',
  'Ferretería El Clavo',
  'Soda La Esquina',
  'Banco del Barrio',
  'Panadería Don Pan',
  'Bazar y Librería',
  'Pulpería La Amistad',
  'Barbería Central',
  'Óptica Visión',
  'Zapatería El Paso',
  'Veterinaria Patitas',
];
const Tg = [2062906, 11680302, 2051727, 14254635, 6962575, 2846583];
const Vd = (a, e) => new Color(a).multiplyScalar(e).getHex();
const en = 3.65;
const qn = 6;
const Pn = 64;
const Ri = 3.25;
const it = 0.15;
const jd = 0.9;
const Ag = -2.45;
const RS = [
  [
    /ICE Sabana/,
    {
      pisos: 13,
      color: 3108789,
      cartel: 739983,
    },
  ],
  [
    /ICE|Museo/,
    {
      pisos: 4,
      color: 3834564,
      cartel: 739983,
    },
  ],
  [
    /Hotel|Casino/,
    {
      pisos: 9,
      color: 15129016,
      cartel: 8007214,
    },
  ],
  [
    /Cond|Aptos|Suites|Torres|MEP|Abogados|Soka/,
    {
      pisos: 6,
      cartel: 4082262,
    },
  ],
  [
    /Soda|Subway|KFC|Restaurant|Sports|MTA/,
    {
      pisos: 1,
      cartel: 10107678,
    },
  ],
];
function CS() {
  let a = document.createElement('canvas');
  a.width = a.height = 64;
  let e = a.getContext('2d');
  e.fillStyle = '#fff';
  e.fillRect(0, 0, 64, 64);
  e.fillStyle = '#e4e4e0';
  e.fillRect(0, 58, 64, 6);
  e.fillStyle = '#d2d2cc';
  e.fillRect(16, 14, 32, 32);
  let t = e.createLinearGradient(0, 16, 0, 44);
  t.addColorStop(0, '#7f9db5');
  t.addColorStop(1, '#3d5468');
  e.fillStyle = t;
  e.fillRect(18, 16, 28, 28);
  e.fillStyle = '#d2d2cc';
  e.fillRect(31, 16, 2, 28);
  let n = new CanvasTexture(a);
  n.wrapS = n.wrapT = RepeatWrapping;
  n.colorSpace = SRGBColorSpace;
  n.anisotropy = 4;
  return n;
}
function crearBarrioSabana(a, e) {
  let t = azar(50);
  let n = {};
  let i = constructorGeometria();
  let o = constructorGeometria();
  let r = constructorGeometria();
  let s = constructorGeometria();
  let l = Object.assign(constructorGeometria(), {
    tile: 4,
  });
  let c = Object.assign(constructorGeometria(), {
    tile: 1.6,
  });
  let u = Object.assign(constructorGeometria(), {
    tile: 7,
  });
  let d = (w, B, k = 0) => {
    e.en(w, B, n);
    return [n.x, k, n.z];
  };
  let f = w => {
    e.en(w, 0, n);
    return Math.atan2(n.tx, n.tz);
  };
  function p(w, B, k, ne, Q, ce, we, Se = 8) {
    let Ae = Math.max(1, Math.ceil((k - B) / Se));
    for (let X = 0; X < Ae; X++) {
      let ue = B + ((k - B) * X) / Ae;
      let ae = B + ((k - B) * (X + 1)) / Ae;
      let se = [d(ue, ne, ce), d(ae, ne, ce), d(ae, Q, ce), d(ue, Q, ce)];
      w.quad(...se, we, w.tile ? se.flatMap(Me => [Me[0] / w.tile, Me[2] / w.tile]) : undefined);
    }
  }
  let x = (w, B, k, ne, Q, ce, we) => {
    let Se = d(w, B);
    let Ae = d(k, ne);
    i.quad([Se[0], Q, Se[2]], [Ae[0], Q, Ae[2]], [Ae[0], ce, Ae[2]], [Se[0], ce, Se[2]], we);
  };
  let y = [0, ...a.cruces.filter(w => w.vias.some(B => /^(residential|secondary)/.test(B))).map(w => w.d)];
  let m = -14;
  let h = e.largo + 14;
  p(u, m - 60, h + 60, -Pn - 40, Pn + 40, -0.06, 14543058, 40);
  p(l, m, h, -en, en, 0, Ks);
  for (let w of y) {
    for (let B of [-1, 1]) {
      p(l, w - Ri, w + Ri, B > 0 ? en : -(Pn + 40 - en * 2), B > 0 ? Pn + 40 - en * 2 : -en, 0, Ks, 8);
    }
  }
  let _ = Pn + 40 - en * 2;
  let b = y[0] - Ri;
  let g = y[y.length - 1] + Ri;
  for (let w of [-1, 1]) {
    p(l, b, g, w > 0 ? _ : -Pn - 40, w > 0 ? Pn + 40 : -_, 0, Ks, 8);
  }
  let S = [];
  for (let w = 0; w < y.length - 1; w++) {
    S.push([y[w] + Ri, y[w + 1] - Ri]);
  }
  for (let [w, B] of S) {
    for (let k of [-1, 1]) {
      let ne = k > 0 ? en : -qn;
      let Q = k > 0 ? qn : -en;
      let ce = k > 0 ? qn : -Pn;
      let we = k > 0 ? Pn : -qn;
      p(c, w, B, ne, Q, it, Ks);
      p(u, w, B, ce, we, it, Ks, 16);
      let Se = Math.ceil((B - w) / 8);
      for (let Ae = 0; Ae < Se; Ae++) {
        let X = w + ((B - w) * Ae) / Se;
        let ue = w + ((B - w) * (Ae + 1)) / Se;
        if (k > 0) {
          x(X, en, ue, en, 0, it, Ct.cordon);
        } else {
          x(ue, -en, X, -en, 0, it, Ct.cordon);
        }
      }
      if (k > 0) {
        x(w, Pn, w, en, 0, it, Ct.cordon);
        x(B, en, B, Pn, 0, it, Ct.cordon);
      } else {
        x(w, -en, w, -Pn, 0, it, Ct.cordon);
        x(B, -Pn, B, -en, 0, it, Ct.cordon);
      }
    }
  }
  for (let w of [-1, 1]) {
    p(i, m, h, w * 3.42 - 0.05, w * 3.42 + 0.05, 0.04, Ct.amarillo);
  }
  let A = a.otros.find(w => /espacios de estacionamiento/.test(w.que));
  let T = {
    d0: A.d,
    n: 19,
    paso: 5.7,
    a: Ag,
  };
  p(i, A.d - 1, A.d + T.n * T.paso, -1.36, -1.26, 0.04, Ct.pintura);
  for (let w = 0; w <= T.n; w++) {
    p(i, A.d + w * 5.7 - 0.05, A.d + w * 5.7 + 0.05, -3.4, -1.3, 0.04, Ct.pintura);
  }
  p(i, e.largo - 7.4, e.largo - 7, -1.3, 3.4, 0.04, Ct.pintura);
  let v = w => w > A.d - 1.5 && w < A.d + T.n * T.paso + 0.5;
  y.forEach((w, B) => {
    for (let k of [-1, 1]) {
      let ne = w + k * (Ri + 0.4);
      let Q = w + k * (Ri + 3.2);
      let ce = Math.min(ne, Q);
      let we = Math.max(ne, Q);
      if ((!(k > 0) || B !== y.length - 1) && (!(k < 0) || B !== 0)) {
        for (let Se = 0; Se < 6; Se++) {
          let Ae = -3.3 + Se * 1.2;
          if (!(Ae < -1.2) || !v(ce)) {
            p(i, ce, we, Ae, Ae + 0.6, 0.04, Ct.pintura, 4);
          }
        }
      }
      for (let Se = 0; Se < 5; Se++) {
        let Ae = w - 2.9 + Se * 1.3;
        p(i, Ae, Ae + 0.6, k > 0 ? en + 0.3 : -qn - 0.2, k > 0 ? qn + 0.2 : -en - 0.3, 0.04, Ct.pintura, 4);
      }
    }
  });
  let E = [];
  let M = [];
  let I = [];
  for (let [w, B] of S) {
    for (let k of ['este', 'oeste']) {
      for (let ne = w + 4; ne < B - 12;) {
        let Q = Math.min(14 + t() * 16, B - 4 - ne);
        let ce = 7.4 + t() * 3;
        let we = 12 + t() * 10;
        E.push({
          lado: k,
          d0: ne,
          d1: ne + Q,
          frente: ce,
          fondo: we,
          pisos: 1 + Math.floor(t() * t() * 5),
          color: Sg[Math.floor(t() * Sg.length)],
        });
        ne += Q + 1.5 + t() * 3;
      }
    }
  }
  let P = [];
  for (let w of a.lugares) {
    let B = E.filter(Q => Q.lado === w.lado && !Q.nombre);
    if (!B.length) {
      continue;
    }
    let k = B.reduce((Q, ce) => (Math.abs((ce.d0 + ce.d1) / 2 - w.d) < Math.abs((Q.d0 + Q.d1) / 2 - w.d) ? ce : Q));
    k.nombre = w.nombre;
    if (/Parque|Parqueo/.test(w.nombre)) {
      k.vacio = true;
      continue;
    }
    let ne = RS.find(([Q]) => Q.test(w.nombre))?.[1] ?? {};
    Object.assign(k, ne);
    P.push(k);
  }
  let G = E.filter(w => !w.nombre && w.fondo >= 15 && w.d1 - w.d0 >= 20).sort((w, B) => B.d1 - B.d0 - (w.d1 - w.d0))[0];
  if (G) {
    Object.assign(G, {
      nombre: 'Gasolinera',
      gas: true,
      cartel: 2062906,
    });
    P.push(G);
  }
  let N = azar(91);
  let L = 4.4;
  let V = 0;
  for (let w of E) {
    if (w.vacio || w.gas) {
      continue;
    }
    let B = N();
    let k = w.d1 - w.d0;
    w.tipo = w.nombre
      ? w.pisos >= 6
        ? 'torre'
        : w.pisos >= 2
          ? 'edificio'
          : 'local'
      : w.pisos >= 3
        ? B < 0.45 && k >= 12
          ? 'torre'
          : 'edificio'
        : B < (w.pisos === 2 ? 0.6 : 0.45)
          ? 'local'
          : 'casa';
    if (w.tipo === 'torre' && !w.nombre) {
      w.pisos += 3;
    }
    w.cartel ||= Tg[Math.floor(N() * Tg.length)];
    if (!w.nombre && w.tipo !== 'casa' && V < Mg.length && P.length < 32) {
      w.nombre = Mg[V++];
      P.push(w);
    }
  }
  let Y = (w, B, k, ne) => [d(w, k), d(B, k), d(B, ne), d(w, ne)].map(Q => [Q[0], Q[2]]);
  for (let w of E) {
    if (w.vacio) {
      continue;
    }
    let B = w.lado === 'este' ? 1 : -1;
    let k = B > 0 ? w.frente : -(w.frente + w.fondo);
    let ne = B > 0 ? w.frente + w.fondo : -w.frente;
    if (w.gas) {
      Object.assign(w, {
        a0: B > 0 ? w.frente + 0.5 : k,
        a1: B > 0 ? ne : -w.frente - 0.5,
        h: 6,
        yc: 5.1,
      });
      continue;
    }
    M.push({
      d0: w.d0,
      d1: w.d1,
      a0: k,
      a1: ne,
    });
    let Q = (we, Se, Ae) => (B > 0 ? [w.d0 + Ae, w.d1 - Ae, k + we, ne - Se] : [w.d0 + Ae, w.d1 - Ae, k + Se, ne - we]);
    w.techos = [];
    if (w.tipo === 'casa') {
      let we = w.pisos * 3.2 + 0.6;
      r.prisma(Y(w.d0, w.d1, k, ne), it, we, w.color, {
        techo: Ct.zinc,
        bahia: 3,
      });
      Object.assign(w, {
        a0: k,
        a1: ne,
        h: we,
      });
      continue;
    }
    o.prisma(Y(w.d0, w.d1, k, ne), it, L, w.tipo === 'local' ? w.color : Vd(w.color, 0.82), {
      techo: Ct.losa,
    });
    let ce = L + (w.pisos - 1) * 3.2;
    w.ret = w.tipo === 'edificio' && w.pisos >= 3 && N() < 0.5;
    if (w.pisos === 1 || w.tipo === 'torre') {
      w.techos.push([Q(0, 0, 0), L]);
    }
    if (w.pisos > 1) {
      let we = w.tipo === 'torre' ? Q(2.4, 1, 1.5) : Q(0, 0, 0);
      let Se = w.ret ? ce - 3.2 : ce;
      r.prisma(Y(...we), L, Se, w.color, {
        techo: Ct.losa,
        bahia: 3,
      });
      w.techos.push([we, Se]);
      if (w.ret) {
        let Ae = Q(2.6, 0.6, 1);
        r.prisma(Y(...Ae), Se, ce, Vd(w.color, 1.06), {
          techo: Ct.losa,
          bahia: 3,
        });
        w.techos.push([Ae, ce]);
      }
    }
    Object.assign(w, {
      a0: k,
      a1: ne,
      h: ce + 0.5,
      yc: 3.55,
    });
  }
  let U = document.createElement('canvas');
  U.width = U.height = 1024;
  let W = U.getContext('2d');
  W.textAlign = 'center';
  W.textBaseline = 'middle';
  P.slice(0, 32).forEach((w, B) => {
    let k = B % 2;
    let ne = B >> 1;
    let Q = k * 512;
    let ce = ne * 64;
    W.fillStyle = '#' + (w.cartel ?? 2832970).toString(16).padStart(6, '0');
    W.fillRect(Q, ce, 512, 64);
    W.fillStyle = '#fff';
    W.font = 'bold 34px system-ui, Arial, sans-serif';
    let we = W.measureText(w.nombre).width;
    if (we > 480) {
      W.font = `bold ${Math.floor(16320 / we)}px system-ui, Arial, sans-serif`;
    }
    W.fillText(w.nombre, Q + 256, ce + 34);
    let Se = w.lado === 'este' ? 1 : -1;
    let Ae = Se > 0 ? w.a0 - 0.06 : w.a1 + 0.06;
    let X = (w.d0 + w.d1) / 2;
    let ue = Math.min(w.d1 - w.d0 - 2, 9) / 2;
    let ae = w.yc ?? Math.min(w.h - 0.9, 3.7);
    let se = d(X - Se * ue, Ae);
    let Me = d(X + Se * ue, Ae);
    let K = k / 2;
    let Ue = K + 0.5;
    let Ne = 1 - ne / 16;
    let ft = Ne - 1 / 16;
    s.quad(
      [se[0], ae - 0.55, se[2]],
      [Me[0], ae - 0.55, Me[2]],
      [Me[0], ae + 0.55, Me[2]],
      [se[0], ae + 0.55, se[2]],
      16777215,
      [K, ft, Ue, ft, Ue, Ne, K, Ne],
    );
  });
  let C = a.postes.map(w => {
    e.aVia(w.p[0], w.p[1], n);
    let B = {
      ...w,
      x: w.p[0],
      z: w.p[1],
      d: n.d,
      a: n.a,
      rumbo: f(n.d),
    };
    e.en(B.d, 0, n);
    B.calle = (n.x - B.x) * Math.cos(B.rumbo) - (n.z - B.z) * Math.sin(B.rumbo) < 0 ? -1 : 1;
    return B;
  });
  let $ = Object.fromEntries(C.map(w => [w.id, w]));
  let le = 11;
  let be = [];
  let Oe = (w, B) => w.herrajes.some(k => B.test(k));
  let Re = new Object3D();
  C.forEach(w => {
    let B = crearPoste(o, w.x, w.z, it, w.rumbo, {
      H: le,
      calle: w.calle,
      metal: /metálico/.test(w.material),
      franja: /franja/.test(w.material),
      trafo: Oe(w, /transformador/),
      luminaria: Oe(w, /luminaria/),
      reserva: Oe(w, /reserva|haz/),
      calco: Oe(w, /reserva|empalme|haz/),
      cierre: Oe(w, /empalme/),
      nap: Oe(w, /haz|reserva \(5/),
      retenida: Oe(w, /retenida/),
    });
    if (B) {
      be.push(B);
    }
    I.push({
      x: w.x,
      z: w.z,
      r: 0.2,
    });
  });
  let Le = [];
  let oe = [];
  let me = new Color();
  function Ie(w, B, k, ne) {
    me.set(ne);
    for (let Q = 0; Q < 12; Q++) {
      for (let ce of [Q / 12, (Q + 1) / 12]) {
        Le.push(
          w[0] + (B[0] - w[0]) * ce,
          w[1] + (B[1] - w[1]) * ce - k * 4 * ce * (1 - ce),
          w[2] + (B[2] - w[2]) * ce,
        );
        oe.push(me.r, me.g, me.b);
      }
    }
  }
  for (let [w, B] of be.map(k => [k[0], k[1]])) {
    Ie(w, B, 0, 1710618);
  }
  for (let w of a.tendido) {
    let B = $[w.de];
    let k = $[w.a];
    let ne = Zs(le, B.calle);
    let Q = Zs(le, k.calle);
    ne.forEach(([ce, we, Se, Ae], X) => Ie(Lr(B.x, B.z, B.rumbo, ce, we), Lr(k.x, k.z, k.rumbo, Q[X][0], we), Se, Ae));
  }
  let Ge = new BufferGeometry();
  Ge.setAttribute('position', new Float32BufferAttribute(Le, 3));
  Ge.setAttribute('color', new Float32BufferAttribute(oe, 3));
  let J = a.arboles.map(w => ({
    x: w[0],
    z: w[1],
    k: 0.8 + t() * 0.5,
  }));
  for (let w of E) {
    if (w.vacio) {
      for (let B = 0; B < 6; B++) {
        let k = d(w.d0 + t() * (w.d1 - w.d0), (w.lado === 'este' ? 1 : -1) * (w.frente + 2 + t() * w.fondo));
        J.push({
          x: k[0],
          z: k[2],
          k: 1 + t() * 0.6,
        });
      }
    }
  }
  for (let w = 0; w < 26; w++) {
    let B = d(t() * e.largo, (t() < 0.5 ? -1 : 1) * (38 + t() * 24));
    J.push({
      x: B[0],
      z: B[2],
      k: 1 + t() * 0.8,
    });
  }
  let xe = new InstancedMesh(
    new CylinderGeometry(0.13, 0.2, 3, 6).translate(0, 1.5, 0),
    new MeshStandardMaterial({
      color: 5916210,
      roughness: 1,
    }),
    J.length,
  );
  let Ce = new InstancedMesh(
    Od().scale(1.7, 1.5, 1.7).translate(0, 3.55, 0),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      flatShading: true,
    }),
    J.length,
  );
  J.forEach((w, B) => {
    Re.position.set(w.x, it, w.z);
    Re.rotation.set(0, t() * 6, 0);
    Re.scale.setScalar(w.k);
    Re.updateMatrix();
    xe.setMatrixAt(B, Re.matrix);
    Ce.setMatrixAt(B, Re.matrix);
    Ce.setColorAt(B, me.setHSL(0.27 + t() * 0.08, 0.45 + t() * 0.15, 0.26 + t() * 0.1));
    I.push({
      x: w.x,
      z: w.z,
      r: 0.25,
    });
  });
  Re.scale.setScalar(1);
  let ye = azar(77);
  let Pe = [12597547, 3104650, 3046735, 15320363, 8007214];
  let He = (w, B) =>
    !C.some(k => Math.abs(k.d - w) < 2.6 && Math.abs(k.a - B) < 2) &&
    !J.some(k => Math.hypot(k.x - d(w, B)[0], k.z - d(w, B)[2]) < 1.8);
  let te = (w, B, k, ne, Q, ce, we, Se = 0) => {
    let Ae = d(w, B);
    o.caja(Ae[0], k, Ae[2], ne, Q, ce, we, f(w) + Se);
  };
  let ge = (w, B, k, ne, Q) => {
    let ce = [d(w, k - ne * 0.05, 2.95), d(B, k - ne * 0.05, 2.95), d(B, k - ne * 1.2, 2.5), d(w, k - ne * 1.2, 2.5)];
    o.quad(...ce, Q);
    o.quad(ce[3], ce[2], ce[1], ce[0], Q);
    te((w + B) / 2, k - ne * 1.2, 2.25, 0.03, 0.25, B - w, Q);
  };
  let Te = (w, B, k) => {
    let ne = w.frente;
    let Q = se => B * (ne + se);
    let ce = 15921902;
    let we = 2062906;
    p(i, w.d0, w.d1, B > 0 ? qn : -(ne + w.fondo), B > 0 ? ne + w.fondo : -qn, it + 0.02, 10263188, 8);
    te(k, Q(4.4), 4.6, 7.4, 0.3, 14, ce);
    te(k, Q(4.4), 4.75, 7.6, 0.75, 14.2, we);
    te(k, Q(4.4), 5.5, 7.6, 0.15, 14.2, ce);
    for (let se of [2.6, 6.2]) {
      te(k, Q(se), it, 1.3, 0.22, 9.4, Ct.amarillo);
      for (let Me of [-4, 4]) {
        te(k + Me, Q(se), it, 0.38, 4.5, 0.38, ce);
      }
      for (let Me of [-1.7, 1.7]) {
        te(k + Me, Q(se), it + 0.22, 0.6, 1.6, 0.9, 12986408);
        te(k + Me, Q(se), it + 1.1, 0.64, 0.45, 0.6, ce);
      }
      M.push({
        d0: k - 4.7,
        d1: k + 4.7,
        a0: Math.min(Q(se - 0.65), Q(se + 0.65)),
        a1: Math.max(Q(se - 0.65), Q(se + 0.65)),
      });
    }
    let Se = Math.min(Q(w.fondo - 6), Q(w.fondo - 0.5));
    let Ae = Math.max(Q(w.fondo - 6), Q(w.fondo - 0.5));
    let X = Q(w.fondo - 6);
    o.prisma(Y(k - 6, k + 6, Se, Ae), it, 3.6, ce, {
      techo: Ct.losa,
    });
    M.push({
      d0: k - 6,
      d1: k + 6,
      a0: Se,
      a1: Ae,
    });
    te(k + 1.5, X - B * 0.05, it + 0.4, 0.06, 2.2, 6, 11127515);
    te(k - 3, X - B * 0.05, it, 0.06, 2.4, 1.8, 8365759);
    te(k, X - B * 0.05, 2.9, 0.08, 0.6, 12.1, we);
    let ue = w.d0 + 1.5;
    if (!He(ue, B * (qn + 0.9))) {
      ue = w.d1 - 1.5;
    }
    te(ue, B * (qn + 0.9), it, 0.3, 5, 0.3, ce);
    te(ue, B * (qn + 0.9), 3.4, 0.3, 2.4, 1.6, we);
    for (let se = 0; se < 3; se++) {
      te(ue, B * (qn + 0.9), 3.6 + se * 0.65, 0.34, 0.4, 1.2, 1776928);
    }
    let ae = d(ue, B * (qn + 0.9));
    I.push({
      x: ae[0],
      z: ae[2],
      r: 0.3,
    });
  };
  let pe = (w, B) => {
    let k = d(w, B);
    let ne = f(w);
    o.caja(k[0], it, k[2], 0.3, 5.4, 0.3, 9073496, ne);
    for (let Q = 0; Q < 6; Q++) {
      o.caja(k[0], it + 5.3, k[2], 3, 0.1, 0.5, Q % 2 ? 4099642 : 3111475, ne + Q * 0.52);
    }
    for (let Q = 0; Q < 4; Q++) {
      o.caja(k[0], it + 4.9, k[2], 2, 0.1, 0.45, 3834422, ne + 0.26 + Q * 0.78);
    }
    o.caja(k[0], it + 4.6, k[2], 0.4, 0.35, 0.4, 8018476, ne);
    I.push({
      x: k[0],
      z: k[2],
      r: 0.25,
    });
  };
  for (let w of E) {
    let B = w.lado === 'este' ? 1 : -1;
    let k = B > 0 ? w.a0 : w.a1;
    let ne = (w.d0 + w.d1) / 2;
    let Q = w.d1 - w.d0;
    let ce = k - B * 0.1;
    if (w.vacio) {
      for (let Ae = 0; Ae < 3; Ae++) {
        pe(w.d0 + 2 + ye() * (Q - 4), B * (w.frente + 2 + ye() * 6));
      }
      continue;
    }
    if (w.gas) {
      Te(w, B, ne);
      continue;
    }
    let we = w.tipo === 'casa';
    let Se = we ? w.d0 + 2.5 + ye() * (Q - 5) : ne + (ye() - 0.5) * (Q - 8) * 0.6;
    te(Se, (B * (qn + w.frente)) / 2, it, w.frente - qn + 0.1, 0.03, we ? 1.4 : 2.6, Ct.acera);
    if (we) {
      te(ne, ce, it, 0.2, 0.9, Q + 0.1, 9209210);
      te(ne, k - B * 0.15, w.h - 0.45, 0.6, 0.2, Q + 0.3, 15723488);
      te(ne, k - B * 0.5, w.h, 1.3, 0.08, Q + 0.6, 5913136);
      te(Se, k - B * 0.06, it, 0.12, 2.45, 1.45, 15921126);
      te(Se, k - B * 0.13, it, 0.06, 2.25, 1.05, ye() < 0.5 ? 7031342 : Pe[Math.floor(ye() * 5)]);
      te(Se, k - B * 0.45, it, 0.7, 0.14, 1.8, Ct.concreto);
      if (w.pisos > 1) {
        te(Se, k - B * 0.55, 2.65, 1.1, 0.08, 2, 5913136);
      }
    } else {
      te(ne, ce, it, 0.2, 0.45, Q + 0.1, Vd(w.color, 0.6));
      te(Se, k - B * 0.05, it, 0.1, 2.6, 2, 3027512);
      te(Se, k - B * 0.11, it + 0.05, 0.04, 2.45, 1.8, 8365759);
      te(Se, k - B * 0.13, it, 0.03, 2.5, 0.06, 3027512);
      let ue = w.tipo === 'local' && ye() < 0.6;
      let ae = [3046735, 12597547, 2051727, 14254635][Math.floor(ye() * 4)];
      for (let [se, Me] of [
        [w.d0 + 0.7, Se - 1.25],
        [Se + 1.25, w.d1 - 0.7],
      ]) {
        let K = Me - se;
        let Ue = (se + Me) / 2;
        if (!(K < 1)) {
          te(Ue, k - B * 0.05, it + 0.45, 0.1, 2.35, K, 3027512);
          te(Ue, k - B * 0.11, it + 0.55, 0.04, 2.15, K - 0.2, 11127515);
          for (let Ne = 1; Ne < Math.round(K / 2.5); Ne++) {
            te(se + (Ne * K) / Math.round(K / 2.5), k - B * 0.13, it + 0.45, 0.03, 2.35, 0.07, 3027512);
          }
          if (ue) {
            ge(se - 0.2, Me + 0.2, k, B, ae);
          }
        }
      }
      te(ne, k - B * 0.02, 3, 0.04, 1.15, Q - 0.6, w.cartel);
      if (!ue) {
        te(Se, k - B * 1, 2.85, 2, 0.15, 3.2, 15263456);
      }
      if (w.pisos > 1 && w.tipo !== 'torre') {
        te(ne, k - B * 0.12, L - 0.12, 0.3, 0.22, Q + 0.1, 15723488);
      }
      if (w.tipo === 'edificio' && ye() < 0.7) {
        let se = Math.max(1, Math.round(Q / 3));
        for (let Me = 1; Me < w.pisos - (w.ret ? 1 : 0); Me++) {
          for (let K = Me % 2; K < se; K += 2) {
            let Ue = w.d0 + ((K + 0.5) * Q) / se;
            let Ne = L + (Me - 1) * 3.2;
            te(Ue, k - B * 0.6, Ne - 0.05, 1.2, 0.14, 2.4, 14210252);
            te(Ue, k - B * 1.17, Ne + 0.09, 0.05, 0.9, 2.4, 15592941);
          }
        }
      }
      w.techos.forEach(([[se, Me, K, Ue], Ne], ft) => {
        let ht = (se + Me) / 2;
        let Ft = (K + Ue) / 2;
        let qt = Vd(w.color, 0.9);
        te(ht, K + 0.1, Ne, 0.2, 0.6, Me - se, qt);
        te(ht, Ue - 0.1, Ne, 0.2, 0.6, Me - se, qt);
        te(se + 0.1, Ft, Ne, Ue - K, 0.6, 0.2, qt);
        te(Me - 0.1, Ft, Ne, Ue - K, 0.6, 0.2, qt);
        if (ft !== w.techos.length - 1) {
          return;
        }
        let Yn = d(se + 2, B > 0 ? Ue - 2.2 : K + 2.2);
        o.caja(Yn[0], Ne, Yn[2], 1.2, 0.5, 1.2, Ct.concreto, f(se + 2));
        o.poligono(Yn[0], Yn[2], 0.75, 8, Ne + 0.5, Ne + 1.9, ye() < 0.5 ? 2832970 : 15263456);
        if (ye() < 0.5) {
          te(Me - 1.5, Ft, Ne, 0.9, 0.7, 0.7, 12106944);
        }
        if (w.pisos >= 4 || ye() < 0.3) {
          te(Me - 2, Ft, Ne, 0.1, 4.5, 0.1, Ct.metal);
          for (let da of [2.2, 3.2, 4.2]) {
            te(Me - 2, Ft, Ne + da, 0.9, 0.05, 0.05, Ct.metal);
          }
        }
      });
    }
    if (ye() < 0.6) {
      for (let Ae of [-1.2, 1.2]) {
        te(Se + Ae, k - B * 0.6, it, 0.45, 0.4, 0.45, 11887901);
        te(Se + Ae, k - B * 0.6, it + 0.4, 0.38, 0.3, 0.38, 4099649);
      }
    }
    if (w.frente > 8.8 && ye() < 0.4) {
      pe(w.d0 + 2 + ye() * (Q - 4), B * (6 + (w.frente - 6) / 2));
    }
  }
  let re = (w, B) => {
    te(w, B * 5.3, it + 0.45, 0.5, 0.07, 1.6, Ct.madera);
    te(w, B * 5.55, it + 0.45, 0.06, 0.5, 1.6, Ct.madera);
    for (let k of [-0.7, 0.7]) {
      te(w + k, B * 5.3, it, 0.4, 0.45, 0.07, Ct.metal);
    }
    te(w + 1.7, B * 5.5, it, 0.5, 0.85, 0.5, 3042127);
    te(w + 1.7, B * 5.5, it + 0.85, 0.56, 0.08, 0.56, 1776928);
  };
  for (let [w, B] of S) {
    for (let k of [-1, 1]) {
      for (let ne of [0.3, 0.7]) {
        let Q = w + (B - w) * ne;
        if (ye() < 0.65 && He(Q, k * 5.3) && He(Q + 1.7, k * 5.5)) {
          re(Q, k);
        }
      }
    }
  }
  y.forEach((w, B) => {
    for (let k of [-1, 1]) {
      if ((k > 0 && B === y.length - 1) || (k < 0 && B === 0)) {
        continue;
      }
      let ne = k * (en + 0.55);
      let Q = ne - k * 3.2;
      let ce = w + k * (Ri + 0.7);
      for (let Se = 0; Se < 3 && !He(ce, ne); Se++) {
        ce += k * 2.8;
      }
      if (!He(ce, ne)) {
        continue;
      }
      te(ce, ne, it, 0.18, 5.7, 0.18, 2830131);
      te(ce, ne - k * 1.75, it + 5.45, 3.5, 0.14, 0.14, 2830131);
      te(ce, Q, it + 4.3, 0.36, 1.15, 0.36, 1776928);
      [16726832, 15844367, 3066993].forEach((Se, Ae) => te(ce - 0.19, Q, it + 5 - Ae * 0.34, 0.22, 0.22, 0.04, Se));
      te(ce, ne, it + 2.3, 0.26, 0.75, 0.3, 1776928);
      te(ce - 0.16, ne, it + 2.6, 0.16, 0.16, 0.03, 16052714);
      let we = d(ce, ne);
      I.push({
        x: we[0],
        z: we[2],
        r: 0.2,
      });
    }
  });
  [
    [S[1], 1],
    [S[S.length - 2], -1],
  ].forEach(([w, B]) => {
    if (!w) {
      return;
    }
    let k = (w[0] + w[1]) / 2;
    for (let ne = 0; ne < 12 && (!He(k, B * 5) || !He(k + 2.2, B * 4.3)); ne++) {
      k += 3;
    }
    te(k, B * 5, it + 2.4, 1.9, 0.12, 3.2, 2051727);
    te(k, B * 5.65, it, 0.06, 2.4, 3, 12572646);
    for (let ne of [-1.5, 1.5]) {
      te(k + ne, B * 4.2, it, 0.1, 2.4, 0.1, Ct.metal);
    }
    te(k, B * 5.2, it + 0.45, 0.45, 0.07, 2.4, Ct.madera);
    te(k + 2.2, B * 4.3, it, 0.08, 2.7, 0.08, Ct.metal);
    te(k + 2.2, B * 4.3, it + 2.2, 0.06, 0.6, 0.7, Ct.amarillo);
  });
  let Ee = (w, B, k) => {
    o.caja(w.p[0], it, w.p[1], 0.06, 2.3, 0.06, Ct.metal);
    o.caja(w.p[0], 1.9, w.p[1], 0.56, 0.56, 0.04, B, k);
  };
  for (let w of a.otros) {
    e.aVia(w.p[0], w.p[1], n);
    let B = f(n.d);
    if (/ALTO/.test(w.que)) {
      Ee(w, 12593182, B);
    } else if (/25 KPH/.test(w.que)) {
      Ee(w, 15856108, B);
    } else if (/zona escolar/.test(w.que)) {
      Ee(w, 15320363, B);
    } else if (/estacionamiento E/.test(w.que)) {
      Ee(w, 2056112, B);
    } else if (/parquímetro/.test(w.que)) {
      o.caja(w.p[0], it, w.p[1], 0.08, 1.2, 0.08, Ct.metal);
      o.caja(w.p[0], 1.3, w.p[1], 0.3, 0.45, 0.2, 2903667, B);
    } else if (/gabinete/.test(w.que)) {
      o.caja(w.p[0], it, w.p[1], 0.5, 1.35, 0.95, 3046735, B);
      let k = d(n.d + 0.9, n.a - 0.5);
      o.caja(k[0], it, k[2], 0.14, 0.9, 0.14, Ct.amarillo);
      M.push({
        d0: n.d - 0.5,
        d1: n.d + 0.5,
        a0: n.a - 0.3,
        a1: n.a + 0.3,
      });
    } else if (/retenida/.test(w.que)) {
      o.caja(w.p[0], it, w.p[1], 0.12, 2.2, 0.12, Ct.amarillo, B);
    } else if (/caja de empalme/.test(w.que)) {
      o.caja(w.p[0], 6.05, w.p[1], 0.24, 0.24, 0.6, 1184790, B);
    }
  }
  let O = $.P05;
  let De = O.d + 15;
  let $e = d(De, Ag);
  let z = {
    x: $e[0],
    z: $e[2],
    rumbo: f(De),
  };
  let R = new Group();
  let D = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
  });
  let j = texturasBase();
  let q = (w, B, { sombra = true, recibe = true } = {}) => {
    let Q = new Mesh(w.geometria(), B);
    Q.castShadow = sombra;
    Q.receiveShadow = recibe;
    return Q;
  };
  R.add(
    q(i, D, {
      sombra: false,
    }),
    q(
      l,
      new MeshStandardMaterial({
        map: j.asfalto,
        vertexColors: true,
        roughness: 0.95,
      }),
      {
        sombra: false,
      },
    ),
    q(
      c,
      new MeshStandardMaterial({
        map: j.acera,
        vertexColors: true,
        roughness: 0.95,
      }),
      {
        sombra: false,
      },
    ),
    q(
      u,
      new MeshStandardMaterial({
        map: j.pasto,
        vertexColors: true,
        roughness: 1,
      }),
      {
        sombra: false,
      },
    ),
    q(o, D),
    q(
      r,
      new MeshStandardMaterial({
        map: CS(),
        vertexColors: true,
        roughness: 0.85,
      }),
    ),
    q(
      s,
      new MeshBasicMaterial({
        map: Object.assign(new CanvasTexture(U), {
          colorSpace: SRGBColorSpace,
          anisotropy: 4,
        }),
      }),
      {
        sombra: false,
        recibe: false,
      },
    ),
    new LineSegments(
      Ge,
      new LineBasicMaterial({
        vertexColors: true,
      }),
    ),
    xe,
    Ce,
  );
  for (let w of [xe, Ce]) {
    w.castShadow = true;
  }
  R.traverse(w => {
    w.matrixAutoUpdate = false;
    w.updateMatrix();
  });
  let ie = {};
  function ve(w, B) {
    e.aVia(w, B, ie);
    if (Math.abs(ie.a) <= en || Math.abs(ie.a) > Pn) {
      return 0;
    }
    for (let [k, ne] of S) {
      if (ie.d >= k && ie.d <= ne) {
        return it;
      }
    }
    return 0;
  }
  return {
    grupo: R,
    cajas: M,
    circulos: I,
    altura: ve,
    postes: C,
    estacionamiento: T,
    limites: {
      d0: m + 2,
      d1: h - 2,
      a: Pn - 2,
    },
    inicio: {
      d: De - 1,
      a: -4.5,
    },
    dPick: De,
    trabajo: O,
    estacionado: z,
    BORDE: Pn + 40,
    D0: m - 60,
    D1: h + 60,
  };
}
export { crearBarrioSabana, en, jd };
