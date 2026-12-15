import { CanvasTexture, Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, SRGBColorSpace } from 'three';
import { constructorGeometria } from '../graficos/constructor.js';
import { azar } from '../util/azar.js';
const fM = 800;
const hM = 1200;
const lx = [
  15260085, 13230274, 15910821, 12178408, 15852960, 15120568, 14207208, 16052714, 11130575, 15906354, 5093036, 15037299,
  6600182, 16747109, 11457921,
];
const gt = {
  zinc: 9325370,
  zincGris: 9278361,
  blanco: 16052714,
  piedra: 12104358,
  pasto: 7316826,
  cancha: 5151301,
  linea: 16053492,
  madera: 8018492,
  metal: 10133670,
  rojo: 12597547,
  azul: 2051727,
  amarillo: 15320363,
};
const mM = Object.fromEntries(
  Object.entries({
    A: '.###. #...# #...# ##### #...# #...# #...#',
    B: '####. #...# #...# ####. #...# #...# ####.',
    C: '.#### #.... #.... #.... #.... #.... .####',
    D: '####. #...# #...# #...# #...# #...# ####.',
    E: '##### #.... #.... ####. #.... #.... #####',
    F: '##### #.... #.... ####. #.... #.... #....',
    G: '.#### #.... #.... #.### #...# #...# .####',
    H: '#...# #...# #...# ##### #...# #...# #...#',
    I: '##### ..#.. ..#.. ..#.. ..#.. ..#.. #####',
    J: '..### ...#. ...#. ...#. ...#. #..#. .##..',
    K: '#...# #..#. #.#.. ##... #.#.. #..#. #...#',
    L: '#.... #.... #.... #.... #.... #.... #####',
    M: '#...# ##.## #.#.# #.#.# #...# #...# #...#',
    N: '#...# ##..# #.#.# #..## #...# #...# #...#',
    O: '.###. #...# #...# #...# #...# #...# .###.',
    P: '####. #...# #...# ####. #.... #.... #....',
    Q: '.###. #...# #...# #...# #.#.# #..#. .##.#',
    R: '####. #...# #...# ####. #.#.. #..#. #...#',
    S: '.#### #.... #.... .###. ....# ....# ####.',
    T: '##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..',
    U: '#...# #...# #...# #...# #...# #...# .###.',
    V: '#...# #...# #...# #...# #...# .#.#. ..#..',
    W: '#...# #...# #...# #.#.# #.#.# ##.## #...#',
    X: '#...# #...# .#.#. ..#.. .#.#. #...# #...#',
    Y: '#...# #...# .#.#. ..#.. ..#.. ..#.. ..#..',
    Z: '##### ....# ...#. ..#.. .#... #.... #####',
  }).map(([a, e]) => [a, e.replace(/ /g, '')]),
);
const cx = [15022389, 16485376, 16635957, 4431943, 2001125, 9315498, 14162784, 44225];
const dx = a =>
  (a.n || a.k)
    .split(' · ')[0]
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
function xh(a, e, t, n, i, o, r, s, l, c) {
  let u = Math.atan2(i, o);
  let d = o;
  let f = -i;
  let p = r.length;
  let x = (p * 6 - 1) * s;
  [...r].forEach((y, m) => {
    let h = mM[y];
    if (!h) {
      return;
    }
    let _ = new Map();
    let b = [];
    for (let g = 0; g <= 7; g++) {
      let S = new Set();
      for (let A = 0; A < 5 && g < 7; A++) {
        if (h[g * 5 + A] !== '#') {
          continue;
        }
        let T = 1;
        while (A + T < 5 && h[g * 5 + A + T] === '#') {
          T++;
        }
        S.add(A + ',' + T);
        A += T - 1;
      }
      for (let [A, T] of _) {
        if (!S.has(A)) {
          b.push(T);
          _.delete(A);
        }
      }
      for (let A of S) {
        if (_.has(A)) {
          _.get(A).f1 = g;
        } else {
          let [T, v] = A.split(',').map(Number);
          _.set(A, {
            c: T,
            l: v,
            f0: g,
            f1: g,
          });
        }
      }
    }
    for (let g of b) {
      let S = -x / 2 + (m * 6 + g.c + g.l / 2) * s;
      a.caja(e + d * S, t + (6 - g.f1) * s, n + f * S, g.l * s, (g.f1 - g.f0 + 1) * s, l, c(m), u);
    }
  });
}
const gM = new Color();
const ol = (a, e) => gM.set(a).multiplyScalar(e).getHex();
function xM(a, e, t, n, i, o, r, s, l, c, u, d, { alt, libre }) {
  let x = Math.cos(r);
  let y = Math.sin(r);
  let m = (E, M) => [e + E * x + M * y, n - E * y + M * x];
  let h = s * 3 - 0.2 + 0.3;
  let _ = o / 2;
  a.caja(e, t, n, i + 0.1, 0.85, o + 0.1, ol(l, 0.72), r);
  a.caja(e, t + h - 0.16, n, i + 0.16, 0.18, o + 0.16, gt.blanco, r);
  a.caja(e, t + h, n, i + 0.7, 0.1, o + 0.7, ol(c, 0.8), r, {
    techo: c,
  });
  let b = (d() - 0.5) * i * 0.3;
  let [g, S] = m(b, _ + 0.03);
  a.caja(g, t + 0.3, S, 1, 2.15, 0.08, u ? 3104650 : gt.madera, r);
  if (u) {
    let [E, M] = m(0, _ + 0.6);
    a.caja(E, t + 2.75, M, i * 0.85, 0.08, 1.2, gt.rojo, r);
  }
  for (let E = 0; E < s; E++) {
    for (let M of [-i * 0.3, i * 0.3]) {
      if (E === 0 && Math.abs(M - b) < 1.4) {
        continue;
      }
      let [I, P] = m(M, _ + 0.03);
      let [G, N] = m(M, _ + 0.07);
      let L = t + 0.3 + 1.05 + E * 3;
      a.caja(I, L, P, 1.45, 1.3, 0.06, gt.blanco, r);
      a.caja(G, L + 0.1, N, 1.2, 1.1, 0.05, 6982308, r);
      for (let V of [-0.4, 0, 0.4]) {
        let [Y, U] = m(M + V, _ + 0.12);
        a.caja(Y, L - 0.05, U, 0.025, 1.3, 0.025, 4868682, r);
      }
    }
  }
  let A = (E, M, I, P, G) => {
    a.quad(E, M, I, P, G);
    a.quad(P, I, M, E, G);
  };
  let T = (E, M, I) => {
    let [P, G] = m(E, M);
    return [P, t + h + 0.1 + I, G];
  };
  if (!u && d() < 0.4) {
    let E = i / 2 + 0.35;
    let M = _ + 0.35;
    let I = 1.3;
    A(T(E, -M, 0), T(E, M, 0), T(0, M, I), T(0, -M, I), c);
    A(T(-E, M, 0), T(-E, -M, 0), T(0, -M, I), T(0, M, I), c);
    A(T(-E, M, 0), T(E, M, 0), T(0, M, I), T(0, M, I), ol(c, 0.85));
    A(T(E, -M, 0), T(-E, -M, 0), T(0, -M, I), T(0, -M, I), ol(c, 0.85));
  } else if (d() < 0.3) {
    let [E, M] = m(i * 0.25, -o * 0.25);
    a.caja(E, t + h + 0.1, M, 1.1, 1.3, 1.1, 2832970, r);
  }
  if (u) {
    let [E, M] = m(0, _ + 0.2);
    a.caja(E, t + h + 0.1, M, i * 0.7, 0.9, 0.1, gt.blanco, r);
    a.caja(E, t + h + 0.1, M, i * 0.7, 0.3, 0.12, gt.azul, r);
    let [I, P] = m(b + 1.5, _ + 0.5);
    a.caja(I, t + 0.3, P, 1, 0.9, 0.6, gt.rojo, r);
    a.caja(I, t + 1.2, P, 1.04, 0.08, 0.64, gt.blanco, r);
    return;
  }
  let v = [gt.rojo, gt.amarillo, 15231654, 16052714];
  for (let E of [-i * 0.38, i * 0.38]) {
    let [M, I] = m(E, _ + 1.1);
    a.caja(M, t + 0.3, I, 1.1, 0.75, 0.9, 4099649, r);
    for (let P = 0; P < 3; P++) {
      let [G, N] = m(E + (P - 1) * 0.35, _ + 1.1 + (d() - 0.5) * 0.5);
      a.caja(G, t + 1, N, 0.18, 0.18, 0.18, v[Math.floor(d() * 4)], r);
    }
  }
  if (d() < 0.35) {
    let [E, M] = m(0, _ + 1.1);
    a.caja(E, t + 2.8, M, i * 0.9, 0.1, 2.2, ol(c, 0.8), r, {
      techo: c,
    });
    for (let I of [-i * 0.42, i * 0.42]) {
      let [P, G] = m(I, _ + 2);
      a.caja(P, t + 0.3, G, 0.14, 2.5, 0.14, gt.blanco, r);
    }
  }
  if (d() < 0.65) {
    let E = d() < 0.5 ? gt.blanco : 2369580;
    let M = i / 2 + 0.6;
    for (let I = -M; I <= M + 0.01; I += 1.4) {
      let [P, G] = m(I, _ + 3.2);
      if (
        libre(P, G) &&
        (a.caja(P, alt(P, G) - 0.1, G, 0.1, 0.9, 0.1, E, r), I < M - 0.01 && Math.abs(I + 0.7 - b) > 0.9)
      ) {
        let [N, L] = m(I + 0.7, _ + 3.2);
        a.caja(N, alt(N, L) + 0.5, L, 1.4, 0.07, 0.05, E, r);
      }
    }
  }
}
function crearPueblos(a, e, t) {
  let n = new Group();
  let i = {
    dist: 0,
  };
  let o = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.85,
  });
  let r = a
    .filter(f => f.r > 0 || vh[f.k])
    .map(f => ({
      ...f,
      malla: null,
      cajas: [],
    }));
  function s(f, p, x, y, m, h, _ = 4, b = 0) {
    if (f.r && Math.hypot(p - f.x, x - f.z) > f.r - 8 + b) {
      return null;
    }
    let g = Math.cos(h);
    let S = Math.sin(h);
    let A = [];
    for (let [v, E] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
      [0, 0],
    ]) {
      let M = p + ((v * y) / 2) * g + ((E * m) / 2) * S;
      let I = x - ((v * y) / 2) * S + ((E * m) / 2) * g;
      if (t.cerca(M, I, i).dist < t.MEDIO + _) {
        return null;
      }
      A.push(e.altura(M, I));
    }
    let T = Math.min(...A);
    if (Math.max(...A) - T > 1) {
      return null;
    } else {
      return T - 0.3;
    }
  }
  function l(f) {
    let p = constructorGeometria();
    let x = azar([...f.k].reduce((T, v) => (T * 31 + v.charCodeAt(0)) | 0, 7));
    let y = [];
    let m = t.cerca(f.x, f.z, i).dist < f.r ? Math.atan2(i.tx, i.tz) : x() * Math.PI;
    let h = (T, v, E, M, I, P, G, N = G, L, V) => {
      let Y = s(f, T, v, E, M, I, L, V);
      if (Y === null) {
        return false;
      } else {
        p.caja(T, Y, v, E, P + 0.3, M, G, I, {
          techo: N,
        });
        y.push({
          x: T,
          z: v,
          c: Math.cos(I),
          s: Math.sin(I),
          hx: E / 2,
          hz: M / 2,
        });
        return Y;
      }
    };
    let _ = (T, v, E, M, I, P, G) => {
      let N = Math.cos(I);
      let L = Math.sin(I);
      let V = (Y, U) => [T + Y * N + U * L, G, v - Y * L + U * N];
      p.quad(V(-E / 2, -M / 2), V(-E / 2, M / 2), V(E / 2, M / 2), V(E / 2, -M / 2), P);
    };
    let b = {
      alt: e.altura,
      libre: (T, v) => t.cerca(T, v, i).dist > t.MEDIO + 1.5,
    };
    let g = (T, v) => [f.x + T * Math.cos(m) + v * Math.sin(m), f.z - T * Math.sin(m) + v * Math.cos(m)];
    if (f.r) {
      let T = t.cerca(...g(18, 0), i).dist > t.cerca(...g(-18, 0), i).dist ? 1 : -1;
      let v = t.MEDIO;
      let E = T * 17;
      let M = f.r - 4;
      let I = [];
      let P = (D, j, q, ie, ve) => {
        p.quad(D, j, q, ie, ve);
        p.quad(ie, q, j, D, ve);
      };
      let G = (D, j, q, ie, ve) =>
        y.push({
          x: D,
          z: j,
          c: Math.cos(ve),
          s: Math.sin(ve),
          hx: q / 2,
          hz: ie / 2,
        });
      let N = (D, j, q, ie) => I.push([Math.min(D, j), Math.max(D, j), Math.min(q, ie), Math.max(q, ie)]);
      let L = (D, j, q, ie) => !I.some(ve => D < ve[1] && j > ve[0] && q < ve[3] && ie > ve[2]);
      let V = (D, j, q, ie, ve, w, B = 0.12) => {
        let k = q - D;
        let ne = ie - j;
        let Q = Math.hypot(k, ne);
        let ce = Math.max(1, Math.ceil(Q / 5));
        let we = ((-ne / Q) * ve) / 2;
        let Se = ((k / Q) * ve) / 2;
        let Ae = (ue, ae) => {
          let [se, Me] = g(D + k * ue + we * ae, j + ne * ue + Se * ae);
          return [se, e.altura(se, Me) + B, Me];
        };
        for (let ue = 0; ue < ce; ue++) {
          P(Ae(ue / ce, -1), Ae((ue + 1) / ce, -1), Ae((ue + 1) / ce, 1), Ae(ue / ce, 1), w);
        }
        let X = ve / 2;
        if (ne) {
          N(D - X, D + X, j, ie);
        } else {
          N(D, q, j - X, j + X);
        }
      };
      let Y = (D, j) => {
        let q = 0;
        while (q < 30 && t.cerca(...g(D * q, j), i).dist < v + 1.7) {
          q += 0.5;
        }
        return D * q;
      };
      let U = [
        {
          eje: 'v',
          U: 0,
          V0: -M,
          V1: M,
          h: v + 1.7,
          tienda: 0.2,
        },
      ];
      for (let D of [14, -14]) {
        for (let j of [-1, 1]) {
          let q = Math.sqrt(Math.max(0, M * M - D * D));
          let ie = Y(j, D);
          if (!(q - Math.abs(ie) < 8)) {
            V(ie, D, j * q, D, 5, 5593180, 0.17);
            U.push({
              eje: 'u',
              V: D,
              U0: Math.min(ie, j * q),
              U1: Math.max(ie, j * q),
              h: 2.5,
              tienda: 0.15,
            });
          }
        }
      }
      for (let D of [T * 33, -T * 36]) {
        let j = Math.sqrt(Math.max(0, M * M - D * D));
        if (!(j < 14)) {
          V(D, -j, D, j, 4.5, 11049086);
          U.push({
            eje: 'v',
            U: D,
            V0: -j,
            V1: j,
            h: 2.25,
            tienda: 0.06,
          });
        }
      }
      let [W, C] = g(E, 0);
      let $ = s(f, W, C, 22, 22, m, 2) ?? e.altura(W, C) - 0.3;
      let le = $ + 0.32;
      N(E - 12, E + 12, -12, 12);
      _(W, C, 22, 22, m, gt.pasto, le);
      let be = (D, j) => g(E + D, j);
      let Oe = (D, j, q, ie) => {
        let [ve, w] = be(D, j);
        _(ve, w, q, ie, m, 14209732, $ + 0.37);
      };
      Oe(0, 0, 22, 2.2);
      Oe(0, 0, 2.2, 22);
      Oe(0, 10.1, 22, 1.6);
      Oe(0, -10.1, 22, 1.6);
      Oe(10.1, 0, 1.6, 22);
      Oe(-10.1, 0, 1.6, 22);
      for (let [D, j, q, ie] of [
        [0, 11.1, 22.2, 0.2],
        [0, -11.1, 22.2, 0.2],
        [11.1, 0, 0.2, 22.2],
        [-11.1, 0, 0.2, 22.2],
      ]) {
        let [ve, w] = be(D, j);
        p.caja(ve, $, w, q, 0.62, ie, 13617338, m);
      }
      let [Re, Le] = be(0, 0);
      let oe = -m + Math.PI / 8;
      p.poligono(Re, Le, 3.5, 8, $, le + 0.3, 13617338, 13617338, oe);
      p.poligono(Re, Le, 3.1, 8, le + 0.3, le + 0.7, gt.blanco, 13208427, oe);
      for (let D = 0; D < 8; D++) {
        let j = oe - (D * Math.PI) / 4;
        let q = j - Math.PI / 8;
        p.caja(Re + Math.cos(j) * 2.85, le + 0.7, Le + Math.sin(j) * 2.85, 0.18, 2.5, 0.18, gt.blanco);
        if (D !== 0) {
          p.caja(
            Re + Math.cos(q) * 2.63,
            le + 1.5,
            Le + Math.sin(q) * 2.63,
            2.1,
            0.08,
            0.06,
            gt.blanco,
            -q + Math.PI / 2,
          );
        }
      }
      p.poligono(Re, Le, 3.15, 8, le + 3.2, le + 3.6, 3046735, 3046735, oe);
      p.cono(Re, Le, 3.7, 8, le + 3.6, 2, gt.rojo, oe);
      p.caja(Re, le + 5.5, Le, 0.12, 0.7, 0.12, gt.amarillo);
      G(Re, Le, 6.4, 6.4, m);
      let [me, Ie] = be(0, -6.5);
      p.poligono(me, Ie, 1.6, 10, $, le + 0.45, gt.piedra);
      p.poligono(me, Ie, 1.4, 10, le + 0.45, le + 0.47, 5219281);
      p.poligono(me, Ie, 0.25, 6, le + 0.47, le + 1.3, gt.piedra);
      p.poligono(me, Ie, 0.7, 10, le + 1.3, le + 1.45, gt.piedra);
      p.poligono(me, Ie, 0.6, 10, le + 1.45, le + 1.47, 5219281);
      p.poligono(me, Ie, 0.07, 6, le + 1.47, le + 2.1, 12575730);
      G(me, Ie, 3.2, 3.2, m);
      let Ge = [gt.rojo, gt.amarillo, 15231654, 10181046, gt.blanco, 15965202];
      for (let [D, j] of [
        [-4.8, 4.8],
        [4.8, 4.8],
        [-4.8, -4.8],
        [4.8, -4.8],
      ]) {
        let [q, ie] = be(D, j);
        let ve = m + (D * j > 0 ? Math.PI / 4 : -Math.PI / 4);
        p.caja(q, $, ie, 2.8, 0.75, 1.1, 11887901, ve);
        p.caja(q, $ + 0.75, ie, 2.5, 0.12, 0.85, 4099649, ve);
        for (let w = 0; w < 8; w++) {
          let B = ((w % 4) - 1.5) * 0.6;
          let k = w < 4 ? -0.2 : 0.2;
          p.caja(
            q + B * Math.cos(ve) + k * Math.sin(ve),
            $ + 0.87,
            ie - B * Math.sin(ve) + k * Math.cos(ve),
            0.2,
            0.2,
            0.2,
            Ge[Math.floor(x() * 6)],
            ve,
          );
        }
      }
      let J = [
        [14239775, 15229994, 15764028],
        [14725660, 15909424, 16242778],
        [8215480, 9333960, 11045851],
        [3107635, 4099649, 5810250],
      ];
      [
        [-7, -7],
        [7, -7],
        [-7, 7],
        [7, 7],
        [-8.4, 3.6],
        [8.4, -3.6],
        [3.6, 8.4],
        [-3.6, -8.4],
      ].forEach(([D, j], q) => {
        let [ie, ve] = be(D, j);
        let w = J[q % 4];
        let B = q < 4 ? 1 : 0.8;
        p.caja(ie, $, ve, 0.45, 3, 0.45, 5916210, m);
        p.caja(ie, $ + 2.6, ve, B * 3.4, 1.2, B * 3.4, w[0], m);
        p.caja(ie + 0.3, $ + 3.6, ve - 0.2, B * 2.6, 1.1, B * 2.6, w[1], m + 0.4);
        p.caja(ie - 0.2, $ + 4.6, ve + 0.2, B * 1.5, 0.9, B * 1.5, w[2], m + 0.8);
        G(ie, ve, 0.6, 0.6, m);
      });
      for (let [D, j, q] of [
        [0, 6.3, 0],
        [6.3, 0, 1],
        [-6.3, 0, 1],
        [-4.5, 9.1, 0],
        [4.5, 9.1, 0],
        [-4.5, -9.1, 0],
        [4.5, -9.1, 0],
      ]) {
        let [ie, ve] = be(D, j);
        let w = m + (q * Math.PI) / 2;
        p.caja(ie, $ + 0.75, ve, 1.7, 0.08, 0.5, gt.madera, w);
        p.caja(ie, $ + 1, ve, 1.7, 0.5, 0.06, gt.madera, w);
        for (let B of [-0.7, 0.7]) {
          let k = Math.cos(w);
          let ne = Math.sin(w);
          p.caja(ie + B * k, $ + 0.3, ve - B * ne, 0.08, 0.5, 0.4, gt.metal, w);
        }
      }
      for (let [D, j] of [
        [-10.1, 0],
        [10.1, 0],
        [0, -10.1],
        [0, 10.1],
        [-10.1, -10.1],
        [10.1, -10.1],
        [-10.1, 10.1],
        [10.1, 10.1],
      ]) {
        let [q, ie] = be(D, j);
        p.caja(q, $ + 0.3, ie, 0.12, 3.6, 0.12, 2830131);
        p.caja(q, $ + 3.7, ie, 0.45, 0.45, 0.45, 16771488);
        p.caja(q, $ + 4.15, ie, 0.6, 0.1, 0.6, 2830131);
      }
      {
        let D = dx(f);
        let j = Math.min(0.314, 21 / (D.length * 6 - 1));
        let q = (D.length * 6 - 1) * j;
        let [ie, ve] = be(-T * 9.4, 0);
        let w = -T * Math.cos(m);
        let B = T * Math.sin(m);
        let k = Math.atan2(w, B);
        p.caja(ie, $, ve, q + 0.8, le + 0.3 - $, 0.9, 13617338, k);
        xh(p, ie, le + 0.3, ve, w, B, D, j, 0.5, ne => cx[ne % cx.length]);
        G(ie, ve, q + 0.8, 0.9, k);
      }
      for (let D = 0; D < 8; D++) {
        let j = x() * 6.28;
        let q = 2.1 + x() * 1.6;
        let [ie, ve] = be(Math.cos(j) * q, -6.5 + Math.sin(j) * q);
        let w = x() * 6.28;
        p.caja(ie, le + 0.05, ve, 0.14, 0.14, 0.28, 9344156, w);
        p.caja(ie + Math.sin(w) * 0.15, le + 0.14, ve + Math.cos(w) * 0.15, 0.1, 0.1, 0.1, 6186608, w);
      }
      {
        let [D, j] = be(3.2, -2.6);
        let q = m + 2.2;
        let ie = (ne, Q) => [D + ne * Math.cos(q) + Q * Math.sin(q), j - ne * Math.sin(q) + Q * Math.cos(q)];
        let ve = 10514492;
        let w = 7227942;
        p.caja(D, le, j, 0.34, 0.3, 0.72, ve, q);
        for (let [ne, Q] of [
          [-0.13, 0.3],
          [0.13, 0.3],
        ]) {
          let [ce, we] = ie(ne, Q);
          p.caja(ce, le, we, 0.09, 0.12, 0.3, ve, q);
        }
        let [B, k] = ie(0, 0.42);
        p.caja(B, le + 0.18, k, 0.26, 0.26, 0.28, ve, q);
        [B, k] = ie(0, 0.6);
        p.caja(B, le + 0.2, k, 0.14, 0.12, 0.14, w, q);
        for (let ne of [-0.1, 0.1]) {
          [B, k] = ie(ne, 0.4);
          p.caja(B, le + 0.42, k, 0.07, 0.12, 0.07, w, q);
        }
        [B, k] = ie(0.08, -0.5);
        p.caja(B, le + 0.05, k, 0.06, 0.06, 0.32, ve, q + 0.5);
      }
      {
        let [D, j] = be(-T * 9, 2.6);
        p.caja(D, le + 0.25, j, 1.2, 0.8, 0.7, gt.blanco, m);
        p.caja(D, le + 0.25, j, 1.24, 0.2, 0.74, 3108789, m);
        for (let q of [-0.4, 0.4]) {
          p.caja(D + q * Math.cos(m), le, j - q * Math.sin(m), 0.3, 0.3, 0.76, 2369580, m);
        }
        p.caja(D, le + 1.05, j, 0.05, 1.1, 0.05, gt.metal);
        p.cono(D, j, 1, 8, le + 2.1, 0.45, 15158332);
      }
      let xe = f.k === 'cartago';
      let Ce = xe ? 17 : 10;
      let ye = xe ? 32 : 18;
      let Pe = xe ? 12 : 7.5;
      let He = 18.2;
      let te = xe ? 15591386 : [gt.blanco, 15983283, 13624306][Math.floor(x() * 3)];
      let ge = xe ? 12168856 : [3108789, 13214247, 11549230][Math.floor(x() * 3)];
      let Te = xe ? 7109257 : 11549230;
      let pe = 1;
      let re = null;
      for (let D of [1, -1]) {
        let [j, q] = g(E, D * (He + ye / 2));
        re = s(f, j, q, Ce, ye, m, 2, 14);
        if (re !== null) {
          pe = D;
          break;
        }
      }
      if (re !== null) {
        N(E - Ce / 2 - 2, E + Ce / 2 + 2, pe * 12, pe * (He + ye + 2));
        let D = re + 0.3;
        let j = (ue, ae) => g(E + ue, pe * (He + ae));
        let q = (ue, ae, se) => {
          let [Me, K] = j(ue, ae);
          return [Me, D + se, K];
        };
        let ie = (ue, ae, se, Me, K, Ue, Ne) => {
          let [ft, ht] = j(ue, ae);
          p.caja(ft, D + se, ht, Me, K, Ue, Ne, m);
        };
        let ve = (ue, ae, se, Me, K, Ue, Ne = false) => {
          for (let ft = 0; ft < K; ft++) {
            let ht = ((Ne ? Math.PI : Math.PI * 2) * ft) / K;
            let Ft = ((Ne ? Math.PI : Math.PI * 2) * (ft + 1)) / K;
            P(
              q(ue, ae, se),
              q(ue + Me * Math.cos(ht), ae, se + Me * Math.sin(ht)),
              q(ue + Me * Math.cos(Ft), ae, se + Me * Math.sin(Ft)),
              q(ue + Me * Math.cos(Ft), ae, se + Me * Math.sin(Ft)),
              Ue[ft % Ue.length],
            );
          }
        };
        let [w, B] = j(0, ye / 2);
        p.caja(w, re, B, Ce, Pe + 0.3, ye, te, m);
        G(w, B, Ce, ye, m);
        ie(0, ye / 2, Pe - 0.3, Ce + 0.3, 0.4, ye + 0.3, ge);
        let k = Ce / 2 + 0.5;
        let ne = Ce * 0.32;
        P(q(k, -0.5, Pe), q(k, ye + 0.5, Pe), q(0, ye + 0.5, Pe + ne), q(0, -0.5, Pe + ne), Te);
        P(q(-k, ye + 0.5, Pe), q(-k, -0.5, Pe), q(0, -0.5, Pe + ne), q(0, ye + 0.5, Pe + ne), Te);
        for (let ue of [-0.05, ye + 0.05]) {
          P(q(-Ce / 2, ue, Pe), q(Ce / 2, ue, Pe), q(0, ue, Pe + ne - 0.3), q(0, ue, Pe + ne - 0.3), te);
        }
        for (let ue = 0; ue < 3; ue++) {
          ie(
            0,
            (xe ? 0 : -0.5) - (1.2 - ue * 0.4) / 2 - 0.05,
            -0.3,
            Ce * 0.7 - ue * 0.8,
            0.3 + (ue + 1) * 0.17,
            1.2 - ue * 0.4,
            gt.piedra,
          );
        }
        for (let ue of [-Ce / 2 + 0.3, -Ce / 6, Ce / 6, Ce / 2 - 0.3]) {
          ie(ue, -0.1, 0, 0.55, Pe, 0.3, ge);
        }
        let Q = xe ? 1.7 : 1.2;
        let ce = xe ? 0 : -0.5;
        ie(0, ce - 0.1, 0, Q * 2 + 0.5, 3.35, 0.1, ge);
        ve(0, ce - 0.16, 3.1, Q + 0.25, 8, [ge], true);
        ie(0, ce - 0.17, 0, Q * 2, 3.1, 0.1, 5913122);
        ve(0, ce - 0.23, 3.1, Q, 8, [5913122], true);
        let we = [3043280, 12597547, 15909424, 3055195, 9323693];
        ve(0, ce - 0.12, Pe * 0.72 + 0.4, (xe ? 1.8 : 1) + 0.25, 12, [ge]);
        ve(0, ce - 0.18, Pe * 0.72 + 0.4, xe ? 1.8 : 1, 12, we);
        for (let ue of [-1, 1]) {
          for (let ae = 4; ae < ye - 2; ae += 4.5) {
            let se = ue * (Ce / 2 + 0.06);
            let Me = 2.2;
            let K = Pe * 0.62;
            let Ue = we[Math.floor(x() * 5)];
            let Ne = we[Math.floor(x() * 5)];
            let [ft, ht] = j((ue * Ce) / 2, ae);
            p.caja(ft, D + Me - 0.2, ht, 0.14, K - Me + 1, 1.5, ge, m);
            let Ft = (qt, Yn, da) =>
              P(
                q(se + ue * 0.02, ae - 0.5, qt),
                q(se + ue * 0.02, ae + 0.5, qt),
                q(se + ue * 0.02, ae + 0.5, Yn),
                q(se + ue * 0.02, ae - 0.5, Yn),
                da,
              );
            Ft(Me, (Me + K) / 2, Ue);
            Ft((Me + K) / 2, K, Ne);
            for (let qt = 0; qt < 6; qt++) {
              let Yn = (Math.PI * qt) / 6;
              let da = (Math.PI * (qt + 1)) / 6;
              P(
                q(se + ue * 0.03, ae, K),
                q(se + ue * 0.03, ae + Math.cos(Yn) * 0.5, K + Math.sin(Yn) * 0.5),
                q(se + ue * 0.03, ae + Math.cos(da) * 0.5, K + Math.sin(da) * 0.5),
                q(se + ue * 0.03, ae + Math.cos(da) * 0.5, K + Math.sin(da) * 0.5),
                gt.amarillo,
              );
            }
          }
        }
        let Se = 3.6;
        let Ae = Pe + (xe ? 5 : 3.5);
        let X = 3.2;
        for (let ue of xe ? [-(Ce / 2 - Se / 2 + 0.4), Ce / 2 - Se / 2 + 0.4] : [0]) {
          let ae = Se / 2 - 0.5;
          let [se, Me] = j(ue, ae);
          p.caja(se, re, Me, Se, Ae + 0.3, Se, te, m);
          G(se, Me, Se, Se, m);
          for (let ht of [Pe - 0.3, Ae - 0.3]) {
            ie(ue, ae, ht, Se + 0.3, 0.35, Se + 0.3, ge);
          }
          for (let [ht, Ft] of [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ]) {
            ie(ue + ht * (Se / 2 - 0.35), ae + Ft * (Se / 2 - 0.35), Ae, 0.7, X, 0.7, te);
          }
          ie(ue, ae, Ae + X, Se + 0.3, 0.45, Se + 0.3, ge);
          let [K, Ue] = j(ue, ae);
          p.poligono(K, Ue, 0.55, 8, D + Ae + 0.9, D + Ae + 1.7, 12092971);
          p.cono(K, Ue, 0.55, 8, D + Ae + 1.7, 0.35, 12092971);
          p.caja(K, D + Ae + 1.9, Ue, 0.08, X - 1.9, 0.08, 2830131);
          ve(ue, ae - Se / 2 - 0.03, Ae - 1.6, 0.75, 12, [16052714]);
          ie(ue, ae - Se / 2 - 0.06, Ae - 1.65, 0.08, 0.55, 0.04, 1710618);
          ie(ue + 0.2, ae - Se / 2 - 0.07, Ae - 1.65, 0.4, 0.08, 0.04, 1710618);
          let Ne = D + Ae + X + 0.45;
          if (xe) {
            p.poligono(K, Ue, 1.6, 8, Ne, Ne + 1.2, te, te, -m + Math.PI / 8);
            p.cono(K, Ue, 1.8, 8, Ne + 1.2, 2.6, Te, -m + Math.PI / 8);
          } else {
            p.cono(K, Ue, (Se / 2 + 0.1) * Math.SQRT2, 4, Ne, 4.2, Te, -m + Math.PI / 4);
          }
          let ft = Ne + (xe ? 3.8 : 4.2);
          p.caja(K, ft - 0.1, Ue, 0.14, 1.6, 0.14, gt.amarillo, m);
          ie(ue, ae, ft + 0.9 - D, 0.9, 0.14, 0.14, gt.amarillo);
        }
        if (xe) {
          let [ue, ae] = j(0, ye * 0.66);
          let se = D + Pe + ne - 0.6;
          p.poligono(ue, ae, 3.3, 12, D + Pe, se + 2.4, te, te);
          p.poligono(ue, ae, 3.5, 12, se + 2.4, se + 2.7, ge, ge);
          p.poligono(ue, ae, 3.1, 12, se + 2.7, se + 3.6, Te);
          p.poligono(ue, ae, 2.5, 12, se + 3.6, se + 4.4, Te);
          p.poligono(ue, ae, 1.6, 12, se + 4.4, se + 5, Te);
          p.poligono(ue, ae, 0.5, 8, se + 5, se + 6.1, te);
          p.cono(ue, ae, 0.6, 8, se + 6.1, 0.7, Te);
          p.caja(ue, se + 6.8, ae, 0.14, 1.4, 0.14, gt.amarillo, m);
          let [Me, K] = j(0, ye * 0.66);
          p.caja(Me, se + 7.6, K, 0.8, 0.14, 0.14, gt.amarillo, m);
        }
      }
      let Ee = E + T * 2;
      let O = -pe * 35.5;
      let [De, $e] = g(Ee, O);
      let z = s(f, De, $e, 20, 32, m, 2);
      if (z !== null) {
        N(Ee - 11, Ee + 11, O - 17, O + 17);
        _(De, $e, 20, 32, m, gt.cancha, z + 0.32);
        for (let q of [-1, 1]) {
          let [ie, ve] = g(Ee, O + q * 15.5);
          p.caja(ie, z + 0.3, ve, 6, 2.2, 0.12, gt.linea, m);
        }
        let [D, j] = g(Ee, O);
        _(D, j, 20, 0.25, m, gt.linea, z + 0.37);
      }
      let R = 0;
      for (let D of U) {
        for (let j of [-1, 1]) {
          let q = D.eje === 'v' ? D.V0 : D.U0;
          let ie = D.eje === 'v' ? D.V1 : D.U1;
          for (let ve = q + 4; ve < ie - 4 && R < 60;) {
            let w = 6 + x() * 3.5;
            let B = 7 + x() * 4;
            let k = D.h + 3.8;
            let ne = ve + w / 2;
            ve += w + 1.2 + x() * 3;
            let [Q, ce, we, Se] =
              D.eje === 'v'
                ? [D.U + j * k, D.U + j * (k + B), ne - w / 2, ne + w / 2]
                : [ne - w / 2, ne + w / 2, D.V + j * k, D.V + j * (k + B)];
            let Ae = Math.min(Q, ce) - 0.6;
            let X = Math.max(Q, ce) + 0.6;
            let ue = Math.min(we, Se) - 0.6;
            let ae = Math.max(we, Se) + 0.6;
            if (!L(Ae, X, ue, ae)) {
              continue;
            }
            let se = D.eje === 'v' ? m + (j > 0 ? -Math.PI / 2 : Math.PI / 2) : m + (j > 0 ? Math.PI : 0);
            let [Me, K] = g((Q + ce) / 2, (we + Se) / 2);
            let Ue = x() < 0.18 ? 2 : 1;
            let Ne = x() < D.tienda;
            let ft = Ne ? 15852960 : lx[Math.floor(x() * lx.length)];
            let ht = x() < 0.7 ? gt.zinc : gt.zincGris;
            let Ft = h(Me, K, w, B, se, Ue * 3 - 0.2, ft, ht, 4, 7);
            if (Ft !== false) {
              N(Ae, X, ue, ae);
              R++;
              xM(p, Me, Ft, K, w, B, se, Ue, ft, ht, Ne, x, b);
            }
          }
        }
      }
    }
    if (f.r) {
      let T = t.MEDIO;
      let v = (C, $, le, be, Oe) => {
        p.quad(C, $, le, be, Oe);
        p.quad(be, le, $, C, Oe);
      };
      for (let C of t.rutas) {
        for (let $ = 0; $ < C.X.length - 1; $++) {
          if (!(Math.hypot(C.X[$] - f.x, C.Z[$] - f.z) > f.r)) {
            for (let le of [-1, 1]) {
              let be = (Oe, Re) => [C.X[Oe] + C.NX[Oe] * le * Re, C.Y[Oe] + 0.08, C.Z[Oe] + C.NZ[Oe] * le * Re];
              v(be($, T + 0.3), be($ + 1, T + 0.3), be($ + 1, T + 1.7), be($, T + 1.7), 13223614);
            }
          }
        }
      }
      let E = dx(f);
      let M = Math.min(0.2, 8 / (E.length * 6 - 1));
      let I = 0.1;
      let P = Math.max((E.length * 6 - 1) * M, I * 65) + 0.8;
      let G = I * 7 + 0.25 + M * 7 + 0.6;
      for (let C of t.rutas) {
        let $ = be => Math.hypot(C.X[be] - f.x, C.Z[be] - f.z);
        let le = f.r + 130;
        if (C.X.some((be, Oe) => $(Oe) < f.r)) {
          for (let be = 0; be < C.X.length - 1; be++) {
            let Oe = $(be);
            let Re = $(be + 1);
            if ((Oe - le) * (Re - le) > 0 || Oe === Re) {
              continue;
            }
            let Le = Re < Oe ? 1 : -1;
            let oe = (C.X[be + 1] - C.X[be]) * Le;
            let me = (C.Z[be + 1] - C.Z[be]) * Le;
            let Ie = Math.hypot(oe, me) || 1;
            let Ge = -oe / Ie;
            let J = -me / Ie;
            let xe = -me / Ie;
            let Ce = oe / Ie;
            let ye = T + 4 + P / 2;
            let Pe = C.X[be] + xe * ye;
            let He = C.Z[be] + Ce * ye;
            let te = C.Y[be] + 2.2;
            let ge = Math.atan2(Ge, J);
            p.caja(Pe, te, He, P, G, 0.2, 1862458, ge);
            for (let re of [-1, 1]) {
              let Ee = Pe + J * re * (P / 2 - 0.6);
              let O = He - Ge * re * (P / 2 - 0.6);
              p.caja(
                Ee,
                Math.min(C.Y[be], e.altura(Ee, O)) - 0.6,
                O,
                0.2,
                te + 1 - Math.min(C.Y[be], e.altura(Ee, O)) + 0.6,
                0.2,
                10133670,
                ge,
              );
              y.push({
                x: Ee,
                z: O,
                c: Math.cos(ge),
                s: Math.sin(ge),
                hx: 0.15,
                hz: 0.15,
              });
            }
            let Te = Pe + Ge * 0.14;
            let pe = He + J * 0.14;
            xh(p, Te, te + 0.3 + M * 7 + 0.25, pe, Ge, J, 'BIENVENIDOS', I, 0.06, () => 16766287);
            xh(p, Te, te + 0.3, pe, Ge, J, E, M, 0.06, () => 16777215);
          }
        }
      }
      let N = yh(t, f.x, f.z);
      let L = 14;
      let V = N.x + Math.sin(N.rumbo) * L + N.nx * (T + 2.6);
      let Y = N.z + Math.cos(N.rumbo) * L + N.nz * (T + 2.6);
      let U = e.altura(V, Y) - 0.1;
      let W = N.rumbo;
      if (Math.hypot(N.x - f.x, N.z - f.z) < f.r) {
        p.caja(V, U + 2.4, Y, 1.5, 0.12, 3.2, gt.azul, W, {
          techo: gt.azul,
        });
        p.caja(V + N.nx * 0.6, U, Y + N.nz * 0.6, 0.08, 2.4, 3, 12572646, W);
        for (let le of [-1.5, 1.5]) {
          p.caja(V + Math.sin(W) * le, U, Y + Math.cos(W) * le, 0.1, 2.4, 0.1, gt.metal);
        }
        p.caja(V, U + 0.5, Y, 0.4, 0.08, 2.4, gt.madera, W);
        let C = V - N.nx * 2.2;
        let $ = Y - N.nz * 2.2;
        p.caja(C, U, $, 0.1, 2.8, 0.1, gt.metal);
        p.caja(C, U + 2.4, $, 0.1, 0.6, 0.7, gt.amarillo, W);
      }
    }
    vh[f.k]?.({
      s: f,
      a: p,
      cajas: y,
      sobre: h,
      carreteras: t,
      terreno: e,
      q: i,
    });
    let S = p.geometria();
    S.computeBoundingSphere();
    let A = new Mesh(S, o);
    A.castShadow = A.receiveShadow = true;
    A.matrixAutoUpdate = false;
    A.userData.centro = [f.x, f.z];
    f.malla = A;
    f.cajas = y;
    n.add(A);
  }
  function c(f) {
    n.remove(f.malla);
    f.malla.geometry.dispose();
    f.malla = null;
    f.cajas = [];
  }
  function u(f, p) {
    for (let x of r) {
      let y = Math.hypot(f - x.x, p - x.z);
      if (!x.malla && y < fM) {
        l(x);
      } else if (x.malla && y > hM) {
        c(x);
      }
    }
  }
  function d(f, p) {
    for (let x of r) {
      if (!!x.malla && !(Math.abs(f.x - x.x) > x.r + 90) && !(Math.abs(f.z - x.z) > x.r + 90)) {
        for (let y of x.cajas) {
          let m = f.x - y.x;
          let h = f.z - y.z;
          let _ = m * y.c - h * y.s;
          let b = m * y.s + h * y.c;
          let g = y.hx + p;
          let S = y.hz + p;
          if (!(Math.abs(_) >= g) && !(Math.abs(b) >= S)) {
            if (g - Math.abs(_) < S - Math.abs(b)) {
              _ = Math.sign(_ || 1) * g;
            } else {
              b = Math.sign(b || 1) * S;
            }
            f.x = y.x + _ * y.c + b * y.s;
            f.z = y.z - _ * y.s + b * y.c;
          }
        }
      }
    }
    return f;
  }
  return {
    grupo: n,
    sitios: r,
    actualizar: u,
    empujar: d,
  };
}
function yh(a, e, t) {
  let n = null;
  let i = Infinity;
  for (let c of a.rutas) {
    for (let u = 0; u < c.X.length; u++) {
      let d = Math.hypot(c.X[u] - e, c.Z[u] - t);
      if (d < i) {
        i = d;
        n = {
          r: c,
          i: u,
        };
      }
    }
  }
  let { r: o, i: r } = n;
  let s = Math.min(o.X.length - 1, r + 1);
  let l = Math.max(0, s - 1);
  return {
    x: o.X[r],
    z: o.Z[r],
    y: o.Y[r],
    rumbo: Math.atan2(o.X[s] - o.X[l], o.Z[s] - o.Z[l]),
    nx: o.NX[r],
    nz: o.NZ[r],
  };
}
const bh = ({ s: a, a: e, cajas, carreteras }) => {
  let i = yh(carreteras, a.x, a.z);
  let o = carreteras.MEDIO + 6;
  let r = i.x + i.nx * o;
  let s = i.z + i.nz * o;
  e.caja(r, i.y, s, 6, 3.6, 16, 15131350, i.rumbo, {
    techo: 3104399,
  });
  cajas.push({
    x: r,
    z: s,
    c: Math.cos(i.rumbo),
    s: Math.sin(i.rumbo),
    hx: 3,
    hz: 8,
  });
  let l = i.x + i.nx * (carreteras.MEDIO + 1);
  let c = i.z + i.nz * (carreteras.MEDIO + 1);
  e.caja(l, i.y, c, 0.3, 1.2, 0.3, 15320363, i.rumbo);
  for (let u = 0; u < 6; u++) {
    let d = ((u + 0.5) / 6) * 2 * carreteras.MEDIO;
    e.caja(l - i.nx * d, i.y + 1.05, c - i.nz * d, 0.12, 0.12, 1.1, u % 2 ? 12597547 : 16053492, i.rumbo + Math.PI / 2);
  }
  for (let [u, d] of [
    [0, 2051727],
    [1, 16053492],
    [2, 12597547],
  ]) {
    let f = r + i.nx * 4 + Math.sin(i.rumbo) * (u * 2.4 - 2.4);
    let p = s + i.nz * 4 + Math.cos(i.rumbo) * (u * 2.4 - 2.4);
    e.caja(f, i.y, p, 0.1, 7, 0.1, 10133670);
    e.caja(f, i.y + 6, p + 0.5, 0.05, 1, 1.4, d, i.rumbo);
  }
};
const vh = {
  penasblancas: bh,
  canoas: bh,
  sixaola: bh,
};
vh.amistad = ({ s: a, a: e, carreteras }) => {
  let n = yh(carreteras, a.x, a.z);
  let i = Math.sin(n.rumbo);
  let o = Math.cos(n.rumbo);
  let r = carreteras.MEDIO + 0.6;
  for (let l of [-1, 1]) {
    for (let c = -40; c < 40; c += 4) {
      e.caja(n.x + i * c + n.nx * l * r, n.y + 0.1, n.z + o * c + n.nz * l * r, 0.25, 1.1, 4, 14277081, n.rumbo);
    }
  }
  e.caja(n.x + n.nx * (r + 1.2), n.y - 6, n.z + n.nz * (r + 1.2), 1.4, 30, 1.4, 15263976, n.rumbo);
  let s = [n.x + n.nx * (r + 1.2), n.y + 23, n.z + n.nz * (r + 1.2)];
  for (let l = -36; l <= 36; l += 6) {
    if (l) {
      let c = [n.x + i * l + n.nx * r, n.y + 1, n.z + o * l + n.nz * r];
      let u = d => [d[0], d[1] + 0.14, d[2]];
      e.quad(s, c, u(c), u(s), 16053492);
      e.quad(u(s), u(c), c, s, 16053492);
    }
  }
};
function crearRotulos(a) {
  let e = [...new Set(a.rutas.map(c => c.n.match(/Ruta (\d+)/)[1]))];
  let t = document.createElement('canvas');
  t.width = 512;
  t.height = 64;
  let n = t.getContext('2d');
  let i = 512 / e.length;
  n.font = 'bold 40px system-ui, Arial, sans-serif';
  n.textAlign = 'center';
  n.textBaseline = 'middle';
  e.forEach((c, u) => {
    n.fillStyle = '#1C6B3A';
    n.fillRect(u * i, 0, i, 64);
    n.fillStyle = '#fff';
    n.fillText(c, u * i + i / 2, 34);
    n.strokeStyle = '#fff';
    n.lineWidth = 3;
    n.strokeRect(u * i + 3, 3, i - 6, 58);
  });
  let o = constructorGeometria();
  let r = constructorGeometria();
  for (let c of a.rutas) {
    let u = e.indexOf(c.n.match(/Ruta (\d+)/)[1]);
    let d = u / e.length;
    let f = (u + 1) / e.length;
    for (let p = 25; p < c.X.length - 5; p += 50) {
      let x = a.MEDIO + 1.8;
      let y = c.X[p] - c.NX[p] * x;
      let m = c.Z[p] - c.NZ[p] * x;
      let h = c.Y[p];
      o.caja(y, h - 0.2, m, 0.12, 2.6, 0.12, 10133670);
      let _ = c.NZ[p];
      let b = -c.NX[p];
      let g = (S, A) => [y + c.NX[p] * S * 0.6 - _ * 0.08, h + A, m + c.NZ[p] * S * 0.6 - b * 0.08];
      r.quad(g(-1, 1.9), g(1, 1.9), g(1, 2.7), g(-1, 2.7), 16777215, [d, 0, f, 0, f, 1, d, 1]);
      r.quad(g(1, 1.9), g(-1, 1.9), g(-1, 2.7), g(1, 2.7), 16777215, [d, 0, f, 0, f, 1, d, 1]);
    }
  }
  let s = new Group();
  let l = new CanvasTexture(t);
  l.colorSpace = SRGBColorSpace;
  s.add(
    new Mesh(
      o.geometria(),
      new MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.6,
      }),
    ),
    new Mesh(
      r.geometria(),
      new MeshBasicMaterial({
        map: l,
      }),
    ),
  );
  s.traverse(c => {
    c.matrixAutoUpdate = false;
    c.updateMatrix();
    c.geometry?.computeBoundingSphere();
  });
  return s;
}
export { crearPueblos, crearRotulos };
