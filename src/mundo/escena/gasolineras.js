import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SRGBColorSpace,
} from 'three';
import { constructorGeometria } from '../graficos/constructor.js';
import { Zs, crearPoste } from './postes.js';
const bM = 38;
const vM = 5;
const yM = 250;
const fx = 800;
const _h = 900;
const ou = 10.5;
const hx = Zs(ou, -1, [6, 6.2, 6.4]);
const iu = 8;
function crearCascosUrbanos(a, e, t, n) {
  let i = t.filter(E => E.r > 0 || E.k === 'sanjose');
  let o = {};
  let r = null;
  function s() {
    if (r) {
      return r;
    }
    r = [];
    let E = 0;
    for (let M of a.rutas) {
      let I = 0;
      let P = -1;
      for (let G = 1; G < M.X.length; G++) {
        I += Math.hypot(M.X[G] - M.X[G - 1], M.Z[G] - M.Z[G - 1]);
        if (I < bM) {
          continue;
        }
        I = 0;
        let N = a.MEDIO + vM;
        let L = M.X[G] + M.NX[G] * N;
        let V = M.Z[G] + M.NZ[G] * N;
        let Y = i.reduce((W, C) => {
          let $ = Math.hypot(L - C.x, V - C.z);
          if ($ < yM && $ < (W?.d ?? 1000000000)) {
            return {
              k: C.k,
              d: $,
            };
          } else {
            return W;
          }
        }, null);
        if (!Y || n(L, V) || a.cerca(L, V, o).dist < a.MEDIO + 1.5) {
          P = -1;
          continue;
        }
        if (P < 0) {
          E++;
        }
        let U = Math.hypot(M.NX[G], M.NZ[G]) || 1;
        r.push({
          x: L,
          z: V,
          y: e(L, V),
          tx: -M.NZ[G] / U,
          tz: M.NX[G] / U,
          nx: M.NX[G] / U,
          nz: M.NZ[G] / U,
          run: E,
          cerca: Y.k,
        });
        P = G;
      }
    }
    return r;
  }
  let l = E => {
    let M = constructorGeometria();
    crearPoste(M, 0, 0, -0.3, 0, {
      H: ou,
      calle: -1,
      tel: [6, 6.2, 6.4],
      ...E,
    });
    return M.geometria();
  };
  let c = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
  });
  let u = E => {
    let M = new InstancedMesh(E, c, _h);
    M.count = 0;
    M.frustumCulled = false;
    return M;
  };
  let d = u(l({}));
  let f = u(
    l({
      extra: true,
      trafo: true,
    }),
  );
  let p = u(
    l({
      extra: true,
      reserva: true,
      cierre: true,
      calco: true,
    }),
  );
  let x = new Float32Array((_h + 8) * (hx.length * iu + 1) * 6);
  let y = new Float32Array(x.length);
  let m = new BufferGeometry();
  m.setAttribute('position', new BufferAttribute(x, 3));
  m.setAttribute('color', new BufferAttribute(y, 3));
  let h = new LineSegments(
    m,
    new LineBasicMaterial({
      vertexColors: true,
    }),
  );
  h.frustumCulled = false;
  m.setDrawRange(0, 0);
  let _ = new Group();
  _.add(d, f, p, h);
  let b = new Matrix4();
  let g = new Matrix4();
  let S = new Color();
  function A(E, M) {
    let I = 0;
    let P = 0;
    let G = 0;
    let N = 0;
    let L = null;
    let V = false;
    let Y = -1;
    let U = s();
    let W = (C, $, le, be) => {
      x[N + C] = $;
      x[N + C + 1] = le;
      x[N + C + 2] = be;
      y[N + C] = S.r;
      y[N + C + 1] = S.g;
      y[N + C + 2] = S.b;
    };
    for (let C of U) {
      Y++;
      let $ = Math.abs(C.x - E) <= fx && Math.abs(C.z - M) <= fx && I < _h;
      if (L && L.run === C.run && ($ || V)) {
        for (let [le, be, Oe, Re] of hx) {
          S.set(Re);
          let Le = le - be * Math.sin(L.incl ?? 0);
          let oe = le - be * Math.sin(C.incl ?? 0);
          for (let me = 0; me < iu; me++, N += 6) {
            for (let [Ie, Ge] of [
              [0, me / iu],
              [3, (me + 1) / iu],
            ]) {
              W(
                Ie,
                L.x + (C.x - L.x) * Ge + L.nx * Le + (C.nx * oe - L.nx * Le) * Ge,
                L.y + (C.y - L.y) * Ge + be - Oe * 0.6 * Math.sin(Math.PI * Ge),
                L.z + (C.z - L.z) * Ge + L.nz * Le + (C.nz * oe - L.nz * Le) * Ge,
              );
            }
          }
        }
      }
      V = $;
      if ($) {
        b.makeRotationY(Math.atan2(-C.nz, C.nx)).setPosition(C.x, C.y, C.z);
        if (C.incl) {
          b.multiply(g.makeRotationZ(C.incl));
        }
        d.setMatrixAt(I++, b);
        if (Y % 6 === 0) {
          f.setMatrixAt(P++, b);
        } else if (Y % 4 === 2) {
          p.setMatrixAt(G++, b);
        }
        let le = U[Y + 1];
        let be = L;
        let Oe = !be || be.run !== C.run;
        let Re = !le || le.run !== C.run;
        if (Oe !== Re) {
          let Le = Oe ? le : be;
          let oe = Math.hypot(C.x - Le.x, C.z - Le.z) || 1;
          let me = (C.x - Le.x) / oe;
          let Ie = (C.z - Le.z) / oe;
          S.set(2763824);
          W(0, C.x, C.y + ou - 0.6, C.z);
          W(3, C.x + me * 6, C.y, C.z + Ie * 6);
          N += 6;
        }
      }
      L = C;
    }
    d.count = I;
    f.count = P;
    p.count = G;
    for (let C of [d, f, p]) {
      C.instanceMatrix.needsUpdate = true;
    }
    m.setDrawRange(0, N / 3);
    m.attributes.position.needsUpdate = true;
    m.attributes.color.needsUpdate = true;
  }
  function T(E, M = 4) {
    let I = t.find(U => U.k === E);
    let P = s().filter(U => U.cerca === E);
    let G = U => Math.hypot(U.x - I.x, U.z - I.z);
    let N = U => Math.hypot(U.x, U.z);
    let L = P.filter(
      (U, W) =>
        G(U) > I.r + 20 &&
        P.slice(W, W + M).length === M &&
        P.slice(W, W + M).every(C => C.run === U.run && G(C) > I.r + 20),
    );
    let V = P.indexOf(L.sort((U, W) => N(U) - N(W))[0]);
    if (V < 0) {
      throw new Error(`No hay ${M} postes seguidos junto a ${E}`);
    }
    let Y = P.slice(V, V + M);
    if (N(Y[0]) <= N(Y[M - 1])) {
      return Y;
    } else {
      return Y.reverse();
    }
  }
  function v(E, M, I) {
    T(E)[M].incl = (I * Math.PI) / 180;
  }
  return {
    grupo: _,
    postes: s,
    actualizar: A,
    tramo: T,
    inclinar: v,
    ALTO: ou,
  };
}
const _M = 2062906;
const ru = 15921902;
const EM = 11;
function gx(a, e, t, n, i) {
  let o = a.rutas.find(l => l.n.startsWith(e + ' '));
  let r = -1;
  let s = Infinity;
  for (let l = 1; l < o.X.length - 1; l++) {
    let c = Math.hypot(o.X[l] - t, o.Z[l] - n);
    if (c < s && i(o.X[l], o.Z[l])) {
      s = c;
      r = l;
    }
  }
  if (r < 0) {
    return null;
  } else {
    return {
      r: o,
      i: r,
    };
  }
}
function crearGasolineras({ carreteras, lugar, lugares, via, barrio }) {
  let o = constructorGeometria();
  let r = constructorGeometria();
  let s = [];
  let l = (h, _) => lugares.every(b => !(b.r > 0) || Math.hypot(h - b.x, _ - b.z) > b.r + 250);
  let c = [
    gx(carreteras, 'Ruta 1', lugar.esparza.x / 2, lugar.esparza.z / 2, l),
    gx(carreteras, 'Ruta 2', 0, 0, (h, _) => {
      let b = Math.hypot(h - lugar.sanisidro.x, _ - lugar.sanisidro.z) - lugar.sanisidro.r;
      return b > 250 && b < 380;
    }),
  ];
  for (let h of c) {
    if (!h) {
      continue;
    }
    let { r: _, i: b } = h;
    let g = _.NX[b];
    let S = _.NZ[b];
    let A = -S;
    let T = g;
    let v = _.Y[b];
    let E = Math.atan2(A, T);
    let M = -(carreteras.MEDIO + 9);
    let I = _.X[b] + g * M;
    let P = _.Z[b] + S * M;
    let G = (U, W, C) => [I + g * U + A * W, v + C, P + S * U + T * W];
    let N = (U, W, C, $, le, be, Oe) => {
      let Re = G(U, W, C);
      o.caja(Re[0], Re[1], Re[2], $, le, be, Oe, E);
    };
    N(0, 0, -1, 13, 1.08, 17, 10263188);
    for (let U of [-3.2, 3.2]) {
      for (let W of [-5, 5]) {
        N(U, W, 0.08, 0.35, 4.9, 0.35, ru);
      }
    }
    N(0, 0, 4.95, 9, 0.3, 13, ru);
    N(0, 0, 5.1, 9.2, 0.7, 13.2, _M);
    for (let U of [-2.4, 2.4]) {
      N(U, 0, 0.08, 1.2, 0.2, 6, 15909376);
      N(U, 0, 0.28, 0.6, 1.5, 0.9, 12986408);
      N(U, 0, 1.6, 0.64, 0.4, 0.6, ru);
    }
    N(5.8, 7.6, 0.08, 0.25, 5, 0.25, ru);
    let L = 7.6;
    let V = 4.6;
    let Y = 5.6;
    for (let [U, W, C] of [
      [0.02, 4.3, 7.3],
      [-0.02, 7.3, 4.3],
    ]) {
      r.quad(G(W, L + U, V), G(C, L + U, V), G(C, L + U, Y), G(W, L + U, Y), 16777215, [0, 0, 1, 0, 1, 1, 0, 1]);
    }
    s.push({
      x: I,
      z: P,
    });
  }
  let u = barrio.gasolinera
    ? []
    : barrio.cajas.filter(h => Math.abs(h.d1 - h.d0 - 9.4) < 0.01 && Math.abs(h.a1 - h.a0 - 1.3) < 0.05);
  let d =
    barrio.gasolinera ??
    (u.length ? via.en((u[0].d0 + u[0].d1) / 2, u.reduce((h, _) => h + (_.a0 + _.a1) / 2, 0) / u.length, {}) : null);
  if (d) {
    s.push({
      x: d.x,
      z: d.z,
    });
  }
  let f = document.createElement('canvas');
  f.width = 256;
  f.height = 80;
  let p = f.getContext('2d');
  p.fillStyle = '#1F7A3A';
  p.fillRect(0, 0, 256, 80);
  p.fillStyle = '#fff';
  p.font = '800 38px system-ui, sans-serif';
  p.textAlign = 'center';
  p.textBaseline = 'middle';
  p.fillText('Gasolinera', 128, 42);
  let x = new Group();
  let y = new Mesh(
    o.geometria(),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
    }),
  );
  y.castShadow = y.receiveShadow = true;
  x.add(
    y,
    new Mesh(
      r.geometria(),
      new MeshBasicMaterial({
        map: Object.assign(new CanvasTexture(f), {
          colorSpace: SRGBColorSpace,
        }),
      }),
    ),
  );
  return {
    grupo: x,
    lista: s,
    cerca: (h, _) => s.find(b => Math.hypot(b.x - h, b.z - _) < EM) ?? null,
  };
}
export { crearCascosUrbanos, crearGasolineras };
