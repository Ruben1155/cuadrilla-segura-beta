import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
} from 'three';
import logo from '../recursos/logo.png';
import { crearLote, transformar } from '../graficos/geometria.js';
const Kn = (a, e = {}) =>
  new MeshStandardMaterial({
    color: a,
    roughness: 0.6,
    ...e,
  });
const CAMION = {
  largoCaja: [-0.95, 2.85],
  techoY: 2.36,
  accesoX: 3.2,
  rungY: a => 0.55 + a * 0.3,
  N_RUNGS: 7,
  ojal: new Vector3(2.2, 3.12, -0.6),
  barandal: new Vector3(1.2, 2.78, -0.95),
  espejo: new Vector3(-2.45, 1.95, 1.2),
  escaleraRack: new Vector3(0.9, 2.95, 0.45),
  cabina: new Vector3(-1.75, 2.3, 0),
};
function texturaRotulo(a, e) {
  let t = document.createElement('canvas');
  t.width = 512;
  t.height = Math.round((e * 512) / a);
  let n = new CanvasTexture(t);
  n.colorSpace = SRGBColorSpace;
  n.anisotropy = 4;
  let i = r => {
    let s = t.getContext('2d');
    s.clearRect(0, 0, t.width, t.height);
    s.fillStyle = '#004E96';
    s.beginPath();
    s.roundRect(0, 0, t.width, t.height, 26);
    s.fill();
    s.fillStyle = '#FFD627';
    s.fillRect(0, t.height - 14, t.width, 14);
    if (r) {
      let l = (t.height - 14) * 0.7;
      let c = t.width * 0.82;
      let d = Math.min(l / r.height, c / r.width);
      let p = r.width * d;
      let u = r.height * d;
      s.drawImage(r, (t.width - p) / 2, (t.height - 14 - u) / 2, p, u);
    }
    n.needsUpdate = true;
  };
  i(null);
  let o = new Image();
  o.onload = () => i(o);
  o.src = logo;
  return new Mesh(
    new PlaneGeometry(a, e),
    new MeshStandardMaterial({
      map: n,
      roughness: 0.5,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
  );
}
function crearCamion() {
  let a = new Group();
  let e = Kn(16185076, {
    roughness: 0.32,
    metalness: 0.25,
  });
  let t = Kn(20118, {
    roughness: 0.4,
    metalness: 0.3,
  });
  let n = Kn(16766503, {
    roughness: 0.5,
  });
  let i = Kn(1711136, {
    roughness: 0.6,
    metalness: 0.3,
  });
  let o = Kn(10133672, {
    roughness: 0.35,
    metalness: 0.75,
  });
  let r = Kn(1912382, {
    roughness: 0.08,
    metalness: 0.6,
  });
  let s = Kn(1447706, {
    roughness: 0.9,
  });
  let l = Kn(7304573, {
    roughness: 0.6,
    metalness: 0.5,
  });
  let c = Kn(16773824, {
    emissive: 8943428,
  });
  let d = Kn(13840175, {
    emissive: 6689041,
  });
  let p = crearLote();
  p.add(new BoxGeometry(5.9, 0.3, 1.5), i, transformar(-0.05, 0.58, 0));
  let u = [];
  for (let A of [-2.15, 1.95]) {
    for (let k of [-1, 1]) {
      let P = new Group();
      P.position.set(A, 0.44, k);
      let B = new Group();
      P.add(B);
      let F = crearLote();
      F.add(new CylinderGeometry(0.44, 0.44, 0.32, 22), s, transformar(0, 0, 0, Math.PI / 2));
      F.add(new CylinderGeometry(0.27, 0.27, 0.34, 16), o, transformar(0, 0, 0, Math.PI / 2));
      for (let Z = 0; Z < 5; Z++) {
        let J = (Z * Math.PI * 2) / 5;
        F.add(new BoxGeometry(0.06, 0.3, 0.02), i, transformar(0, Math.cos(J) * 0.12, k * 0.175, 0, 0, J));
      }
      B.add(F.construir());
      a.add(P);
      u.push({
        pivote: P,
        giro: B,
        delantera: A < 0,
      });
      p.add(new BoxGeometry(1.05, 0.08, 0.42), i, transformar(A, 0.93, k * 1));
    }
  }
  p.add(new BoxGeometry(0.95, 0.62, 2.08), e, transformar(-2.58, 0.98, 0));
  p.add(new BoxGeometry(1.55, 1.5, 2.1), e, transformar(-1.72, 1.5, 0));
  p.add(new BoxGeometry(0.05, 0.66, 1.85), r, transformar(-2.5, 1.78, 0));
  for (let A of [-1, 1]) {
    p.add(new BoxGeometry(1, 0.6, 0.05), r, transformar(-1.78, 1.82, A * 1.06));
    p.add(new BoxGeometry(0.04, 1.35, 0.04), i, transformar(-1.3, 1.45, A * 1.06));
    p.add(new BoxGeometry(0.04, 1.35, 0.04), i, transformar(-2.2, 1.45, A * 1.06));
    p.add(new BoxGeometry(0.22, 0.05, 0.06), o, transformar(-1.5, 1.45, A * 1.08));
    p.add(new BoxGeometry(0.28, 0.2, 0.06), i, transformar(-2.45, 1.95, A * 1.18));
    p.add(new BoxGeometry(0.04, 0.04, 0.15), i, transformar(-2.45, 1.9, A * 1.1));
    p.add(new BoxGeometry(0.06, 0.2, 0.42), c, transformar(-3.06, 0.93, A * 0.72));
    p.add(
      new BoxGeometry(0.06, 0.08, 0.3),
      Kn(16751104, {
        emissive: 6697728,
      }),
      transformar(-3.06, 0.74, A * 0.75),
    );
  }
  p.add(new BoxGeometry(0.06, 0.3, 1), i, transformar(-3.06, 0.93, 0));
  p.add(new BoxGeometry(0.2, 0.28, 2.14), i, transformar(-3.1, 0.55, 0));
  p.add(new BoxGeometry(1.7, 0.08, 2.14), e, transformar(-1.72, 2.28, 0));
  p.add(new BoxGeometry(1, 0.06, 1.9), l, transformar(-1.72, 2.34, 0));
  p.add(new BoxGeometry(1.56, 0.14, 2.12), t, transformar(-1.72, 1, 0));
  p.add(new BoxGeometry(1.57, 0.05, 2.13), n, transformar(-1.72, 1.1, 0));
  p.add(new BoxGeometry(0.97, 0.1, 2.1), t, transformar(-2.58, 0.78, 0));
  let f = 0.95;
  let m = 3.8;
  p.add(new BoxGeometry(m, 1.55, 2.2), e, transformar(f, 1.525, 0));
  p.add(new BoxGeometry(m + 0.02, 0.5, 2.22), t, transformar(f, 0.98, 0));
  p.add(new BoxGeometry(m + 0.03, 0.07, 2.23), n, transformar(f, 1.26, 0));
  for (let A of [-1, 1]) {
    for (let k of [-0.35, 0.55, 1.45, 2.35]) {
      p.add(new BoxGeometry(0.03, 1.05, 0.03), i, transformar(k, 1.78, A * 1.11));
    }
    for (let k of [0.1, 1, 1.9]) {
      p.add(new BoxGeometry(0.2, 0.05, 0.05), o, transformar(k, 1.7, A * 1.13));
    }
    p.add(new BoxGeometry(m - 0.3, 0.03, 0.03), i, transformar(f, 2.3, A * 1.11));
    p.add(new BoxGeometry(m, 0.12, 0.1), i, transformar(f, 0.8, A * 1.12));
  }
  p.add(new BoxGeometry(0.03, 1.45, 0.03), i, transformar(2.86, 1.55, 0));
  p.add(new BoxGeometry(0.04, 1.5, 0.5), i, transformar(2.86, 1.55, 0));
  p.add(new BoxGeometry(0.05, 0.08, 0.06), o, transformar(2.88, 1.5, 0.12));
  p.add(new BoxGeometry(0.05, 0.08, 0.06), o, transformar(2.88, 1.5, -0.12));
  p.add(new BoxGeometry(0.25, 0.28, 2.2), i, transformar(2.95, 0.62, 0));
  for (let A of [-1, 1]) {
    p.add(new BoxGeometry(0.06, 0.22, 0.32), d, transformar(2.87, 0.95, A * 0.95));
    p.add(new BoxGeometry(0.04, 0.3, 0.02), n, transformar(2.88, 0.5, A * 1));
  }
  p.add(new BoxGeometry(3.75, 0.05, 2.05), l, transformar(f, 2.355, 0));
  for (let A = -0.8; A < 2.8; A += 0.2) {
    p.add(new BoxGeometry(0.04, 0.012, 1.95), i, transformar(A, 2.385, 0));
  }
  for (let [A, k] of [
    [-0.88, -0.98],
    [-0.88, 0.98],
    [2.78, -0.98],
    [2.78, 0.98],
    [0.95, -0.98],
    [0.95, 0.98],
  ]) {
    p.add(new CylinderGeometry(0.035, 0.035, 0.46, 8), o, transformar(A, 2.58, k));
  }
  for (let A of [-0.98, 0.98]) {
    p.add(new BoxGeometry(3.7, 0.05, 0.05), n, transformar(f, 2.82, A));
    p.add(new BoxGeometry(3.7, 0.04, 0.04), o, transformar(f, 2.6, A));
  }
  for (let A of [-0.88, 0.95, 2.78]) {
    p.add(new BoxGeometry(0.05, 0.05, 1.95), o, transformar(A, 2.82, 0));
  }
  p.add(new BoxGeometry(0.3, 0.04, 0.3), o, transformar(CAMION.ojal.x, 2.4, CAMION.ojal.z));
  p.add(new CylinderGeometry(0.045, 0.055, 0.76, 10), n, transformar(CAMION.ojal.x, 2.78, CAMION.ojal.z));
  for (let A of [-1, 1]) {
    p.add(new BoxGeometry(0.05, 2.1, 0.05), o, transformar(2.96, 1.4, A * 0.3));
  }
  for (let A = 0; A < CAMION.N_RUNGS; A++) {
    p.add(new CylinderGeometry(0.018, 0.018, 0.6, 8), o, transformar(2.96, CAMION.rungY(A), 0, Math.PI / 2));
  }
  for (let A of [-1, 1]) {
    p.add(new BoxGeometry(0.18, 0.04, 0.05), o, transformar(2.9, 2.4, A * 0.3));
  }
  p.add(new CylinderGeometry(0.009, 0.009, 2.75, 6), n, transformar(3.08, 1.65, 0));
  p.add(new BoxGeometry(0.16, 0.04, 0.1), o, transformar(3.03, 3, 0));
  p.add(new BoxGeometry(0.1, 0.04, 0.1), o, transformar(3.03, 0.28, 0));
  p.add(new BoxGeometry(0.06, 0.06, 0.1), o, transformar(3, 3.02, 0));
  a.add(p.construir());
  for (let A of [-1, 1]) {
    let k = texturaRotulo(0.84, 0.36);
    k.position.set(1, 2.02, A * 1.116);
    k.rotation.y = A > 0 ? 0 : Math.PI;
    a.add(k);
    let P = texturaRotulo(0.95, 0.3);
    P.position.set(-1.72, 1.2, A * 1.056);
    P.rotation.y = A > 0 ? 0 : Math.PI;
    a.add(P);
  }
  let v = new MeshStandardMaterial({
    color: 16756736,
    emissive: 16746496,
    emissiveIntensity: 1,
    roughness: 0.3,
  });
  let g = [];
  for (let A of [-0.5, 0.5]) {
    let k = new Mesh(new BoxGeometry(0.22, 0.12, 0.32), v.clone());
    k.position.set(-1.72, 2.44, A);
    a.add(k);
    g.push(k);
  }
  let h = new Mesh(
    new BoxGeometry(0.26, 0.06, 1.4),
    Kn(2106410, {
      roughness: 0.4,
    }),
  );
  h.position.set(-1.72, 2.37, 0);
  a.add(h);
  let _ = new Group();
  let M = new Mesh(
    new BoxGeometry(0.13, 0.22, 0.11),
    Kn(2303531, {
      roughness: 0.4,
      metalness: 0.6,
    }),
  );
  let y = new Mesh(new BoxGeometry(0.135, 0.05, 0.115), n);
  let T = new Mesh(new TorusGeometry(0.04, 0.01, 6, 14), o);
  T.position.set(0, -0.14, 0);
  T.rotation.y = Math.PI / 2;
  _.add(M, y, T);
  y.position.y = 0.04;
  _.position.set(3.1, 0.75, 0);
  _.traverse(A => {
    if (A.isMesh) {
      A.castShadow = true;
    }
  });
  a.add(_);
  let E = new Group();
  let z = crearLote();
  let x = Kn(1118481, {
    roughness: 0.5,
  });
  z.add(
    new CylinderGeometry(0.62, 0.62, 0.05, 22),
    Kn(11565626, {
      roughness: 0.85,
    }),
    transformar(0, 0.75, -0.3, Math.PI / 2),
  );
  z.add(
    new CylinderGeometry(0.62, 0.62, 0.05, 22),
    Kn(11565626, {
      roughness: 0.85,
    }),
    transformar(0, 0.75, 0.3, Math.PI / 2),
  );
  z.add(new CylinderGeometry(0.46, 0.46, 0.55, 22), x, transformar(0, 0.75, 0, Math.PI / 2));
  z.add(new CylinderGeometry(0.06, 0.06, 0.8, 8), o, transformar(0, 0.75, 0, Math.PI / 2));
  for (let A of [-1, 1]) {
    z.add(new BoxGeometry(0.06, 1, 0.06), o, transformar(-0.28, 0.5, A * 0.42, 0, 0, 0.35));
    z.add(new BoxGeometry(0.06, 1, 0.06), o, transformar(0.28, 0.5, A * 0.42, 0, 0, -0.35));
    z.add(new BoxGeometry(0.9, 0.05, 0.06), o, transformar(0, 0.03, A * 0.42));
  }
  E.add(z.construir());
  E.position.set(5.3, 0, 0.1);
  a.add(E);
  a.traverse(A => {
    if (A.isMesh) {
      A.castShadow = true;
      A.receiveShadow = true;
    }
  });
  a.updateMatrixWorld(true);
  let S = new Set([_, ...u.flatMap(A => [A.pivote, A.giro])]);
  a.traverse(A => {
    if (A !== a && !S.has(A)) {
      A.updateMatrix();
      A.matrixAutoUpdate = false;
    }
  });
  return {
    grupo: a,
    luces: g,
    carrito: _,
    carrete: E,
    ruedas: u,
    ...CAMION,
  };
}
export { CAMION, crearCamion };
