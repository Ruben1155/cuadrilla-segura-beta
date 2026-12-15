import { Matrix4, Quaternion, Vector3 } from 'three';
import { clone as clonarEsqueleto } from 'three/addons/utils/SkeletonUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import personajeGlb from '../../recursos/personaje.glb';
const tu = [
  ['pelvis', a => a.pelvis],
  ['spine_01', a => a.torso],
  ['neck_01', a => a.cuello],
  ['upperarm_l', a => a.bi.h, 'lowerarm_l', a => a.bi.codo],
  ['lowerarm_l', a => a.bi.codo, 'hand_l', a => a.bi.mano],
  ['upperarm_r', a => a.bd.h, 'lowerarm_r', a => a.bd.codo],
  ['lowerarm_r', a => a.bd.codo, 'hand_r', a => a.bd.mano],
  ['thigh_l', a => a.pi.h, 'calf_l', a => a.pi.rod],
  ['calf_l', a => a.pi.rod, 'foot_l', a => a.pi.tob],
  ['foot_l', a => a.pi.tob],
  ['thigh_r', a => a.pd.h, 'calf_r', a => a.pd.rod],
  ['calf_r', a => a.pd.rod, 'foot_r', a => a.pd.tob],
  ['foot_r', a => a.pd.tob],
];
const eM = 31;
const al = (a, e, t) => {
  t.identity();
  for (let n = a; n && n !== e; n = n.parent) {
    t.premultiply(n.quaternion);
  }
  return t;
};
const Jg = new Quaternion();
const tM = new Quaternion();
const dh = new Vector3();
const uh = new Vector3();
const nM = new Matrix4();
let nu = null;
let aM = null;
const ph = [];
const fh = new Map();
const iM = a => {
  if (!fh.has(a)) {
    let e = nu.camisa.clone();
    e.color.setHex(a);
    fh.set(a, e);
  }
  return fh.get(a);
};
function adaptarPersonaje(a, e = {}, t = false) {
  let n = a.equipar;
  a.equipar = (i, o = true) => {
    n(i, o);
    if (i === 'arnes' && a.piel) {
      a.piel.arnes.visible = o;
    }
  };
  if (nu) {
    return Zg(a, e, t);
  }
  ph.push([a, e, t]);
  aM ??= new GLTFLoader()
    .loadAsync(personajeGlb)
    .then(i => {
      let o = {};
      i.scene.traverse(r => {
        if (r.isSkinnedMesh) {
          o[r.name] = r;
        }
      });
      nu = {
        escena: i.scene,
        camisa: o.camisa.material,
      };
      for (let [r, s, l] of ph) {
        Zg(r, s, l);
      }
    })
    .catch(i => console.warn('liniero: no cargó el modelo; las personas siguen procedurales', i))
    .finally(() => {
      ph.length = 0;
    });
}
function Zg(a, e, t) {
  let { raiz, partes } = a;
  raiz.traverse(b => {
    if (b.isMesh) {
      b.layers.set(eM);
      b.castShadow = false;
    }
  });
  let o = clonarEsqueleto(nu.escena);
  let r = {};
  let s = {};
  o.traverse(b => {
    if (b.isBone) {
      r[b.name] = b;
    }
    if (b.isSkinnedMesh) {
      s[b.name] = b;
      b.castShadow = t;
    }
  });
  if (e.camisa != null) {
    s.camisa.material = iM(e.camisa);
  }
  raiz.add(o);
  let l = tu.map(([, b]) => b(partes).rotation.clone());
  let c = partes.pelvis.position.y;
  for (let [, b] of tu) {
    b(partes).rotation.set(0, 0, 0);
  }
  partes.pelvis.position.y = 0.92;
  raiz.updateMatrixWorld(true);
  let u = nM.copy(raiz.matrixWorld).invert();
  let d = (b, g) => g.setFromMatrixPosition(b.matrixWorld).applyMatrix4(u);
  let f = tu.map(([b, g, S, A]) => {
    let T = r[b];
    let v = g(partes);
    let E = al(T, raiz, new Quaternion());
    if (S) {
      let M = d(A(partes), dh).sub(d(v, uh)).normalize().clone();
      let I = d(r[S], dh).sub(d(T, uh)).normalize();
      E.premultiply(new Quaternion().setFromUnitVectors(I, M));
    }
    return {
      h: T,
      j: v,
      qj0i: al(v, raiz, new Quaternion()).invert(),
      meta: E,
    };
  });
  let p = r.pelvis;
  let x = p.position.clone();
  let y = dh.setFromMatrixScale(p.parent.matrixWorld).x / uh.setFromMatrixScale(raiz.matrixWorld).x;
  let m = new Vector3(0, 1, 0).applyQuaternion(al(p.parent, raiz, new Quaternion()).invert()).divideScalar(y);
  tu.forEach(([, b], g) => b(partes).rotation.copy(l[g]));
  partes.pelvis.position.y = c;
  function h() {
    for (let b of f) {
      al(b.j, raiz, Jg).multiply(b.qj0i).multiply(b.meta);
      b.h.quaternion.copy(al(b.h.parent, raiz, tM).invert().multiply(Jg));
    }
    p.position.copy(x).addScaledVector(m, partes.pelvis.position.y - 0.92);
  }
  for (let b of Object.values(s)) {
    b.computeBoundingSphere();
    b.boundingSphere.radius *= 1.6;
  }
  s.arnes.visible = a.equipado.has('arnes');
  a.piel = {
    arnes: s.arnes,
    seguir: h,
  };
  let _ = a.pose;
  a.pose = b => {
    _(b);
    h();
  };
  h();
}
export { adaptarPersonaje };
