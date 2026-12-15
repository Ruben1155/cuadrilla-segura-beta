import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
} from 'three';
const EX = 2.5;
const Ci = 40;
const qd = 5;
const Io = 128;
const Rg = (Io * qd) / 2;
const PS = 12;
const IS = 14;
const $d = (a, e) => {
  let t = (Math.imul(a, 374761393) + Math.imul(e, 668265263)) | 0;
  t = Math.imul(t ^ (t >>> 13), 1274126177);
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
};
function ruidoValor(a, e) {
  let t = Math.floor(a);
  let n = Math.floor(e);
  let i = a - t;
  let o = e - n;
  let r = i * i * (3 - i * 2);
  let s = o * o * (3 - o * 2);
  return ($d(t, n) * (1 - r) + $d(t + 1, n) * r) * (1 - s) + ($d(t, n + 1) * (1 - r) + $d(t + 1, n + 1) * r) * s;
}
const ga = (a, e, t) => {
  let n = Math.max(0, Math.min(1, (t - a) / (e - a)));
  return n * n * (3 - n * 2);
};
const Aa = Object.fromEntries(
  Object.entries({
    fondo: 2051950,
    arena: 14272911,
    selva: 3107626,
    potrero: 7248450,
    sabana: 10263114,
    nuboso: 2381114,
    paramo: 8157774,
    roca: 7825754,
    pueblo: 11118492,
    pasto: 6064713,
  }).map(([a, e]) => [a, new Color(e)]),
);
function crearTerreno(a, e, t, n, i = []) {
  let { x0, z0, paso, w: l, h: c } = e;
  let u = EX / e.escala;
  let d = e.origen * u;
  let f = -d;
  let p = x0 + (l - 1) * paso;
  let x = z0 + (c - 1) * paso;
  let y = {
    e: 0,
    pend: 0,
    llano: 0,
  };
  let m = {};
  let h = {
    dist: 0,
    y: 0,
  };
  let _ = null;
  function b(ge, Te) {
    let pe = Math.max(0, Math.min(l - 1.001, (ge - x0) / paso));
    let re = Math.max(0, Math.min(c - 1.001, (Te - z0) / paso));
    let Ee = pe | 0;
    let O = re | 0;
    let De = pe - Ee;
    let $e = re - O;
    let z = O * l + Ee;
    let R = a[z];
    let D = a[z + 1];
    let j = a[z + l];
    let q = a[z + l + 1];
    let ie = (R * (1 - De) + D * De) * (1 - $e) + (j * (1 - De) + q * De) * $e;
    y.e = ie;
    y.pend = Math.hypot((D - R) * (1 - $e) + (q - j) * $e, (j - R) * (1 - De) + (q - D) * De) / (paso * e.escala);
    let ve = ie > 0 ? Math.min(7, y.pend * 16) : 0;
    let w =
      ie * u -
      d +
      ve * ((ruidoValor(ge * 0.011, Te * 0.011) - 0.5) * 1.5 + (ruidoValor(ge * 0.037, Te * 0.037) - 0.5) * 0.6);
    for (let B of i) {
      let k = ge - B.x;
      let ne = Te - B.z;
      if (Math.abs(k) > B.R || Math.abs(ne) > B.R) {
        continue;
      }
      let Q = Math.hypot(k, ne);
      let ce = B.cima * u - d - B.alto * Math.pow(Q / B.R, 0.85) - Math.max(0, 6 - Q) * 0.8;
      if (Q < B.R && ce > w) {
        w = ce;
        y.pend = 0.5;
        y.e = (w + d) / u;
      }
    }
    return w;
  }
  function g(ge, Te) {
    let pe = b(ge, Te);
    y.llano = 0;
    if (Math.abs(ge) < 420 && Te > -480 && Te < 480) {
      t.aVia(ge, Te, m);
      let re = Math.hypot(Math.max(0, Math.abs(m.a) - 100), Math.max(0, -70 - m.d, m.d - t.largo - 70));
      if (re < 150) {
        let Ee = ga(4, 150, re);
        pe = (re < 4 ? -0.6 + re * 0.15 : 0) * (1 - Ee) + pe * Ee;
        y.llano = 1 - Ee;
      }
    }
    for (let re of n) {
      if (Math.abs(ge - re.x) > re.r + 60 || Math.abs(Te - re.z) > re.r + 60) {
        continue;
      }
      let Ee = ga(re.r, re.r + 60, Math.hypot(ge - re.x, Te - re.z));
      if (Ee < 1) {
        pe = re.y * (1 - Ee) + pe * Ee;
        y.llano = Math.max(y.llano, 1 - Ee);
      }
    }
    return pe;
  }
  for (let ge of n) {
    ge.y = Math.max(f + 1.5, b(ge.x, ge.z));
  }
  function S(ge, Te) {
    let pe = g(ge, Te);
    if (_ && _.cerca(ge, Te, h).dist < 45) {
      let re = ga(16, 45, h.dist);
      pe = h.y * (1 - re) + pe * re;
    }
    return pe;
  }
  let A = new Color();
  function T(ge, Te, pe, re) {
    let Ee = y.e;
    let O = y.pend * EX;
    let De = ruidoValor(ge * 0.06, Te * 0.06);
    let $e = e.lon0 + ge / e.kx;
    let z = e.lat0 - Te / e.kz;
    if (Ee < 1) {
      A.copy(Aa.arena).lerp(Aa.fondo, ga(0, 45, -Ee));
    } else if (Ee < 14) {
      A.copy(Aa.arena);
    } else {
      let D = ga(84.72, 85.15, -$e) * ga(9.7, 10.15, z) * (1 - ga(500, 900, Ee));
      A.copy(Aa.selva)
        .lerp(Aa.potrero, ga(0.42, 0.7, De) * (1 - ga(0.1, 0.3, O)))
        .lerp(Aa.sabana, D * (0.6 + De * 0.4));
      A.lerp(Aa.nuboso, ga(1300, 1900, Ee))
        .lerp(Aa.paramo, ga(2900, 3300, Ee))
        .lerp(Aa.roca, ga(0.75, 1.2, O));
      A.lerp(Aa.arena, 1 - ga(14, 30, Ee));
    }
    if (y.llano > 0) {
      A.lerp(Math.abs(ge) < 420 && Math.abs(Te) < 480 ? Aa.pasto : Aa.pueblo, y.llano * 0.8);
    }
    let R = 0.88 + De * 0.24;
    pe[re] = A.r * R;
    pe[re + 1] = A.g * R;
    pe[re + 2] = A.b * R;
  }
  let v = Math.floor((p - x0) / Ci) + 1;
  let E = Math.floor((x - z0) / Ci) + 1;
  let M = new Float32Array(v * E * 3);
  let I = new Float32Array(v * E * 3);
  let P = new Float32Array(v * E * 3);
  let G = new Uint32Array((v - 1) * (E - 1) * 6);
  let N = new BufferGeometry();
  N.setAttribute('position', new BufferAttribute(M, 3));
  N.setAttribute('color', new BufferAttribute(I, 3));
  N.setAttribute('normal', new BufferAttribute(P, 3));
  N.setIndex(new BufferAttribute(G, 1));
  function L(ge, Te, pe, re, Ee) {
    for (let O = 0; O < re; O++) {
      for (let De = 0; De < pe; De++) {
        let $e = (O * pe + De) * 3;
        let z = ge[(O * pe + Math.max(0, De - 1)) * 3 + 1];
        let R = ge[(O * pe + Math.min(pe - 1, De + 1)) * 3 + 1];
        let D = ge[(Math.max(0, O - 1) * pe + De) * 3 + 1];
        let j = ge[(Math.min(re - 1, O + 1) * pe + De) * 3 + 1];
        let q = (z - R) / (Ee * 2);
        let ie = (D - j) / (Ee * 2);
        let ve = Math.hypot(q, 1, ie);
        Te[$e] = q / ve;
        Te[$e + 1] = 1 / ve;
        Te[$e + 2] = ie / ve;
      }
    }
  }
  function V() {
    for (let ge = 0; ge < E; ge++) {
      for (let Te = 0; Te < v; Te++) {
        let pe = (ge * v + Te) * 3;
        let re = x0 + Te * Ci;
        let Ee = z0 + ge * Ci;
        M[pe] = re;
        M[pe + 1] = S(re, Ee);
        M[pe + 2] = Ee;
        T(re, Ee, I, pe);
      }
    }
    L(M, P, v, E, Ci);
    for (let ge of ['position', 'color', 'normal']) {
      N.attributes[ge].needsUpdate = true;
    }
    N.computeBoundingSphere();
  }
  function Y(ge, Te) {
    let pe = 0;
    for (let re = 0; re < E - 1; re++) {
      for (let Ee = 0; Ee < v - 1; Ee++) {
        if (Ee >= ge - 8 && Ee < ge + 8 && re >= Te - 8 && re < Te + 8) {
          continue;
        }
        let O = re * v + Ee;
        let De = O + v;
        G[pe++] = O;
        G[pe++] = De;
        G[pe++] = O + 1;
        G[pe++] = O + 1;
        G[pe++] = De;
        G[pe++] = De + 1;
      }
    }
    N.setDrawRange(0, pe);
    N.index.needsUpdate = true;
  }
  let U = Io + 1;
  let W = U * U + U * 4;
  let C = new Float32Array(W * 3);
  let $ = new Float32Array(W * 3);
  let le = new Float32Array(W * 3);
  let be = new Float32Array(U * U * 3);
  let Oe = new Float32Array(U * U * 3);
  let Re = [];
  for (let ge = 0; ge < Io; ge++) {
    for (let Te = 0; Te < Io; Te++) {
      let pe = ge * U + Te;
      let re = pe + U;
      Re.push(pe, re, pe + 1, pe + 1, re, re + 1);
    }
  }
  let Le = [[], [], [], []];
  for (let ge = 0; ge < U; ge++) {
    Le[0].push(ge);
    Le[1].push(Io * U + ge);
    Le[2].push(ge * U);
    Le[3].push(ge * U + Io);
  }
  Le.forEach((ge, Te) => {
    for (let pe = 0; pe < Io; pe++) {
      let re = ge[pe];
      let Ee = ge[pe + 1];
      let O = U * U + Te * U + pe;
      let De = O + 1;
      if (Te === 0 || Te === 3) {
        Re.push(re, Ee, O, Ee, De, O);
      } else {
        Re.push(re, O, Ee, Ee, O, De);
      }
    }
  });
  let oe = new BufferGeometry();
  oe.setAttribute('position', new BufferAttribute(C, 3));
  oe.setAttribute('color', new BufferAttribute($, 3));
  oe.setAttribute('normal', new BufferAttribute(le, 3));
  oe.setIndex(Re);
  let me = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    side: DoubleSide,
  });
  let Ie = new Mesh(N, me);
  let Ge = new Mesh(oe, me);
  let J = new Mesh(
    new PlaneGeometry(12000, 12000).rotateX(-Math.PI / 2),
    new MeshStandardMaterial({
      color: 2847639,
      roughness: 0.22,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    }),
  );
  J.position.y = f;
  let xe = new Group();
  xe.add(Ie, Ge, J);
  for (let ge of [Ie, Ge]) {
    ge.receiveShadow = true;
    ge.frustumCulled = false;
  }
  let Ce = null;
  let ye = null;
  let Pe = null;
  function He(ge) {
    let { ci, cj } = ye;
    let re = x0 + (ci - 8) * Ci;
    let Ee = z0 + (cj - 8) * Ci;
    for (let O = 0; O < ge && ye.fila < U; O++, ye.fila++) {
      let De = ye.fila;
      let $e = Ee + De * qd;
      for (let z = 0; z < U; z++) {
        let R = (De * U + z) * 3;
        let D = re + z * qd;
        be[R] = D;
        be[R + 1] = S(D, $e);
        be[R + 2] = $e;
        T(D, $e, Oe, R);
      }
    }
    if (!(ye.fila < U)) {
      C.set(be);
      $.set(Oe);
      L(C, le, U, U, qd);
      Le.forEach((O, De) =>
        O.forEach(($e, z) => {
          let R = (U * U + De * U + z) * 3;
          C[R] = C[$e * 3];
          C[R + 1] = C[$e * 3 + 1] - PS;
          C[R + 2] = C[$e * 3 + 2];
          for (let D = 0; D < 3; D++) {
            $[R + D] = $[$e * 3 + D];
            le[R + D] = le[$e * 3 + D];
          }
        }),
      );
      for (let O of ['position', 'color', 'normal']) {
        oe.attributes[O].needsUpdate = true;
      }
      Y(ci, cj);
      Ce = {
        ci,
        cj,
        x: re + Rg,
        z: Ee + Rg,
      };
      ye = null;
      Pe?.(Ce.x, Ce.z);
    }
  }
  function te(ge, Te, pe = false) {
    let re = Math.max(8, Math.min(v - 9, Math.round((ge - x0) / Ci)));
    let Ee = Math.max(8, Math.min(E - 9, Math.round((Te - z0) / Ci)));
    if (!ye && (!Ce || re !== Ce.ci || Ee !== Ce.cj)) {
      ye = {
        ci: re,
        cj: Ee,
        fila: 0,
      };
    }
    if (ye) {
      He(pe ? U : IS);
    }
  }
  return {
    grupo: xe,
    MAR: f,
    EX,
    limites: {
      x0: x0 + 60,
      x1: p - 60,
      z0: z0 + 60,
      z1: x - 60,
    },
    altura: S,
    alturaBase: g,
    relieve: b,
    cada: te,
    muestra: y,
    listo(ge, Te) {
      _ = ge;
      Pe = Te;
      V();
    },
  };
}
export { crearTerreno, ruidoValor };
