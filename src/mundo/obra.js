import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DataTexture,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NearestFilter,
  Object3D,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { constructorGeometria } from './graficos/constructor.js';
import { en } from './escena/barrio.js';
import { SOMBRAS_REALES } from './escena/avatares.js';
import { cargaPendiente, oo, trabajoActual } from './sesion/trabajos.js';
const ml = 4.6;
const Gh = 7.4;
const gl = Gh * Math.sin((Math.PI * 75) / 180);
const xl = Gh * Math.cos((Math.PI * 75) / 180);
const Dh = 4.8;
const uT = 7;
const L_CARGA = 4.4;
const Oh = 72;
const bl = 6;
const an = {
  cuerda: 15591122,
  cinta: 15320363,
  faja: 15320363,
  vida: 14173227,
  fibra: 1711136,
  calco: 16765471,
};
function R1(a) {
  let e = constructorGeometria();
  for (let n of [-0.21, 0.21]) {
    e.caja(n, -0.04, a / 2, 0.05, 0.08, a, 15304235);
  }
  for (let n = 0.3; n < a - 0.1; n += 0.3) {
    e.caja(0, -0.02, n, 0.42, 0.035, 0.035, 12172996);
  }
  let t = new Mesh(
    e.geometria(),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.7,
    }),
  );
  t.castShadow = SOMBRAS_REALES;
  return t;
}
function crearObra({ via, barrio, carrete, rutas = {} }) {
  let i = null;
  let o = barrio.trabajo;
  let r = barrio.postes.find(Fe => Fe.id === 'P04');
  let s = {};
  let l = (Fe, Be, Ye = 0) => {
    via.en(Fe, Be, s);
    return new Vector3(s.x, Ye, s.z);
  };
  let c = o;
  let u = via.en;
  let d = 0;
  let f = 1;
  let p = (Fe, Be, Ye) => {
    let _t = c.a - Fe * f;
    u(c.d + Be, _t, s);
    return new Vector3(s.x, Ye ?? (Math.abs(_t) < en ? 0.02 : 0.15), s.z);
  };
  let x;
  let y;
  let m;
  let h;
  let _;
  let b;
  let g = (Fe, Be = 0, Ye = new Vector3()) => Ye.lerpVectors(x, y, Fe / gl).addScaledVector(_, Be);
  function S(Fe, Be) {
    c = Fe;
    u = Be;
    f = -Math.sign(c.a) || 1;
    x = p(-xl, 0);
    y = p(-0.14, 0, 0.15 + gl);
    m = new Vector3(y.x - x.x, 0, y.z - x.z).normalize();
    h = new Vector3(m.z, 0, -m.x);
    _ = new Vector3()
      .subVectors(x, y)
      .setY(0)
      .normalize()
      .multiplyScalar(0.97)
      .add(new Vector3(0, 0.26, 0));
    b = Math.atan2(m.x, m.z);
  }
  S(o, via.en);
  let A = 8.6;
  let T = Fe => (Be, Ye, _t) => {
    _t.x = Fe.x + Fe.tx * Be + Fe.nx * (Ye - A);
    _t.z = Fe.z + Fe.tz * Be + Fe.nz * (Ye - A);
    return _t;
  };
  let v = Fe => ({
    x: Fe.x,
    z: Fe.z,
    d: 0,
    a: A,
    rumbo: Math.atan2(Fe.tx, Fe.tz),
  });
  let E = {
    pickup: l(barrio.dPick, -4.5),
    poste: p(-2.6, 0.9, 0),
    bobina: l(r.d + 1.6, r.a - 1.4),
    calle: l((r.d + c.d) / 2, 0),
    mesa: l(c.d - 7, c.a + 0.6),
  };
  let M = p(-2.2, 0.75, 0);
  let I = null;
  let P;
  let G = 1;
  let N = 0;
  let L = 1;
  let V = {};
  function Y(Fe) {
    P = Fe;
    i = rutas[Fe] ?? null;
    C = -1;
    if (!i) {
      return;
    }
    let [Be, Ye] = i;
    let _t = Ye.x - Be.x;
    let Ot = Ye.z - Be.z;
    let Zt = Math.hypot(_t, Ot);
    let Sn = _t / Zt;
    let Dn = Ot / Zt;
    G = _t;
    N = Ot;
    L = Zt;
    i.forEach((Lt, F) => {
      S(v(Lt), T(Lt));
      E['poste' + (F + 1)] = p(-2.6, 0.9, Lt.y);
      V['poste' + (F + 1)] = p(-2.2, 0.75, Lt.y);
    });
    S(o, via.en);
    E.carrete = new Vector3(Be.x - Sn * 3 - Be.nx * 1.5, Be.y, Be.z - Dn * 3 - Be.nz * 1.5);
    let un = Be.x - Sn * 10 - Be.nx * 6.4;
    let ci = Be.z - Dn * 10 - Be.nz * 6.4;
    I = {
      x: un,
      z: ci,
      r: Math.atan2(Sn, Dn),
    };
    E.camion = new Vector3(un + Be.nx * 2.6, Be.y, ci + Be.nz * 2.6);
  }
  let U = {
    encargado: [1.4, -0.9],
    sst: [-1.4, -1.1],
    liniero: [0, -1.7],
    auxiliar1: [-0.9, 0.9],
    auxiliar2: [0.9, 1.1],
  };
  let W = (Fe, Be) => {
    let [Ye, _t] = U[Be];
    let Ot = i[0];
    return new Vector3(Fe.x + (G / L) * Ye + Ot.nx * _t, Fe.y, Fe.z + (N / L) * Ye + Ot.nz * _t);
  };
  let C = 0;
  Y(Object.keys(rutas)[0] ?? null);
  let $ = {
    pickup: {
      encargado: [0, -4.4],
      sst: [1.3, -4.4],
      liniero: [-1.3, -4.4],
      auxiliar1: [-2.6, -4.4],
      auxiliar2: [2.6, -4.4],
    },
    poste: {
      encargado: [-3.6, 1.3],
      sst: [-4.4, -1.2],
      liniero: [-2.55, 0],
      auxiliar1: [-2.2, 1],
      auxiliar2: [-0.6, -1.1],
    },
  };
  let le = {
    calle: {
      sst: [-3, -1.6],
      auxiliar1: [3, 1.6],
      encargado: [0, -2.8],
      liniero: [0, 2.8],
      auxiliar2: [-1.5, 2.2],
    },
    bobina: {
      auxiliar1: [0, -1.2],
      auxiliar2: [-1.2, -0.3],
      encargado: [1.2, -0.3],
      sst: [0, -2.4],
      liniero: [-1.2, -2],
    },
    mesa: {
      liniero: [0, 1.1],
      auxiliar1: [1.3, 0.9],
      auxiliar2: [-1.3, 0.9],
      encargado: [1.6, -0.6],
      sst: [-1.8, -0.4],
    },
  };
  let be = {
    calle: [(r.d + c.d) / 2, 0],
    bobina: [r.d + 1.6, r.a - 1.4],
    mesa: [c.d - 7, c.a + 0.6],
  };
  let Oe = (Fe, Be) =>
    Be === 'pickup'
      ? l(barrio.dPick + $.pickup[Fe][0], $.pickup[Fe][1])
      : le[Be]
        ? l(be[Be][0] + le[Be][Fe][0], be[Be][1] + le[Be][Fe][1])
        : Be === 'poste' + C || !E[Be] || Be === 'poste'
          ? p($.poste[Fe][0], $.poste[Fe][1], 0)
          : W(E[Be], Fe);
  let Re = new Group();
  let Le = R1(ml);
  let oe = R1(Gh);
  let me = new Vector3();
  let Ie = new Vector3();
  let Ge = p(-2.2, 0.75 + ml / 2);
  let J = p(-2.2, 0.75 - ml / 2);
  Ge.y = J.y += 0.05;
  oe.position.copy(x);
  oe.lookAt(y);
  oe.visible = false;
  let xe = [
    new ConeGeometry(0.18, 0.62, 18).translate(0, 0.33, 0),
    new CylinderGeometry(0.095, 0.118, 0.1, 18).translate(0, 0.38, 0),
    new BoxGeometry(0.4, 0.03, 0.4).translate(0, 0.015, 0),
  ];
  let Ce = [
    new MeshStandardMaterial({
      color: 16738835,
      roughness: 0.6,
    }),
    new MeshStandardMaterial({
      color: 16119285,
      emissive: 3355443,
      roughness: 0.4,
    }),
    new MeshStandardMaterial({
      color: 1711394,
      roughness: 0.8,
    }),
  ];
  let ye = new Group();
  let Pe = xe.map((Fe, Be) => new InstancedMesh(Fe, Ce[Be], 8));
  ye.add(...Pe);
  let He = [
    [-xl - 2, -2],
    [2, -2],
    [2, 2],
    [-xl - 2, 2],
  ].map(([Fe, Be]) => p(Fe, Be));
  let te = new Object3D();
  let ge = [
    [-11, 1.8],
    [-8, 1.2],
    [11, -1.8],
    [8, -1.2],
  ].map(([Fe, Be]) => l((r.d + c.d) / 2 + Fe, Be, 0.15));
  function Te(Fe) {
    Fe.forEach((Be, Ye) => {
      te.position.copy(Be);
      te.updateMatrix();
      for (let _t of Pe) {
        _t.setMatrixAt(Ye, te.matrix);
      }
    });
    for (let Be of Pe) {
      Be.count = Fe.length;
      Be.instanceMatrix.needsUpdate = true;
    }
  }
  ye.visible = false;
  let pe = new DataTexture(new Uint8Array([255, 214, 39, 255, 17, 17, 17, 255]), 2, 1);
  pe.colorSpace = SRGBColorSpace;
  pe.wrapS = RepeatWrapping;
  pe.magFilter = NearestFilter;
  pe.repeat.set(80, 1);
  pe.needsUpdate = true;
  let re = new Mesh(
    new BufferGeometry(),
    new MeshStandardMaterial({
      map: pe,
      roughness: 0.6,
    }),
  );
  function Ee() {
    let Fe = He.map(Be => Be.clone().setY(Be.y + 0.55));
    Fe.push(Fe[0].clone());
    re.geometry.dispose();
    re.geometry = new TubeGeometry(new CatmullRomCurve3(Fe, false, 'catmullrom', 0), 64, 0.025, 4);
  }
  Ee();
  re.visible = false;
  let O = [];
  let De = He.map(() => new Mesh(new RingGeometry(0.3, 0.42, 24).rotateX(-Math.PI / 2), null));
  let $e = false;
  let z = new Group();
  let R = [0, 1, 2, 3].map(Fe => {
    let Be = new Group();
    Be.add(...xe.map((Ye, _t) => new Mesh(Ye, Ce[_t])));
    Be.position.set(-0.34, 0.3 + Fe * 0.09, 0.12);
    return Be;
  });
  let D = new Mesh(
    new TorusGeometry(0.2, 0.03, 6, 18),
    new MeshStandardMaterial({
      color: an.cuerda,
      roughness: 0.9,
    }),
  );
  D.position.set(0.24, 1.22, -0.02);
  D.rotation.y = Math.PI / 2;
  z.add(...R, D);
  z.visible = false;
  function j(Fe) {
    C = Fe;
    let Be = Fe ? i[Fe - 1] : null;
    if (Be) {
      S(v(Be), T(Be));
    } else {
      S(o, via.en);
    }
    d = Be ? Be.y : 0;
    Re.position.y = d;
    E.poste.copy(p(-2.6, 0.9, d));
    M.copy(p(-2.2, 0.75, 0));
    Ge.copy(p(-2.2, 0.75 + ml / 2));
    J.copy(p(-2.2, 0.75 - ml / 2));
    Ge.y = J.y += 0.05;
    oe.position.copy(x);
    oe.lookAt(y.x, y.y + d, y.z);
    [
      [-xl - 2, -2],
      [2, -2],
      [2, 2],
      [-xl - 2, 2],
    ].forEach(([Ye, _t], Ot) => He[Ot].copy(p(Ye, _t)));
    Ee();
  }
  let q = new BufferGeometry();
  let ie = new Float32Array(Oh * 6);
  let ve = new Float32Array(Oh * 6);
  q.setAttribute('position', new BufferAttribute(ie, 3));
  q.setAttribute('color', new BufferAttribute(ve, 3));
  let w = new LineSegments(
    q,
    new LineBasicMaterial({
      vertexColors: true,
    }),
  );
  w.frustumCulled = false;
  let B = new Mesh(
    new BoxGeometry(0.07, 0.12, 0.07),
    new MeshStandardMaterial({
      color: 14173227,
      roughness: 0.4,
      metalness: 0.5,
    }),
  );
  let k = new Mesh(
    new RingGeometry(1.25, 1.45, 40).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({
      color: 16766503,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    }),
  );
  k.visible = false;
  for (let Fe of De) {
    Fe.material = k.material;
    Fe.visible = false;
  }
  let ne = carrete
    ? carrete.clone()
    : new Mesh(
        new CylinderGeometry(0.6, 0.6, 0.7, 18).rotateZ(Math.PI / 2).translate(0, 0.75, 0),
        new MeshStandardMaterial({
          color: 9071172,
          roughness: 0.9,
        }),
      );
  ne.matrixAutoUpdate = true;
  ne.position.copy(E.bobina).setY(0.15);
  ne.rotation.y = r.rumbo;
  ne.visible = false;
  let Q = new Vector3(r.x, bl, r.z);
  let ce = new Vector3(c.x, bl, c.z);
  let we = new Mesh(
    new BoxGeometry(1.3, 0.8, 0.65).translate(0, 0.4, 0),
    new MeshStandardMaterial({
      color: 5989488,
      roughness: 0.8,
    }),
  );
  we.position.copy(E.mesa).setY(0.15);
  we.rotation.y = c.rumbo;
  we.visible = false;
  let Se = new Mesh(
    new CylinderGeometry(0.13, 0.13, 0.62, 12).rotateZ(Math.PI / 2),
    new MeshStandardMaterial({
      color: 2303531,
      roughness: 0.5,
    }),
  );
  Se.rotation.y = c.rumbo;
  Se.visible = false;
  let Ae = E.mesa.clone().setY(1.08);
  let X = ce
    .clone()
    .addScaledVector(new Vector3().subVectors(Q, ce).setY(0).normalize(), 0.75)
    .setY(bl - 0.1);
  Re.add(Le, oe, ye, re, z, ...De, w, B, k, ne, we, Se);
  let ue = 0;
  let ae = new Color();
  function se(Fe, Be, Ye) {
    if (ue >= Oh) {
      return;
    }
    ae.set(Ye);
    let _t = ue++ * 6;
    ie[_t] = Fe.x;
    ie[_t + 1] = Fe.y;
    ie[_t + 2] = Fe.z;
    ie[_t + 3] = Be.x;
    ie[_t + 4] = Be.y;
    ie[_t + 5] = Be.z;
    for (let Ot = 0; Ot < 6; Ot += 3) {
      ve[_t + Ot] = ae.r;
      ve[_t + Ot + 1] = ae.g;
      ve[_t + Ot + 2] = ae.b;
    }
  }
  let Me = 0;
  let K = Array.from(
    {
      length: 8,
    },
    () => new Vector3(),
  );
  let Ue = {
    x: 0,
    y: 0,
    z: 0,
    rumbo: b,
    pose: 'e',
    fase: 0,
  };
  let Ne = Fe => {
    let Be = cargaPendiente(Fe);
    if (Be && V[Be[3]]) {
      M.copy(V[Be[3]]);
    }
    return !!Be;
  };
  function ft() {
    g(Me * Dh, 0.13, K[7]);
    Ue.x = K[7].x;
    Ue.y = K[7].y + d;
    Ue.z = K[7].z;
    Ue.pose = Me < 1 ? 'e' : 't';
    Ue.fase = Me * 26;
    return Ue;
  }
  function ht(Fe) {
    let Be = Fe('auxiliar1');
    let Ye = Fe('auxiliar2');
    return (
      !!Be && !!Ye && Math.hypot(Be.x - M.x, Be.z - M.z) < 3.5 && Math.hypot(Be.x - Ye.x, Be.z - Ye.z) < L_CARGA + 1.5
    );
  }
  function Ft(Fe, Be, Ye, _t) {
    if (!Ne(Fe) || Be !== 'auxiliar2') {
      return;
    }
    let Ot = _t('auxiliar1');
    if (!Ot) {
      return;
    }
    let Zt = Ye.x - Ot.x;
    let Sn = Ye.z - Ot.z;
    let Dn = Math.hypot(Zt, Sn);
    let un = L_CARGA + 0.5;
    if (Dn > un) {
      Ye.x = Ot.x + (Zt / Dn) * un;
      Ye.z = Ot.z + (Sn / Dn) * un;
    }
  }
  function qt(Fe, Be, Ye, _t, Ot = 12) {
    for (let Zt = 0; Zt < Ot; Zt++) {
      let Sn = Zt / Ot;
      let Dn = (Zt + 1) / Ot;
      K[0].lerpVectors(Fe, Be, Sn);
      K[0].y -= Ye * Math.sin(Math.PI * Sn);
      K[1].lerpVectors(Fe, Be, Dn);
      K[1].y -= Ye * Math.sin(Math.PI * Dn);
      se(K[0], K[1], _t);
    }
  }
  function Yn(Fe, Be) {
    if (Fe.t_tension) {
      qt(Q, ce, 0.5, an.fibra);
      if (Fe.t_calco) {
        for (let Ye of [0.06, 0.94]) {
          K[0].lerpVectors(Q, ce, Ye);
          K[0].y -= Math.sin(Math.PI * Ye) * 0.5;
          K[1].copy(K[0]);
          K[1].y += 0.12;
          se(K[0], K[1], an.calco);
        }
      }
    } else if (Fe.t_cruzar) {
      qt(Q, ce, 2.4, an.fibra);
    } else if (Fe.t_guia) {
      let Ye = Be('auxiliar2');
      if (Ye) {
        se(K[2].copy(ne.position).setY(1.25), K[3].set(Ye.x, (Ye.y ?? 0.15) + 1, Ye.z), an.cuerda);
      }
    }
  }
  let da = [new Vector3(), new Vector3()];
  let Oo = (Fe, Be) => Be.set(i[Fe].x, i[Fe].y - d + bl, i[Fe].z);
  function Kr(Fe) {
    let Be = Fe.r_tension ? i.length : ['r_polea1', 'r_polea2', 'r_polea3', 'r_entrega4'].filter(Ye => Fe[Ye]).length;
    if (Be && !Fe.r_tension) {
      se(K[2].copy(ne.position).setY(ne.position.y + 1.1), Oo(0, K[3]), an.cuerda);
    }
    for (let Ye = 1; Ye < Be; Ye++) {
      qt(Oo(Ye - 1, da[0]), Oo(Ye, da[1]), Fe.r_tension ? 0.5 : 1.4, Fe.r_tension ? an.fibra : an.cuerda, 8);
    }
  }
  function ju(Fe) {
    let Be = Fe.e_bajar && !Fe.e_fijar;
    Se.visible = true;
    Se.position.copy(Be ? Ae : X);
    if (Be) {
      for (let Ye of [-0.25, 0.25]) {
        K[0].copy(ce).setY(bl - 0.2);
        K[0].x += Ye * 0.3;
        K[1].lerpVectors(K[0], Ae, 0.5);
        K[1].y -= 0.4;
        K[1].x += Ye;
        se(K[0], K[1], an.fibra);
        se(K[1], K[2].copy(Ae).setX(Ae.x + Ye), an.fibra);
      }
    }
  }
  function Tl(Fe, Be, Ye, _t, Ot) {
    let Zt = trabajoActual(Ye);
    let Sn = oo(Ye);
    let Dn = Sn && Ye.fase === 'trabajo';
    if ((Zt.sitio ?? null) !== P && Object.hasOwn(rutas, Zt.sitio ?? '')) {
      Y(Zt.sitio);
    }
    let un = Zt.sitio && i ? Math.min(i.length, Zt.poste(Ye)) : 0;
    if (un !== C) {
      j(un);
    }
    let ci = ee => {
      let ze = _t(ee);
      if (ze && d) {
        return {
          x: ze.x,
          y: (ze.y ?? d + 0.15) - d,
          z: ze.z,
          rumbo: ze.rumbo,
        };
      } else {
        return ze;
      }
    };
    let Lt = Zt.lista
      ? {
          ...Ye.hechos,
          colocar: 1,
          cuerda_extension: 1,
          tensar: 1,
          amarre_medio: 1,
          perimetro: 1,
          carrito: Sn,
          faja: Sn,
          linea_vida: Sn,
        }
      : Ye.hechos;
    let F = false;
    if (un) {
      let ee = Ye.hechos;
      let ze = ee['r_bajar' + (un + 1)];
      let je = ee['r_escalera' + un] && !ze ? 1 : 0;
      F = !!ee['r_polea' + un] && un < i.length;
      Object.assign(Lt, {
        colocar: je,
        cuerda_extension: je,
        tensar: je,
        amarre_medio: je,
        llegada: Zt.escalera !== false && (ze || un > 1) ? 1 : 0,
        perimetro: ee[Zt.senal ?? 'r_senal'] && !F && !ee[Zt.retira] ? 1 : 0,
      });
    }
    Me = Dn ? Math.min(1, Me + Fe / uT) : 0;
    oe.visible = !!Lt.colocar;
    Le.visible = !Lt.colocar;
    if (!Lt.colocar) {
      let ee = ci('auxiliar1');
      let ze = ci('auxiliar2');
      if (Ne(Ye) && ee && ze) {
        Le.position.set(ee.x, (ee.y ?? 0.15) + 1.47, ee.z);
        Le.lookAt(ze.x, (ze.y ?? 0.15) + 1.47, ze.z);
      } else if (Lt.llegada) {
        Le.position.copy(Ge);
        Le.lookAt(J);
      } else {
        Le.position.copy(Ot.local(0.45, 2.46 - d, -2.85, me));
        Le.lookAt(Ot.local(0.45, 2.46, 1.75, Ie));
      }
    }
    if (!$e) {
      O.length = 0;
    }
    ye.visible = !!Lt.perimetro || O.length > 0;
    if (ye.visible) {
      Te(Lt.perimetro ? (Lt.t_conos && !Lt.t_abrir ? [...He, ...ge] : He) : O.map(ee => He[ee]));
    }
    re.visible = !!Lt.perimetro;
    De.forEach((ee, ze) => {
      ee.visible = $e && !O.includes(ze);
      ee.position.copy(He[ze]).setY(He[ze].y + 0.04);
    });
    let Z = ci('liniero');
    let _e = F ? 4 : Lt.cuerdas && !Lt.perimetro ? 4 - O.length : 0;
    let he = F || (Lt.cuerdas && !Lt.cuerda_extension);
    z.visible = !!Z && !Sn && (_e > 0 || he);
    if (z.visible) {
      z.position.set(Z.x, Z.y ?? 0.15, Z.z);
      z.rotation.y = Z.rumbo ?? 0;
      R.forEach((ee, ze) => {
        ee.visible = ze < _e;
      });
      D.visible = he;
    }
    ne.visible = Ye.trabajo === 'tendido' || (un > 0 && Ye.trabajo === 'ruta');
    if (un) {
      ne.position.set(E.carrete.x, E.carrete.y - d + 0.15, E.carrete.z);
      ne.rotation.y = b;
    } else {
      ne.position.copy(E.bobina).setY(0.15);
      ne.rotation.y = r.rumbo;
    }
    we.visible = Ye.trabajo === 'empalme';
    Se.visible = false;
    ue = 0;
    if (Lt.colocar && Lt.cuerda_extension) {
      g(gl - 0.3, 0, K[0]);
      K[1].set(c.x, K[0].y - 0.1, c.z).addScaledVector(m, 0.2);
      se(K[0], K[1], an.cuerda);
      se(K[1], g(gl - 0.6, 0.1, K[2]), an.cuerda);
      se(K[2], g(1.7, 0.1, K[3]), an.cuerda);
      if (Lt.tensar) {
        se(K[3], g(0.35, 0.02, K[4]), an.cuerda);
      }
    }
    if (Lt.amarre_medio) {
      let ze = [
        [0.22, 0.22],
        [0.22, -0.22],
        [-0.22, -0.22],
        [-0.22, 0.22],
      ].map(([je, qe], Ze) => K[Ze].set(c.x + je, 3.65, c.z + qe));
      for (let je = 0; je < 4; je++) {
        se(ze[je], ze[(je + 1) % 4], an.cuerda);
      }
      for (let je of [-1, 1]) {
        se(
          g(3.4, 0, K[4]).addScaledVector(h, je * 0.21),
          K[5].set(c.x, 3.65, c.z).addScaledVector(h, je * 0.22),
          an.cuerda,
        );
      }
    }
    B.visible = !!Lt.carrito && !!Z;
    if (B.visible) {
      let ee = K[5].set(Z.x, (Z.y ?? 0.15) + 1.28, Z.z);
      g(Math.min(gl - 0.8, Math.max(1.3, ee.y - 0.15)), 0.1, B.position);
      if (ee.distanceTo(B.position) < 1.6) {
        se(B.position, ee.addScaledVector(m, 0.1), an.cuerda);
      }
    }
    if (Dn && Z && Me >= 1) {
      let ee = K[6].set(Z.x, Z.y, Z.z);
      if (Lt.faja) {
        let ze = K[0]
          .copy(ee)
          .addScaledVector(h, 0.2)
          .setY(ee.y + 1);
        let je = K[1]
          .copy(ee)
          .addScaledVector(h, -0.2)
          .setY(ee.y + 1);
        let qe = g(Dh + 1.25, 0, K[2]).addScaledVector(h, 0.15);
        let Ze = g(Dh + 1.25, 0, K[3]).addScaledVector(h, -0.15);
        let nt = K[4].set(c.x, 6.3, c.z).addScaledVector(m, -0.5);
        se(ze, qe, an.faja);
        se(qe, nt, an.faja);
        se(nt, Ze, an.faja);
        se(Ze, je, an.faja);
      }
      if (Lt.linea_vida) {
        se(
          K[0]
            .copy(ee)
            .addScaledVector(m, -0.14)
            .setY(ee.y + 1.42),
          K[1].set(c.x, Math.min(9.2, ee.y + 2.5), c.z),
          an.vida,
        );
      }
    }
    if (Ye.trabajo === 'tendido') {
      Yn(Lt, ci);
    }
    if (Ye.trabajo === 'empalme') {
      ju(Lt);
    }
    if (un && Ye.trabajo === 'ruta') {
      Kr(Lt);
    }
    q.setDrawRange(0, ue * 2);
    q.attributes.position.needsUpdate = q.attributes.color.needsUpdate = true;
    k.material.opacity = 0.55 + Math.sin(Be * 4) * 0.3;
  }
  function Al(Fe) {
    k.visible = !!E[Fe];
    if (k.visible) {
      k.position.copy(E[Fe]).setY(E[Fe].y - d + 0.2);
    }
  }
  return {
    grupo: Re,
    zonas: E,
    get parqueo() {
      return I;
    },
    puesto: Oe,
    metaEscalera: M,
    cargando: Ne,
    llego: ht,
    armar: Fe => {
      $e = Fe;
    },
    conoCerca: (Fe, Be) => He.findIndex((Ye, _t) => !O.includes(_t) && Math.hypot(Ye.x - Fe, Ye.z - Be) < 1.3),
    ponerCono: Fe => {
      if (!O.includes(Fe)) {
        O.push(Fe);
      }
      return O.length;
    },
    esquinas: He,
    get conosPuestos() {
      return O.length;
    },
    restringir: Ft,
    cada: Tl,
    marcar: Al,
    puestoLiniero: ft,
    L_CARGA,
    get subida() {
      return Me;
    },
    get rumbo() {
      return b;
    },
    get cima() {
      return y;
    },
  };
}
export { crearObra };
