import { Group, Vector3 } from 'three';
import { crearCamion } from '../../escena/camion.js';
import { SOMBRAS_REALES } from './avatares.js';
const sM = 4.1;
const lM = 1.15;
const cM = 3.15;
const dM = 27;
const uM = 9;
const pM = (a, e) => Math.atan2(Math.sin(e - a), Math.cos(e - a));
function crearPickup(a, e) {
  let t = crearCamion();
  t.grupo.rotation.y = Math.PI / 2;
  t.grupo.updateMatrix();
  t.carrete.visible = false;
  t.grupo.traverse(y => {
    if (y.isMesh) {
      y.castShadow = SOMBRAS_REALES;
    }
  });
  let n = new Group();
  n.add(t.grupo);
  n.rotation.order = 'YXZ';
  let i = {
    x: e.x,
    z: e.z,
    rumbo: e.rumbo,
    v: 0,
    y: 0,
    ox: e.x,
    oz: e.z,
    orumbo: e.rumbo,
  };
  let o = new Vector3();
  function r(y, m, h, _ = o) {
    let b = Math.cos(i.rumbo);
    let g = Math.sin(i.rumbo);
    return _.set(i.x + y * b + h * g, i.y + m, i.z - y * g + h * b);
  }
  function s() {
    let y = Math.cos(i.rumbo);
    let m = Math.sin(i.rumbo);
    let h = a(i.x + m * 2.1, i.z + y * 2.1);
    let _ = a(i.x - m * 2.1, i.z - y * 2.1);
    let b = a(i.x + y * 1, i.z - m * 1);
    let g = a(i.x - y * 1, i.z + m * 1);
    i.y = (h + _ + b + g) / 4;
    n.position.set(i.x, i.y, i.z);
    n.rotation.set(-Math.atan2(h - _, 4.2), i.rumbo, Math.atan2(b - g, 2));
  }
  let l = 0;
  function c(y, m) {
    l += (i.v * y) / 0.44;
    for (let h of t.ruedas) {
      h.giro.rotation.z = l;
      h.giro.updateMatrix();
      if (h.delantera) {
        h.pivote.rotation.y = m;
        h.pivote.updateMatrix();
      }
    }
  }
  function u(y, m, h, _, b = false) {
    let g = b ? 2.2 : h ? dM : uM;
    let S = b ? 1.6 : 7;
    if (m.mz > 0.05) {
      i.v += (i.v < 0 ? 12 : 4.5) * m.mz * y;
    } else if (m.mz < -0.05) {
      i.v += (i.v > 0 ? 11 : 3) * m.mz * y;
    } else {
      i.v -= Math.sign(i.v) * Math.min(Math.abs(i.v), y * 1.6);
    }
    if (i.v > g) {
      i.v = Math.max(g, i.v - S * y);
    }
    i.v = Math.max(-5, i.v);
    i.rumbo += ((i.v * Math.tan((-m.mx * 0.55) / (1 + Math.abs(i.v) * 0.09))) / sM) * y;
    i.x = Math.max(_.x0, Math.min(_.x1, i.x + Math.sin(i.rumbo) * i.v * y));
    i.z = Math.max(_.z0, Math.min(_.z1, i.z + Math.cos(i.rumbo) * i.v * y));
    i.ox = i.x;
    i.oz = i.z;
    i.orumbo = i.rumbo;
    c(y, -m.mx * 0.5);
  }
  function d(y, m, h) {
    Object.assign(i, {
      x: y,
      z: m,
      rumbo: h,
      v: 0,
      ox: y,
      oz: m,
      orumbo: h,
    });
  }
  function f(y, m, h, _) {
    i.ox = y;
    i.oz = m;
    i.orumbo = h;
    i.v = _;
  }
  function p(y) {
    let m = 1 - Math.exp(-y * 10);
    i.x += (i.ox - i.x) * m;
    i.z += (i.oz - i.z) * m;
    i.rumbo += pM(i.rumbo, i.orumbo) * m;
    c(y, 0);
  }
  function x(y, m) {
    let h = Math.cos(i.rumbo);
    let _ = Math.sin(i.rumbo);
    let b = y.x - i.x;
    let g = y.z - i.z;
    let S = b * h - g * _;
    let A = b * _ + g * h;
    let T = lM + m;
    let v = cM + m;
    if (!(Math.abs(S) >= T) && !(Math.abs(A) >= v)) {
      if (T - Math.abs(S) < v - Math.abs(A)) {
        S = Math.sign(S || 1) * T;
      } else {
        A = Math.sign(A || 1) * v;
      }
      y.x = i.x + S * h + A * _;
      y.z = i.z - S * _ + A * h;
    }
  }
  return {
    grupo: n,
    camion: t,
    st: i,
    local: r,
    asentar: s,
    conducir: u,
    fijar: d,
    remoto: f,
    seguir: p,
    empujar: x,
  };
}
export { crearPickup };
