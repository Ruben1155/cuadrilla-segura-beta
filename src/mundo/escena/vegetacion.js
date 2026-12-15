import { Color, CylinderGeometry, Group, InstancedMesh, MeshStandardMaterial, Object3D } from 'three';
import { Od } from '../util/azar.js';
import { ruidoValor } from '../terreno/terreno.js';
const Br = 11;
const el = 240;
const Xd = 1100;
const to = (a, e, t) => {
  let n = Math.imul(a, 73856093) ^ Math.imul(e, 19349663) ^ Math.imul(t, 83492791);
  n = Math.imul(n ^ (n >>> 15), 2246822519);
  return ((n ^ (n >>> 13)) >>> 0) / 4294967296;
};
const BS = {
  palma: [5.2, 0.7, 2.1, 0.7, 5148474],
  selva: [4.2, 1.1, 2.3, 2, 2911019],
  seco: [3.2, 1.2, 3.1, 1, 8163132],
  cipres: [3, 0.9, 1, 2.7, 2314810],
};
function crearVegetacion(a, e, t) {
  let n = new InstancedMesh(
    new CylinderGeometry(0.11, 0.17, 1, 6).translate(0, 0.5, 0),
    new MeshStandardMaterial({
      color: 5916210,
      roughness: 1,
    }),
    Xd,
  );
  let i = new InstancedMesh(
    Od(),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      flatShading: true,
    }),
    Xd,
  );
  let o = new Group();
  o.add(n, i);
  for (let u of [n, i]) {
    u.frustumCulled = false;
    u.count = 0;
  }
  let r = new Object3D();
  let s = new Color();
  let l = {
    dist: 0,
  };
  function c(u, d) {
    let f = 0;
    let p = Math.floor((u - el) / Br);
    let x = Math.floor((u + el) / Br);
    let y = Math.floor((d - el) / Br);
    let m = Math.floor((d + el) / Br);
    for (let h = y; h <= m && f < Xd; h++) {
      for (let _ = p; _ <= x && f < Xd; _++) {
        let b = (_ + to(_, h, 1)) * Br;
        let g = (h + to(_, h, 2)) * Br;
        if (Math.hypot(b - u, g - d) > el) {
          continue;
        }
        let S = a.altura(b, g);
        let A = a.muestra;
        let T = A.e;
        if (T < 3 || A.llano > 0.25 || A.pend * a.EX > 1.1 || e.cerca(b, g, l).dist < 12) {
          continue;
        }
        let v = t.lon0 + b / t.kx;
        let E = t.lat0 - g / t.kz;
        let M = -v > 84.9 && E > 9.85 && T < 700;
        let I = ruidoValor(b * 0.013, g * 0.013);
        let P = T > 3000 ? 0.06 : M ? 0.16 + I * 0.3 : 0.2 + I * 0.75 * I;
        if (to(_, h, 3) > P) {
          continue;
        }
        let [G, N, L, V, Y] = BS[T < 45 ? 'palma' : T > 1900 ? 'cipres' : M ? 'seco' : 'selva'];
        let U = 0.75 + to(_, h, 4) * 0.6;
        let W = to(_, h, 8);
        let C = T >= 45 && T < 1900 && W < 0.07;
        let $ = T >= 45 && T < 1900 && W >= 0.07 && W < 0.15;
        let le = T < 45;
        let be = $ ? L * 1.5 : L;
        let Oe = $ ? V * 0.55 : le ? V * 0.6 : V;
        let Re = C ? 15234090 : $ ? 10336160 : Y;
        r.position.set(b, S - 0.1, g);
        r.rotation.set(0, to(_, h, 5) * 6.28, 0);
        r.scale.set(N * U, G * U, N * U);
        r.updateMatrix();
        n.setMatrixAt(f, r.matrix);
        r.position.y = S + G * U + Oe * U * 0.12;
        r.scale.set(be * U, Oe * U, be * U);
        r.updateMatrix();
        i.setMatrixAt(f, r.matrix);
        i.setColorAt(f, s.set(Re).offsetHSL((to(_, h, 6) - 0.5) * 0.04, 0, (to(_, h, 7) - 0.5) * 0.08));
        f++;
      }
    }
    n.count = i.count = f;
    n.instanceMatrix.needsUpdate = i.instanceMatrix.needsUpdate = true;
    if (i.instanceColor) {
      i.instanceColor.needsUpdate = true;
    }
  }
  return {
    grupo: o,
    rehacer: c,
  };
}
export { crearVegetacion };
