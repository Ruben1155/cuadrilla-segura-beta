import {
  ACESFilmicToneMapping,
  AgXToneMapping,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Euler,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { lienzoNitido } from '../ui/fuentes.js';
import { ES_TACTIL, VISUAL, perfilDispositivo } from '../dispositivo.js';
import { crearPersonaje } from './personajes.js';
import { CURVAS, alCuadro, animar, esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { crearRutas, fusionarEstaticos } from '../graficos/geometria.js';
import { crearCiudad } from './ciudad.js';
import { CAMION, crearCamion } from './camion.js';
const PASO_PELDANO = 0.3;
const N_PELDANOS = 21;
const oc = (N_PELDANOS + 1) * PASO_PELDANO;
const Qi = 0.15;
const ANGULO_ESCALERA = 75;
const CAM_X = 7.6;
const CAM_Z = 3.8;
const Lh = typeof location !== 'undefined' && new URLSearchParams(location.search).has('prueba');
const Ot = (a, e, t) => new Vector3(a, e, t);
const At = (a, e = {}) =>
  new MeshStandardMaterial({
    color: a,
    roughness: 0.8,
    ...e,
  });
const Dg = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Ot(0, 0, 1), Ot(1, 0, 0), Ot(0, 1, 0)));
function crearMundo(a) {
  let e = new Set();
  let t = G => {
    e.add(G);
    return G;
  };
  let n = (...G) => {
    for (let se of G) {
      if (se && e.delete(se)) {
        se.dispose();
      }
    }
  };
  let i = G =>
    G.traverse(se => {
      if (se.geometry) {
        n(se.geometry);
      }
      if (se.material) {
        [].concat(se.material).forEach(xe => n(xe, xe.map));
      }
    });
  let o = G => {
    for (let se of [...G.children]) {
      G.remove(se);
      i(se);
    }
  };
  let r = G => {
    G.traverse(se => {
      se.matrixAutoUpdate = true;
      se.matrixWorldAutoUpdate = true;
    });
    G.updateMatrixWorld(true);
    G.traverse(se => {
      se.matrixAutoUpdate = false;
      se.matrixWorldAutoUpdate = false;
    });
  };
  let s = G =>
    G.traverse(se => {
      if (se !== G) {
        se.updateMatrix();
        se.matrixAutoUpdate = false;
      }
    });
  let l = () => {
    for (let G of e) {
      G.dispose();
    }
    e.clear();
  };
  let c = perfilDispositivo();
  let d = new WebGLRenderer({
    antialias: c.antialias,
    powerPreference: 'high-performance',
  });
  let p = c.pixelRatio;
  d.setPixelRatio(p);
  d.shadowMap.enabled = true;
  d.shadowMap.type = PCFShadowMap;
  let u = 0;
  if (c.movil) {
    d.shadowMap.autoUpdate = false;
  }
  let f = {
    aces: ACESFilmicToneMapping,
    agx: AgXToneMapping,
    neutral: NeutralToneMapping,
  };
  let m = VISUAL.tono ?? (VISUAL.nuevo ? 'neutral' : 'aces');
  d.toneMapping = f[m];
  d.toneMappingExposure = 1.05;
  d.outputColorSpace = SRGBColorSpace;
  a.appendChild(d.domElement);
  let v = new Scene();
  let g = new PerspectiveCamera(42, 1, 0.05, 900);
  g.position.set(14, 7, 15);
  let h = new OrbitControls(g, d.domElement);
  h.enableDamping = true;
  h.dampingFactor = 0.08;
  h.minDistance = 2;
  h.maxDistance = 34;
  h.maxPolarAngle = Math.PI * 0.49;
  h.enablePan = false;
  h.target.set(0, 3, 0.8);
  let _ = document.createElement('div');
  _.className = 'capa-etiquetas';
  a.appendChild(_);
  function M() {
    let G = a.clientWidth;
    let se = a.clientHeight;
    d.setSize(G, se);
    g.aspect = G / se;
    g.updateProjectionMatrix();
  }
  addEventListener('resize', M);
  addEventListener('orientationchange', () => setTimeout(M, 250));
  window.visualViewport?.addEventListener('resize', M);
  M();
  function y(G) {
    p = G;
    d.setPixelRatio(G);
    M();
  }
  function T(G) {
    let se = window.devicePixelRatio || 1;
    let xe =
      G === 'alta'
        ? {
            max: Math.min(se, 1.75),
            min: 1,
            sombras: true,
            cada3: false,
          }
        : G === 'media'
          ? {
              max: Math.min(se, 1.25),
              min: 0.9,
              sombras: true,
              cada3: true,
            }
          : G === 'baja'
            ? {
                max: Math.min(se, 0.9),
                min: 0.7,
                sombras: false,
                cada3: true,
              }
            : {
                max: c.pixelRatio,
                min: c.minPixelRatio,
                sombras: true,
                cada3: c.movil,
              };
    if (d.shadowMap.enabled !== xe.sombras) {
      d.shadowMap.enabled = xe.sombras;
      v.traverse(ze => {
        if (ze.material) {
          [].concat(ze.material).forEach(Je => {
            Je.needsUpdate = true;
          });
        }
      });
    }
    d.shadowMap.autoUpdate = !xe.cada3;
    d.shadowMap.needsUpdate = true;
    y(xe.max);
    return xe;
  }
  let E = document.createElement('canvas');
  E.width = 2;
  E.height = 256;
  let z = new CanvasTexture(E);
  z.colorSpace = SRGBColorSpace;
  v.background = z;
  function x(G, se) {
    let xe = E.getContext('2d');
    let ze = xe.createLinearGradient(0, 0, 0, 256);
    ze.addColorStop(0, '#' + new Color(G).getHexString());
    ze.addColorStop(1, '#' + new Color(se).getHexString());
    xe.fillStyle = ze;
    xe.fillRect(0, 0, 2, 256);
    z.needsUpdate = true;
  }
  v.fog = new Fog(14542574, 55, 230);
  let S = VISUAL.nuevo ? 1 : 1.4;
  let A = VISUAL.nuevo ? 0.35 : 0.22;
  let k = new HemisphereLight(15397631, 7037271, S);
  v.add(k);
  let P = new DirectionalLight(16774370, 2.4);
  P.castShadow = true;
  P.shadow.mapSize.set(c.sombra, c.sombra);
  Object.assign(P.shadow.camera, {
    left: -20,
    right: 20,
    top: 16,
    bottom: -10,
    near: 1,
    far: 90,
  });
  P.shadow.bias = -0.0004;
  P.shadow.normalBias = 0.03;
  P.shadow.radius = 2;
  P.target.position.set(3, 0, 2);
  v.add(P, P.target);
  if (!VISUAL.nuevo) {
    let G = new PMREMGenerator(d);
    let se = new RoomEnvironment();
    v.environment = G.fromScene(se, 0.04).texture;
    G.dispose();
    se.dispose();
  }
  let B = VISUAL.nuevo ? new PMREMGenerator(d) : null;
  let F = null;
  function Z(G) {
    let se = new Scene();
    let xe = MathUtils.degToRad(G.sol.az);
    let ze = MathUtils.degToRad(G.sol.alt);
    let Je = new Vector3(Math.cos(ze) * Math.cos(xe), Math.sin(ze), Math.cos(ze) * Math.sin(xe)).normalize();
    let at = new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: {
        arriba: {
          value: new Color(G.cielo[0]),
        },
        horizonte: {
          value: new Color(G.cielo[1]),
        },
        sol: {
          value: Je,
        },
      },
      vertexShader:
        'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 arriba; uniform vec3 horizonte; uniform vec3 sol; varying vec3 vDir;
        void main() {
          float y = vDir.y;
          vec3 cielo = mix(horizonte, arriba, pow(clamp(y, 0.0, 1.0), 0.55));
          vec3 suelo = mix(horizonte, vec3(0.16, 0.18, 0.14), 0.7);
          vec3 c = y > 0.0 ? cielo : suelo;
          float s = max(dot(normalize(vDir), sol), 0.0);
          c += vec3(1.0, 0.96, 0.86) * (pow(s, 600.0) * 6.0 + pow(s, 24.0) * 0.35) * step(0.0, y);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    let nt = new Mesh(new SphereGeometry(50, 32, 16), at);
    se.add(nt);
    let st = B.fromScene(se, 0.04, 0.1, 100);
    nt.geometry.dispose();
    at.dispose();
    F?.dispose();
    F = st;
    v.environment = st.texture;
  }
  v.environmentIntensity = A;
  function J({ az, alt }) {
    let xe = MathUtils.degToRad(az);
    let ze = MathUtils.degToRad(alt);
    P.position.set(
      P.target.position.x + Math.cos(ze) * 40 * Math.cos(xe),
      Math.sin(ze) * 40,
      P.target.position.z + Math.cos(ze) * 40 * Math.sin(xe),
    );
  }
  let W = crearCiudad(v, {
    autosPorCarril: c.autosPorCarril,
    arbolesQuietos: c.movil,
    movil: c.movil,
    bajo: c.bajo,
  });
  let ue = 0.16;
  let D = crearRutas({
    costoZona: (G, se) => (se > 4.7 && se < 11.6 ? 40 : 0),
  });
  let V = (G, se) =>
    (se > -3.2 && se < 2.5) || (se > 11.5 && se < 15.7) ? ue : G > 166 && G < 196 && se < -3.5 && se > -25 ? 0.02 : 0;
  let re = At(10130568, {
    roughness: 0.9,
  });
  let $ = At(1711394, {
    roughness: 0.6,
  });
  let ne = At(3025446, {
    roughness: 0.5,
  });
  function be() {
    let G = new Group();
    let se = new Mesh(new CylinderGeometry(0.13, Qi + 0.02, 9.4, 18), re);
    se.position.y = 4.7;
    se.castShadow = se.receiveShadow = true;
    G.add(se);
    let xe = new Mesh(new CylinderGeometry(0.2, 0.22, 0.3, 14), re);
    xe.position.y = 0.15;
    xe.castShadow = true;
    G.add(xe);
    let ze = new Mesh(new BoxGeometry(2.2, 0.12, 0.12), At(8026746));
    ze.position.y = 8.7;
    ze.castShadow = true;
    G.add(ze);
    for (let Je of [-0.95, 0, 0.95]) {
      let at = new Mesh(new CylinderGeometry(0.05, 0.07, 0.22, 8), At(15263976));
      at.position.set(Je, 8.88, 0);
      G.add(at);
    }
    return G;
  }
  let I = be();
  let H = be();
  let w = be();
  v.add(I, H, w);
  let C = be();
  C.position.set(0, 0, 12.9);
  C.rotation.y = Math.PI;
  C.visible = false;
  v.add(C);
  r(C);
  let q = new Group();
  let oe = new Mesh(
    new CylinderGeometry(0.34, 0.34, 0.85, 16),
    At(8358032, {
      roughness: 0.45,
      metalness: 0.6,
    }),
  );
  oe.castShadow = !VISUAL.nuevo;
  let ge = new Mesh(
    new CylinderGeometry(0.36, 0.3, 0.12, 16),
    At(6976122, {
      metalness: 0.6,
    }),
  );
  ge.position.y = 0.48;
  q.add(oe, ge);
  for (let G of [-0.15, 0, 0.15]) {
    let se = new Mesh(new CylinderGeometry(0.03, 0.04, 0.22, 8), At(15921906));
    se.position.set(G, 0.66, 0);
    q.add(se);
  }
  let pe = new Mesh(new BoxGeometry(0.9, 0.08, 0.08), At(5592405));
  pe.position.set(-0.45, 0.2, 0);
  q.add(pe);
  q.position.set(0.55, 7.55, 0.28);
  w.add(q);
  if (VISUAL.nuevo) {
    for (let G of [I, H, w]) {
      fusionarEstaticos(G, {
        excluir: new Set([q]),
      });
      G.traverse(se => {
        if (se.isMesh) {
          se.castShadow = false;
        }
      });
    }
  }
  let Me = new Group();
  v.add(Me);
  let L = (G, se, xe, ze, Je = 0.55, at = 24) => {
    let nt = [];
    for (let st = 0; st <= at; st++) {
      let _t = st / at;
      nt.push(Ot(G + (se - G) * _t, xe - Je * Math.sin(Math.PI * _t), ze));
    }
    return nt;
  };
  let N = (G, se, xe) => new Mesh(t(new TubeGeometry(new CatmullRomCurve3(G), G.length * 2, se, 5)), xe);
  let ve = At(15263976);
  let Re = At(7829367);
  let Te = At(10133670, {
    metalness: 0.6,
    roughness: 0.4,
  });
  let Ve = At(15913499);
  let _e = 7;
  let Ne = 42;
  let De = [
    {
      geo: new CylinderGeometry(0.13, Qi + 0.02, 9.4, 12),
      m: re,
      en: [[0, 4.7, 0]],
      sombra: true,
    },
    {
      geo: new CylinderGeometry(0.2, 0.22, 0.3, 10),
      m: re,
      en: [[0, 0.15, 0]],
    },
    {
      geo: new BoxGeometry(2.2, 0.12, 0.12),
      m: At(8026746),
      en: [[0, 8.7, 0]],
      sombra: true,
    },
    {
      geo: new CylinderGeometry(0.05, 0.07, 0.22, 8),
      m: At(15263976),
      en: [
        [-0.95, 8.88, 0],
        [0, 8.88, 0],
        [0.95, 8.88, 0],
      ],
    },
  ];
  let Q = new Group();
  v.add(Q);
  function He(G, se) {
    _e = G;
    Ne = se;
    I.position.set(-se, 0, 0);
    H.position.set(0, 0, 0);
    w.position.set(se, 0, 0);
    for (let [Tt, ia] of [
      ['posteL', -se],
      ['poste0', 0],
      ['posteR', se],
    ]) {
      D.fijar(Tt, {
        tipo: 'circulo',
        x: ia,
        z: 0,
        r: 0.26,
      });
    }
    let xe = W.RIO;
    let ze = [];
    for (let Tt = -Math.floor(185 / se); Tt <= Math.floor(185 / se); Tt++) {
      let ia = Tt * se;
      if (!(ia > xe.x0 - 2) || !(ia < xe.x1 + 2)) {
        ze.push(ia);
      }
    }
    o(Q);
    let Je = ze.filter(Tt => Math.abs(Tt) > se * 1.5);
    for (let Tt of De) {
      let ia = Je.flatMap($a => Tt.en.map(([Pt, la, Hn]) => new Matrix4().makeTranslation($a + Pt, la, Hn)));
      let _a = new InstancedMesh(Tt.geo, Tt.m, ia.length);
      ia.forEach(($a, Pt) => _a.setMatrixAt(Pt, $a));
      _a.castShadow = !!Tt.sombra && !c.movil;
      _a.receiveShadow = true;
      _a.matrixAutoUpdate = false;
      _a.frustumCulled = false;
      Q.add(_a);
    }
    o(Me);
    let at = [];
    let nt = [];
    let st = [];
    let _t = [];
    let Vt = (Tt, ia) => new TubeGeometry(new CatmullRomCurve3(Tt), Tt.length * 2, ia, 5);
    for (let Tt = 0; Tt < ze.length - 1; Tt++) {
      let ia = ze[Tt];
      let _a = ze[Tt + 1];
      let $a = (_a - ia) / se;
      for (let Pt of [-0.95, 0, 0.95]) {
        at.push(Vt(L(ia + Pt, _a + Pt, 8.98, 0, $a * 0.7), 0.014));
      }
      for (let Pt of [0, 0.22, 0.44]) {
        nt.push(Vt(L(ia, _a, G + Pt, 0.2, $a * 0.6), 0.016));
      }
      for (let Pt of [4.75, 4.95]) {
        nt.push(Vt(L(ia, _a, Pt, 0.18, $a * 0.5), 0.02));
      }
    }
    for (let Tt of ze) {
      for (let ia of [0, 0.22, 0.44]) {
        st.push(new SphereGeometry(0.045, 8, 6).translate(Tt, G + ia, 0.2));
      }
      _t.push(new BoxGeometry(0.06, 0.55, 0.05).translate(Tt, G + 0.22, 0.17));
    }
    let ft = (Tt, ia) => {
      let _a = mergeGeometries(
        Tt.map(Pt => (Pt.index ? Pt.toNonIndexed() : Pt)),
        false,
      );
      Tt.forEach(Pt => Pt.dispose());
      let $a = new Mesh(t(_a), ia);
      $a.castShadow = !c.movil;
      $a.matrixAutoUpdate = false;
      Me.add($a);
    };
    ft(at, ne);
    ft(nt, $);
    ft(st, ve);
    ft(_t, Re);
    Me.add(N([Ot(0, 6.1, -0.05), Ot(-4.2, ue, -2.4)], 0.012, Te));
    let Aa = new Mesh(t(new CylinderGeometry(0.05, 0.05, 2, 8)), Ve);
    Aa.position.set(-3.6, 1, -2.05);
    Aa.lookAt(0, 6.1, -0.05);
    Aa.rotateX(Math.PI / 2);
    Me.add(Aa);
    for (let Tt of [Q, Me, I, H, w]) {
      r(Tt);
    }
  }
  let Ze = new Mesh(new TorusGeometry(Qi - 0.005, 0.02, 8, 24), At(15902976));
  Ze.rotation.x = Math.PI / 2;
  Ze.position.set(0, 6.5, 0);
  Ze.visible = false;
  v.add(Ze);
  r(Ze);
  let U = crearCamion();
  if (VISUAL.nuevo) {
    U.grupo.traverse(G => {
      if (G.isMesh) {
        G.castShadow = false;
      }
    });
  }
  if (VISUAL.nuevo) {
    let G = new Set([...U.ruedas, ...U.luces, U.carrito, U.carrete]);
    fusionarEstaticos(U.grupo, {
      excluir: G,
    });
  }
  U.grupo.position.set(CAM_X, 0, CAM_Z);
  v.add(U.grupo);
  function b() {
    let G = U.grupo.position;
    let se = U.grupo.rotation.y;
    let xe = Math.abs(Math.cos(se));
    let ze = Math.abs(Math.sin(se));
    let Je = xe * 3.2 + ze * 1.2;
    let at = ze * 3.2 + xe * 1.2;
    let nt = Math.cos(se) * -0.05;
    let st = Math.sin(se) * 0.05;
    D.fijar('camion', {
      tipo: 'caja',
      x0: G.x + nt - Je,
      x1: G.x + nt + Je,
      z0: G.z + st - at,
      z1: G.z + st + at,
    });
    if (U.carrete.visible) {
      D.fijar('carrete', {
        tipo: 'circulo',
        x: G.x + Math.cos(se) * 5.3,
        z: G.z - Math.sin(se) * 5.3 + 0.1,
        r: 0.55,
      });
    } else {
      D.fijar('carrete', null);
    }
  }
  b();
  W.PL.obstaculos.forEach((G, se) => D.fijar('plantel' + se, G));
  let Y = G => U.grupo.localToWorld(G.clone());
  let j = new Group();
  let K = At(15887137, {
    roughness: 0.55,
  });
  let ae = At(12896978, {
    roughness: 0.35,
    metalness: 0.6,
  });
  let fe = [];
  for (let G of [-1, 1]) {
    for (let [se, xe, ze, Je] of [
      [0, 0, 0, oc * 0.58],
      [1, 0.07, oc * 0.4, oc],
    ]) {
      let at = new Mesh(new BoxGeometry(0.055, Je - ze, 0.085), K);
      at.position.set(G * (0.23 - se * 0.03), (ze + Je) / 2, xe);
      at.castShadow = true;
      j.add(at);
      fe.push(at);
    }
  }
  if (VISUAL.nuevo) {
    fusionarEstaticos(j, {});
  }
  let he = new InstancedMesh(new CylinderGeometry(0.017, 0.017, 0.44, 8), ae, N_PELDANOS);
  {
    let G = new Object3D();
    for (let se = 0; se < N_PELDANOS; se++) {
      let xe = (se + 1) * PASO_PELDANO;
      G.position.set(0, xe, xe > oc * 0.4 ? 0.07 : 0);
      G.rotation.set(0, 0, Math.PI / 2);
      G.updateMatrix();
      he.setMatrixAt(se, G.matrix);
      he.setColorAt(se, new Color(16777215));
    }
  }
  he.castShadow = true;
  he.frustumCulled = false;
  j.add(he);
  fe.push(he);
  v.add(j);
  let le = {
    angulo: 75,
    montada: false,
  };
  let me = G => Qi + 0.02 + oc * 0.965 * Math.cos((G * Math.PI) / 180);
  function we(G) {
    D.fijar('escalera', {
      tipo: 'caja',
      x0: -0.34,
      x1: 0.34,
      z0: Qi + 0.05,
      z1: me(G) + 0.05,
    });
    le.angulo = G;
    let se = (G * Math.PI) / 180;
    j.position.set(0, ue, me(G));
    j.rotation.set(-(Math.PI / 2 - se), 0, 0);
  }
  function Ce(G, se, xe) {
    D.fijar('escalera', null);
    le.montada = false;
    j.position.set(G, se, xe);
    j.quaternion.copy(Dg);
  }
  function Se() {
    Ce(CAM_X - 2.3, CAMION.escaleraRack.y, CAM_Z + CAMION.escaleraRack.z);
  }
  let Oe = j.clone();
  if (VISUAL.nuevo) {
    Oe.traverse(G => {
      if (G.isMesh) {
        G.castShadow = false;
      }
    });
  }
  function We() {
    let G = document.createElement('canvas');
    G.width = 256;
    G.height = 96;
    let se = new CanvasTexture(G);
    se.colorSpace = SRGBColorSpace;
    lienzoNitido(G, se, ze => {
      ze.fillStyle = '#D32F2F';
      ze.fillRect(0, 0, 256, 96);
      ze.fillStyle = '#fff';
      ze.font = '900 30px Montserrat, sans-serif';
      ze.textAlign = 'center';
      ze.fillText('FUERA DE', 128, 42);
      ze.fillText('SERVICIO', 128, 80);
    });
    let xe = new Mesh(
      new PlaneGeometry(0.42, 0.16),
      new MeshBasicMaterial({
        map: se,
        side: DoubleSide,
      }),
    );
    xe.position.set(0.3, 1.4, 0.07);
    xe.rotation.y = Math.PI / 2;
    xe.visible = false;
    return xe;
  }
  let ke = {
    acera: We(),
    rack: We(),
  };
  j.add(ke.acera);
  Oe.add(ke.rack);
  let ce = Ot(-2.3, CAMION.escaleraRack.y - 0.17, CAMION.escaleraRack.z);
  function Xe(G, se, xe) {
    v.add(Oe);
    Oe.position.set(G, se, xe);
    Oe.quaternion.copy(Dg);
    Oe.visible = true;
  }
  function Ue() {
    U.grupo.add(Oe);
    Oe.position.copy(ce);
    Oe.quaternion.copy(Dg);
    Oe.visible = true;
  }
  function Ye(G) {
    ke.acera.visible = G === 'acera';
    ke.rack.visible = G === 'rack';
  }
  async function Ke() {
    let G = j.position.clone();
    let se = U.grupo.localToWorld(ce.clone());
    v.attach(Oe);
    sonidos.cuerda();
    await transicion(
      1.8,
      ze => {
        let Je = Math.sin(Math.PI * ze) * 0.6;
        j.position.lerpVectors(G, se, ze).y += Je;
        Oe.position.lerpVectors(se, G, ze).y += Je;
      },
      CURVAS.suave,
    );
    sonidos.metal();
    j.position.copy(G);
    Ue();
    let xe = ke.acera.visible;
    ke.acera.visible = ke.rack.visible;
    ke.rack.visible = xe;
  }
  async function qe(G, se = 1) {
    let xe = j.quaternion.clone();
    let ze = j.position.clone();
    let Je = new Quaternion().setFromEuler(new Euler(-(Math.PI / 2 - (G * Math.PI) / 180), 0, 0));
    let at = Ot(0, ue, me(G));
    await transicion(
      se,
      nt => {
        j.quaternion.slerpQuaternions(xe, Je, nt);
        j.position.lerpVectors(ze, at, nt);
      },
      CURVAS.suave,
    );
    we(G);
  }
  async function je() {
    sonidos.cuerda();
    await animar(
      j.position,
      {
        y: j.position.y + 0.35,
      },
      0.6,
    );
    await animar(
      j.position,
      {
        z: 2,
      },
      1.1,
    );
    sonidos.metal();
    await animar(
      j.position,
      {
        y: ue + 0.2,
      },
      1,
      CURVAS.salida,
    );
    sonidos.metal();
  }
  function lt(G) {
    let se = (le.angulo * Math.PI) / 180;
    let xe = (G + 1) * PASO_PELDANO;
    return Ot(0, ue + xe * Math.sin(se), me(le.angulo) - xe * Math.cos(se));
  }
  let Dt = new Color(15750747).multiplyScalar(1 / 0.77);
  let St = new Color(3524479).multiplyScalar(1 / 0.77);
  let Ct = new Color(16777215);
  function ea(G, se) {
    for (let xe = 0; xe < N_PELDANOS; xe++) {
      let ze = G && xe >= G[0] && xe <= G[1];
      let Je = se && xe >= se[0];
      he.setColorAt(xe, Je ? Dt : ze ? St : Ct);
    }
    he.instanceColor.needsUpdate = true;
  }
  let En = new Group();
  v.add(En);
  let io = At(16119285);
  function ji(G) {
    let se = lt(G);
    let xe = se.y;
    En.add(
      N(
        [
          Ot(-0.24, xe, se.z),
          Ot(-0.2, xe + 0.02, 0.06),
          Ot(0, xe + 0.03, -0.2),
          Ot(0.2, xe + 0.02, 0.06),
          Ot(0.24, xe, se.z),
        ],
        0.013,
        io,
      ),
    );
  }
  let ni = new Group();
  v.add(ni);
  let Si = [];
  let zo = new ConeGeometry(0.18, 0.62, 18);
  let aa = new CylinderGeometry(0.095, 0.118, 0.1, 18);
  let Za = new BoxGeometry(0.4, 0.03, 0.4);
  let hn = At(16738835);
  let de = At(16119285, {
    emissive: 3355443,
  });
  let Fe = At(1711394);
  function $e(G, se) {
    D.fijar('cono' + Si.length, {
      tipo: 'circulo',
      x: G,
      z: se,
      r: 0.24,
    });
    let xe = new Group();
    let ze = new Mesh(zo, hn);
    ze.position.y = 0.33;
    ze.castShadow = !VISUAL.nuevo;
    let Je = new Mesh(aa, de);
    Je.position.y = 0.38;
    let at = new Mesh(Za, Fe);
    at.position.y = 0.015;
    xe.add(ze, Je, at);
    xe.position.set(G, se < 2.5 ? ue : 0, se);
    xe.scale.setScalar(0.01);
    if (VISUAL.nuevo) {
      fusionarEstaticos(xe, {});
    }
    ni.add(xe);
    Si.push(xe);
    s(xe);
    animar(
      xe.scale,
      {
        x: 1,
        y: 1,
        z: 1,
      },
      0.35,
      CURVAS.rebote,
    );
    sonidos.cono();
    return xe;
  }
  let ct = null;
  function it(G) {
    if (ct) {
      ni.remove(ct);
      i(ct);
    }
    let xe = [...Si]
      .sort(
        (nt, st) =>
          Math.atan2(nt.position.z - G.z, nt.position.x - G.x) - Math.atan2(st.position.z - G.z, st.position.x - G.x),
      )
      .map(nt => Ot(nt.position.x, nt.position.y + 0.55, nt.position.z));
    xe.push(xe[0].clone());
    let ze = document.createElement('canvas');
    ze.width = 64;
    ze.height = 8;
    let Je = ze.getContext('2d');
    for (let nt = 0; nt < 8; nt++) {
      Je.fillStyle = nt % 2 ? '#111' : '#FFD627';
      Je.fillRect(nt * 8, 0, 8, 8);
    }
    let at = t(new CanvasTexture(ze));
    at.colorSpace = SRGBColorSpace;
    at.wrapS = RepeatWrapping;
    at.repeat.set(40, 1);
    ct = new Mesh(
      t(new TubeGeometry(new CatmullRomCurve3(xe, false, 'catmullrom', 0), 200, 0.025, 4)),
      t(
        new MeshStandardMaterial({
          map: at,
        }),
      ),
    );
    ni.add(ct);
  }
  function pa() {
    for (let G of [...D.estaticos.keys()]) {
      if (G.startsWith('cono')) {
        D.fijar(G, null);
      }
    }
  }
  function Rt() {
    pa();
    o(ni);
    Si.length = 0;
    Lc.length = 0;
    ct = null;
  }
  let pt = crearPersonaje({
    camisa: 16040475,
    piel: 13148794,
    pelo: 2825492,
  });
  let ha = crearPersonaje({
    camisa: 16040475,
    piel: 10976082,
    pelo: 1118481,
  });
  let na = crearPersonaje({
    camisa: 20118,
    piel: 14266508,
    pelo: 4860954,
  });
  let Va = crearPersonaje({
    camisa: 11680328,
    pantalon: 3817291,
    piel: 12553834,
    pelo: 2236962,
    uniforme: false,
  });
  let ma = crearPersonaje({
    camisa: 15263976,
    pantalon: 2899536,
    piel: 12158818,
    pelo: 3811870,
  });
  ['casco', 'lentes', 'guantes', 'arnes'].forEach(G => {
    ha.equipar(G);
    na.equipar(G);
  });
  na.equipar('arnes', false);
  ma.equipar('casco');
  ma.equipar('lentes');
  let O = {
    jugador: pt,
    asistente: ha,
    monitora: na,
    peaton: Va,
    supervisor: ma,
  };
  let X = new Map();
  for (let G of Object.values(O)) {
    v.add(G.raiz);
    G.raiz.traverse(se => {
      if (se.isMesh) {
        se.castShadow = !VISUAL.nuevo;
      }
    });
    X.set(G, {
      tipo: 'idle',
      fase: 0,
      vel: 0,
      mirar: 0,
    });
  }
  Va.raiz.visible = false;
  ma.raiz.visible = false;
  let Ie = (G, se, xe = 0, ze = 0) =>
    Object.assign(X.get(G), {
      tipo: se,
      vel: xe,
      mirar: ze,
    });
  let Le = (G, se) => {
    X.get(G).agarre = se;
  };
  let Pe = VISUAL.nuevo
    ? (() => {
        let G = document.createElement('canvas');
        G.width = G.height = 64;
        let se = G.getContext('2d');
        let xe = se.createRadialGradient(32, 32, 2, 32, 32, 32);
        xe.addColorStop(0, 'rgba(0,0,0,.5)');
        xe.addColorStop(0.6, 'rgba(0,0,0,.26)');
        xe.addColorStop(1, 'rgba(0,0,0,0)');
        se.fillStyle = xe;
        se.fillRect(0, 0, 64, 64);
        let ze = new MeshBasicMaterial({
          map: new CanvasTexture(G),
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        });
        let Je = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), ze, 24);
        Je.count = 0;
        Je.frustumCulled = false;
        Je.renderOrder = 1;
        Je.matrixAutoUpdate = false;
        v.add(Je);
        return Je;
      })()
    : null;
  let ut = new Matrix4();
  let gt = new Vector3();
  let dt = new Quaternion();
  let bt = new Vector3();
  let vt = new Vector3(0, 1, 0);
  function Ut() {
    if (!Pe) {
      return;
    }
    let G = 0;
    let se = (xe, ze, Je, at, nt, st, _t) => {
      let Vt = V(xe, Je);
      let ft = _t ? Math.max(0, 1 - (ze - Vt) / 1.6) : 0;
      gt.set(xe, Vt + 0.025, Je);
      dt.setFromAxisAngle(vt, at);
      bt.set(nt * ft, 1, st * ft);
      Pe.setMatrixAt(G++, ut.compose(gt, dt, bt));
    };
    for (let xe of Object.values(O)) {
      let ze = xe.raiz.position;
      se(ze.x, ze.y, ze.z, 0, 0.8, 0.55, xe.raiz.visible);
    }
    for (let xe of [...W.autos, ...(W.autoEvento ? [W.autoEvento] : [])]) {
      let ze = xe.a;
      se(ze.position.x, 0, ze.position.z, ze.rotation.y, (ze.userData.largo ?? 4.5) + 0.5, 2.2, ze.visible);
    }
    se(
      U.grupo.position.x - Math.cos(U.grupo.rotation.y) * 0.3,
      0,
      U.grupo.position.z + Math.sin(U.grupo.rotation.y) * 0.3,
      U.grupo.rotation.y,
      7.2,
      3.1,
      true,
    );
    Pe.count = G;
    Pe.instanceMatrix.needsUpdate = true;
  }
  let qt = new Map();
  async function yt(G, se, xe, { vel = 1.6, tipo = 'caminar', y: at = ue, directo = false, alto = null } = {}) {
    let _t = {};
    qt.set(G, _t);
    let Vt = G.raiz.position;
    if (Math.hypot(se - Vt.x, xe - Vt.z) < 0.05) {
      return true;
    }
    let ft = directo
      ? [
          {
            x: se,
            z: xe,
          },
        ]
      : D.ruta(Vt.x, Vt.z, se, xe, 0.3);
    Ie(G, tipo, 9);
    let Aa = 0;
    return new Promise(Tt => {
      let ia = 0;
      let _a = 0;
      let $a = alCuadro(Pt => {
        if (qt.get(G) !== _t) {
          $a();
          Tt(false);
          return;
        }
        if (Pt <= 0) {
          return;
        }
        let la = G.raiz.position;
        let Hn = ft[ia];
        let Mr = Hn.x - la.x;
        let Qa = Hn.z - la.z;
        let Gi = Math.hypot(Mr, Qa) || 0.000001;
        let ir = Mr / Gi;
        let or = Qa / Gi;
        let Fc = false;
        for (let Ca of X.keys()) {
          if (Ca === G || !Ca.raiz.visible || Math.abs(Ca.raiz.position.y - la.y) > 0.8) {
            continue;
          }
          let Hi = Ca.raiz.position.x - la.x;
          let Tn = Ca.raiz.position.z - la.z;
          let oi = Hi * ir + Tn * or;
          let ri = Math.abs(-Hi * or + Tn * ir);
          if (oi > 0 && oi < 0.65 && ri < 0.42 && Math.hypot(Ca.raiz.position.x - se, Ca.raiz.position.z - xe) > 0.6) {
            Fc = true;
            break;
          }
        }
        if (Fc && _a < 1) {
          _a += Pt;
          return;
        }
        _a = Math.max(0, _a - Pt * 0.5);
        let wr = vel * Pt;
        if (Gi <= wr) {
          la.x = Hn.x;
          la.z = Hn.z;
          ia++;
          if (ia >= ft.length) {
            $a();
            qt.delete(G);
            la.y = at;
            Ie(G, 'idle');
            Tt(true);
            return;
          }
        } else {
          la.x += ir * wr;
          la.z += or * wr;
        }
        let ps = Math.atan2(ir, or) - G.raiz.rotation.y;
        ps = Math.atan2(Math.sin(ps), Math.cos(ps));
        G.raiz.rotation.set(0, G.raiz.rotation.y + ps * Math.min(1, Pt * 10), 0);
        let ap = ia >= ft.length - 1 && Gi < 0.6 ? at : alto ? alto(la.x, la.z) : V(la.x, la.z);
        la.y += (ap - la.y) * Math.min(1, Pt * 12);
        let Bc = X.get(G).fase;
        if (Math.floor(Bc / Math.PI) !== Aa) {
          Aa = Math.floor(Bc / Math.PI);
          if (G === pt) {
            sonidos.paso();
          }
        }
      });
    });
  }
  function ga(G, se, xe) {
    G.raiz.rotation.y = Math.atan2(se - G.raiz.position.x, xe - G.raiz.position.z);
  }
  function Na(G, se, xe, ze = null, Je = ue) {
    G.raiz.rotation.set(0, ze ?? G.raiz.rotation.y, 0);
    G.raiz.position.set(se, Je, xe);
  }
  let Ea = {
    peldano: -1,
  };
  function wa(G) {
    Ea.peldano = G;
    let se = lt(G);
    pt.raiz.position.set(se.x, se.y + 0.02, se.z + 0.1);
    pt.raiz.rotation.set(0, Math.PI, 0);
  }
  let _n = G => (G < 0 ? 0 + (G + 1) * (CAMION.rungY(0) - 0.05) : CAMION.rungY(0) - 0.05 + G * 0.3);
  function et(G) {
    Ea.peldano = G;
    pt.raiz.position.set(CAM_X + 3.34, _n(G), CAM_Z);
    pt.raiz.rotation.set(0, -Math.PI / 2, 0);
  }
  function Ta(G = 0, se = 0) {
    pt.raiz.position.set(CAM_X + 2.25 + G, CAMION.techoY + 0.06, CAM_Z + se);
    pt.raiz.rotation.set(0, Math.PI, 0);
  }
  let Yt = At(2864755, {
    emissive: 736546,
    roughness: 0.5,
  });
  let Da = new Mesh(new BufferGeometry(), Yt);
  v.add(Da);
  let mn = new Mesh(
    new BoxGeometry(0.07, 0.14, 0.07),
    At(2238513, {
      metalness: 0.5,
    }),
  );
  v.add(mn);
  let Gn = new Mesh(new BufferGeometry(), Yt);
  v.add(Gn);
  let Ln = At(1777444, {
    roughness: 0.55,
  });
  let xa = new Mesh(new BufferGeometry(), Ln);
  v.add(xa);
  let Oa = new Mesh(
    new BufferGeometry(),
    At(1402304, {
      roughness: 0.6,
    }),
  );
  Oa.visible = false;
  v.add(Oa);
  let Mi = new Mesh(
    new TorusGeometry(0.03, 0.009, 8, 16),
    At(11580859, {
      metalness: 0.8,
      roughness: 0.3,
    }),
  );
  Mi.visible = false;
  v.add(Mi);
  let Ia = new Mesh(
    new BufferGeometry(),
    At(2864755, {
      emissive: 736546,
    }),
  );
  v.add(Ia);
  let Ui = new Mesh(new BufferGeometry(), Ln);
  let Io = new Mesh(new BufferGeometry(), Ln);
  v.add(Ui, Io);
  let Xa = {
    vida: false,
    faja: null,
    fajaAbierta: 0,
    carrito: false,
    fajaTecho: null,
    lanyard: false,
    frenoBloqueado: null,
  };
  let oo = G => G.getWorldPosition(new Vector3());
  let L2 = (G, se) => {
    e.delete(G.geometry);
    G.geometry.dispose();
    G.geometry = t(se);
  };
  let nb = new WeakMap();
  let tl = (G, se, xe, ze, Je) => {
    let at = se.flatMap(st => [st.x, st.y, st.z]);
    let nt = nb.get(G);
    if (!nt || nt.length !== at.length || !at.every((st, _t) => Math.abs(st - nt[_t]) < 0.0001)) {
      nb.set(G, at);
      L2(G, new TubeGeometry(new CatmullRomCurve3(se), xe, ze, Je));
    }
  };
  function D2() {
    Da.visible = mn.visible = Gn.visible = Xa.vida;
    if (Xa.vida) {
      let G = Ot(0, 6.5, Qi + 0.02);
      let se = nt => lt(Math.max(0, (nt - ue) / Math.sin((le.angulo * Math.PI) / 180) / PASO_PELDANO - 1)).z + 0.06;
      let xe = oo(pt.refs.pecho);
      let ze = oo(pt.refs.frontal);
      let Je = Xa.frenoBloqueado ?? Math.min(6.2, Math.max(0.6, xe.y + 0.08));
      let at = [
        G,
        Ot(-0.03, 5.6, se(5.6)),
        Ot(-0.05, Je, se(Je)),
        Ot(-0.05, 1.2, se(1.2)),
        Ot(-0.05, ue + 0.05, me(le.angulo) + 0.15),
      ];
      tl(Da, at, 80, 0.012, 6);
      mn.position.set(-0.05, Je, se(Je));
      tl(
        Gn,
        [
          mn.position.clone(),
          mn.position
            .clone()
            .lerp(ze, 0.5)
            .add(Ot(0, -0.04, 0)),
          ze,
        ],
        16,
        0.009,
        5,
      );
    }
    Oa.visible = Xa.lanyard;
    if (Xa.lanyard) {
      let G = oo(pt.refs.dorsal);
      let se = Ot(0, Math.min(6.6, oo(pt.refs.cabeza).y + 0.55), Qi + 0.04);
      tl(
        Oa,
        [
          G,
          G.clone()
            .lerp(se, 0.5)
            .add(Ot(0.06, 0.05, -0.05)),
          se,
        ],
        16,
        0.012,
        6,
      );
      Mi.position.copy(se);
    }
    Mi.visible = Xa.lanyard;
    xa.visible = !!Xa.faja;
    if (Xa.faja) {
      let [G, se] = Xa.faja;
      let xe = oo(pt.refs[G]);
      let ze = oo(pt.refs[se] || pt.refs.dDer);
      let Je = (xe.y + ze.y) / 2 + 0.03;
      let at = 0.21;
      let nt = Math.sign(xe.x - ze.x) || 1;
      let st = [80, 125, 180, 235, 280].map(Vt => {
        let ft = ((Vt * Math.PI) / 180) * nt;
        return Ot(at * Math.sin(ft), Je, at * Math.cos(ft));
      });
      let _t = [xe, ...st, ze];
      if (Xa.fajaAbierta) {
        let Vt = Xa.fajaAbierta;
        let ft = _t.map((Aa, Tt) => xe.clone().add(Ot(Tt * -0.02, Tt * -0.09, Tt * 0.03)));
        _t = _t.map((Aa, Tt) => Aa.clone().lerp(ft[Tt], Vt));
      }
      tl(xa, _t, 60, 0.011, 6);
    }
    Ia.visible = Xa.carrito;
    if (Xa.carrito) {
      let G = oo(pt.refs.frontal);
      let se = Math.min(2.95, Math.max(0.78, G.y - U.grupo.position.y + 0.3));
      U.carrito.position.set(3.1, se, 0);
      let xe = Y(Ot(3.1, se - 0.14, 0));
      tl(
        Ia,
        [
          xe,
          xe
            .clone()
            .lerp(G, 0.5)
            .add(Ot(0.12, 0.16, 0)),
          G,
        ],
        18,
        0.01,
        6,
      );
    }
    Ui.visible = Io.visible = !!Xa.fajaTecho;
    if (Xa.fajaTecho) {
      let G = Xa.fajaTecho;
      for (let [se, xe] of [
        [Ui, 'dIzq'],
        [Io, 'dDer'],
      ]) {
        let ze = oo(pt.refs[xe]);
        tl(
          se,
          [
            ze,
            ze
              .clone()
              .lerp(G, 0.5)
              .add(Ot(0, -0.18, 0)),
            G,
          ],
          16,
          0.011,
          6,
        );
      }
    }
  }
  let _r = new Group();
  let k2 = new Mesh(
    new BoxGeometry(0.12, 0.16, 0.08),
    At(10133670, {
      metalness: 0.7,
      roughness: 0.3,
    }),
  );
  let Pm = new Mesh(
    new TorusGeometry(0.05, 0.012, 6, 14, Math.PI),
    At(10133670, {
      metalness: 0.7,
    }),
  );
  Pm.position.set(0, -0.05, 0.08);
  Pm.rotation.y = Math.PI / 2;
  _r.add(k2, Pm);
  _r.position.set(0, 5.6, Qi + 0.04);
  _r.visible = false;
  v.add(_r);
  let Sr = new Mesh(
    new BoxGeometry(0.025, 1, 0.025),
    new MeshBasicMaterial({
      color: 16766503,
    }),
  );
  Sr.visible = false;
  v.add(Sr);
  function F2(G) {
    _r.visible = true;
    _r.position.y = G;
    let se = _e - G;
    Sr.visible = true;
    Sr.scale.y = Math.max(0.01, se);
    Sr.position.set(0.35, G + se / 2, 0.24);
    Sr.material.color.setHex(se >= 0.4 && G >= 5 ? 2864755 : 15026253);
    return se;
  }
  let ss = new Group();
  v.add(ss);
  let ls = new Group();
  v.add(ls);
  let al = {
    y: 5.8,
    flecha: 0.5,
  };
  async function B2(G, se = 0.5) {
    al.y = G;
    al.flecha = se;
    o(ss);
    let xe = new CatmullRomCurve3(L(-Ne, 0, G, Qi + 0.1, se, 40));
    let ze = 160;
    let Je = 5;
    let at = xe.getLengths(400);
    let nt = at[400];
    let st = t(new TubeGeometry(xe, ze, 0.016, Je));
    let _t = new Mesh(
      st,
      t(
        new MeshStandardMaterial({
          color: 16766503,
          emissive: 5587968,
        }),
      ),
    );
    ss.add(_t);
    await transicion(
      1.8,
      Vt => {
        let ft = Vt * 400;
        let Aa = Math.min(399, Math.floor(ft));
        let Tt = (at[Aa] + (at[Aa + 1] - at[Aa]) * (ft - Aa)) / nt;
        st.setDrawRange(0, Math.max(1, Math.round(Tt * ze)) * Je * 6);
      },
      CURVAS.suave,
    );
    ss.add(
      N(
        L(0, 3.2, G, Qi + 0.1, 0.08, 8),
        0.016,
        t(
          At(16766503, {
            emissive: 5587968,
          }),
        ),
      ),
    );
    await transicion(0.8, Vt =>
      ss.children.forEach(ft => ft.material.color.lerpColors(new Color(16766503), new Color(1118481), Vt)),
    );
    ss.children.forEach(Vt => Vt.material.emissive.setHex(0));
  }
  let ib = G => (G <= 0 ? al.y - al.flecha * Math.sin(Math.PI * Math.min(1, Math.max(0, (G + Ne) / Ne))) : al.y - 0.01);
  let Vu = [];
  let zm = new Map();
  let N2 = At(1382170, {
    roughness: 0.5,
  });
  let O2 = (G, se) => {
    let xe = G + ':' + se;
    if (!zm.has(xe)) {
      zm.set(xe, new TorusGeometry(G / 2 + se * 0.018, 0.017, 6, 28));
    }
    return zm.get(xe);
  };
  function j2(G, se) {
    while (Vu.length) {
      ls.remove(Vu.pop());
    }
    for (let xe of [-1, 1]) {
      let ze = new Group();
      for (let Je = 0; Je < 4; Je++) {
        let at = new Mesh(O2(se, Je), N2);
        at.position.z = Je * 0.034 - 0.05;
        ze.add(at);
      }
      ze.rotation.y = Math.PI / 2;
      ze.position.set(xe * G, al.y - se / 2 - 0.06, Qi + 0.1);
      ls.add(ze);
      Vu.push(ze);
    }
  }
  let U2 = new BoxGeometry(0.2, 0.05, 0.05);
  let G2 = At(16769024, {
    emissive: 6706432,
  });
  function H2(G, se = null) {
    let xe = new Mesh(U2, G2);
    if (se) {
      xe.position.copy(se);
      xe.rotation.y = Math.PI / 2;
    } else {
      xe.position.set(G, ib(G), Qi + 0.12);
    }
    ls.add(xe);
    sonidos.clip();
    animar(
      xe.scale,
      {
        x: 1,
        y: 1,
        z: 1,
      },
      0.25,
      CURVAS.rebote,
    );
    xe.scale.setScalar(0.1);
    return xe;
  }
  function ob() {
    o(ls);
    Vu.length = 0;
  }
  function q2(G, se, xe = 0.03) {
    let ze = N(
      G,
      xe,
      t(
        new MeshBasicMaterial({
          color: se,
          transparent: true,
          opacity: 0.8,
        }),
      ),
    );
    ls.add(ze);
    return {
      quitar: () => {
        ls.remove(ze);
        i(ze);
      },
    };
  }
  let Im = Math.round(c.lluvia * 2600);
  let $u = new BufferGeometry();
  let cs = new Float32Array(Im * 6);
  for (let G = 0; G < Im; G++) {
    let se = (Math.random() - 0.5) * 44;
    let xe = Math.random() * 18;
    let ze = (Math.random() - 0.5) * 34;
    cs.set([se, xe, ze, se + 0.03, xe - 0.45, ze], G * 6);
  }
  $u.setAttribute('position', new BufferAttribute(cs, 3));
  let rb = new LineBasicMaterial({
    color: 12571622,
    transparent: true,
    opacity: 0,
  });
  let Pc = new LineSegments($u, rb);
  Pc.frustumCulled = false;
  v.add(Pc);
  let wi = {
    lluvia: 0,
    luzBase: 1,
    viento: 12,
    nubes: 0.3,
  };
  alCuadro(G => {
    if (wi.lluvia <= 0) {
      Pc.visible = false;
      return;
    }
    Pc.visible = true;
    rb.opacity = Math.min(0.75, wi.lluvia * 0.9);
    Pc.position.set(h.target.x, 0, h.target.z);
    let se = (14 + wi.lluvia * 10) * G;
    let xe = Math.floor(Im * Math.min(1, 0.25 + wi.lluvia));
    $u.setDrawRange(0, xe * 2);
    for (let ze = 0; ze < xe; ze++) {
      let Je = ze * 6;
      cs[Je + 1] -= se;
      cs[Je + 4] -= se;
      if (cs[Je + 4] < 0) {
        cs[Je + 1] += 18;
        cs[Je + 4] += 18;
      }
    }
    $u.attributes.position.needsUpdate = true;
  });
  let ro = document.createElement('div');
  ro.className = 'destello';
  a.appendChild(ro);
  async function V2() {
    ro.style.opacity = 0.85;
    k.intensity = 6;
    await esperar(0.06);
    ro.style.opacity = 0;
    k.intensity = S * wi.luzBase;
    await esperar(0.08);
    ro.style.opacity = 0.5;
    k.intensity = 4;
    await esperar(0.05);
    ro.style.opacity = 0;
    k.intensity = S * wi.luzBase;
    setTimeout(() => sonidos.trueno(), 350 + Math.random() * 500);
  }
  let Wu = new Set();
  document.fonts?.ready.then(() => {
    for (let G of Wu) {
      G.medida = null;
    }
  });
  function Lm(G, se, xe = '', ze = null) {
    let Je = document.createElement('div');
    Je.className = 'etq3d ' + xe + (ze ? ' lado-' + ze : '');
    Je.innerHTML = G;
    _.appendChild(Je);
    let at = {
      el: Je,
      pos: se,
      lado: ze,
    };
    Wu.add(at);
    return {
      el: Je,
      quitar: () => {
        Je.remove();
        Wu.delete(at);
      },
    };
  }
  let Xu = new Vector3();
  function sb(G) {
    Xu.copy(typeof G == 'function' ? G() : G).project(g);
    return {
      x: ((Xu.x + 1) / 2) * a.clientWidth,
      y: ((1 - Xu.y) / 2) * a.clientHeight,
      delante: Xu.z < 1,
    };
  }
  let zc = new Group();
  v.add(zc);
  function $2(G, se = 16766503, xe = 0.22) {
    let ze = new Group();
    ze.position.copy(G);
    let Je = new Mesh(
      t(new TorusGeometry(xe, 0.03, 8, 32)),
      t(
        new MeshBasicMaterial({
          color: se,
          transparent: true,
          opacity: 0.95,
          depthTest: false,
        }),
      ),
    );
    let at = new Mesh(
      t(new SphereGeometry(xe * 0.35, 12, 10)),
      t(
        new MeshBasicMaterial({
          color: se,
          transparent: true,
          opacity: 0.9,
          depthTest: false,
        }),
      ),
    );
    let nt = new Mesh(
      t(new SphereGeometry(xe * 1.6, 10, 8)),
      t(
        new MeshBasicMaterial({
          visible: false,
        }),
      ),
    );
    Je.renderOrder = at.renderOrder = 10;
    ze.add(Je, at, nt);
    zc.add(ze);
    ze.userData = {
      anillo: Je,
      golpe: nt,
    };
    return ze;
  }
  alCuadro((G, se) => {
    for (let xe of zc.children) {
      xe.quaternion.copy(g.quaternion);
      let ze = 1 + Math.sin(se * 5) * 0.15;
      xe.userData.anillo.scale.setScalar(xe.userData.hover ? 1.35 : ze);
    }
  });
  let Yu = new Raycaster();
  let Dm = new Vector2();
  let ii = null;
  let Zu = 0;
  let nl = null;
  d.domElement.addEventListener('pointerdown', G => {
    nl = {
      x: G.clientX,
      y: G.clientY,
    };
    Zu = 0;
  });
  d.domElement.addEventListener('pointermove', G => {
    if (nl) {
      Zu = Math.max(Zu, Math.hypot(G.clientX - nl.x, G.clientY - nl.y));
    }
    if (ii?.alMover) {
      let xe = lb(G);
      ii.alMover(xe);
      return;
    }
    if (!ii?.objetos) {
      return;
    }
    let se = db(G);
    for (let xe of ii.objetos) {
      let ze = xe.id === se;
      if (xe.marca && xe.marca.userData.hover !== ze) {
        xe.marca.userData.hover = ze;
        if (ze) {
          sonidos.hover();
        }
      }
    }
    d.domElement.style.cursor = se ? 'pointer' : '';
  });
  d.domElement.addEventListener('pointerup', G => {
    let se = nl && Zu < 6;
    nl = null;
    if (!!se && !!ii) {
      if (ii.objetos) {
        let xe = db(G);
        if (xe) {
          sonidos.clic();
          ii.resolver(xe);
        }
      } else if (ii.suelo) {
        let xe = lb(G);
        if (xe) {
          ii.suelo(xe);
        }
      }
    }
  });
  function lb(G) {
    cb(G);
    Yu.setFromCamera(Dm, g);
    return (
      Yu.intersectObjects(
        W.grupo.children.flatMap(se => (se.isGroup ? se.children : [se])).filter(se => se.userData.suelo),
        false,
      )[0]?.point ?? null
    );
  }
  function cb(G) {
    let se = d.domElement.getBoundingClientRect();
    Dm.set(((G.clientX - se.left) / se.width) * 2 - 1, (-(G.clientY - se.top) / se.height) * 2 + 1);
  }
  function db(G) {
    cb(G);
    Yu.setFromCamera(Dm, g);
    let se = Yu.intersectObjects(
      ii.objetos.map(xe => xe.malla),
      true,
    )[0];
    if (se) {
      return ii.objetos.find(xe => xe.malla === se.object || xe.malla.getObjectById(se.object.id))?.id ?? null;
    } else {
      return null;
    }
  }
  function W2(G, { auto = null, limite = 0 } = {}) {
    return new Promise(ze => {
      let Je = (window.__ultimo3D?.n ?? 0) + 1;
      let at = G.map(_t => {
        let Vt = $2(_t.pos, _t.color ?? 16766503, (_t.radio ?? 0.22) * (ES_TACTIL ? 1.6 : 1));
        let ft = _t.texto
          ? Lm(_t.texto, _t.lado ? _t.pos.clone() : _t.pos.clone().add(Ot(0, 0.38, 0)), 'clic', _t.lado)
          : null;
        if (ft) {
          ft.el.addEventListener('click', () => st(_t.id));
        }
        return {
          id: _t.id,
          malla: Vt.userData.golpe,
          marca: Vt,
          et: ft,
        };
      });
      zc.updateMatrixWorld(true);
      let nt = 0;
      let st = _t => {
        clearTimeout(nt);
        ii = null;
        d.domElement.style.cursor = '';
        at.forEach(Vt => {
          zc.remove(Vt.marca);
          i(Vt.marca);
          Vt.et?.quitar();
        });
        if (Lh) {
          window.__ultimo3D = {
            n: Je,
            id: _t,
          };
          window.__objetivos3D = null;
        }
        ze(_t);
      };
      ii = {
        objetos: at,
        resolver: st,
      };
      if (Lh) {
        window.__objetivos3D = {
          n: Je,
          items: at.map(_t => ({
            id: _t.id,
            pos: [_t.marca.position.x, _t.marca.position.y, _t.marca.position.z],
          })),
        };
      }
      if (auto) {
        setTimeout(() => st(auto), 900 / reloj.velocidad);
      }
      if (limite) {
        nt = setTimeout(() => st(null), limite * 1000);
      }
    });
  }
  function X2(G, { alMover = null } = {}) {
    ii = {
      suelo: G,
      alMover,
    };
    if (Lh) {
      window.__clicSuelo = true;
    }
    return () => {
      ii = null;
      if (Lh) {
        window.__clicSuelo = false;
      }
    };
  }
  let Ic = new Group();
  v.add(Ic);
  async function Y2(G) {
    o(Ic);
    let se = G.map(ze => {
      let Je = new Mesh(
        t(new RingGeometry(0.3, 0.4, 32)),
        t(
          new MeshBasicMaterial({
            color: 15026253,
            transparent: true,
            side: DoubleSide,
            depthTest: false,
          }),
        ),
      );
      Je.position.copy(ze.pos);
      Je.renderOrder = 11;
      Ic.add(Je);
      return Lm('⚠ ' + ze.texto, ze.pos.clone().add(Ot(0, 0.55, 0)), 'peligro');
    });
    let xe = alCuadro((ze, Je) =>
      Ic.children.forEach(at => {
        at.quaternion.copy(g.quaternion);
        let nt = 1 + ((Je * 2) % 1) * 1.5;
        at.scale.setScalar(nt);
        at.material.opacity = 1 - ((Je * 2) % 1);
      }),
    );
    await esperar(3.4);
    xe();
    o(Ic);
    se.forEach(ze => ze.quitar());
  }
  async function Z2(G, se, xe = 1.4) {
    let ze = g.position.clone();
    let Je = h.target.clone();
    let at = Ot(...G);
    let nt = Ot(...se);
    h.enabled = false;
    await transicion(
      xe,
      st => {
        g.position.lerpVectors(ze, at, st);
        h.target.lerpVectors(Je, nt, st);
      },
      CURVAS.suave,
    );
    h.enabled = true;
  }
  let J2 = new ConeGeometry(0.24, 0.88, 20);
  let Q2 = new CylinderGeometry(0.135, 0.165, 0.12, 20);
  let K2 = new CylinderGeometry(0.19, 0.21, 0.1, 20);
  let eS = new BoxGeometry(0.56, 0.06, 0.56);
  let tS = At(16734730, {
    roughness: 0.6,
  });
  let ub = At(16119285, {
    emissive: 5592405,
  });
  function aS(G, se) {
    D.fijar('conoG' + Lc.length, {
      tipo: 'circulo',
      x: G,
      z: se,
      r: 0.3,
    });
    let xe = new Group();
    let ze = new Mesh(J2, tS);
    ze.position.y = 0.5;
    ze.castShadow = !VISUAL.nuevo;
    let Je = new Mesh(Q2, ub);
    Je.position.y = 0.6;
    let at = new Mesh(K2, ub);
    at.position.y = 0.32;
    let nt = new Mesh(eS, Fe);
    nt.position.y = 0.03;
    xe.add(ze, Je, at, nt);
    xe.position.set(G, V(G, se), se);
    xe.scale.setScalar(0.01);
    xe.userData.grande = true;
    if (VISUAL.nuevo) {
      fusionarEstaticos(xe, {});
    }
    ni.add(xe);
    Lc.push(xe);
    s(xe);
    animar(
      xe.scale,
      {
        x: 1,
        y: 1,
        z: 1,
      },
      0.35,
      CURVAS.rebote,
    );
    sonidos.cono();
    return xe;
  }
  let Lc = [];
  let nS = W.PL;
  let ar = new Group();
  v.add(ar);
  function Ti(G, se, xe, ze, Je) {
    let at = new Mesh(G, se);
    at.position.set(xe, ze, Je);
    at.castShadow = true;
    return at;
  }
  let ds = {};
  {
    let G = new Group();
    G.add(
      Ti(new CylinderGeometry(0.55, 0.55, 0.06, 22), At(11565626), 0, 0.55, -0.28),
      Ti(new CylinderGeometry(0.55, 0.55, 0.06, 22), At(11565626), 0, 0.55, 0.28),
      Ti(
        new CylinderGeometry(0.4, 0.4, 0.5, 22),
        At(1118481, {
          roughness: 0.5,
        }),
        0,
        0.55,
        0,
      ),
    );
    G.children.forEach(nt => {
      nt.rotation.x = Math.PI / 2;
    });
    G.position.set(176.2, 0.02, -21.2);
    ds.bobina = G;
    let se = new Group();
    for (let nt = 0; nt < 4; nt++) {
      se.add(Ti(new ConeGeometry(0.24, 0.88, 16), At(16734730), 0, 0.46 + nt * 0.09, 0));
    }
    se.add(
      Ti(
        new CylinderGeometry(0.17, 0.2, 0.14, 16),
        At(16119285, {
          emissive: 5592405,
        }),
        0,
        0.9,
        0,
      ),
    );
    se.position.set(183.9, 0.02, -21.4);
    ds.conos = se;
    let xe = new Group();
    xe.add(
      Ti(
        new BoxGeometry(0.7, 0.32, 0.45),
        At(12986408, {
          roughness: 0.5,
        }),
        0,
        0.16,
        0,
      ),
      Ti(new BoxGeometry(0.72, 0.05, 0.47), At(9313051), 0, 0.34, 0),
    );
    for (let [nt, st] of [
      [-0.2, 3046706],
      [0, 1402304],
      [0.2, 14162784],
    ]) {
      xe.add(Ti(new TorusGeometry(0.07, 0.015, 6, 14), At(st), nt, 0.42, 0));
    }
    xe.position.set(179.5, 0.99, -23.2);
    ds.herrajes = xe;
    let ze = new Group();
    let Je = At(13094097, {
      metalness: 0.8,
      roughness: 0.3,
    });
    for (let nt of [-0.22, 0.22]) {
      ze.add(Ti(new BoxGeometry(5.2, 0.07, 0.05), Je, 0, 0, nt));
    }
    for (let nt = 0; nt < 14; nt++) {
      ze.add(Ti(new CylinderGeometry(0.02, 0.02, 0.44, 6), Je, -2.4 + nt * 0.37, 0, 0));
    }
    ze.children.forEach((nt, st) => {
      if (st >= 2) {
        nt.rotation.x = Math.PI / 2;
      }
    });
    ze.position.set(181, 2.78, -24.08);
    ze.rotation.x = Math.PI / 2;
    ds.aluminio = ze;
    let at = At(6121586, {
      metalness: 0.5,
      roughness: 0.5,
    });
    ar.add(Ti(new BoxGeometry(7.2, 0.09, 0.09), at, 181, 2.5, -24.2));
    for (let nt of [-1.9, 1.9]) {
      ar.add(Ti(new BoxGeometry(0.05, 0.16, 0.2), at, 181 + nt, 2.58, -24.1));
    }
    for (let nt of Object.values(ds)) {
      ar.add(nt);
    }
  }
  ar.add(
    Ti(
      new BoxGeometry(7.2, 0.08, 0.5),
      At(6121586, {
        metalness: 0.4,
      }),
      172.2,
      0.55,
      -24.3,
    ),
  );
  r(ar);
  ar.matrixWorldAutoUpdate = true;
  for (let G of Object.values(ds)) {
    G.traverse(se => {
      se.matrixWorldAutoUpdate = true;
    });
    G.matrixAutoUpdate = true;
    G.userData.inicio = {
      p: G.position.clone(),
      r: G.rotation.y,
    };
  }
  let us = new Group();
  {
    let G = document.createElement('canvas');
    G.width = 512;
    G.height = 192;
    let se = new CanvasTexture(G);
    se.colorSpace = SRGBColorSpace;
    lienzoNitido(G, se, ze => {
      ze.strokeStyle = '#FFD627';
      ze.lineWidth = 14;
      ze.setLineDash([36, 22]);
      ze.strokeRect(10, 10, 492, 172);
      ze.fillStyle = 'rgba(255,214,39,.18)';
      ze.fillRect(10, 10, 492, 172);
      ze.fillStyle = '#FFD627';
      ze.font = '900 72px Montserrat, sans-serif';
      ze.textAlign = 'center';
      ze.fillText('P', 256, 122);
    });
    let xe = new Mesh(
      new PlaneGeometry(6.8, 2.5),
      new MeshBasicMaterial({
        map: se,
        transparent: true,
        depthWrite: false,
      }),
    );
    xe.rotation.x = -Math.PI / 2;
    xe.position.y = 0.015;
    us.add(xe);
  }
  us.position.set(CAM_X, 0, CAM_Z);
  us.visible = false;
  v.add(us);
  r(us);
  let Dc = {
    activa: false,
    vx: 0,
    intermitentes: true,
  };
  function Ju(G, se, xe) {
    U.grupo.position.set(G, 0, se);
    U.grupo.rotation.set(0, xe, 0);
    b();
  }
  function pb() {
    if (j.parent === U.grupo) {
      return;
    }
    let G = U.grupo.position.clone();
    let se = U.grupo.rotation.y;
    Ju(CAM_X, CAM_Z, 0);
    Se();
    U.grupo.attach(j);
    Ju(G.x, G.z, se);
  }
  function fb() {
    if (Oe.parent !== U.grupo) {
      Ue();
    }
  }
  function iS(G) {
    if (G) {
      pb();
      fb();
    } else if (j.parent !== v) {
      v.attach(j);
    }
    U.carrete.visible = !G;
  }
  function oS() {
    let G = U.grupo.position;
    let se = U.grupo.rotation.y;
    let xe = -Math.cos(se);
    let ze = Math.sin(se);
    return [-2.3, 0, 2.3].map(Je => ({
      x: G.x - xe * Je,
      z: G.z - ze * Je,
    }));
  }
  let rS = new CylinderGeometry(0.018, 0.018, 1.3, 6);
  let sS = At(4473924);
  function lS() {
    let G = new Group();
    let se = document.createElement('canvas');
    se.width = 256;
    se.height = 128;
    let xe = se.getContext('2d');
    let ze = (Tt, ia, _a) => {
      xe.fillStyle = ia;
      xe.beginPath();
      for (let $a = 0; $a < 8; $a++) {
        let Pt = Math.PI / 8 + ($a * Math.PI) / 4;
        xe.lineTo(Tt + Math.cos(Pt) * 60, 64 + Math.sin(Pt) * 60);
      }
      xe.closePath();
      xe.fill();
      xe.strokeStyle = '#fff';
      xe.lineWidth = 6;
      xe.stroke();
      xe.fillStyle = '#fff';
      xe.font = '900 30px Montserrat, sans-serif';
      xe.textAlign = 'center';
      xe.fillText(_a, Tt, 75);
    };
    ze(64, '#D32F2F', 'ALTO');
    ze(192, '#1E9B55', 'SIGA');
    let Je = t(new CanvasTexture(se));
    Je.colorSpace = SRGBColorSpace;
    let at = new Mesh(
      new CircleGeometry(0.24, 8),
      t(
        new MeshStandardMaterial({
          map: Je,
          roughness: 0.5,
        }),
      ),
    );
    let nt = at.clone();
    nt.material = t(at.material.clone());
    nt.rotation.y = Math.PI;
    let st = at.geometry.attributes.uv;
    let _t = t(at.geometry.clone());
    let Vt = t(at.geometry.clone());
    for (let [Tt, ia] of [
      [_t, 0],
      [Vt, 0.5],
    ]) {
      let _a = Tt.attributes.uv;
      for (let $a = 0; $a < _a.count; $a++) {
        _a.setX($a, ia + _a.getX($a) * 0.5);
      }
    }
    at.geometry = _t;
    nt.geometry = Vt;
    at.position.z = 0.006;
    nt.position.z = -0.006;
    at.rotation.z = nt.rotation.z = Math.PI / 8;
    let ft = new Mesh(rS, sS);
    ft.position.y = VISUAL.nuevo ? 0 : -0.65;
    let Aa = new Group();
    Aa.add(at, nt);
    G.add(Aa, ft);
    G.userData.disco = Aa;
    G.traverse(Tt => {
      if (Tt.isMesh) {
        Tt.castShadow = true;
      }
    });
    return G;
  }
  let Qu = new Map();
  function hb(G, se) {
    let xe = Qu.get(G);
    if (!se) {
      if (xe) {
        xe.parent.remove(xe);
        i(xe);
        Qu.delete(G);
      }
      return;
    }
    if (!xe) {
      xe = lS();
      G.refs.manoD.add(xe);
      xe.position.set(0, VISUAL.nuevo ? -0.62 : 0.62, 0);
      Qu.set(G, xe);
    }
    xe.userData.disco.rotation.y = se === 'alto' ? Math.PI / 2 : -Math.PI / 2;
  }
  function cS(G, se, xe) {
    if (se == null) {
      kc.delete(G);
    } else {
      kc.set(G, {
        x: se,
        z: xe,
        r: 0.5,
        tipo: 'alto',
      });
    }
  }
  let Ku = new Group();
  v.add(Ku);
  let ep = null;
  let dS = G => (ep ? ep.y - ep.f * Math.sin(Math.PI * Math.max(0, Math.min(1, (G - 0.25) / 12.4))) : 5.5);
  function uS(G, se) {
    o(Ku);
    ep = {
      y: G,
      f: se,
    };
    let xe = Array.from(
      {
        length: 31,
      },
      (ze, Je) => {
        let at = Je / 30;
        return Ot(0.02, G - se * Math.sin(Math.PI * at), 0.25 + at * 12.4);
      },
    );
    Ku.add(
      new Mesh(
        t(new TubeGeometry(new CatmullRomCurve3(xe), 60, 0.016, 6)),
        t(
          At(1118481, {
            roughness: 0.5,
          }),
        ),
      ),
    );
    return xe;
  }
  let km = Object.fromEntries(W.HUECOS.map(G => [G.id, Ot(G.x, 0, G.z)]));
  let tp = {};
  for (let [G, se] of Object.entries(km)) {
    let xe = new Group();
    xe.position.set(se.x, ue, se.z);
    let ze = At(5722957, {
      roughness: 0.95,
      side: BackSide,
    });
    let Je = new Mesh(new BoxGeometry(1.14, 1.9, 0.84), ze);
    Je.position.y = -0.954;
    Je.receiveShadow = false;
    Je.castShadow = false;
    let at = new Mesh(
      new PlaneGeometry(1.12, 0.82),
      At(3026210, {
        roughness: 0.2,
        metalness: 0.3,
      }),
    );
    at.rotation.x = -Math.PI / 2;
    at.position.y = -1.86;
    let nt = new Group();
    let st = At(3816770, {
      metalness: 0.6,
      roughness: 0.4,
    });
    for (let [Pt, la, Hn, Mr] of [
      [1.34, 0.07, 0, -0.485],
      [1.34, 0.07, 0, 0.485],
      [0.07, 0.9, -0.635, 0],
      [0.07, 0.9, 0.635, 0],
    ]) {
      let Qa = new Mesh(new BoxGeometry(Pt, 0.03, la), st);
      Qa.position.set(Hn, 0.015, Mr);
      nt.add(Qa);
    }
    for (let [Pt, la] of [
      [-0.32, 16088095],
      [0, 2830134],
      [0.32, 2830134],
    ]) {
      let Hn = new Mesh(new CircleGeometry(0.07, 16), At(la));
      Hn.position.set(Pt, -1.25, -0.448);
      nt.add(Hn);
    }
    let _t = at;
    let Vt = Je;
    let ft = new Group();
    let Aa = new Mesh(
      new BoxGeometry(1.2, 0.04, 0.9),
      At(5264732, {
        roughness: 0.45,
        metalness: 0.7,
      }),
    );
    Aa.position.y = 0.05;
    Aa.castShadow = !VISUAL.nuevo;
    for (let Pt = -2; Pt <= 2; Pt++) {
      let la = new Mesh(
        new BoxGeometry(1.1, 0.012, 0.04),
        At(4211786, {
          metalness: 0.7,
        }),
      );
      la.position.set(0, 0.075, Pt * 0.17);
      ft.add(la);
    }
    let Tt = new Mesh(
      new BoxGeometry(0.36, 0.014, 0.16),
      At(16766503, {
        roughness: 0.5,
      }),
    );
    Tt.position.set(0, 0.078, 0);
    ft.add(Tt);
    ft.add(Aa);
    let ia = new Group();
    let _a = At(12107462, {
      metalness: 0.8,
      roughness: 0.3,
    });
    for (let Pt of [-0.15, 0.15]) {
      let la = new Mesh(new BoxGeometry(0.04, 2.3, 0.04), _a);
      la.position.set(Pt, -0.75, -0.3);
      ia.add(la);
    }
    for (let Pt = 0; Pt < 7; Pt++) {
      let la = new Mesh(new CylinderGeometry(0.015, 0.015, 0.3, 6), _a);
      la.rotation.z = Math.PI / 2;
      la.position.set(0, -1.75 + Pt * 0.3, -0.3);
      ia.add(la);
    }
    ia.visible = false;
    let $a = At(5722957, {
      roughness: 0.95,
    });
    for (let [Pt, la, Hn, Mr] of [
      [1.3, 0.1, 0, -0.455],
      [1.3, 0.1, 0, 0.455],
      [0.1, 1, -0.6, 0],
      [0.1, 1, 0.6, 0],
    ]) {
      let Qa = new Mesh(new BoxGeometry(Pt, 0.02, la), $a);
      Qa.position.set(Hn, -0.17, Mr);
      nt.add(Qa);
    }
    xe.add(nt, Vt, _t, ft, ia);
    v.add(xe);
    xe.updateMatrixWorld(true);
    for (let Pt of [nt, Vt, _t, ia]) {
      r(Pt);
    }
    s(ft);
    if (VISUAL.nuevo) {
      fusionarEstaticos(ft, {});
      fusionarEstaticos(xe, {
        excluir: new Set([ft, ia]),
      });
    }
    xe.matrixAutoUpdate = xe.matrixWorldAutoUpdate = false;
    D.fijar('registro' + G, null);
    tp[G] = {
      g: xe,
      tapa: ft,
      escaleraM: ia,
      centro: se.clone().setY(ue),
    };
  }
  async function pS(G, se, xe = 0.9) {
    let ze = tp[G].tapa;
    let Je = ze.position.x;
    let at = se ? 1.45 : 0;
    sonidos.metal();
    await transicion(xe, nt => {
      ze.position.x = Je + (at - Je) * CURVAS.suave(nt);
      ze.rotation.z = se ? Math.sin(Math.PI * nt) * -0.06 : 0;
    });
  }
  let nr = new Group();
  v.add(nr);
  function fS(G) {
    let se = G <= 0 ? 0 : G >= 1 ? 2 : 1;
    let xe = nr.children.length;
    if (se < xe) {
      o(nr);
    }
    if (se >= 1 && nr.children.length === 0) {
      let ze = Y(Ot(5.3, 0.75, 0.1));
      let Je = km.A;
      let at = [
        ze,
        Ot(ze.x - 0.6, 0.25, ze.z - 1.2),
        Ot(Je.x + 2.2, ue + 0.03, Je.z + 0.2),
        Ot(Je.x + 0.3, ue + 0.03, Je.z),
        Ot(Je.x, ue - 0.6, Je.z),
      ];
      nr.add(
        new Mesh(
          t(new TubeGeometry(new CatmullRomCurve3(at), 40, 0.018, 6)),
          t(
            At(1118481, {
              roughness: 0.5,
            }),
          ),
        ),
      );
    }
    if (se === 2 && nr.children.length === 1) {
      let ze = km.B;
      let Je = nr.children[0].material;
      nr.add(
        new Mesh(
          t(
            new TubeGeometry(
              new CatmullRomCurve3([
                Ot(ze.x, ue - 0.6, ze.z),
                Ot(ze.x - 0.2, ue + 0.2, ze.z),
                Ot(ze.x - 0.9, ue + 0.05, ze.z + 0.4),
              ]),
              20,
              0.018,
              6,
            ),
          ),
          Je,
        ),
      );
    }
  }
  let kc = new Map();
  W.fijarObstaculos(() => {
    let G = [];
    for (let at of X.keys()) {
      if (!at.raiz.visible) {
        continue;
      }
      let nt = at.raiz.position;
      if (nt.z > 2.55 && nt.z < 11.45 && nt.y < 1.2) {
        G.push({
          x: nt.x,
          z: nt.z,
          r: 0.35,
          tipo: 'persona',
          ref: at,
        });
      }
    }
    for (let at of [...Si, ...Lc]) {
      let nt = at.position;
      if (nt.z > 2.4 && nt.z < 11.6) {
        G.push({
          x: nt.x,
          z: nt.z,
          r: 0.26,
          tipo: 'cono',
        });
      }
    }
    let se = U.grupo.position;
    let xe = U.grupo.rotation.y;
    let ze = Math.abs(Math.cos(xe));
    let Je = Math.abs(Math.sin(xe));
    if (se.z > -1.5 && se.z < 14) {
      G.push({
        x: se.x,
        z: se.z,
        r: 1.1,
        largo: ze * 6.4 + Je * 2.3,
        ancho: Je * 6.4 + ze * 2.3 + (Je > 0.1 ? 0.7 : 0),
        tipo: 'camion',
        v: Dc.vx,
      });
    }
    for (let at of kc.values()) {
      G.push(at);
    }
    return G;
  });
  function hS(G) {
    l();
    x(G.cielo[0], G.cielo[1]);
    v.fog.color.setHex(G.cielo[1]);
    v.environmentIntensity = A * G.luz;
    if (VISUAL.nuevo) {
      Z(G);
    }
    wi.luzBase = G.luz;
    wi.lluvia = G.lluvia;
    wi.viento = G.viento;
    wi.nubes = G.nubes;
    k.intensity = S * G.luz;
    P.intensity = G.luz * 2.5 * G.luz;
    J(G.sol);
    W.paisaje.tintar(G.luz, G.cielo[1]);
    W.pintarCasas(G.casas);
    W.nombreCalle(G.lugar.split(',')[0]);
    He(G.secundarioY, G.vano);
    W.mostrarRuta(false);
    ar.visible = false;
    for (let ze of Object.values(tp)) {
      ze.tapa.position.x = 0;
      ze.tapa.rotation.z = 0;
      ze.escaleraM.visible = false;
    }
    o(nr);
    C.visible = !!G.cruce;
    o(Ku);
    kc.clear();
    for (let ze of [...Qu.keys()]) {
      hb(ze, null);
    }
    if (G.cruce) {
      D.fijar('posteCruce', {
        tipo: 'circulo',
        x: 0,
        z: 12.9,
        r: 0.26,
      });
    } else {
      D.fijar('posteCruce', null);
    }
    Rt();
    o(En);
    o(ss);
    ob();
    _r.visible = Sr.visible = Ze.visible = false;
    Object.assign(Xa, {
      vida: false,
      faja: null,
      fajaAbierta: 0,
      carrito: false,
      fajaTecho: null,
      lanyard: false,
      frenoBloqueado: null,
    });
    U.carrito.position.set(3.1, 0.75, 0);
    if (j.parent !== v) {
      v.attach(j);
    }
    Ju(CAM_X, CAM_Z, 0);
    U.carrete.visible = true;
    Dc.intermitentes = true;
    Dc.vx = 0;
    us.visible = false;
    ma.raiz.visible = false;
    W.porton.position.x = (W.PL.puertaX[0] + W.PL.puertaX[1]) / 2;
    Se();
    ea(null, null);
    Ue();
    Ye(null);
    for (let ze of ['casco', 'lentes', 'guantes', 'arnes', 'reloj']) {
      pt.equipar(ze, false);
    }
    pt.equipar('reloj', true);
    let se = 0;
    let xe = CAM_X + 4.6;
    Na(pt, xe, CAM_Z + 0.5, Math.PI / 2, se);
    Na(ha, xe - 0.3, CAM_Z - 1, -Math.PI / 2, se);
    Na(na, xe - 1.1, CAM_Z + 0.7, -Math.PI * 0.75, se);
    Ie(pt, 'idle');
    Ie(ha, 'idle');
    Ie(na, 'idle');
    Va.raiz.visible = false;
    Ea.peldano = -1;
    g.position.set(15, 6.5, 14);
    h.target.set(5, 2.2, 3);
  }
  async function mS({ detenida, piso = ue, escenario = 'escalera', anclaje = null }) {
    let at = pt.raiz.position.clone();
    let nt = pt.raiz.rotation.y;
    sonidos.chasquido();
    Xa.fajaAbierta = 0;
    await transicion(0.35, Ca => {
      Xa.fajaAbierta = Ca;
    });
    Ie(pt, 'caida', 14);
    let st = null;
    let _t = 0;
    let Vt = Ca => Ca.clone().add(Ot(0, 0.42, escenario === 'escalera' ? 0.1 : 0));
    let ft = Ot(at.x, at.y + 0.95, at.z);
    if (detenida) {
      if (escenario === 'escalera' && Xa.vida) {
        Xa.frenoBloqueado = Math.min(6.2, Math.max(0.6, oo(pt.refs.pecho).y + 0.08));
        st = Ot(-0.05, Xa.frenoBloqueado + 0.05, oo(pt.refs.frontal).z - 0.08);
      } else {
        st = (anclaje ?? oo(pt.refs.frontal).add(Ot(0, 0.3, 0))).clone();
      }
      _t = Vt(ft).distanceTo(st) + 0.28;
    }
    let Aa = (le.angulo * Math.PI) / 180;
    let Tt = lt(-1);
    let ia = Ot(0, Math.sin(Aa), -Math.cos(Aa));
    let _a = Ot(0, Math.cos(Aa), Math.sin(Aa));
    let $a = oc;
    let Pt = (() => {
      let Ca = U.grupo.position;
      return {
        x0: Ca.x - 0.95 + 0 - 2.2,
        x1: Ca.x + 2.95,
        z0: Ca.z - 1.15,
        z1: Ca.z + 1.15,
        y1: CAMION.techoY,
      };
    })();
    let la = escenario === 'escalera' ? Ot(-1.2, -0.2, 0.55) : Ot(0.15, 0.4, -1.7);
    let Hn = 1 / 120;
    let Mr = 9.81;
    let Qa = ft.clone().sub(la.clone().multiplyScalar(Hn));
    let Gi = [];
    let ir = -1;
    let or = -1;
    for (let Ca = 0; Ca < 384; Ca++) {
      let Hi = ft.clone().sub(Qa);
      Qa.copy(ft);
      ft.add(Hi.multiplyScalar(0.998)).add(Ot(0, -Mr * Hn * Hn, 0));
      if (st) {
        let Tn = Vt(ft);
        let oi = Tn.distanceTo(st);
        if (oi > _t) {
          if (ir < 0) {
            ir = Ca;
          }
          let ri = oi - _t;
          let qi = st.clone().sub(Tn).normalize();
          ft.addScaledVector(qi, ri * 0.32);
          Qa.lerp(ft, 0.06);
        }
      }
      if (escenario === 'escalera') {
        let Tn = ft.clone().sub(Tt);
        let oi = Tn.dot(_a);
        let ri = Tn.dot(ia);
        if (Math.abs(ft.x) < 0.58 && ri > -0.3 && ri < $a + 0.3 && oi < 0.24) {
          ft.addScaledVector(_a, 0.24 - oi);
          let qi = ft.clone().sub(Qa).dot(_a);
          if (qi > 0) {
            Qa.addScaledVector(_a, qi * 1.2);
          }
        }
      } else if (ft.x > Pt.x0 && ft.x < Pt.x1 && ft.z > Pt.z0 - 0.25 && ft.z < Pt.z1 + 0.25 && ft.y < Pt.y1 + 0.3) {
        let Tn = [
          [ft.y - (Pt.y1 + 0.3), 'y'],
          [ft.z - (Pt.z0 - 0.25), 'z0'],
          [Pt.z1 + 0.25 - ft.z, 'z1'],
        ];
        let [oi, ri] = Tn.sort((qi, fs) => Math.abs(qi[0]) - Math.abs(fs[0]))[0];
        if (ri === 'y') {
          ft.y = Pt.y1 + 0.3;
          Qa.y = ft.y;
        } else if (ri === 'z0') {
          ft.z = Pt.z0 - 0.25;
          Qa.z = ft.z;
        } else {
          ft.z = Pt.z1 + 0.25;
          Qa.z = ft.z;
        }
      }
      for (let Tn of X.keys()) {
        if (Tn === pt || !Tn.raiz.visible) {
          continue;
        }
        let oi = Tn.raiz.position;
        let ri = ft.x - oi.x;
        let qi = ft.z - oi.z;
        let fs = Math.hypot(ri, qi);
        if (fs < 0.5 && ft.y < oi.y + 1.9) {
          let np = (0.5 - fs) / (fs || 0.001);
          ft.x += ri * np;
          ft.z += qi * np;
          Qa.x += ri * np * 0.5;
          Qa.z += qi * np * 0.5;
        }
      }
      if (ft.y < piso + 0.22) {
        if (or < 0) {
          or = Ca;
        }
        ft.y = piso + 0.22;
        Qa.y = ft.y;
        Qa.x += (ft.x - Qa.x) * 0.35;
        Qa.z += (ft.z - Qa.z) * 0.35;
      }
      if (Ca % 2 === 0) {
        Gi.push(ft.clone());
      }
    }
    let Fc = Gi[Gi.length - 1];
    if (!detenida && escenario === 'escalera' && Math.abs(Fc.x) < 0.55) {
      Fc.x = -0.6;
    }
    let wr = Gi.length;
    let gb = (wr / 60) * 1.25;
    let ps = false;
    let ap = false;
    let Bc = Ca => {
      let Hi = pt.raiz.rotation.x;
      pt.raiz.position.set(Ca.x, Ca.y - Math.cos(Hi) * 0.95, Ca.z - Math.sin(Hi) * 0.95);
    };
    await transicion(gb, Ca => {
      let Hi = Math.min(wr - 1, Math.floor(Ca * wr));
      let Tn = Gi[Hi];
      let oi = Gi[Math.max(0, Hi - 1)];
      let ri = (Tn.y - oi.y) * 60;
      if (ir >= 0 && Hi * 2 >= ir) {
        if (!ps) {
          ps = true;
          sonidos.tirón();
          Ie(pt, 'colgado');
        }
        let qi = st.z - Tn.z;
        let fs = st.y - Tn.y;
        pt.raiz.rotation.set(Math.max(-0.5, Math.min(0.5, -Math.atan2(qi, fs) * 0.6)), nt, 0);
      } else if (or >= 0 && Hi * 2 >= or) {
        if (!ap) {
          ap = true;
          sonidos.golpe();
          Ie(pt, 'tendido');
        }
        pt.raiz.rotation.set(Math.max(-1.5, pt.raiz.rotation.x - 0.2), nt, 0);
      } else {
        pt.raiz.rotation.set(Math.max(-0.6, Math.min(0.3, ri * 0.03)), nt, 0);
      }
      Bc(Tn);
    });
    if (!detenida) {
      Ie(pt, 'tendido');
      pt.raiz.rotation.set(-1.5, nt, 0);
      let Ca = Gi[wr - 1];
      Bc({
        x: Ca.x,
        y: piso + 0.16,
        z: Ca.z,
      });
      ro.style.background = '#c00';
      ro.style.opacity = 0.55;
      await esperar(0.4);
      ro.style.opacity = 0;
      await esperar(0.3);
      ro.style.background = '#fff';
    }
  }
  let mb = 0;
  alCuadro((G, se) => {
    for (let st of X.keys()) {
      st.raiz.matrixWorldAutoUpdate = st.raiz.visible;
    }
    for (let [st, _t] of X) {
      _t.fase += G * _t.vel;
      if (st.raiz.visible) {
        st.pose({
          tipo: _t.tipo,
          fase: _t.fase,
          t: se,
          mirarArriba: _t.mirar,
          dt: G,
          agarre: _t.agarre,
        });
      }
    }
    D2();
    W.actualizar(G, se, {
      viento: wi.viento,
      nublado: wi.nubes,
      camX: g.position.x,
      camQ: g.quaternion,
    });
    mb += G;
    let xe = mb % 1 < 0.5;
    for (let st of U.luces) {
      st.material.emissiveIntensity = xe && Dc.intermitentes ? 1.4 : 0.15;
    }
    let ze = [];
    let Je = [...Wu]
      .map(st => {
        if (!st.medida && st.el.offsetWidth) {
          st.medida = {
            w: st.el.offsetWidth,
            h: st.el.offsetHeight,
          };
        }
        return {
          e: st,
          p: sb(st.pos),
          w: st.medida?.w ?? 120,
          h: st.medida?.h ?? 30,
        };
      })
      .sort((st, _t) => _t.p.y - st.p.y);
    for (let st of Je) {
      st.e.el.style.display = st.p.delante ? '' : 'none';
      if (!st.p.delante) {
        continue;
      }
      let _t = st.e.lado === 'der' ? st.p.x + 34 : st.e.lado === 'izq' ? st.p.x - 34 - st.w : st.p.x - st.w / 2;
      let Vt = st.e.lado ? st.p.y - st.h / 2 : st.p.y - st.h;
      for (let ft = 0; ft < 6; ft++) {
        let Aa = ze.find(
          Tt => _t < Tt.x + Tt.w + 4 && _t + st.w + 4 > Tt.x && Vt < Tt.y + Tt.h + 3 && Vt + st.h + 3 > Tt.y,
        );
        if (!Aa) {
          break;
        }
        Vt = Aa.y - st.h - 4;
      }
      _t = Math.max(4, Math.min(a.clientWidth - st.w - 4, _t));
      Vt = Math.max(4, Vt);
      ze.push({
        x: _t,
        y: Vt,
        w: st.w,
        h: st.h,
      });
      st.e.el.style.transform = `translate(${Math.round(_t)}px, ${Math.round(Vt)}px)`;
    }
    let at = Math.round(h.target.x) - P.target.position.x;
    let nt = Math.round(h.target.z) - P.target.position.z;
    if (at || nt) {
      P.target.position.x += at;
      P.target.position.z += nt;
      P.position.x += at;
      P.position.z += nt;
    }
    Ut();
    h.update();
  });
  return {
    renderer: d,
    escena: v,
    camara: g,
    controles: h,
    render: () => {
      if (!d.shadowMap.autoUpdate) {
        u = (u + 1) % 3;
        d.shadowMap.needsUpdate = u === 0;
      }
      d.render(v, g);
    },
    calidad: T,
    setPixelRatio: y,
    get pixelRatio() {
      return p;
    },
    perfil: c,
    cargarNivel: hS,
    irCamara: Z2,
    etiqueta: Lm,
    proyectar: sb,
    elegirEn3D: W2,
    clicsEnSuelo: X2,
    radar: Y2,
    relampago: V2,
    ponerCono: $e,
    ponerCinta: it,
    conos: Si,
    quitarConos: Rt,
    ciudad: W,
    camion: U,
    camionMundo: Y,
    escalera: {
      grupo: j,
      segunda: Oe,
      segundaEnSoporte: Xe,
      aBordo: pb,
      segundaABordo: fb,
      intercambiar: Ke,
      fueraServicio: Ye,
      poner: we,
      acostada: Ce,
      enRack: Se,
      bajarDelRack: je,
      transicionA: qe,
      posPeldano: lt,
      marcar: ea,
      amarre: ji,
      mallas: fe,
      est: le,
      baseZ: me,
    },
    personas: O,
    pose: Ie,
    caminar: yt,
    mirarA: ga,
    colocar: Na,
    jugadorEnPeldano: wa,
    jugadorEnAcceso: et,
    jugadorEnTecho: Ta,
    estJugador: Ea,
    fase: (G, se) => {
      X.get(G).fase += se;
    },
    sistema: Xa,
    banda: Ze,
    mostrarRegla: F2,
    herraje: _r,
    regla: Sr,
    tenderFibra: B2,
    ponerRollos: j2,
    ponerCalco: H2,
    limpiarDetalles: ob,
    tuboTemporal: q2,
    yFibraEn: ib,
    simularCaida: mS,
    clima: wi,
    NIVEL_SUELO: ue,
    destello: ro,
    fisica: D,
    alturaSuelo: V,
    obstaculosExtra: kc,
    registrarCamion: b,
    agarrar: Le,
    grupoPlantel: ar,
    ponerConoGrande: aS,
    conosGrandes: Lc,
    registros: tp,
    tapaRegistro: pS,
    cableDucto: fS,
    paleta: hb,
    puntoAlto: cS,
    tenderCruce: uS,
    yCruce: dS,
    materiales: ds,
    zonaParqueo: us,
    conduccion: Dc,
    poseCamion: Ju,
    cargaABordo: iS,
    esquinasCamion: oS,
    PL: nS,
    porton: W.porton,
    postesTrabajo: [I, H, w],
    recursos: {
      reg: t,
      vaciar: o,
      fijarArbol: r,
      soltarArbol: i,
    },
    get secundarioY() {
      return _e;
    },
    get vano() {
      return Ne;
    },
    transformadorPos: () => q.getWorldPosition(new Vector3()),
  };
}
export { ANGULO_ESCALERA, CAM_X, CAM_Z, N_PELDANOS, PASO_PELDANO, crearMundo };
