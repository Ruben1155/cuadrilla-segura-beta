import {
  Box3,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  Path,
  PlaneGeometry,
  Quaternion,
  SRGBColorSpace,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';
import { lienzoNitido } from '../ui/fuentes.js';
import { VISUAL } from '../dispositivo.js';
import { repetirTextura, texturasBase } from '../graficos/texturas.js';
import { aceleracionIDM, cajaConUV, crearLote, fusionarEstaticos, transformar } from '../graficos/geometria.js';
import { crearBarrio } from './barrio.js';
const Ft = (a, e = {}) =>
  new MeshStandardMaterial({
    color: a,
    roughness: 0.8,
    ...e,
  });
const On = (() => {
  let a = 20260922;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
})();
const Ji = 450;
function MR(a, e) {
  let t = {
    pintura: [],
    vidrio: [],
    reja: [],
    rueda: [],
    luz: [],
    freno: [],
  };
  let n = (s, l, c, d, p, u, f) =>
    new Matrix4().compose(
      new Vector3(s, l, c),
      new Quaternion().setFromEuler(new Euler(d, 0, 0)),
      new Vector3(p, u, f),
    );
  let i = (s, l, c, d, p, u) => n(s, l, c, 0, d, p, u);
  t.pintura.push(i(0, 0.62, 0, a, 0.72, 1.85));
  if (e) {
    t.pintura.push(
      i(0.75, 1.25, 0, 1.9, 0.78, 1.7),
      i(-1.15, 1.18, 0.85, 1.7, 0.35, 0.06),
      i(-1.15, 1.18, -0.85, 1.7, 0.35, 0.06),
    );
    t.reja.push(i(-1.15, 0.98, 0, 1.7, 0.08, 1.7));
  } else {
    t.pintura.push(i(-0.2, 1.2, 0, 2.3, 0.7, 1.65));
  }
  let o = e ? 0.75 : -0.2;
  let r = e ? 1.7 : 2;
  t.vidrio.push(i(o, 1.22, 0, r, 0.5, 1.68));
  t.pintura.push(i(o, 1.55, 0, r + 0.1, 0.08, 1.7));
  for (let s of [-1, 1]) {
    for (let l of [-1, 1]) {
      t.rueda.push(n(s * a * 0.32, 0.36, l * 0.88, Math.PI / 2, 0.36, 0.26, 0.36));
    }
  }
  t.luz.push(i(a / 2, 0.7, 0.62, 0.06, 0.16, 0.4), i(a / 2, 0.7, -0.62, 0.06, 0.16, 0.4));
  t.freno.push(i(-a / 2, 0.7, 0.62, 0.06, 0.14, 0.4), i(-a / 2, 0.7, -0.62, 0.06, 0.14, 0.4));
  t.reja.push(i(a / 2 + 0.02, 0.38, 0, 0.12, 0.2, 1.8), i(-a / 2 - 0.02, 0.38, 0, 0.12, 0.2, 1.8));
  return t;
}
function crearFlota(a, e, t) {
  let n = ['pintura', 'vidrio', 'reja', 'rueda', 'luz', 'freno'];
  let i = {
    pintura: 5,
    vidrio: 1,
    reja: 3,
    rueda: 4,
    luz: 2,
    freno: 2,
  };
  let o = {
    pintura: new BoxGeometry(1, 1, 1),
    vidrio: new BoxGeometry(1, 1, 1),
    reja: new BoxGeometry(1, 1, 1),
    rueda: new CylinderGeometry(1, 1, 1, 14),
    luz: new BoxGeometry(1, 1, 1),
    freno: new BoxGeometry(1, 1, 1),
  };
  let r = {
    pintura: new MeshStandardMaterial({
      color: 16777215,
      roughness: 0.35,
      metalness: 0.45,
    }),
    vidrio: t.vidrio,
    reja: t.reja,
    rueda: t.reja,
    luz: new MeshStandardMaterial({
      color: 16774864,
      emissive: 8943445,
      roughness: 0.6,
    }),
  };
  let s = new MeshStandardMaterial({
    color: 13840175,
    emissive: 16719904,
    emissiveIntensity: 0.25,
    roughness: 0.6,
  });
  let l = new MeshStandardMaterial({
    color: 13840175,
    emissive: 16719904,
    emissiveIntensity: 1.6,
    roughness: 0.6,
  });
  let c = {};
  for (let v of n) {
    c[v] = new InstancedMesh(o[v], v === 'freno' ? s : r[v], a * i[v]);
  }
  let d = new InstancedMesh(o.freno, l, a * i.freno);
  let p = new Matrix4().makeScale(0, 0, 0);
  let u = new Matrix4();
  let f = new Color();
  let m = [];
  for (let v of [...n, 'encendido']) {
    let g = v === 'encendido' ? d : c[v];
    g.frustumCulled = false;
    g.matrixAutoUpdate = false;
    e.add(g);
    for (let h = 0; h < g.count; h++) {
      g.setMatrixAt(h, p);
    }
    if (v === 'pintura') {
      for (let h = 0; h < g.count; h++) {
        g.setColorAt(h, f.set(16777215));
      }
    }
  }
  return {
    registrar(v, g, h) {
      let _ = m.length;
      let M = new Group();
      let y = {
        on: false,
      };
      M.userData = {
        freno: {
          set emissiveIntensity(E) {
            y.on = E > 0.5;
          },
        },
        largo: h,
      };
      e.add(M);
      let T = MR(h, g);
      m.push({
        g: M,
        estado: y,
        partes: T,
        i: _,
      });
      for (let E = 0; E < i.pintura; E++) {
        c.pintura.setColorAt(_ * i.pintura + E, f.set(v));
      }
      c.pintura.instanceColor.needsUpdate = true;
      return M;
    },
    actualizar() {
      for (let v of m) {
        v.g.updateMatrix();
        let g = v.g.visible;
        for (let h of n) {
          for (let _ = 0; _ < i[h]; _++) {
            let M = v.i * i[h] + _;
            let y = v.partes[h][_];
            if (h === 'freno') {
              let T = g && v.estado.on;
              let E = g && !v.estado.on;
              c.freno.setMatrixAt(M, y && E ? u.multiplyMatrices(v.g.matrix, y) : p);
              d.setMatrixAt(M, y && T ? u.multiplyMatrices(v.g.matrix, y) : p);
            } else {
              c[h].setMatrixAt(M, y && g ? u.multiplyMatrices(v.g.matrix, y) : p);
            }
          }
        }
      }
      for (let v of n) {
        c[v].instanceMatrix.needsUpdate = true;
      }
      d.instanceMatrix.needsUpdate = true;
    },
  };
}
function crearCiudad(a, { autosPorCarril = 4, arbolesQuietos = false, movil = false, bajo = false } = {}) {
  let o = texturasBase();
  let r = {
    blanco: Ft(16052714, {
      roughness: 0.7,
    }),
    marco: Ft(15789542, {
      roughness: 0.6,
    }),
    vidrio: Ft(2109503, {
      roughness: 0.1,
      metalness: 0.55,
    }),
    reja: Ft(1382428, {
      roughness: 0.45,
      metalness: 0.5,
    }),
    concreto: Ft(12170410, {
      roughness: 0.9,
    }),
    zocalo: Ft(9341570, {
      roughness: 0.95,
    }),
    puertaA: Ft(6966068, {
      map: o.madera,
      roughness: 0.7,
    }),
    puertaB: Ft(3104650, {
      map: o.madera,
      roughness: 0.7,
    }),
    puertaC: Ft(7307066, {
      map: o.madera,
      roughness: 0.7,
    }),
    garaje: Ft(13225168, {
      roughness: 0.5,
      metalness: 0.3,
    }),
    linea: Ft(7172214, {
      roughness: 0.6,
    }),
    tanque: Ft(15987699, {
      roughness: 0.4,
    }),
    maceta: Ft(11887946, {
      roughness: 0.9,
    }),
    hojas: Ft(5148479, {
      roughness: 0.9,
      flatShading: true,
    }),
    hojas2: Ft(4160056, {
      roughness: 0.9,
      flatShading: true,
    }),
    hojas3: Ft(7053898, {
      roughness: 0.9,
      flatShading: true,
    }),
    tronco: Ft(7032371, {
      roughness: 1,
    }),
    flor1: Ft(15226490),
    flor2: Ft(15909424),
    flor3: Ft(16777215),
    cercaN: Ft(1974566, {
      roughness: 0.5,
      metalness: 0.4,
    }),
    cercaB: Ft(15921906, {
      roughness: 0.6,
    }),
    baranda: Ft(15315742, {
      roughness: 0.6,
    }),
  };
  let s = {};
  let l = de =>
    (s[de] ??= new MeshStandardMaterial({
      map: o.zinc,
      color: de,
      roughness: 0.55,
      metalness: 0.35,
    }));
  let c = new Group();
  a.add(c);
  let d = [
    {
      id: 'A',
      x: 3,
      z: -1,
      w: 1.2,
      d: 0.9,
    },
    {
      id: 'B',
      x: -21,
      z: -1,
      w: 1.2,
      d: 0.9,
    },
  ];
  let p = new Shape([new Vector2(-250, -250), new Vector2(Ji, -250), new Vector2(Ji, 250), new Vector2(-250, 250)]);
  let u = {
    x0: 128,
    x1: 142,
  };
  p.holes.push(
    new Path([new Vector2(u.x0, -245), new Vector2(u.x0, 245), new Vector2(u.x1, 245), new Vector2(u.x1, -245)]),
  );
  for (let de of d) {
    p.holes.push(
      new Path([
        new Vector2(de.x - de.w / 2, -de.z - de.d / 2),
        new Vector2(de.x - de.w / 2, -de.z + de.d / 2),
        new Vector2(de.x + de.w / 2, -de.z + de.d / 2),
        new Vector2(de.x + de.w / 2, -de.z - de.d / 2),
      ]),
    );
  }
  let f = new Mesh(
    new ShapeGeometry(p),
    new MeshStandardMaterial({
      map: repetirTextura(o.pasto, 45 / 500, 45 / 500),
      roughness: 1,
    }),
  );
  f.rotation.x = -Math.PI / 2;
  f.position.y = -0.03;
  f.receiveShadow = true;
  c.add(f);
  let m = new Mesh(
    new PlaneGeometry(250 + Ji, 9),
    new MeshStandardMaterial({
      map: repetirTextura(o.asfalto, (250 + Ji) / 8, 1.125),
      roughness: 0.95,
    }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set((Ji - 250) / 2, 0, 7);
  m.receiveShadow = true;
  c.add(m);
  let v = new MeshStandardMaterial({
    map: o.acera,
    roughness: 0.9,
  });
  function g(de, Fe, $e, ct) {
    let it = Fe - de;
    let pa = ct - $e;
    let Rt = cajaConUV(it, 0.16, pa, 1.6);
    let pt = Rt.attributes.position;
    let ha = Rt.attributes.normal;
    let na = Rt.attributes.uv;
    for (let ma = 0; ma < pt.count; ma++) {
      if (Math.abs(ha.getY(ma)) > 0.5) {
        na.setXY(ma, (pt.getX(ma) + (de + Fe) / 2) / 1.6, (pt.getZ(ma) + ($e + ct) / 2) / 1.6);
      }
    }
    let Va = new Mesh(Rt, v);
    Va.position.set((de + Fe) / 2, 0.08, ($e + ct) / 2);
    Va.receiveShadow = Va.castShadow = true;
    return Va;
  }
  let h = new Group();
  c.add(h);
  {
    h.add(g(-250, Ji, -3.2, -1.45), g(-250, Ji, -0.55, 2.4));
    let $e = d.slice().sort((it, pa) => it.x - pa.x);
    let ct = -250;
    for (let it of $e) {
      h.add(g(ct, it.x - it.w / 2, -1.45, -0.55));
      ct = it.x + it.w / 2;
    }
    h.add(g(ct, Ji, -1.45, -0.55));
  }
  let _ = new Mesh(cajaConUV(250 + Ji, 0.16, 4.2, 1.6), v);
  _.position.set((Ji - 250) / 2, 0.08, 13.6);
  _.receiveShadow = true;
  c.add(_);
  for (let de of [f, m, ...h.children, _]) {
    de.userData.suelo = true;
  }
  let M = crearLote();
  let y = Ft(15921906, {
    roughness: 0.8,
  });
  let T = Ft(15251761, {
    roughness: 0.8,
  });
  let E = Ft(13617855, {
    roughness: 0.9,
  });
  for (let de = -230; de < Ji - 20; de += 6) {
    if (Math.abs(de - 70.4) > 4.5 && Math.abs(de + 22.8) > 4.5) {
      M.add(new BoxGeometry(3, 0.012, 0.14), y, transformar(de, 0.006, 7));
    }
  }
  M.add(new BoxGeometry(500, 0.012, 0.12), T, transformar(0, 0.006, 3.1));
  M.add(new BoxGeometry(500, 0.012, 0.12), T, transformar(0, 0.006, 10.9));
  M.add(new BoxGeometry(500, 0.2, 0.18), E, transformar(0, 0.09, 2.5));
  M.add(new BoxGeometry(500, 0.2, 0.18), E, transformar(0, 0.09, 11.5));
  function z(de) {
    for (let Fe = 3.2; Fe <= 10.85; Fe += 1) {
      M.add(new BoxGeometry(4, 0.012, 0.5), y, transformar(de, 0.007, Fe));
    }
    M.add(new BoxGeometry(0.3, 0.012, 3.9), y, transformar(de + 3.2, 0.007, 5.05));
    M.add(new BoxGeometry(0.3, 0.012, 3.9), y, transformar(de - 3.2, 0.007, 8.95));
  }
  z(-22.8);
  z(70.4);
  for (let [de, Fe] of [
    [-6, 4.4],
    [18, 9.5],
  ]) {
    M.add(
      new CylinderGeometry(0.34, 0.34, 0.02, 18),
      Ft(3487805, {
        roughness: 0.7,
        metalness: 0.5,
      }),
      transformar(de, 0.01, Fe),
    );
  }
  c.add(
    M.construir({
      sombra: false,
    }),
  );
  let x = [];
  function S(de) {
    let { ancho, alto, prof } = de;
    let it = crearLote();
    let pa =
      de.muro ??
      new MeshStandardMaterial({
        map: o.estuco,
        color: de.color,
        roughness: 0.92,
      });
    it.add(cajaConUV(ancho, alto, prof, 2.4), pa, transformar(0, alto / 2, 0));
    it.add(cajaConUV(ancho + 0.08, 0.55, prof + 0.08, 1.5), r.zocalo, transformar(0, 0.275, 0));
    it.add(cajaConUV(ancho + 0.14, 0.16, prof + 0.14, 1.5), r.marco, transformar(0, alto - 0.08, 0));
    let Rt = de.slots.length;
    let pt = ancho / Rt;
    de.slots.forEach((Va, ma) => {
      let O = -ancho / 2 + (ma + 0.5) * pt;
      let X = prof / 2;
      if (Va === 'v') {
        let Ie = Math.min(1.5, pt * 0.56);
        let Le = 1.15;
        let Pe = 1.7;
        it.add(new BoxGeometry(Ie + 0.2, Le + 0.2, 0.08), r.marco, transformar(O, Pe, X + 0.03));
        it.add(new BoxGeometry(Ie, Le, 0.06), r.vidrio, transformar(O, Pe, X + 0.07));
        it.add(new BoxGeometry(0.05, Le, 0.05), r.marco, transformar(O, Pe, X + 0.1));
        it.add(new BoxGeometry(Ie, 0.05, 0.05), r.marco, transformar(O, Pe, X + 0.1));
        for (let ut = 0; ut < 6; ut++) {
          it.add(
            new BoxGeometry(0.025, Le + 0.1, 0.03),
            r.reja,
            transformar(O - Ie / 2 + ((ut + 0.5) * Ie) / 6, Pe, X + 0.2),
          );
        }
        it.add(new BoxGeometry(Ie + 0.1, 0.04, 0.03), r.reja, transformar(O, Pe + Le / 2 + 0.02, X + 0.2));
        it.add(new BoxGeometry(Ie + 0.1, 0.04, 0.03), r.reja, transformar(O, Pe - Le / 2 - 0.02, X + 0.2));
        it.add(new BoxGeometry(Ie + 0.34, 0.07, 0.22), r.concreto, transformar(O, Pe - Le / 2 - 0.14, X + 0.1));
      } else if (Va === 'p') {
        it.add(new BoxGeometry(1.29, 2.27, 0.1), r.marco, transformar(O, 2.15 / 2 + 0.06, X + 0.03));
        it.add(new BoxGeometry(1.05, 2.15, 0.07), de.puerta, transformar(O, 2.15 / 2, X + 0.08));
        it.add(
          new BoxGeometry(0.8190000000000001, 0.86, 0.02),
          de.puerta,
          transformar(O, 1.5479999999999998, X + 0.125),
        );
        it.add(
          new BoxGeometry(0.8190000000000001, 0.6449999999999999, 0.02),
          de.puerta,
          transformar(O, 0.6449999999999999, X + 0.125),
        );
        it.add(new SphereGeometry(0.045, 10, 8), r.reja, transformar(O + 0.378, 1.032, X + 0.16));
        it.add(new BoxGeometry(1.75, 0.14, 0.6), r.concreto, transformar(O, 0.07, X + 0.32));
        it.add(new BoxGeometry(1.55, 0.12, 0.3), r.concreto, transformar(O, 0.19, X + 0.2));
        it.add(cajaConUV(2.1500000000000004, 0.06, 1.15, 1.2), l(de.techoColor), transformar(O, 2.6, X + 0.5, 0.12));
        for (let Pe of [-1, 1]) {
          it.add(
            new CylinderGeometry(0.05, 0.05, 2.4499999999999997, 8),
            r.marco,
            transformar(O + Pe * (1.05 / 2 + 0.45), 2.4499999999999997 / 2, X + 1),
          );
        }
        it.add(
          new SphereGeometry(0.06, 8, 6),
          Ft(16774080, {
            emissive: 6706466,
          }),
          transformar(O - 1.05 / 2 - 0.25, 2.05, X + 0.1),
        );
      } else if (Va === 'g') {
        let Ie = Math.min(pt * 0.86, 2.7);
        let Le = 2.2;
        it.add(new BoxGeometry(Ie + 0.2, Le + 0.1, 0.1), r.marco, transformar(O, Le / 2 + 0.05, X + 0.03));
        it.add(new BoxGeometry(Ie, Le, 0.06), r.garaje, transformar(O, Le / 2, X + 0.08));
        for (let Pe = 1; Pe < 7; Pe++) {
          it.add(new BoxGeometry(Ie, 0.025, 0.03), r.linea, transformar(O, (Pe * Le) / 7, X + 0.12));
        }
        it.add(new BoxGeometry(0.3, 0.06, 0.04), r.reja, transformar(O, 1, X + 0.14));
      }
    });
    let ha = de.techoColor;
    if (de.techo === 'plano') {
      it.add(cajaConUV(ancho + 0.5, 0.22, prof + 0.5, 2), r.concreto, transformar(0, alto + 0.11, 0));
      it.add(cajaConUV(ancho + 0.5, 0.38, 0.16, 2), r.marco, transformar(0, alto + 0.41, prof / 2 + 0.17));
      it.add(cajaConUV(ancho + 0.5, 0.38, 0.16, 2), r.marco, transformar(0, alto + 0.41, -prof / 2 - 0.17));
      it.add(cajaConUV(0.16, 0.38, prof + 0.5, 2), r.marco, transformar(ancho / 2 + 0.17, alto + 0.41, 0));
      it.add(cajaConUV(0.16, 0.38, prof + 0.5, 2), r.marco, transformar(-ancho / 2 - 0.17, alto + 0.41, 0));
      it.add(new CylinderGeometry(0.5, 0.5, 0.95, 14), r.tanque, transformar(ancho * 0.22, alto + 0.7, -prof * 0.2));
      it.add(new CylinderGeometry(0.04, 0.04, 0.55, 6), r.reja, transformar(-ancho * 0.3, alto + 0.55, prof * 0.1));
      it.add(
        new CylinderGeometry(0.28, 0.28, 0.04, 12),
        r.linea,
        transformar(-ancho * 0.3, alto + 0.85, prof * 0.1, 0.5),
      );
    } else {
      let ma = prof / 2 + 0.5;
      let O = Math.tan(0.36) * ma;
      let X = ma / Math.cos(0.36);
      let Ie = l(ha);
      it.add(cajaConUV(ancho + 0.8, 0.07, X, 1.2), Ie, transformar(0, alto + O / 2 + 0.04, ma / 2, 0.36));
      it.add(cajaConUV(ancho + 0.8, 0.07, X, 1.2), Ie, transformar(0, alto + O / 2 + 0.04, -ma / 2, -0.36));
      it.add(new BoxGeometry(ancho + 0.85, 0.1, 0.24), r.linea, transformar(0, alto + O + 0.08, 0));
      it.add(
        new BoxGeometry(ancho + 0.84, 0.12, 0.05),
        r.marco,
        transformar(0, alto - 0.02, ma * Math.cos(0.36) + 0.1),
      );
      let Le = Math.tan(0.36) * (prof / 2);
      let Pe = new Shape();
      Pe.moveTo(-prof / 2, 0);
      Pe.lineTo(prof / 2, 0);
      Pe.lineTo(0, Le);
      Pe.closePath();
      let ut = new ExtrudeGeometry(Pe, {
        depth: 0.22,
        bevelEnabled: false,
      });
      ut.translate(0, 0, -0.11);
      for (let gt of [-1, 1]) {
        it.add(ut, pa, transformar(gt * (ancho / 2 - 0.11), alto, 0, 0, Math.PI / 2, 0));
      }
    }
    if (de.cerca) {
      let Va = prof / 2 + 1.5;
      let ma = 1.15;
      let O = de.cercaBlanca ? r.cercaB : r.cercaN;
      let X = de.slots.includes('p') ? -ancho / 2 + (de.slots.indexOf('p') + 0.5) * (ancho / Rt) : null;
      for (let Ie = -ancho / 2 - 0.6; Ie <= ancho / 2 + 0.6; Ie += 0.16) {
        if (X === null || !(Math.abs(Ie - X) < 0.75)) {
          it.add(new BoxGeometry(0.03, ma, 0.03), O, transformar(Ie, ma / 2 + 0.12, Va));
        }
      }
      it.add(new BoxGeometry(ancho + 1.4, 0.05, 0.05), O, transformar(0, ma, Va));
      it.add(new BoxGeometry(ancho + 1.4, 0.05, 0.05), O, transformar(0, 0.4, Va));
      it.add(cajaConUV(ancho + 1.4, 0.14, 0.18, 1.2), r.concreto, transformar(0, 0.07, Va));
      for (let Ie of [-1, 1]) {
        it.add(
          new BoxGeometry(0.12, ma + 0.25, 0.12),
          r.concreto,
          transformar(Ie * (ancho / 2 + 0.6), (ma + 0.25) / 2, Va),
        );
      }
      if (X !== null) {
        for (let Ie of [-1, 1]) {
          it.add(new BoxGeometry(0.1, ma + 0.2, 0.1), r.concreto, transformar(X + Ie * 0.75, (ma + 0.2) / 2, Va));
        }
      }
      if (X !== null) {
        it.add(cajaConUV(1.2, 0.03, 1.5, 1.2), r.concreto, transformar(X, 0.015, prof / 2 + 0.9 + 0));
      }
      for (let Ie = 0; Ie < 5; Ie++) {
        let Le = -ancho / 2 + 0.4 + On() * (ancho - 0.8);
        let Pe = prof / 2 + 0.5 + On() * 0.8;
        if (X === null || !(Math.abs(Le - X) < 1.1)) {
          it.add(
            new IcosahedronGeometry(0.28 + On() * 0.2, 0),
            Ie % 2 ? r.hojas2 : r.hojas,
            transformar(Le, 0.3, Pe, 0, On() * 6, 0, 1, 0.8, 1),
          );
          if (On() < 0.6) {
            it.add(
              new SphereGeometry(0.07, 6, 5),
              [r.flor1, r.flor2, r.flor3][Ie % 3],
              transformar(Le + 0.1, 0.52, Pe + 0.15),
            );
          }
        }
      }
    }
    return {
      g: it.construir(),
      muro: pa,
    };
  }
  let A = [
    [-52, 14271098, 9, 3.2, 'zinc', ['v', 'p', 'v'], 'A', 11027002, false],
    [-41, 8370096, 8.4, 3.5, 'plano', ['g', 'v', 'p'], 'B', 9341570, true],
    [-30, 15327699, 9.6, 3.3, 'zinc', ['v', 'v', 'p'], 'C', 5212779, false],
    [-19, 13203804, 8.6, 3.4, 'zinc', ['p', 'v', 'v'], 'A', 6056570, true],
    [-8, 12044249, 9.2, 3.2, 'plano', ['v', 'p', 'v'], 'B', 9341570, false],
    [4, 12863292, 9.4, 3.4, 'zinc', ['v', 'p', 'v'], 'A', 7106421, true],
    [27, 14725196, 9, 3.6, 'zinc', ['g', 'v', 'p'], 'B', 11027002, true],
    [38, 10864770, 9.6, 3.3, 'zinc', ['v', 'p', 'v'], 'A', 5205898, false],
    [50, 14209732, 8.6, 3.4, 'plano', ['p', 'v', 'v'], 'C', 9341570, true],
  ];
  let k = {
    A: r.puertaA,
    B: r.puertaB,
    C: r.puertaC,
  };
  let P = [0, 1, 2, 3].map(
    de =>
      new MeshStandardMaterial({
        map: o.estuco,
        color: A[de][1],
        roughness: 0.92,
      }),
  );
  let B = [15194552, 10469800, 14264719, 13161699].map(
    de =>
      new MeshStandardMaterial({
        map: o.estuco,
        color: de,
        roughness: 0.92,
      }),
  );
  let F = 0;
  for (let [de, Fe, $e, ct, it, pa, Rt, pt, ha] of A) {
    let na = S({
      ancho: $e,
      alto: ct,
      prof: 6,
      color: Fe,
      techo: it,
      slots: pa,
      puerta: k[Rt],
      techoColor: pt,
      cerca: true,
      cercaBlanca: ha,
      muro: P[F++ % 4],
    });
    na.g.position.set(de, 0, -8);
    c.add(na.g);
    x.push(na);
  }
  for (let [de, Fe, $e, ct, it, pa, Rt, pt, ha] of [
    [-44, 15194552, 8.8, 3.2, 'zinc', ['v', 'p', 'v'], 'B', 6056570, true],
    [-30, 10469800, 9.2, 3.4, 'plano', ['g', 'v', 'p'], 'A', 9341570, false],
    [-14, 14264719, 8.6, 3.3, 'zinc', ['v', 'p', 'v'], 'C', 11027002, true],
    [2, 13161699, 9.4, 3.2, 'zinc', ['p', 'v', 'v'], 'A', 5212779, false],
    [18, 15058810, 8.8, 3.5, 'plano', ['v', 'v', 'p'], 'B', 9341570, true],
    [34, 12178096, 9.2, 3.3, 'zinc', ['v', 'p', 'v'], 'C', 7106421, false],
    [50, 14137507, 8.8, 3.3, 'zinc', ['g', 'v', 'p'], 'A', 6056570, true],
  ]) {
    let na = S({
      ancho: $e,
      alto: ct,
      prof: 6,
      color: Fe,
      techo: it,
      slots: pa,
      puerta: k[Rt],
      techoColor: pt,
      cerca: true,
      cercaBlanca: ha,
      muro: B[F++ % 4],
    });
    na.g.position.set(de, 0, 21.2);
    na.g.rotation.y = Math.PI;
    c.add(na.g);
    x.push(na);
  }
  let Z = [15127459, 11127233, 14132879, 13226977].map(
    de =>
      new MeshStandardMaterial({
        map: o.estuco,
        color: de,
        roughness: 0.92,
      }),
  );
  let J = [
    ['v', 'p', 'v'],
    ['g', 'v', 'p'],
    ['v', 'v', 'p'],
    ['p', 'v', 'v'],
  ];
  for (let de = 0; de < 4; de++) {
    let Fe = 62 + de * 12.5;
    let $e = S({
      ancho: 8.6 + (de % 3) * 0.4,
      alto: 3.2 + (de % 2) * 0.3,
      prof: 6,
      techo: de % 3 ? 'zinc' : 'plano',
      slots: J[de % 4],
      puerta: [r.puertaA, r.puertaB, r.puertaC][de % 3],
      techoColor: [11027002, 6056570, 5212779][de % 3],
      cerca: true,
      cercaBlanca: de % 2 === 0,
      muro: Z[de % 4],
    });
    $e.g.position.set(Fe, 0, -8);
    c.add($e.g);
    {
      let ct = S({
        ancho: 8.8,
        alto: 3.3,
        prof: 6,
        techo: de % 2 ? 'zinc' : 'plano',
        slots: J[(de + 2) % 4],
        puerta: [r.puertaB, r.puertaC, r.puertaA][de % 3],
        techoColor: [6056570, 9341570, 11027002][de % 3],
        cerca: true,
        cercaBlanca: de % 2 === 1,
        muro: Z[(de + 1) % 4],
      });
      ct.g.position.set(Fe + 6, 0, 21.2);
      ct.g.rotation.y = Math.PI;
      c.add(ct.g);
    }
  }
  let W = {
    x0: 166,
    x1: 196,
    z0: -3.5,
    z1: -25,
    puertaX: [171.5, 180.5],
    camion: [177, -12.5],
    garita: [184, -6.2],
    casilleros: {
      x: 187,
      z: -4.6,
    },
    estante: {
      x: 181,
      z: -22.6,
    },
    obstaculos: [],
  };
  let ue = (de, Fe, $e, ct) =>
    W.obstaculos.push({
      tipo: 'caja',
      x0: Math.min(de, Fe),
      x1: Math.max(de, Fe),
      z0: Math.min($e, ct),
      z1: Math.max($e, ct),
    });
  let D = crearLote();
  let V = new MeshStandardMaterial({
    map: repetirTextura(o.acera, 6, 5),
    color: 13947596,
    roughness: 0.95,
  });
  let re = new Mesh(new PlaneGeometry(W.x1 - W.x0, W.z0 - W.z1), V);
  re.rotation.x = -Math.PI / 2;
  re.position.set((W.x0 + W.x1) / 2, 0.02, (W.z0 + W.z1) / 2);
  re.receiveShadow = true;
  c.add(re);
  re.userData.suelo = true;
  let $ = new MeshStandardMaterial({
    color: 10134443,
    roughness: 0.5,
    metalness: 0.6,
    transparent: true,
    opacity: 0.45,
    side: DoubleSide,
  });
  let ne = Ft(8160653, {
    roughness: 0.4,
    metalness: 0.7,
  });
  let be = (de, Fe, $e, ct) => {
    let it = Math.hypot($e - de, ct - Fe);
    let pa = Math.atan2(ct - Fe, $e - de);
    let Rt = (de + $e) / 2;
    let pt = (Fe + ct) / 2;
    D.add(new PlaneGeometry(it, 2.1), $, transformar(Rt, 1.15, pt, 0, -pa, 0));
    D.add(new CylinderGeometry(0.03, 0.03, it, 6), ne, transformar(Rt, 2.2, pt, 0, -pa, Math.PI / 2));
    for (let ha = 0; ha <= Math.ceil(it / 3); ha++) {
      let na = ha / Math.ceil(it / 3);
      D.add(
        new CylinderGeometry(0.045, 0.045, 2.3, 8),
        ne,
        transformar(de + ($e - de) * na, 1.15, Fe + (ct - Fe) * na),
      );
    }
    ue(de - 0.1, $e + 0.1, Fe - 0.1, ct + 0.1);
  };
  be(W.x0, W.z0, W.puertaX[0], W.z0);
  be(W.puertaX[1], W.z0, W.x1, W.z0);
  be(W.x0, W.z0, W.x0, W.z1);
  be(W.x1, W.z0, W.x1, W.z1);
  be(W.x0, W.z1, W.x1, W.z1);
  let I = Ft(20118, {
    roughness: 0.6,
  });
  let H = Ft(15921902, {
    map: o.estuco,
    roughness: 0.85,
  });
  let w = Ft(4870232, {
    roughness: 0.6,
    metalness: 0.3,
  });
  let C = Ft(15909424, {
    roughness: 0.6,
  });
  let q = new MeshStandardMaterial({
    map: o.zinc,
    color: 10135218,
    roughness: 0.5,
    metalness: 0.4,
  });
  let oe = Ft(16774358, {
    emissive: 16771504,
    emissiveIntensity: 0.6,
  });
  {
    let [de, Fe] = W.garita;
    D.add(cajaConUV(2.4, 2.5, 2.4, 2.4), H, transformar(de, 1.25, Fe));
    D.add(new BoxGeometry(2.46, 0.5, 2.46), I, transformar(de, 0.25, Fe));
    D.add(new BoxGeometry(1.7, 0.9, 0.05), r.vidrio, transformar(de, 1.6, Fe + 1.21));
    D.add(new BoxGeometry(1.8, 0.06, 0.2), r.marco, transformar(de, 1.12, Fe + 1.27));
    D.add(new BoxGeometry(0.05, 0.9, 1.5), r.vidrio, transformar(de - 1.21, 1.6, Fe));
    D.add(new BoxGeometry(0.05, 2, 0.85), r.puertaB, transformar(de + 1.21, 1, Fe + 0.4));
    D.add(new BoxGeometry(3.1, 0.14, 3.1), q, transformar(de, 2.62, Fe));
    D.add(new BoxGeometry(3.12, 0.2, 0.06), I, transformar(de, 2.52, Fe + 1.55));
    D.add(new BoxGeometry(0.3, 0.16, 0.1), oe, transformar(de, 2.28, Fe + 1.25));
    ue(de - 1.3, de + 1.3, Fe - 1.3, Fe + 1.3);
  }
  let ge = Ft(9345444, {
    roughness: 0.45,
    metalness: 0.5,
  });
  let pe = Ft(6121586, {
    roughness: 0.5,
    metalness: 0.4,
  });
  {
    let { x: de, z: Fe } = W.casilleros;
    for (let $e = 0; $e < 6; $e++) {
      let ct = de + $e * 0.58;
      D.add(new BoxGeometry(0.55, 1.9, 0.5), ge, transformar(ct, 0.95, Fe));
      D.add(new BoxGeometry(0.04, 0.3, 0.02), pe, transformar(ct - 0.15, 1.2, Fe - 0.26));
      for (let it = 0; it < 3; it++) {
        D.add(new BoxGeometry(0.32, 0.015, 0.02), pe, transformar(ct, 1.6 + it * 0.06, Fe - 0.26));
      }
    }
    D.add(new BoxGeometry(3.6, 0.1, 0.7), w, transformar(de + 1.45, 1.98, Fe - 0.1));
    D.add(
      new BoxGeometry(2.6, 0.45, 0.45),
      Ft(7032371, {
        roughness: 0.9,
      }),
      transformar(de + 1.45, 0.23, Fe - 1),
    );
    D.add(
      new CylinderGeometry(0.09, 0.09, 0.5, 12),
      Ft(12986408, {
        roughness: 0.4,
      }),
      transformar(de + 3.55, 0.95, Fe + 0.05),
    );
    D.add(new BoxGeometry(0.4, 0.3, 0.12), Ft(16053492), transformar(de + 3.55, 1.55, Fe + 0.1));
    D.add(new BoxGeometry(0.18, 0.05, 0.02), Ft(3046706), transformar(de + 3.55, 1.55, Fe + 0.04));
    D.add(new BoxGeometry(0.05, 0.18, 0.02), Ft(3046706), transformar(de + 3.55, 1.55, Fe + 0.04));
    ue(de - 0.35, de + 3.75, Fe - 0.32, Fe + 0.3);
    ue(de + 0.1, de + 2.8, Fe - 1.25, Fe - 0.78);
  }
  {
    let pt = 8.900000000000006;
    let ha = 9.000000000000002;
    D.add(cajaConUV(pt, 4.6, ha, 2.4), H, transformar(190.95, 4.6 / 2, -20.1));
    D.add(
      new BoxGeometry(pt + 0.06, 0.6, ha + 0.06),
      Ft(9341570, {
        roughness: 0.95,
      }),
      transformar(190.95, 0.3, -20.1),
    );
    D.add(new BoxGeometry(pt + 0.08, 0.45, ha + 0.08), I, transformar(190.95, 4.1, -20.1));
    D.add(new BoxGeometry(3.8, 3.4, 0.06), q, transformar(189.75, 1.7, -15.58));
    for (let na = 0; na < 14; na++) {
      D.add(new BoxGeometry(3.8, 0.02, 0.02), pe, transformar(189.75, 0.2 + na * 0.24, -15.54));
    }
    D.add(new BoxGeometry(0.18, 3.6, 0.14), C, transformar(187.75, 1.8, -15.56));
    D.add(new BoxGeometry(0.18, 3.6, 0.14), C, transformar(191.75, 1.8, -15.56));
    D.add(new BoxGeometry(4.2, 0.36, 0.3), w, transformar(189.75, 3.6, -15.5));
    D.add(new BoxGeometry(0.95, 2.1, 0.06), r.puertaB, transformar(193.54999999999998, 1.05, -15.58));
    D.add(new BoxGeometry(1.1, 0.08, 0.2), r.marco, transformar(193.54999999999998, 2.15, -15.52));
    D.add(new BoxGeometry(1, 0.5, 0.06), r.vidrio, transformar(193.54999999999998, 2.8, -15.59));
    for (let na of [-3, 0, 3]) {
      D.add(new BoxGeometry(0.06, 0.55, 1.5), r.vidrio, transformar(186.49, 3.3, -20.1 + na));
    }
    D.add(new BoxGeometry(pt + 1.2, 0.1, ha + 1.4), q, transformar(190.95, 4.8999999999999995, -20.1, 0.06, 0, 0));
    D.add(new BoxGeometry(pt + 1.2, 0.14, 0.16), w, transformar(190.95, 4.85, -14.9));
    D.add(new CylinderGeometry(0.05, 0.05, 4.6, 8), w, transformar(195.85, 4.6 / 2, -15));
    for (let na of [-3.4, 3.6]) {
      D.add(new BoxGeometry(0.35, 0.18, 0.14), oe, transformar(190.95 + na, 3.3, -15.5));
    }
    D.add(
      new BoxGeometry(5.2, 0.3, 1.6),
      Ft(12170410, {
        roughness: 0.9,
      }),
      transformar(189.75, 0.15, -14.799999999999999),
    );
    D.add(new BoxGeometry(5.2, 0.04, 0.14), C, transformar(189.75, 0.32, -14.049999999999999));
    ue(186.4, 195.5, -24.700000000000003, -13.95);
    W.bodega = {
      cx: 190.95,
      frente: -15.6,
    };
  }
  let Me = document.createElement('canvas');
  Me.width = 512;
  Me.height = 96;
  let L = new CanvasTexture(Me);
  L.colorSpace = SRGBColorSpace;
  lienzoNitido(Me, L, de => {
    de.fillStyle = '#004E96';
    de.fillRect(0, 0, 512, 96);
    de.fillStyle = '#FFD627';
    de.fillRect(0, 0, 14, 96);
    de.fillStyle = '#fff';
    de.textAlign = 'center';
    de.textBaseline = 'middle';
    let Fe = 'ICE · BODEGA DE MATERIALES';
    let $e = 44;
    do {
      de.font = `900 ${$e}px Montserrat, sans-serif`;
      $e -= 2;
    } while (de.measureText(Fe).width > 470 && $e > 16);
    de.fillText(Fe, 263, 50);
  });
  let N = new Mesh(
    new BoxGeometry(4.6, 0.86, 0.05),
    new MeshStandardMaterial({
      map: L,
      roughness: 0.5,
    }),
  );
  N.scale.y = 0.8;
  N.position.set(W.bodega.cx - 0.3, 4.1, W.bodega.frente + 0.1);
  c.add(N);
  let ve = Ft(15315742, {
    roughness: 0.6,
  });
  let Re = Ft(3104650, {
    roughness: 0.6,
    metalness: 0.3,
  });
  {
    let { x: de, z: Fe } = W.estante;
    for (let $e of [-3.6, 3.6]) {
      for (let ct of [-1.6, 1.4]) {
        D.add(new BoxGeometry(0.14, 3.3, 0.14), Re, transformar(de + $e, 1.65, Fe + ct));
      }
    }
    D.add(new BoxGeometry(7.8, 0.1, 3.6), q, transformar(de, 3.35, Fe - 0.1, -0.08, 0, 0));
    for (let $e of [de - 1.5, de + 1.5]) {
      for (let ct of [-1.25, 1.25]) {
        for (let it of [-0.45, 0.45]) {
          D.add(new BoxGeometry(0.08, 2.2, 0.08), Re, transformar($e + ct, 1.1, Fe - 0.9 + it));
        }
      }
      for (let ct of [0.15, 0.95, 1.75]) {
        D.add(new BoxGeometry(2.6, 0.06, 1), ve, transformar($e, ct, Fe - 0.9));
      }
    }
    D.add(new BoxGeometry(7.2, 0.012, 0.1), C, transformar(de, 0.03, Fe + 1.6));
    ue(de - 2.85, de + 2.85, Fe - 1.45, Fe - 0.35);
    for (let $e of [-3.6, 3.6]) {
      for (let ct of [-1.6, 1.4]) {
        ue(de + $e - 0.12, de + $e + 0.12, Fe + ct - 0.12, Fe + ct + 0.12);
      }
    }
  }
  {
    let [de, Fe] = W.camion;
    for (let $e of [-1.6, 1.6]) {
      D.add(new BoxGeometry(0.12, 0.012, 7.4), Ft(15921906), transformar(de + $e, 0.03, Fe));
    }
    D.add(new BoxGeometry(3.3, 0.012, 0.12), Ft(15921906), transformar(de, 0.03, Fe - 3.7));
    for (let $e of [-7, -8.6]) {
      D.add(new BoxGeometry(0.5, 0.012, 1), Ft(15921906), transformar(de, 0.03, $e));
    }
    for (let $e = 0; $e < 7; $e++) {
      D.add(new BoxGeometry(0.5, 0.012, 1.4), C, transformar(181.2 + $e * 0.9, 0.03, -8.9));
    }
  }
  D.add(new CylinderGeometry(0.06, 0.06, 3.2, 8), ne, transformar(W.puertaX[1] + 0.9, 1.6, W.z0 + 0.1));
  c.add(D.construir());
  let Te = document.createElement('canvas');
  Te.width = 512;
  Te.height = 160;
  let Ve = new CanvasTexture(Te);
  Ve.colorSpace = SRGBColorSpace;
  lienzoNitido(Te, Ve, de => {
    de.fillStyle = '#004E96';
    de.fillRect(0, 0, 512, 160);
    de.fillStyle = '#FFD627';
    de.fillRect(0, 128, 512, 32);
    de.fillStyle = '#fff';
    de.font = '900 64px Montserrat, sans-serif';
    de.textAlign = 'center';
    de.fillText('PLANTEL ICE', 256, 84);
    de.font = '700 22px Montserrat, sans-serif';
    de.fillStyle = '#0A2342';
    de.fillText('Cuadrillas de fibra óptica', 256, 152);
  });
  let _e = new Mesh(
    new BoxGeometry(2.6, 0.82, 0.06),
    new MeshStandardMaterial({
      map: Ve,
      roughness: 0.5,
    }),
  );
  _e.position.set(W.puertaX[1] + 0.9, 3.4, W.z0 + 0.1);
  _e.castShadow = true;
  c.add(_e);
  let Ne = new Group();
  {
    let de = crearLote();
    let Fe = W.puertaX[1] - W.puertaX[0];
    de.add(new PlaneGeometry(Fe, 2), $, transformar(0, 1.1, 0));
    de.add(new BoxGeometry(Fe, 0.08, 0.08), ne, transformar(0, 2.1, 0));
    de.add(new BoxGeometry(Fe, 0.08, 0.08), ne, transformar(0, 0.12, 0));
    for (let $e of [-Fe / 2, 0, Fe / 2]) {
      de.add(new BoxGeometry(0.08, 2.05, 0.08), ne, transformar($e, 1.1, 0));
    }
    de.add(new BoxGeometry(0.5, 0.4, 0.02), Ft(12986408), transformar(0, 1.3, 0.05));
    Ne.add(de.construir());
  }
  Ne.position.set((W.puertaX[0] + W.puertaX[1]) / 2, 0, W.z0);
  c.add(Ne);
  let De = [];
  function Q(de, Fe, $e = 1) {
    let ct = new Group();
    ct.position.set(de, 0, Fe);
    let it = crearLote();
    it.add(new CylinderGeometry($e * 0.13, $e * 0.2, $e * 2.4, 8), r.tronco, transformar(0, $e * 1.2, 0));
    it.add(
      new CylinderGeometry($e * 0.06, $e * 0.1, $e * 1.2, 6),
      r.tronco,
      transformar($e * 0.35, $e * 2.5, 0, 0, 0, -0.7),
    );
    let pa = [r.hojas, r.hojas2, r.hojas3];
    for (let Rt = 0; Rt < 6; Rt++) {
      let pt = (Rt / 6) * 6.283;
      let ha = Rt ? $e * 1 : 0;
      it.add(
        new IcosahedronGeometry((1 + On() * 0.35) * $e, 0),
        pa[Rt % 3],
        transformar(Math.cos(pt) * ha, (3.2 + (Rt % 2) * 0.5) * $e, Math.sin(pt) * ha, On() * 3, On() * 3, 0),
      );
    }
    ct.add(it.construir());
    c.add(ct);
    De.push({
      g: ct,
      fase: On() * 6.28,
      amp: 0.012 + On() * 0.01,
    });
  }
  function He(de, Fe, $e = 1) {
    let ct = new Group();
    ct.position.set(de, 0, Fe);
    let it = crearLote();
    let pa = new CatmullRomCurve3([
      new Vector3(0, 0, 0),
      new Vector3($e * 0.25, $e * 2, 0),
      new Vector3($e * 0.1, $e * 4, 0),
      new Vector3($e * 0.5, $e * 6, 0),
    ]);
    it.add(new TubeGeometry(pa, 12, $e * 0.16, 7), r.tronco, transformar());
    let Rt = pa.getPoint(1);
    for (let pt = 0; pt < 10; pt++) {
      let ha = (pt / 10) * 6.283;
      let na = new Matrix4()
        .makeTranslation(Rt.x, Rt.y, Rt.z)
        .multiply(new Matrix4().makeRotationY(ha))
        .multiply(new Matrix4().makeRotationX(0.55 + (pt % 2) * 0.25))
        .multiply(new Matrix4().makeTranslation(0, 0, $e * 1.15));
      it.add(new BoxGeometry($e * 0.5, 0.02, $e * 2.3), pt % 2 ? r.hojas : r.hojas2, na);
    }
    it.add(new SphereGeometry($e * 0.3, 8, 6), r.tronco, transformar(Rt.x, Rt.y - $e * 0.2, Rt.z));
    ct.add(it.construir());
    c.add(ct);
    De.push({
      g: ct,
      fase: On() * 6.28,
      amp: 0.018,
    });
  }
  for (let [de, Fe, $e] of [
    [-47, -3.6, 1.1],
    [-36, -4, 1.3],
    [-24.5, -3.7, 1],
    [-13, -3.9, 1.2],
    [-1.5, -4.2, 1.1],
    [10, -3.8, 1.2],
    [21, -4, 1],
    [33, -3.7, 1.25],
    [44, -3.9, 1.1],
    [-50, 16.2, 1.2],
    [-37, 16.4, 1],
    [-22, 16.2, 1.2],
    [-7, 16.3, 1],
    [9, 16.2, 1.25],
    [26, 16.4, 1],
    [42, 16.2, 1.15],
  ]) {
    Q(de, Fe, $e);
  }
  for (let [de, Fe, $e] of [
    [-17, 14.6, 1],
    [14, 14.6, 1.1],
    [-33, 14.5, 0.95],
    [30, 14.6, 1],
  ]) {
    He(de, Fe, $e);
  }
  for (let [de, Fe, $e] of [
    [-30, -16, 1.6],
    [-5, -17, 1.4],
    [20, -16, 1.7],
    [45, -17, 1.4],
    [-55, -16, 1.5],
  ]) {
    Q(de, Fe, $e);
  }
  for (let [de, Fe, $e] of [
    [68, -3.8, 1.1],
    [93, -4, 1.2],
    [146, -3.9, 1.15],
    [80, 16.3, 1.1],
    [124, 15.9, 1],
    [164, -6, 1.1],
    [199, -8, 1.2],
    [163, -20, 1],
    [199, -21, 1.3],
    [158, 16.3, 1.2],
    [182, 16.3, 1.1],
  ]) {
    Q(de, Fe, $e);
  }
  let Ze = document.createElement('canvas');
  Ze.width = 512;
  Ze.height = 128;
  let U = new CanvasTexture(Ze);
  U.colorSpace = SRGBColorSpace;
  function b(de) {
    let Fe = Ze.getContext('2d');
    Fe.fillStyle = '#0B6B3A';
    Fe.beginPath();
    Fe.roundRect(4, 4, 504, 120, 18);
    Fe.fill();
    Fe.strokeStyle = '#fff';
    Fe.lineWidth = 6;
    Fe.beginPath();
    Fe.roundRect(12, 12, 488, 104, 12);
    Fe.stroke();
    Fe.fillStyle = '#fff';
    Fe.font = '800 54px Montserrat, sans-serif';
    Fe.textAlign = 'center';
    Fe.textBaseline = 'middle';
    Fe.fillText(de.toUpperCase(), 256, 66);
    U.needsUpdate = true;
  }
  b('Calle Tigre');
  let Y = new Mesh(new CylinderGeometry(0.04, 0.04, 3.2, 6), r.linea);
  Y.position.set(-17, 1.6, 2);
  Y.castShadow = true;
  c.add(Y);
  let j = new Mesh(
    new BoxGeometry(1.5, 0.38, 0.05),
    new MeshStandardMaterial({
      map: U,
      roughness: 0.5,
    }),
  );
  j.position.set(-17, 3, 2);
  j.castShadow = true;
  c.add(j);
  let K = document.createElement('canvas');
  K.width = 256;
  K.height = 128;
  {
    let de = K.getContext('2d');
    for (let Fe = 0; Fe < 14; Fe++) {
      let $e = 40 + Math.random() * 176;
      let ct = 50 + Math.random() * 30;
      let it = 24 + Math.random() * 26;
      let pa = de.createRadialGradient($e, ct, 2, $e, ct, it);
      pa.addColorStop(0, 'rgba(255,255,255,.95)');
      pa.addColorStop(1, 'rgba(255,255,255,0)');
      de.fillStyle = pa;
      de.beginPath();
      de.arc($e, ct, it, 0, 7);
      de.fill();
    }
  }
  let ae = new CanvasTexture(K);
  ae.colorSpace = SRGBColorSpace;
  let fe = VISUAL.nuevo
    ? new InstancedMesh(
        new PlaneGeometry(1, 1),
        new MeshBasicMaterial({
          map: ae,
          transparent: true,
          opacity: 0.8,
          depthWrite: false,
          fog: false,
        }),
        12,
      )
    : null;
  if (fe) {
    fe.frustumCulled = false;
    fe.matrixAutoUpdate = false;
    c.add(fe);
  }
  let he = [];
  for (let de = 0; de < 12; de++) {
    let Fe = fe
      ? new Object3D()
      : new Sprite(
          new SpriteMaterial({
            map: ae,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
            fog: false,
          }),
        );
    Fe.scale.set(70 + On() * 60, 30 + On() * 20, 1);
    Fe.position.set(-200 + On() * 400, 55 + On() * 35, -190 + On() * 120);
    if (!fe) {
      c.add(Fe);
    }
    he.push({
      s: Fe,
      v: 0.5 + On() * 1.1,
    });
  }
  let le = new Matrix4();
  let me = new Quaternion();
  let we = new Vector3();
  let Ce = new Vector3();
  let Se = [12986408, 1402304, 15527921, 3622735, 16361509, 3046706, 6953882, 12434877];
  let Oe = null;
  function We(de, Fe = false) {
    if (Oe) {
      return Oe.registrar(de, Fe, Fe ? 5 : 4.3);
    }
    let $e = crearLote();
    let ct = Ft(de, {
      roughness: 0.35,
      metalness: 0.45,
    });
    let it = Fe ? 5 : 4.3;
    $e.add(new BoxGeometry(it, 0.72, 1.85), ct, transformar(0, 0.62, 0));
    if (Fe) {
      $e.add(new BoxGeometry(1.9, 0.78, 1.7), ct, transformar(0.75, 1.25, 0));
      $e.add(new BoxGeometry(1.7, 0.08, 1.7), r.reja, transformar(-1.15, 0.98, 0));
      $e.add(new BoxGeometry(1.7, 0.35, 0.06), ct, transformar(-1.15, 1.18, 0.85));
      $e.add(new BoxGeometry(1.7, 0.35, 0.06), ct, transformar(-1.15, 1.18, -0.85));
    } else {
      $e.add(new BoxGeometry(2.3, 0.7, 1.65), ct, transformar(-0.2, 1.2, 0));
    }
    let pa = Fe ? 0.75 : -0.2;
    let Rt = Fe ? 1.7 : 2;
    $e.add(new BoxGeometry(Rt, 0.5, 1.68), r.vidrio, transformar(pa, 1.22, 0));
    $e.add(new BoxGeometry(Rt + 0.1, 0.08, 1.7), ct, transformar(pa, 1.55, 0));
    for (let na of [-1, 1]) {
      for (let Va of [-1, 1]) {
        $e.add(
          new CylinderGeometry(0.36, 0.36, 0.26, 14),
          r.reja,
          transformar(na * it * 0.32, 0.36, Va * 0.88, Math.PI / 2),
        );
      }
    }
    $e.add(
      new BoxGeometry(0.06, 0.16, 0.4),
      Ft(16774864, {
        emissive: 8943445,
      }),
      transformar(it / 2, 0.7, 0.62),
    );
    $e.add(
      new BoxGeometry(0.06, 0.16, 0.4),
      Ft(16774864, {
        emissive: 8943445,
      }),
      transformar(it / 2, 0.7, -0.62),
    );
    let pt = Ft(13840175, {
      emissive: 16719904,
      emissiveIntensity: 0.25,
    });
    $e.add(new BoxGeometry(0.06, 0.14, 0.4), pt, transformar(-it / 2, 0.7, 0.62));
    $e.add(new BoxGeometry(0.06, 0.14, 0.4), pt, transformar(-it / 2, 0.7, -0.62));
    $e.add(new BoxGeometry(0.12, 0.2, 1.8), r.reja, transformar(it / 2 + 0.02, 0.38, 0));
    $e.add(new BoxGeometry(0.12, 0.2, 1.8), r.reja, transformar(-it / 2 - 0.02, 0.38, 0));
    let ha = $e.construir();
    ha.userData = {
      freno: pt,
      largo: it,
    };
    return ha;
  }
  let ke = [];
  let ce = [
    {
      z: 6.3,
      dir: -1,
      vel: 8,
    },
    {
      z: 8.9,
      dir: 1,
      vel: 9,
    },
  ];
  let Xe = 215;
  Oe = VISUAL.nuevo ? crearFlota(ce.length * autosPorCarril + 1, c, r) : null;
  for (let [de, Fe] of ce.entries()) {
    for (let $e = 0; $e < autosPorCarril; $e++) {
      let ct = We(Se[($e * 3 + de * 2) % Se.length], ($e + de) % 3 === 2);
      let it = -Xe + ($e + 0.5) * ((Xe * 2) / autosPorCarril) + de * 23;
      ct.position.set(it, 0, Fe.z);
      ct.rotation.y = Fe.dir === 1 ? 0 : Math.PI;
      c.add(ct);
      ke.push({
        a: ct,
        dir: Fe.dir,
        v0: Fe.vel * (0.9 + On() * 0.2),
        v: Fe.vel,
        z: Fe.z,
        largo: ct.userData.largo,
        espera: 0,
        golpe: false,
        off: 0,
        adel: null,
        detenido: 0,
      });
    }
  }
  let Ue = () => [];
  let Ye = null;
  let Ke = null;
  let qe = (de, Fe) => {
    let $e = (Fe - de.a.position.x) * de.dir;
    if ($e < -Xe) {
      $e += Xe * 2;
    }
    if ($e > Xe) {
      $e -= Xe * 2;
    }
    return $e;
  };
  let je = null;
  function lt() {
    if (!je) {
      je = {
        a: We(12986408, true),
        x: 75,
        vel: 0,
        activo: false,
      };
      c.add(je.a);
    }
    Object.assign(je, {
      x: 80,
      vel: 15,
      activo: true,
    });
    je.a.visible = true;
    je.a.position.set(je.x, 0, 6.3);
    je.a.rotation.y = Math.PI;
    return je;
  }
  let Dt = crearBarrio(a, {
    movil,
    bajo,
    RIO: u,
    VUELTA: 190,
    X1: Ji - 10,
  });
  function St(de, Fe, { viento = 12, nublado = 0.3, camX = 0, camQ = null } = {}) {
    Dt.actualizar(de, Fe);
    Dt.fondo.position.x = camX;
    for (let Rt of De) {
      Rt.g.rotation.z = Math.sin(Fe * 0.9 + Rt.fase) * Rt.amp * (0.6 + viento / 30);
      Rt.g.rotation.x = Math.cos(Fe * 0.7 + Rt.fase) * Rt.amp * 0.6 * (0.6 + viento / 30);
    }
    for (let Rt of he) {
      Rt.s.position.x += Rt.v * de * (0.6 + viento / 40);
      if (Rt.s.position.x > 220) {
        Rt.s.position.x = -220;
      }
      if (!fe) {
        Rt.s.material.opacity = 0.25 + nublado * 0.7;
      }
    }
    if (fe && camQ) {
      fe.material.opacity = 0.25 + nublado * 0.7;
      he.forEach((Rt, pt) => {
        fe.setMatrixAt(pt, le.compose(Rt.s.position, camQ, Ce.copy(Rt.s.scale)));
      });
      fe.instanceMatrix.needsUpdate = true;
    }
    if (de > 0) {
      let Rt = Ue();
      let pt = 1.1300000000000001;
      let ha = 0.7;
      let na = 2.7;
      let Va = 7.6;
      let ma = 1.8800000000000001;
      let O = X => X.z + (X.z < Va ? 1 : -1) * X.off;
      for (let X of ke) {
        let Ie = X.z < Va ? 1 : -1;
        let Le = O(X);
        let Pe = 0;
        let ut = Infinity;
        let gt = 0;
        let dt = null;
        let bt = null;
        let vt = 'libre';
        for (let et of Rt) {
          let Ta = et.ancho ? et.ancho / 2 : et.r;
          let Yt = et.largo ? et.largo / 2 : et.r;
          let Da = qe(X, et.x) - X.largo / 2 - Yt;
          if (Da < -Yt - X.largo || Da > 38) {
            continue;
          }
          let mn = et.z - Ta;
          let Gn = et.z + Ta;
          if (Gn < X.z - pt - na || mn > X.z + pt + na) {
            continue;
          }
          let Ln = Ie > 0 ? Gn + pt - X.z : X.z - (mn - pt);
          let xa = mn < X.z + pt && Gn > X.z - pt;
          let Oa = mn < Le + pt && Gn > Le - pt;
          if (!(Ln <= 0) && (!!xa || !!Oa)) {
            if (et.tipo === 'alto' || (et.tipo === 'persona' && Ln > ha) || Ln > na) {
              if (Da > -0.4 && Da < ut) {
                ut = Da;
                gt = X.v - (et.v ?? 0) * X.dir;
                dt = et;
                vt = 'obs:' + et.tipo + '@' + et.x.toFixed(0);
              }
            } else if (Ln <= ha) {
              Pe = Math.max(Pe, Ln);
            } else if (X.adel && et.tipo !== 'persona') {
              Pe = Math.max(Pe, Ln);
              if (qe(X, et.x) > qe(X, X.adelX)) {
                X.adelX = et.x;
              }
            } else if (Da > -0.4 && Da < ut) {
              ut = Da;
              gt = X.v - (et.v ?? 0) * X.dir;
              dt = et;
              if (Math.abs(et.v ?? 0) < 0.5) {
                bt = {
                  ob: et,
                  nec: Ln,
                  d: Da,
                };
              }
              vt = 'obs:' + et.tipo + '@' + et.x.toFixed(0);
            }
          }
        }
        if (bt && !X.adel && bt.d < 9) {
          let et = bt.ob.x;
          if (
            ke.every(Yt => {
              if (Yt === X || Yt.dir === X.dir) {
                return true;
              }
              let Da = (Yt.a.position.x - et) * -Yt.dir;
              return !(Da > -12) || !(Da < 75);
            }) &&
            (!je?.activo || !(Math.abs(je.a.position.x - et) < 45))
          ) {
            X.adel = bt.ob.tipo + et.toFixed(1);
            X.adelX = et;
            X.adelX0 = et;
            Pe = Math.max(Pe, bt.nec);
            ut = Infinity;
            dt = null;
            vt = 'libre';
          }
        }
        if (X.adel) {
          if (qe(X, X.adelX) < -X.largo - 2) {
            X.adel = null;
          } else {
            Pe = Math.max(Pe, Math.min(na, X.off));
          }
        }
        let Ut = ut;
        let qt = gt;
        let yt = false;
        for (let et of ke) {
          if (et !== X) {
            let Ta = qe(X, et.a.position.x) - (X.largo + et.largo) / 2;
            if (et.dir !== X.dir && et.off > 0.2 && Ta > -2 && Ta < 50) {
              yt = true;
            }
            if (Math.abs(O(et) - Le) >= ma || !(Ta > -0.5) || !(Ta < Ut)) {
              continue;
            }
            if (et.dir !== X.dir && X.off > et.off) {
              if (X.adel && qe(X, X.adelX0 ?? X.adelX) < X.largo / 2) {
                continue;
              }
              X.adel = null;
            }
            Ut = Ta;
            qt = X.v - et.v * (et.dir === X.dir ? 1 : -1);
            dt = null;
            vt = 'auto@' + et.a.position.x.toFixed(0);
          }
        }
        if (yt && Pe === 0 && !X.adel) {
          Pe = -0.35;
        }
        if (je?.activo && Math.abs(je.a.position.z - Le) < ma) {
          let et = qe(X, je.a.position.x) - (X.largo + 5) / 2;
          if (et > -0.5 && et < Ut) {
            Ut = et;
            qt = X.v - je.vel * (X.dir === -1 ? 1 : -1);
            dt = null;
            vt = 'evento';
          }
        }
        let ga = X.adel ? Math.min(X.v0, 4.2) : X.v0;
        let Na = Math.max(-9, Math.min(2.4, aceleracionIDM(X.v, ga, Ut, qt)));
        X.v = Math.max(0, X.v + Na * de);
        let Ea = X.off;
        X.off += Math.max(de * -1.3, Math.min(de * 1.3, Pe - X.off));
        X.a.position.x += X.dir * X.v * de;
        {
          let et = X.a.position.x - camX;
          if (et < -Xe) {
            X.a.position.x += Xe * 2;
          }
          if (et > Xe) {
            X.a.position.x -= Xe * 2;
          }
        }
        X.a.position.z = O(X);
        let wa = (Ie * (X.off - Ea)) / de;
        X.a.rotation.y = Math.atan2(-wa, X.dir * Math.max(X.v, 1.5));
        X.a.userData.freno.emissiveIntensity = Na < -0.8 || X.v < 0.3 ? 1.6 : 0.25;
        if (dt?.tipo === 'persona' && Ut < 0.05 && X.v > 1.2 && !X.golpe) {
          X.golpe = true;
          Ye?.(dt.ref, X);
        }
        if (Ut > 3) {
          X.golpe = false;
        }
        if (X.v < 0.3 && dt && dt.tipo !== 'alto') {
          X.espera += de;
          if (X.espera > 2.5) {
            X.espera = -4;
            Ke?.(X);
          }
        } else if (X.v > 1) {
          X.espera = 0;
        }
        let _n = dt && (dt.tipo === 'alto' || dt.tipo === 'persona');
        X.motivo = vt;
        X.detenido = X.v < 0.3 && !_n ? X.detenido + de : 0;
        if (X.detenido > 9) {
          let et = camX - X.dir * 150;
          if (ke.every(Ta => Ta === X || Ta.z !== X.z || Math.abs(Ta.a.position.x - et) > 14)) {
            X.a.position.x = et;
            X.off = 0;
            X.adel = null;
            X.v = X.v0 * 0.6;
            X.detenido = 0;
          }
        }
      }
    }
    if (je?.activo) {
      je.x -= je.vel * de;
      je.a.position.x = je.x;
      if (je.x < -90) {
        je.activo = false;
        je.a.visible = false;
      }
    }
    Oe?.actualizar();
  }
  let Ct = new Group();
  c.add(Ct);
  let ea = new Box3();
  let En = new Vector3();
  let io = new Set([...ke.map(de => de.a), ...he.map(de => de.s)]);
  for (let de of [...c.children]) {
    if (!io.has(de) && de !== Ct && de !== f && de !== m && de !== h && de !== _) {
      ea.setFromObject(de);
      if (!ea.isEmpty()) {
        ea.getCenter(En);
        if (En.x > 58 && ea.max.x - ea.min.x < 200) {
          Ct.attach(de);
        }
      }
    }
  }
  let ji = new Set([Ct, Ne, _e, N, ...ke.map(de => de.a), ...he.map(de => de.s), ...(ni() ? [] : De.map(de => de.g))]);
  function ni() {
    return arbolesQuietos;
  }
  if (movil) {
    c.traverse(de => {
      if (de.isMesh) {
        de.castShadow = false;
      }
    });
  }
  let Si = fusionarEstaticos(c, {
    excluir: ji,
    mantener: new Set([f, m, ...h.children, _, re]),
  });
  fusionarEstaticos(Ct, {
    excluir: new Set([Ne, _e, N, ...(arbolesQuietos ? [] : De.map(de => de.g))]),
    mantener: new Set([re]),
  });
  if (arbolesQuietos) {
    De.length = 0;
  }
  Ct.visible = false;
  let zo = new Set([Ne, ...ke.map(de => de.a), ...he.map(de => de.s), ...De.map(de => de.g)]);
  let aa = de => zo.has(de) || de.children.some(aa);
  let Za = de => {
    if (zo.has(de)) {
      for (let Fe of de.children) {
        Fe.traverse($e => {
          $e.matrixAutoUpdate = false;
        });
      }
      return;
    }
    if (aa(de)) {
      de.matrixAutoUpdate = false;
      de.matrixWorldAutoUpdate = false;
      for (let Fe of de.children) {
        Za(Fe);
      }
      return;
    }
    de.traverse(Fe => {
      Fe.matrixAutoUpdate = false;
      Fe.matrixWorldAutoUpdate = false;
    });
  };
  c.updateMatrixWorld(true);
  Za(c);
  function hn(de) {
    P.forEach((Fe, $e) => Fe.color.setHex(de[$e % de.length]));
  }
  return {
    grupo: c,
    casas: x,
    fusion: Si,
    HUECOS: d,
    RIO: u,
    paisaje: Dt,
    carrilesZ: ce.map(de => de.z),
    mostrarRuta: de => {
      Ct.visible = de;
      Dt.rural.visible = de;
    },
    PL: W,
    porton: Ne,
    autoChoque: de => {
      de.v = 0;
    },
    VUELTA: Xe,
    fijarObstaculos: de => {
      Ue = de;
    },
    alAtropello: de => {
      Ye = de;
    },
    alPitar: de => {
      Ke = de;
    },
    actualizar: St,
    pintarCasas: hn,
    nombreCalle: b,
    lanzarAutoEvento: lt,
    get autoEvento() {
      return je;
    },
    autos: ke,
  };
}
export { crearCiudad, crearFlota };
