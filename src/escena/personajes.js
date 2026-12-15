import {
  BoxGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { VISUAL } from '../dispositivo.js';
const gg = new Map();
const bi = (a, e = {}) => {
  let t = a + JSON.stringify(e);
  if (!gg.has(t)) {
    gg.set(
      t,
      new MeshStandardMaterial({
        color: a,
        roughness: 0.7,
        ...e,
      }),
    );
  }
  return gg.get(t);
};
function xh(a, e, t) {
  let n = new CapsuleGeometry(e, Math.max(0.001, a - e * 2), 4, 10);
  n.translate(0, -a / 2, 0);
  let i = new Mesh(n, t);
  i.castShadow = true;
  return i;
}
const Xl = 0.3;
const bh = 0.29;
const k1 = new Vector3(0, -1, -0.4).normalize();
const xg = new Vector3();
const bg = new Vector3();
const As = new Vector3();
const F1 = new Vector3();
const B1 = new Vector3();
const vg = new Vector3();
const Cs = new Vector3();
const N1 = new Vector3();
const Qn = new Vector3();
const sR = new Matrix4();
const lR = new Matrix4();
const O1 = new Vector3();
const yg = {
  x: 0,
  z: 0,
};
function j1(a) {
  let e = Math.asin(Math.max(-1, Math.min(1, a.x)));
  let t = Math.cos(e);
  yg.z = e;
  yg.x = t > 0.0001 ? Math.atan2(-a.z / t, -a.y / t) : 0;
  return yg;
}
const cR = 0.12;
function crearPersonaje({
  camisa = 16040475,
  pantalon = 2046819,
  piel = 13148794,
  pelo = 2825492,
  uniforme = true,
} = {}) {
  let o = {
    camisa: bi(camisa),
    pantalon: bi(pantalon),
    piel: bi(piel, {
      roughness: 0.6,
    }),
    pelo: bi(pelo, {
      roughness: 0.9,
    }),
    casco: bi(16766503, {
      roughness: 0.35,
    }),
    arnes: bi(10211642, {
      roughness: 0.6,
    }),
    metal: bi(12896978, {
      roughness: 0.25,
      metalness: 0.8,
    }),
    plastico: bi(2830134, {
      roughness: 0.5,
    }),
    bota: bi(3877408),
    lentes: bi(1844272, {
      roughness: 0.1,
      metalness: 0.4,
    }),
    guante: bi(13214042, {
      roughness: 0.8,
    }),
    reflectivo: bi(14221135, {
      roughness: 0.4,
      emissive: 3359744,
    }),
  };
  let r = new Group();
  let s = new Group();
  s.position.y = 0.92;
  r.add(s);
  let l = new Mesh(new SphereGeometry(0.15, 14, 10), o.pantalon);
  l.scale.set(1.15, 0.8, 0.9);
  l.castShadow = true;
  s.add(l);
  let c = _e => {
    let Ne = new Group();
    Ne.position.set(_e * 0.095, -0.04, 0);
    s.add(Ne);
    Ne.add(xh(0.45, 0.072, o.pantalon));
    let De = new Group();
    De.position.y = -0.45;
    Ne.add(De);
    De.add(xh(0.43, 0.058, o.pantalon));
    let Q = new Group();
    Q.position.y = -0.43;
    De.add(Q);
    let He = new Mesh(new BoxGeometry(0.11, 0.085, 0.27), o.bota);
    He.position.set(0, -0.03, 0.06);
    He.castShadow = true;
    Q.add(He);
    return {
      h: Ne,
      rod: De,
      tob: Q,
    };
  };
  let d = c(1);
  let p = c(-1);
  let u = new Group();
  u.position.y = 0.05;
  s.add(u);
  let f = new Mesh(new CapsuleGeometry(0.155, 0.34, 6, 14), o.camisa);
  f.position.y = 0.3;
  f.scale.set(1.12, 1, 0.78);
  f.castShadow = true;
  u.add(f);
  if (uniforme) {
    for (let _e of [0.2, 0.38]) {
      let Ne = new Mesh(new CylinderGeometry(0.176, 0.176, 0.035, 20, 1, true), o.reflectivo);
      Ne.position.y = _e;
      Ne.scale.set(1.12, 1, 0.8);
      u.add(Ne);
    }
  }
  let m = new Group();
  m.position.y = 0.58;
  u.add(m);
  let v = new Mesh(new SphereGeometry(0.105, 18, 14), o.piel);
  v.position.y = 0.13;
  v.scale.set(0.92, 1.05, 1);
  v.castShadow = true;
  m.add(v);
  let g = new Mesh(new SphereGeometry(0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), o.pelo);
  g.position.y = 0.145;
  g.rotation.x = -0.25;
  m.add(g);
  for (let _e of [-1, 1]) {
    let Ne = new Mesh(new SphereGeometry(0.013, 8, 6), bi(1118481));
    Ne.position.set(_e * 0.036, 0.15, 0.092);
    m.add(Ne);
  }
  let h = new Mesh(new BoxGeometry(0.13, 0.035, 0.02), o.lentes);
  h.position.set(0, 0.15, 0.1);
  h.visible = false;
  m.add(h);
  let _ = new Group();
  _.position.y = 0.19;
  _.visible = false;
  m.add(_);
  let M = new Mesh(new SphereGeometry(0.123, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), o.casco);
  M.castShadow = true;
  let y = new Mesh(new CylinderGeometry(0.18, 0.18, 0.014, 30), o.casco);
  y.position.y = 0.004;
  y.castShadow = true;
  let T = new Mesh(new TorusGeometry(0.105, 0.006, 6, 22, Math.PI), o.plastico);
  T.rotation.set(0, Math.PI / 2, Math.PI);
  T.position.y = -0.03;
  _.add(M, y, T);
  let E = _e => {
    let Ne = new Group();
    Ne.position.set(_e * 0.2, 0.5, 0);
    u.add(Ne);
    Ne.add(xh(0.3, 0.052, o.camisa));
    let De = new Group();
    De.position.y = -0.3;
    Ne.add(De);
    De.add(xh(0.27, 0.045, o.camisa));
    let Q = new Mesh(new SphereGeometry(0.05, 10, 8), o.piel);
    Q.position.y = -0.29;
    De.add(Q);
    return {
      h: Ne,
      codo: De,
      mano: Q,
    };
  };
  let z = E(1);
  let x = E(-1);
  let S = new Mesh(
    new TorusGeometry(0.05, 0.014, 6, 14),
    bi(13938487, {
      metalness: 0.9,
      roughness: 0.2,
    }),
  );
  S.rotation.x = Math.PI / 2;
  S.position.y = -0.24;
  S.visible = false;
  z.codo.add(S);
  let A = new Group();
  A.visible = false;
  let k = [];
  for (let _e of [-1, 1]) {
    let Ne = [
      [0.07, 0.02, 0.135],
      [0.085, 0.3, 0.14],
      [0.1, 0.5, 0.1],
      [0.11, 0.6, 0],
      [0.1, 0.5, -0.1],
      [0.085, 0.3, -0.14],
      [0.07, 0.02, -0.135],
    ].map(([Q, He, Ze]) => new Vector3(_e * Q, He, Ze));
    let De = new Mesh(new TubeGeometry(new CatmullRomCurve3(Ne), 30, 0.016, 6), o.arnes);
    u.add(De);
    k.push(De);
  }
  let P = new Mesh(new BoxGeometry(0.2, 0.03, 0.012), o.arnes);
  P.position.set(0, 0.36, 0.142);
  u.add(P);
  k.push(P);
  let B = new Mesh(new TorusGeometry(0.172, 0.017, 8, 36), o.arnes);
  B.rotation.x = Math.PI / 2;
  B.scale.set(1.08, 0.82, 1);
  B.position.y = 0.02;
  s.add(B);
  k.push(B);
  for (let _e of [d, p]) {
    let Ne = new Mesh(new TorusGeometry(0.08, 0.013, 8, 24), o.arnes);
    Ne.rotation.x = Math.PI / 2;
    Ne.position.y = -0.12;
    _e.h.add(Ne);
    k.push(Ne);
  }
  let F = () => new Mesh(new TorusGeometry(0.03, 0.008, 8, 18), o.metal);
  let Z = F();
  Z.position.set(0.19, 0.02, 0);
  Z.rotation.y = Math.PI / 2;
  s.add(Z);
  let J = F();
  J.position.set(-0.19, 0.02, 0);
  J.rotation.y = Math.PI / 2;
  s.add(J);
  let W = F();
  W.position.set(0, 0.48, -0.14);
  u.add(W);
  let ue = F();
  ue.position.set(0, 0.2, 0.158);
  ue.scale.setScalar(1.15);
  u.add(ue);
  let D = new Mesh(new BoxGeometry(0.034, 0.17, 0.012), o.arnes);
  D.position.set(0, 0.285, 0.15);
  u.add(D);
  let V = new Mesh(new TorusGeometry(0.024, 0.009, 8, 14, Math.PI * 1.3), o.plastico);
  V.position.set(-0.12, -0.01, 0.13);
  V.rotation.z = Math.PI * 0.85;
  s.add(V);
  k.push(Z, J, W, ue, D, V);
  let re = _e =>
    k.forEach(Ne => {
      Ne.visible = _e;
    });
  re(false);
  let $ = (_e, Ne, De, Q) => {
    let He = new Object3D();
    He.position.set(Ne, De, Q);
    _e.add(He);
    return He;
  };
  let ne = {
    dIzq: $(Z, 0, 0, 0),
    dDer: $(J, 0, 0, 0),
    porta: $(V, 0, 0, 0),
    dorsal: $(W, 0, 0, 0),
    frontal: $(ue, 0, -0.02, 0),
    pecho: $(u, 0, 0.38, 0.2),
    cabeza: $(m, 0, 0.32, 0),
    manoI: $(z.mano, 0, 0, 0),
    manoD: $(x.mano, 0, 0, 0),
  };
  {
    let _e = new Set([h, S, ...k, z.mano, x.mano]);
    _.traverse(Ne => _e.add(Ne));
    r.updateMatrixWorld(true);
    r.traverse(Ne => {
      if (!Ne.isGroup) {
        return;
      }
      let De = new Map();
      for (let Q of Ne.children) {
        if (Q.isMesh && !_e.has(Q) && Q.visible && !Q.children.length) {
          if (!De.has(Q.material)) {
            De.set(Q.material, []);
          }
          De.get(Q.material).push(Q);
        }
      }
      for (let [Q, He] of De) {
        if (He.length < 2) {
          continue;
        }
        let Ze = He.map(b => {
          b.updateMatrix();
          let Y = (b.geometry.index ? b.geometry.toNonIndexed() : b.geometry.clone()).applyMatrix4(b.matrix);
          for (let j of Object.keys(Y.attributes)) {
            if (!['position', 'normal', 'uv'].includes(j)) {
              Y.deleteAttribute(j);
            }
          }
          return Y;
        });
        let U = new Mesh(mergeGeometries(Ze, false), Q);
        U.castShadow = He.some(b => b.castShadow);
        He.forEach(b => Ne.remove(b));
        Ne.add(U);
      }
    });
  }
  let be = new Set();
  function I(_e, Ne = true) {
    if (Ne) {
      be.add(_e);
    } else {
      be.delete(_e);
    }
    if (_e === 'casco') {
      _.visible = Ne;
    }
    if (_e === 'lentes') {
      h.visible = Ne;
    }
    if (_e === 'guantes') {
      z.mano.material = x.mano.material = Ne ? o.guante : o.piel;
    }
    if (_e === 'arnes') {
      re(Ne);
    }
    if (_e === 'reloj') {
      S.visible = Ne;
    }
  }
  let H = VISUAL.nuevo;
  let w = [d.h, d.rod, d.tob, p.h, p.rod, p.tob, z.h, z.codo, x.h, x.codo, u, m, s];
  let C = w.length * 3 + 1;
  let q = new Float64Array(C);
  let oe = new Float64Array(C);
  let ge = new Float64Array(C);
  let pe = null;
  let Me = _e => {
    let Ne = 0;
    for (let De of w) {
      _e[Ne++] = De.rotation.x;
      _e[Ne++] = De.rotation.y;
      _e[Ne++] = De.rotation.z;
    }
    _e[Ne] = s.position.y;
  };
  let L = _e => {
    let Ne = 0;
    for (let De of w) {
      De.rotation.set(_e[Ne++], _e[Ne++], _e[Ne++]);
    }
    s.position.y = _e[Ne];
  };
  function N(_e, Ne) {
    u.updateMatrix();
    xg.copy(Ne).sub(s.position).applyMatrix4(sR.copy(u.matrix).invert());
    bg.copy(_e.h.position);
    As.subVectors(xg, bg);
    if (As.lengthSq() < 1e-8) {
      return;
    }
    let De = Math.max(Xl - bh + 0.001, Math.min(Xl + bh - 0.001, As.length()));
    As.normalize();
    let Q = Math.acos(Math.max(-1, Math.min(1, (Xl * Xl + De * De - bh * bh) / (Xl * 2 * De))));
    B1.copy(k1).addScaledVector(As, -k1.dot(As)).normalize();
    vg.copy(As).multiplyScalar(Math.cos(Q)).addScaledVector(B1, Math.sin(Q));
    F1.copy(bg).addScaledVector(vg, Xl);
    Cs.subVectors(xg, F1).normalize();
    let He = j1(vg);
    _e.h.rotation.set(He.x, 0, He.z);
    let Ze = Math.cos(He.x);
    let U = Math.sin(He.x);
    let b = Math.cos(He.z);
    let Y = Math.sin(He.z);
    let j = Cs.y * Ze + Cs.z * U;
    let K = -Cs.y * U + Cs.z * Ze;
    N1.set(Cs.x * b + j * Y, -Cs.x * Y + j * b, K);
    let ae = j1(N1);
    _e.codo.rotation.set(ae.x, 0, ae.z);
  }
  function ve(_e) {
    r.updateMatrix();
    Qn.copy(_e).applyMatrix4(lR.copy(r.matrix).invert());
    let Ne = Math.hypot(Qn.x, Qn.z) || 1;
    let De = (-Qn.z / Ne) * 0.14;
    let Q = (Qn.x / Ne) * 0.14;
    N(z, O1.set(Qn.x - De, Qn.y, Qn.z - Q));
    N(x, O1.set(Qn.x + De, Qn.y, Qn.z + Q));
  }
  function Re(_e, Ne) {
    if (_e === 'escalar') {
      let De = 1.45 + Ne * 0.06;
      let Q = 1.45 - Ne * 0.06;
      N(z, Qn.set(0.23, De, 0.1 + De * 0.268 - 0.04));
      N(x, Qn.set(-0.23, Q, 0.1 + Q * 0.268 - 0.04));
    } else if (_e === 'sostener') {
      let De = 0.3414000000000001;
      N(z, Qn.set(0.23, 1.05, De));
      N(x, Qn.set(-0.23, 1.05, De));
    } else if (_e === 'banderero') {
      N(x, Qn.set(-0.22, 1.62, 0.3));
    } else if (_e === 'caminar') {
      z.codo.rotation.x = -0.25 - Math.max(0, Ne) * 0.2;
      x.codo.rotation.x = -0.25 - Math.max(0, -Ne) * 0.2;
    }
  }
  function Te({ tipo = 'idle', fase = 0, t: De = 0, mirarArriba = 0, dt, agarre = null } = {}) {
    let U = H && dt !== undefined && pe !== null && tipo !== pe;
    if (U) {
      Me(q);
    }
    for (let j of [d.h, d.rod, d.tob, p.h, p.rod, p.tob, z.h, z.codo, x.h, x.codo, u, m, s]) {
      j.rotation.set(0, 0, 0);
    }
    s.position.y = 0.92;
    let b = Math.sin(fase);
    let Y = Math.cos(fase);
    z.h.rotation.z = -0.12;
    x.h.rotation.z = 0.12;
    u.rotation.x = Math.sin(De * 2) * 0.02;
    m.rotation.x = -mirarArriba;
    if (tipo === 'caminar') {
      d.h.rotation.x = b * 0.55;
      p.h.rotation.x = -b * 0.55;
      d.rod.rotation.x = Math.max(0, -b) * 0.7;
      p.rod.rotation.x = Math.max(0, b) * 0.7;
      z.h.rotation.x = -b * 0.45;
      x.h.rotation.x = b * 0.45;
      z.codo.rotation.x = -0.3;
      x.codo.rotation.x = -0.3;
      s.position.y = 0.92 + Math.abs(Y) * 0.025;
    } else if (tipo === 'escalar') {
      z.h.rotation.set(-2.5 + b * 0.3, 0, -0.18);
      z.codo.rotation.x = -0.45 - Math.max(0, b) * 0.3;
      x.h.rotation.set(-2.5 - b * 0.3, 0, 0.18);
      x.codo.rotation.x = -0.45 - Math.max(0, -b) * 0.3;
      d.h.rotation.x = -0.55 - Math.max(0, b) * 0.5;
      d.rod.rotation.x = 0.7 + Math.max(0, b) * 0.6;
      d.tob.rotation.x = -0.15;
      p.h.rotation.x = -0.2 - Math.max(0, -b) * 0.5;
      p.rod.rotation.x = 0.25 + Math.max(0, -b) * 0.6;
      p.tob.rotation.x = -0.05;
      u.rotation.x = 0.12;
      m.rotation.x = -0.25 - mirarArriba;
    } else if (tipo === 'trabajar') {
      let j = Math.sin(De * 3) * 0.1;
      z.h.rotation.set(-2.25 + j, 0, -0.25);
      z.codo.rotation.x = -0.6 + j;
      x.h.rotation.set(-2 - j, 0, 0.3);
      x.codo.rotation.x = -0.8 - j;
      d.h.rotation.x = -0.45;
      d.rod.rotation.x = 0.6;
      d.tob.rotation.x = -0.15;
      p.h.rotation.x = -0.08;
      p.rod.rotation.x = 0.12;
      u.rotation.x = 0.14;
      m.rotation.x = -0.35;
    } else if (tipo === 'sostener') {
      z.h.rotation.set(-1.35, 0, -0.1);
      x.h.rotation.set(-1.35, 0, 0.1);
      z.codo.rotation.x = -0.3;
      x.codo.rotation.x = -0.3;
    } else if (tipo === 'senalar') {
      x.h.rotation.set(-1.5, 0, 0.5);
      x.codo.rotation.x = -0.1;
      u.rotation.y = 0.2;
    } else if (tipo === 'cargar') {
      if (agarre) {
        ve(agarre);
      } else {
        z.h.rotation.set(-2.9, 0, -0.2);
        x.h.rotation.set(-2.9, 0, 0.2);
        z.codo.rotation.x = -0.2;
        x.codo.rotation.x = -0.2;
      }
      d.h.rotation.x = b * 0.45;
      p.h.rotation.x = -b * 0.45;
      d.rod.rotation.x = Math.max(0, -b) * 0.6;
      p.rod.rotation.x = Math.max(0, b) * 0.6;
    } else if (tipo === 'caida') {
      z.h.rotation.set(-2.8 + b * 0.4, 0, -0.6);
      x.h.rotation.set(-2.6 - b * 0.4, 0, 0.6);
      d.h.rotation.x = -0.4 + b * 0.3;
      p.h.rotation.x = -0.1 - b * 0.3;
      d.rod.rotation.x = 0.5;
      p.rod.rotation.x = 0.3;
    } else if (tipo === 'colgado') {
      z.h.rotation.set(-2.9, 0, -0.3);
      x.h.rotation.set(-2.9, 0, 0.3);
      d.h.rotation.x = -0.3;
      p.h.rotation.x = -0.1;
      d.rod.rotation.x = 0.4;
      p.rod.rotation.x = 0.3;
      u.rotation.x = -0.1;
    } else if (tipo === 'tendido') {
      z.h.rotation.set(-0.3, 0, -1.1);
      x.h.rotation.set(0.2, 0, 1.3);
      z.codo.rotation.x = -0.5;
      x.codo.rotation.x = -0.2;
      d.h.rotation.set(0.05, 0, 0.12);
      p.h.rotation.set(-0.15, 0, -0.08);
      p.rod.rotation.x = 0.35;
      m.rotation.y = 0.5;
    } else if (tipo === 'banderero') {
      x.h.rotation.set(-1.55, 0, 0.15);
      x.codo.rotation.x = -0.15;
      z.h.rotation.set(-0.9 + Math.sin(De * 2.2) * 0.5, 0, -0.5);
      z.codo.rotation.x = -0.4;
    } else if (tipo === 'celular') {
      x.h.rotation.set(-1.1, 0, 0.25);
      x.codo.rotation.x = -1.2;
      m.rotation.x = 0.45;
      d.h.rotation.x = b * 0.45;
      p.h.rotation.x = -b * 0.45;
      d.rod.rotation.x = Math.max(0, -b) * 0.6;
      p.rod.rotation.x = Math.max(0, b) * 0.6;
    } else {
      z.codo.rotation.x = -0.08;
      x.codo.rotation.x = -0.08;
    }
    if (H) {
      Re(tipo, b);
      Me(oe);
      if (dt === undefined) {
        ge.fill(0);
      } else {
        if (U) {
          for (let K = 0; K < C; K++) {
            ge[K] = q[K] - oe[K];
          }
        }
        let j = Math.exp(-dt / cR);
        for (let K = 0; K < C; K++) {
          let ae = ge[K] * j;
          if (Math.abs(ae) < 0.0001) {
            ae = 0;
          }
          ge[K] = ae;
          oe[K] += ae;
        }
        L(oe);
      }
      pe = tipo;
    }
  }
  Te();
  let Ve = new Set([r, s, d.h, d.rod, d.tob, p.h, p.rod, p.tob, u, m, z.h, z.codo, x.h, x.codo]);
  r.updateMatrixWorld(true);
  r.traverse(_e => {
    if (!Ve.has(_e)) {
      _e.updateMatrix();
      _e.matrixAutoUpdate = false;
    }
  });
  return {
    raiz: r,
    pose: Te,
    equipar: I,
    equipado: be,
    refs: ne,
    M: o,
    partes: {
      pelvis: s,
      torso: u,
      cuello: m,
      bi: z,
      bd: x,
      pi: d,
      pd: p,
    },
  };
}
export { crearPersonaje };
