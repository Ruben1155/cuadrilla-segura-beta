import { CircleGeometry, InstancedMesh, MeshBasicMaterial, Object3D } from 'three';
import { perfilDispositivo } from '../../dispositivo.js';
import { crearPersonaje } from '../../escena/personajes.js';
import { adaptarPersonaje } from './esqueleto.js';
const SOMBRAS_REALES = (a => (a ? a === 'real' : !perfilDispositivo().movil))(
  new URLSearchParams(location.search).get('sombras'),
);
const oM = (a, e) => a + Math.atan2(Math.sin(e - a), Math.cos(e - a));
const rM = new URLSearchParams(location.search).get('personas') !== 'base';
const ACCIONES_AVATAR = {
  c: 'cargar',
  e: 'escalar',
  t: 'trabajar',
  s: 'sostener',
};
function crearAvatar(a) {
  let e = crearPersonaje(a);
  e.raiz.traverse(t => {
    if (t.isMesh) {
      t.castShadow = SOMBRAS_REALES;
    }
  });
  if (rM && a?.uniforme) {
    adaptarPersonaje(e, a, SOMBRAS_REALES);
  }
  return e;
}
function crearAvatares(a, e) {
  let t = new Map();
  function n(r, s, l, c, u, d, f = 'i') {
    let p = t.get(r);
    if (!p) {
      p = {
        id: r,
        p: crearAvatar(u),
        x: s,
        z: l,
        y: d ?? e(s, l),
        ox: s,
        oz: l,
        rumbo: c ?? 0,
        orumbo: c ?? 0,
        fase: Math.random() * 6,
        d: 0,
        a: 0,
      };
      p.p.equipar('casco', !!u?.uniforme);
      if (u?.arnes) {
        p.p.equipar('arnes');
      }
      a.add(p.p.raiz);
      t.set(r, p);
    }
    p.ox = s;
    p.oz = l;
    p.oy = d;
    p.pose = f;
    if (c !== undefined) {
      p.orumbo = c;
    }
    return p;
  }
  function i(r) {
    let s = t.get(r);
    if (s) {
      a.remove(s.p.raiz);
      t.delete(r);
    }
  }
  function o(r, s, l) {
    let c = 1 - Math.exp(-r * 10);
    for (let u of t.values()) {
      let d = (u.ox - u.x) * c;
      let f = (u.oz - u.z) * c;
      let p = ((u.oy ?? e(u.x, u.z)) - u.y) * c;
      let x = Math.hypot(d, p, f);
      u.x += d;
      u.z += f;
      u.y += p;
      let y = Math.hypot(d, f) / r > 0.25;
      let m = ACCIONES_AVATAR[u.pose];
      u.rumbo = oM(u.rumbo, y && !m ? Math.atan2(d, f) : u.orumbo) * c + u.rumbo * (1 - c);
      u.p.raiz.position.set(u.x, u.y, u.z);
      u.p.raiz.rotation.y = u.rumbo;
      let h = Math.hypot(u.x - l.position.x, u.z - l.position.z);
      u.p.raiz.visible = h < 140 && u.pose !== 'o';
      if (h < 60) {
        u.fase += x * 4.19;
        u.p.pose({
          tipo: m ?? (y ? 'caminar' : 'idle'),
          fase: u.fase,
          t: s,
          dt: r,
        });
      }
    }
  }
  return {
    mapa: t,
    fijar: n,
    quitar: i,
    cada: o,
  };
}
function crearSombrasSuelo(a) {
  let e = new InstancedMesh(
    new CircleGeometry(0.5, 16).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({
      color: 0,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    a,
  );
  e.frustumCulled = false;
  e.renderOrder = 1;
  let t = new Object3D();
  return {
    malla: e,
    fijar(n, i, o, r, s, l = s, c = 0) {
      t.position.set(i, o + 0.02, r);
      t.rotation.set(0, c, 0);
      t.scale.set(s, 1, l);
      t.updateMatrix();
      e.setMatrixAt(n, t.matrix);
    },
    listo(n) {
      e.count = Math.min(n, a);
      e.instanceMatrix.needsUpdate = true;
    },
  };
}
export { ACCIONES_AVATAR, SOMBRAS_REALES, crearAvatar, crearAvatares, crearSombrasSuelo };
