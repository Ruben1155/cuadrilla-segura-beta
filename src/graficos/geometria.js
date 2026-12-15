import { BoxGeometry, Group, Matrix4, Mesh, Object3D } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { VISUAL } from '../dispositivo.js';
import { claveMaterial, materialVertexColor, pintarGeometria } from './texturas.js';
const tu = new Object3D();
function transformar(a = 0, e = 0, t = 0, n = 0, i = 0, o = 0, r = 1, s = r, l = r) {
  tu.position.set(a, e, t);
  tu.rotation.set(n, i, o);
  tu.scale.set(r, s, l);
  tu.updateMatrix();
  return tu.matrix.clone();
}
function cajaConUV(a, e, t, n = 2) {
  let i = new BoxGeometry(a, e, t);
  let o = i.attributes.uv;
  let r = [
    [t, e],
    [t, e],
    [a, t],
    [a, t],
    [a, e],
    [a, e],
  ];
  for (let s = 0; s < 6; s++) {
    for (let l = 0; l < 4; l++) {
      let c = s * 4 + l;
      o.setXY(c, (o.getX(c) * r[s][0]) / n, (o.getY(c) * r[s][1]) / n);
    }
  }
  return i;
}
function crearLote() {
  let a = new Map();
  let e = VISUAL.nuevo;
  return {
    add(t, n, i = null) {
      let o = e ? claveMaterial(n) : n;
      if (!a.has(o)) {
        a.set(o, {
          mat: n,
          geos: [],
        });
      }
      let r = pintarGeometria(t, n, e);
      if (i) {
        r.applyMatrix4(i);
      }
      a.get(o).geos.push(r);
    },
    construir({ sombra = true, recibe = true } = {}) {
      let i = new Group();
      for (let { mat, geos } of a.values()) {
        let s = new Mesh(mergeGeometries(geos, false), e ? materialVertexColor(mat) : mat);
        s.castShadow = sombra;
        s.receiveShadow = recibe;
        i.add(s);
        geos.forEach(l => l.dispose());
      }
      a.clear();
      return i;
    },
  };
}
function fusionarEstaticos(a, { excluir = new Set(), mantener = new Set(), porColor = VISUAL.nuevo } = {}) {
  a.updateMatrixWorld(true);
  let i = new Matrix4().copy(a.matrixWorld).invert();
  let o = new Map();
  let r = [];
  let s = p => {
    if (!excluir.has(p)) {
      if (p.isMesh && !mantener.has(p) && !Array.isArray(p.material) && !p.isInstancedMesh && !p.userData.noFusionar) {
        let u = `${porColor ? claveMaterial(p.material) : p.material.uuid}|${p.castShadow}|${p.receiveShadow}`;
        if (!o.has(u)) {
          o.set(u, {
            mat: p.material,
            cast: p.castShadow,
            rec: p.receiveShadow,
            geos: [],
          });
        }
        let f = pintarGeometria(p.geometry, p.material, porColor);
        f.applyMatrix4(new Matrix4().multiplyMatrices(i, p.matrixWorld));
        o.get(u).geos.push(f);
        r.push(p);
      }
      for (let u of [...p.children]) {
        s(u);
      }
    }
  };
  s(a);
  let l = r.length;
  r.forEach(p => p.parent.remove(p));
  let c = p => {
    for (let u of [...p.children]) {
      c(u);
      if (!u.isMesh && !u.isSprite && !u.isLight && u.children.length === 0 && !excluir.has(u)) {
        u.parent.remove(u);
      }
    }
  };
  c(a);
  let d = 0;
  for (let { mat, cast, rec, geos } of o.values()) {
    let v = new Mesh(mergeGeometries(geos, false), porColor ? materialVertexColor(mat) : mat);
    v.castShadow = cast;
    v.receiveShadow = rec;
    v.matrixAutoUpdate = false;
    v.updateMatrix();
    a.add(v);
    geos.forEach(g => g.dispose());
    d++;
  }
  return {
    antes: l,
    despues: d,
  };
}
function Ph(a, e, t, n = 0) {
  return e > a.x0 - n && e < a.x1 + n && t > a.z0 - n && t < a.z1 + n;
}
function ty(a, e, t, n, i, o) {
  let r = Math.hypot(n - e, i - t);
  let s = Math.max(2, Math.ceil(r / 0.12));
  for (let l = 1; l < s; l++) {
    let c = l / s;
    let d = e + (n - e) * c;
    let p = t + (i - t) * c;
    if (a.tipo === 'caja' ? Ph(a, d, p, o) : Math.hypot(d - a.x, p - a.z) < a.r + o) {
      return true;
    }
  }
  return false;
}
function crearRutas({ costoZona = null } = {}) {
  let e = new Map();
  function t(i, o) {
    if (o) {
      e.set(i, {
        id: i,
        ...o,
      });
    } else {
      e.delete(i);
    }
  }
  function n(i, o, r, s, l = 0.3) {
    let c = [];
    let d = i;
    let p = o;
    for (let u = 0; u < 4; u++) {
      let f = null;
      let m = Infinity;
      for (let M of e.values()) {
        let y = M.tipo === 'caja' ? Ph(M, r, s, l * 0.5) : Math.hypot(r - M.x, s - M.z) < M.r + l * 0.5;
        let T = M.tipo === 'caja' ? Ph(M, d, p, l * 0.5) : Math.hypot(d - M.x, p - M.z) < M.r + l * 0.5;
        if (y || T || !ty(M, d, p, r, s, l)) {
          continue;
        }
        let E = M.tipo === 'caja' ? (M.x0 + M.x1) / 2 : M.x;
        let z = M.tipo === 'caja' ? (M.z0 + M.z1) / 2 : M.z;
        let x = Math.hypot(E - d, z - p);
        if (x < m) {
          m = x;
          f = M;
        }
      }
      if (!f) {
        break;
      }
      let v = l + 0.25;
      let g =
        f.tipo === 'caja'
          ? [
              [f.x0 - v, f.z0 - v],
              [f.x1 + v, f.z0 - v],
              [f.x0 - v, f.z1 + v],
              [f.x1 + v, f.z1 + v],
            ]
          : Array.from(
              {
                length: 8,
              },
              (M, y) => [f.x + Math.cos((y * Math.PI) / 4) * (f.r + v), f.z + Math.sin((y * Math.PI) / 4) * (f.r + v)],
            );
      let h = null;
      let _ = Infinity;
      for (let [M, y] of g) {
        if (
          [...e.values()].some(
            E => E !== f && (E.tipo === 'caja' ? Ph(E, M, y, l) : Math.hypot(M - E.x, y - E.z) < E.r + l),
          )
        ) {
          continue;
        }
        let T =
          Math.hypot(M - d, y - p) +
          Math.hypot(r - M, s - y) +
          (ty(f, d, p, M, y, l * 0.9) ? 50 : 0) +
          (costoZona ? costoZona(M, y) : 0);
        if (T < _) {
          _ = T;
          h = {
            x: M,
            z: y,
          };
        }
      }
      if (!h) {
        break;
      }
      c.push(h);
      d = h.x;
      p = h.z;
    }
    c.push({
      x: r,
      z: s,
    });
    return c;
  }
  return {
    fijar: t,
    ruta: n,
    estaticos: e,
  };
}
function aceleracionIDM(a, e, t, n, { a: i = 1.8, b: o = 3.2, s0 = 2.2, T: s = 1.3 } = {}) {
  let l = 1 - Math.pow(Math.max(0, a) / Math.max(0.1, e), 4);
  if (!isFinite(t)) {
    return i * l;
  }
  let c = s0 + Math.max(0, a * s + (a * n) / (Math.sqrt(i * o) * 2));
  return i * (l - Math.pow(c / Math.max(0.1, t), 2));
}
export { aceleracionIDM, cajaConUV, crearLote, crearRutas, fusionarEstaticos, transformar };
