import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  MeshStandardMaterial,
  Object3D,
} from 'three';
import { constructorGeometria } from '../graficos/constructor.js';
import { azar } from '../util/azar.js';
import { jd } from '../escena/barrio.js';
import { aceleracionIDM } from '../../graficos/geometria.js';
import { fijarLluvia } from '../../audio/sonido.js';
const UM = 26;
const Nx = 420;
const OM = 1.8;
const Bx = 40;
const Ah = 1400;
const zx = [13225169, 2830134, 15856110, 9117214, 2047851, 7238520, 12100218, 3038534, 14254635];
function crearTraficoRutas({ escena, carreteras, terreno, meta, flota, vedado = () => false }) {
  let r = azar(99);
  let s = new Group();
  escena.add(s);
  let l = carreteras.rutas;
  let c = Array.from(
    {
      length: UM,
    },
    (L, V) => ({
      ruta: 0,
      s: 0,
      sentido: 1,
      v: 0,
      v0: 0,
      x: 0,
      z: 0,
      y: 0,
      rumbo: 0,
      camion: V % 6 === 0,
      vivo: false,
    }),
  );
  c.forEach((L, V) => {
    L.g = flota.registrar(L.camion ? 15131350 : zx[V % zx.length], L.camion, L.camion ? 5.4 : 4.3);
    L.g.visible = false;
  });
  let u = new Color();
  let d = new Object3D();
  function f(L) {
    let V = l[L.ruta];
    let Y = V.X.length - 1;
    let U = Math.max(0, Math.min(Y - 0.000001, L.s));
    let W = Math.floor(U);
    let C = U - W;
    let $ = -OM * L.sentido;
    L.x = V.X[W] + (V.X[W + 1] - V.X[W]) * C + V.NX[W] * $;
    L.z = V.Z[W] + (V.Z[W + 1] - V.Z[W]) * C + V.NZ[W] * $;
    L.y = V.Y[W] + (V.Y[W + 1] - V.Y[W]) * C + 0.12;
    L.rumbo = Math.atan2(V.X[W + 1] - V.X[W], V.Z[W + 1] - V.Z[W]) + (L.sentido < 0 ? Math.PI : 0);
  }
  function p(L, V, Y) {
    for (let U = 0; U < 30; U++) {
      let W = Math.floor(r() * l.length);
      let C = l[W];
      let $ = Math.floor(r() * (C.X.length - 2));
      let le = Math.hypot(C.X[$] - V, C.Z[$] - Y);
      if (!(le < 100) && !(le > Nx)) {
        Object.assign(L, {
          ruta: W,
          s: $ + r(),
          sentido: r() < 0.5 ? 1 : -1,
          vivo: true,
          v0: (L.camion ? 13 : 17) + r() * 5,
        });
        L.v = L.v0 * 0.8;
        f(L);
        return;
      }
    }
    L.vivo = false;
  }
  function x(L, V, Y, U) {
    let W = 0;
    for (let C of c) {
      if (!C.vivo || Math.hypot(C.x - V, C.z - Y) > Nx + 60) {
        p(C, V, Y);
      }
      C.g.visible = false;
      if (!C.vivo) {
        continue;
      }
      let $ = Infinity;
      let le = 0;
      let be = Math.sin(C.rumbo);
      let Oe = Math.cos(C.rumbo);
      for (let Le of c) {
        if (Le === C || !Le.vivo || Le.ruta !== C.ruta || Le.sentido !== C.sentido) {
          continue;
        }
        let oe = (Le.s - C.s) * C.sentido * 8 - 5;
        if (oe > -4 && oe < $) {
          $ = Math.max(0.1, oe);
          le = C.v - Le.v;
        }
      }
      for (let Le of U) {
        let oe = Le.x - C.x;
        let me = Le.z - C.z;
        let Ie = oe * be + me * Oe;
        let Ge = Math.abs(oe * Oe - me * be);
        if (Ie > 0 && Ge < 1.8 && Ie - 3 < $) {
          $ = Math.max(0.1, Ie - 3);
          le = C.v;
        }
      }
      let Re = aceleracionIDM(C.v, C.v0, $, le);
      C.v = Math.max(0, C.v + Re * L);
      C.s += (C.sentido * C.v * L) / 8;
      if (C.s <= 0 || C.s >= l[C.ruta].X.length - 1) {
        C.vivo = false;
        continue;
      }
      f(C);
      C.g.visible = true;
      C.g.position.set(C.x, C.y - 0.1, C.z);
      C.g.rotation.y = C.rumbo - Math.PI / 2;
      C.g.userData.freno.emissiveIntensity = Re < -0.6 ? 1 : 0;
      W++;
    }
  }
  let y = Array.from(
    {
      length: Bx,
    },
    () => ({
      x: 1000000000,
      z: 0,
      y: 0,
      rumbo: 0,
      meta: 0,
      t: 0,
    }),
  );
  let m = constructorGeometria();
  let h = 15921128;
  let _ = 2762276;
  let b = (L, V, Y, U, W, C, $) => m.caja(L, V - W / 2, Y, U, W, C, $);
  b(0, 1, 0, 0.75, 0.8, 1.7, h);
  b(0, 1.05, 0.25, 0.77, 0.55, 0.7, _);
  b(0, 1.25, 1.05, 0.42, 0.45, 0.5, h);
  b(0, 1.12, 1.32, 0.3, 0.2, 0.18, 14263194);
  for (let [L, V] of [
    [0.25, 0.6],
    [-0.25, 0.6],
    [0.25, -0.6],
    [-0.25, -0.6],
  ]) {
    b(L, 0.31, V, 0.14, 0.62, 0.14, h);
  }
  let g = new InstancedMesh(
    m.geometria(),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
    }),
    Bx,
  );
  g.frustumCulled = false;
  s.add(g);
  let S = {
    dist: 0,
  };
  let A = [16777215, 13214334, 15260872, 9202256];
  let T = (L, V) => {
    let Y = terreno.altura(L, V);
    let U = terreno.muestra;
    if (
      U.e > 15 &&
      U.e < 1800 &&
      U.llano < 0.1 &&
      U.pend * terreno.EX < 0.5 &&
      carreteras.cerca(L, V, S).dist > 30 &&
      !vedado(L, V)
    ) {
      return Y;
    } else {
      return null;
    }
  };
  function v(L, V, Y) {
    y.forEach((U, W) => {
      if (Math.hypot(U.x - V, U.z - Y) > 260) {
        let $ = Math.floor(W / 4);
        let le = $ * 2.4 + r() * 0.5;
        let be = 70 + ($ % 5) * 35;
        let Oe = V + Math.cos(le) * be + r() * 10;
        let Re = Y + Math.sin(le) * be + r() * 10;
        let Le = T(Oe, Re);
        if (Le === null) {
          U.x = 1000000000;
          return;
        }
        Object.assign(U, {
          x: Oe,
          z: Re,
          y: Le,
          rumbo: r() * 6.3,
          meta: r() * 6.3,
          t: r() * 8,
        });
        g.setColorAt(W, u.set(A[W % 4]));
      }
      U.t -= L;
      if (U.t < 0) {
        U.t = 4 + r() * 8;
        U.meta = U.rumbo + (r() - 0.5) * 2;
      }
      let C = U.t > 5;
      U.rumbo += (U.meta - U.rumbo) * Math.min(1, L);
      if (C) {
        let $ = U.x + Math.sin(U.rumbo) * 0.4 * L;
        let le = U.z + Math.cos(U.rumbo) * 0.4 * L;
        let be = T($, le);
        if (be !== null) {
          U.x = $;
          U.z = le;
          U.y = be;
        } else {
          U.rumbo += Math.PI;
          U.meta = U.rumbo;
          U.t = 4;
        }
      }
      d.position.set(U.x, U.y, U.z);
      d.rotation.set(0, U.rumbo, 0);
      d.scale.set(1, 1, 1);
      d.updateMatrix();
      g.setMatrixAt(W, d.matrix);
    });
    g.instanceMatrix.needsUpdate = true;
    if (g.instanceColor) {
      g.instanceColor.needsUpdate = true;
    }
  }
  let E = new Float32Array(Ah * 6);
  let M = new BufferGeometry();
  M.setAttribute('position', new BufferAttribute(E, 3));
  let I = new LineSegments(
    M,
    new LineBasicMaterial({
      color: 12571622,
      transparent: true,
      opacity: 0.55,
    }),
  );
  I.frustumCulled = false;
  s.add(I);
  for (let L = 0; L < Ah; L++) {
    E[L * 6] = (r() - 0.5) * 60;
    E[L * 6 + 1] = r() * 30;
    E[L * 6 + 2] = (r() - 0.5) * 60;
  }
  let P = {
    lluvia: 0,
    meta: 0,
    niebla: 0,
    region: '',
    reloj: 0,
  };
  function G(L, V) {
    let Y = meta.lon0 + L / meta.kx;
    let U = meta.lat0 - V / meta.kz;
    terreno.relieve(L, V);
    let W = terreno.muestra.e;
    let C = Y > -84 && U > 9.4;
    let $ = U < 9.3;
    let le = Y < -84.9 && U > 9.85;
    return {
      humedad: le ? 0.1 : C ? 0.75 : $ ? 0.6 : 0.35,
      neblina: W > 1400 ? Math.min(1, (W - 1400) / 1200) : 0,
      nombre: le ? 'seco' : C ? 'Caribe' : $ ? 'zona sur' : 'Valle Central',
    };
  }
  function N(L, V, Y) {
    P.reloj -= L;
    let U = G(V.position.x, V.position.z);
    P.region = U.nombre;
    if (P.reloj < 0) {
      P.reloj = 40 + r() * 60;
      P.meta = r() < U.humedad ? 0.4 + r() * 0.6 : 0;
    }
    if (Y !== null) {
      P.meta = Y;
    }
    P.lluvia += (P.meta - P.lluvia) * Math.min(1, L * 0.3);
    P.niebla += (U.neblina - P.niebla) * Math.min(1, L * 0.5);
    let W = Math.round(Ah * P.lluvia);
    for (let C = 0; C < W; C++) {
      let $ = E[C * 6 + 1] - L * 22;
      if ($ < -4) {
        $ = 26;
        E[C * 6] = (r() - 0.5) * 60;
        E[C * 6 + 2] = (r() - 0.5) * 60;
      }
      E[C * 6 + 1] = $;
      E[C * 6 + 3] = E[C * 6] + 0.05;
      E[C * 6 + 4] = $ - 0.7;
      E[C * 6 + 5] = E[C * 6 + 2];
    }
    M.setDrawRange(0, W * 2);
    M.attributes.position.needsUpdate = true;
    I.position.set(V.position.x, V.position.y - 8, V.position.z);
    fijarLluvia(P.lluvia);
    return P;
  }
  return {
    grupo: s,
    autos: c,
    vacas: y,
    clima: P,
    cada(L, V, Y, U, W, C = null) {
      x(L, Y, U, W);
      v(L, Y, U);
      return N(L, V, C);
    },
  };
}
const Ux = [13225169, 2830134, 15856110, 9117214, 2047851, 7238520, 12100218, 3038534];
const fl = 4.2;
function crearTraficoBarrio(a, e, t, n) {
  let i = azar(7);
  let o = -40;
  let r = a.largo + 80;
  let s = [];
  for (let m = 0; m < t; m++) {
    s.push({
      d: o + (r * m) / t + i() * 4,
      a: jd,
      v: 5,
      v0: 5.5 + i() * 2.5,
      x: 0,
      z: 0,
      rumbo: 0,
    });
  }
  let l = e.estacionamiento;
  let c = [];
  for (let m = 0; m < l.n; m++) {
    let h = l.d0 + (m + 0.5) * l.paso;
    if (i() < 0.55 && Math.abs(h - e.dPick) > 6.2 && Math.abs(h - e.trabajo.d) > 7) {
      c.push({
        d: h,
        a: l.a,
        v: 0,
        x: 0,
        z: 0,
        rumbo: 0,
      });
    }
  }
  for (let m of c) {
    e.cajas.push({
      d0: m.d - fl / 2,
      d1: m.d + fl / 2,
      a0: m.a - 0.9,
      a1: m.a + 0.9,
    });
  }
  let u = [...s, ...c];
  let d = u.length;
  let f = u.map((m, h) => n.registrar(Ux[Math.floor(i() * Ux.length)], h % 4 === 3, fl));
  let p = {};
  function x(m) {
    let h = u[m];
    a.en(h.d, h.a, p);
    h.x = p.x;
    h.z = p.z;
    h.rumbo = Math.atan2(p.tx, p.tz);
    f[m].position.set(p.x, 0, p.z);
    f[m].rotation.y = h.rumbo - Math.PI / 2;
  }
  for (let m = 0; m < d; m++) {
    x(m);
  }
  function y(m, h) {
    let _ = s.length;
    for (let b = 0; b < _; b++) {
      let g = s[b];
      let S = s[(b + 1) % _];
      let A = _ > 1 ? ((S.d - g.d + r) % r) - fl - 0.4 : Infinity;
      let T = _ > 1 ? g.v - S.v : 0;
      for (let E of h) {
        if (Math.abs(E.a - g.a) > 1.9) {
          continue;
        }
        let M = ((E.d - g.d + r) % r) - fl / 2 - 1.2;
        if (M < A && M < 40) {
          A = M;
          T = g.v;
        }
      }
      let v = aceleracionIDM(g.v, g.v0, Math.max(0.1, A), T);
      f[b].userData.freno.emissiveIntensity = v < -0.6 || g.v < 0.3 ? 1 : 0;
      g.v = Math.max(0, g.v + v * m);
      g.d += g.v * m;
      if (g.d > o + r) {
        g.d -= r;
      }
      x(b);
    }
  }
  return {
    todos: u,
    cada: y,
  };
}
export { crearTraficoBarrio, crearTraficoRutas };
