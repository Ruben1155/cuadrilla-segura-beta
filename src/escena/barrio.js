import {
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
} from 'three';
import { lienzoNitido } from '../ui/fuentes.js';
import { crearLote, transformar } from '../graficos/geometria.js';
const da = (a, e = {}) =>
  new MeshStandardMaterial({
    color: a,
    roughness: 0.85,
    ...e,
  });
const ua = (() => {
  let a = 4061;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
})();
const ny = (a, e = 1) =>
  Math.sin(a * 0.013 * e) * 0.5 + Math.sin(a * 0.031 * e + 1.7) * 0.3 + Math.sin(a * 0.071 * e + 4.1) * 0.2;
function Zi(a, e, t, { sombra = false, recibe = true } = {}) {
  let o = new InstancedMesh(a, e, t.length);
  t.forEach((r, s) => o.setMatrixAt(s, r));
  o.instanceMatrix.needsUpdate = true;
  o.castShadow = sombra;
  o.receiveShadow = recibe;
  o.matrixAutoUpdate = false;
  o.updateMatrix();
  o.frustumCulled = false;
  o.computeBoundingSphere();
  return o;
}
function crearBarrio(
  a,
  {
    movil = false,
    bajo = false,
    RIO = {
      x0: 128,
      x1: 142,
    },
    VUELTA = 190,
    X1 = VUELTA,
  } = {},
) {
  let r = new Group();
  a.add(r);
  let s = [];
  let l = new Group();
  r.add(l);
  let c = bajo ? 0.4 : movil ? 0.6 : 1;
  function d({ radio, alto = 60, base = -6, verde = 5209930, cima = 8364143, semilla = 0 }) {
    let ue = movil ? 120 : 200;
    let D = new CylinderGeometry(radio, radio, 1, ue, 1, true);
    let V = D.attributes.position;
    let re = [];
    let $ = new Color(verde);
    let ne = new Color(cima);
    for (let H = 0; H < V.count; H++) {
      let w = V.getY(H) > 0;
      let C = Math.atan2(V.getZ(H), V.getX(H));
      let q = C * radio;
      let oe =
        alto * (0.55 + ny(q + semilla * 97, 1) * 0.45) + alto * 0.25 * Math.max(0, ny(q * 2.3 + semilla * 31, 1.4));
      V.setY(H, w ? oe : base);
      let ge = w ? ne : $;
      re.push(ge.r, ge.g, ge.b);
    }
    D.setAttribute('color', new Float32BufferAttribute(re, 3));
    D.computeVertexNormals();
    let be = new MeshBasicMaterial({
      vertexColors: true,
      fog: false,
      side: BackSide,
    });
    let I = new Mesh(D, be);
    I.matrixAutoUpdate = false;
    I.updateMatrix();
    I.renderOrder = -1;
    l.add(I);
    s.push({
      m: be,
      haze: radio > 400 ? 0.3 : radio > 300 ? 0.2 : 0.12,
    });
    return I;
  }
  d({
    radio: 420,
    alto: 95,
    verde: 7311264,
    cima: 10335426,
    semilla: 3,
  });
  d({
    radio: 340,
    alto: 68,
    verde: 5405275,
    cima: 8364669,
    semilla: 1,
  });
  d({
    radio: 270,
    alto: 40,
    verde: 4156991,
    cima: 7051864,
    semilla: 2,
  });
  {
    let P = [
      [330, -6],
      [250, 18],
      [180, 52],
      [120, 92],
      [70, 128],
      [44, 146],
      [40, 150],
      [30, 147],
      [16, 138],
      [0, 136],
    ].map(([be, I]) => new Vector2(be, I));
    let B = new LatheGeometry(P, movil ? 28 : 44);
    let F = B.attributes.position;
    let Z = [];
    let J = new Color(5012039);
    let W = new Color(8293205);
    let ue = new Color(9076594);
    let D = new Color(7236195);
    for (let be = 0; be < F.count; be++) {
      let I = F.getY(be);
      let H = Math.hypot(F.getX(be), F.getZ(be));
      let w = new Color();
      if (H < 38 && I < 149) {
        w.copy(D);
      } else if (I < 70) {
        w.copy(J).lerp(W, (I / 70) * 0.5);
      } else if (I < 120) {
        w.copy(W).lerp(ue, (I - 70) / 50);
      } else {
        w.copy(ue);
      }
      let C = Math.atan2(F.getZ(be), F.getX(be));
      w.multiplyScalar(0.9 + Math.sin(C * 23) * 0.1);
      Z.push(w.r, w.g, w.b);
    }
    B.setAttribute('color', new Float32BufferAttribute(Z, 3));
    B.computeVertexNormals();
    let V = new MeshBasicMaterial({
      vertexColors: true,
      fog: false,
    });
    let re = new Mesh(B, V);
    re.position.set(-70, -4, -520);
    re.matrixAutoUpdate = false;
    re.updateMatrix();
    r.add(re);
    s.push({
      m: V,
      haze: 0.15,
    });
    let $ = document.createElement('canvas');
    $.width = 128;
    $.height = 128;
    {
      let be = $.getContext('2d');
      let I = be.createRadialGradient(64, 64, 4, 64, 64, 62);
      I.addColorStop(0, 'rgba(255,255,255,.95)');
      I.addColorStop(1, 'rgba(255,255,255,0)');
      be.fillStyle = I;
      be.fillRect(0, 0, 128, 128);
    }
    let ne = new CanvasTexture($);
    ne.colorSpace = SRGBColorSpace;
    for (let [be, I, H, w] of [
      [-30, 160, 90, 0.75],
      [40, 152, 110, 0.65],
      [0, 175, 70, 0.55],
      [10, 150, 40, 0.9],
    ]) {
      let C = new Sprite(
        new SpriteMaterial({
          map: ne,
          transparent: true,
          opacity: w,
          depthWrite: false,
          fog: false,
        }),
      );
      C.scale.set(H, H * 0.45, 1);
      C.position.set(-70 + be, I - 4, -520);
      r.add(C);
    }
  }
  let p = {
    tex: null,
  };
  {
    let P = RIO.x1 - RIO.x0;
    let B = (RIO.x0 + RIO.x1) / 2;
    let F = 460;
    let Z = crearLote();
    let J = da(7232325, {
      roughness: 1,
    });
    let W = da(9210500, {
      roughness: 0.9,
      flatShading: true,
    });
    let ue = da(11841445, {
      roughness: 0.9,
    });
    for (let be of [-1, 1]) {
      let I = new PlaneGeometry(3.2, F);
      I.rotateX(-Math.PI / 2);
      I.rotateZ(be * 0.62);
      Z.add(I, J, transformar(B + be * (P / 2 - 1.3), -1, 0));
    }
    Z.add(new PlaneGeometry(P - 4, F).rotateX(-Math.PI / 2), J, transformar(B, -2, 0));
    for (let be = 0; be < c * 60; be++) {
      let I = -200 + ua() * 400;
      if (I > -4 && I < 16) {
        continue;
      }
      let H = ua() < 0.5 ? -1 : 1;
      let w = 0.3 + ua() * 0.7;
      Z.add(
        new IcosahedronGeometry(w, 0),
        W,
        transformar(B + H * (P / 2 - 1.6 - ua() * 0.8), -1.7 + w * 0.4, I, ua() * 3, ua() * 3, 0, 1, 0.6, 1),
      );
    }
    Z.add(new BoxGeometry(P + 1.2, 0.55, 19.2), ue, transformar(B, -0.3, 6.25));
    for (let be of [-2.9, 15.4]) {
      Z.add(new BoxGeometry(P + 1.2, 0.9, 0.3), ue, transformar(B, 0.55, be));
    }
    for (let be of [-2.9, 15.4]) {
      for (let I = RIO.x0; I <= RIO.x1; I += 1.4) {
        Z.add(new BoxGeometry(0.2, 0.25, 0.32), da(13946820), transformar(I, 1.1, be));
      }
    }
    for (let be of [0, 12.5]) {
      Z.add(new BoxGeometry(1.2, 2.2, 1.2), ue, transformar(B, -1.4, be));
    }
    r.add(
      Z.construir({
        sombra: false,
      }),
    );
    let D = document.createElement('canvas');
    D.width = 128;
    D.height = 256;
    {
      let be = D.getContext('2d');
      be.fillStyle = '#3E6F6F';
      be.fillRect(0, 0, 128, 256);
      for (let I = 0; I < 220; I++) {
        be.strokeStyle = `rgba(${ua() < 0.5 ? '255,255,255' : '20,60,60'},${0.06 + ua() * 0.12})`;
        be.lineWidth = 1 + ua() * 2;
        be.beginPath();
        let H = ua() * 128;
        let w = ua() * 256;
        be.moveTo(H, w);
        be.quadraticCurveTo(H + 6, w + 8, H + (ua() - 0.5) * 10, w + 18 + ua() * 20);
        be.stroke();
      }
    }
    p.tex = new CanvasTexture(D);
    p.tex.wrapS = p.tex.wrapT = RepeatWrapping;
    p.tex.repeat.set(1.5, 30);
    p.tex.colorSpace = SRGBColorSpace;
    let V = new Mesh(
      new PlaneGeometry(P - 2.6, F),
      new MeshStandardMaterial({
        map: p.tex,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.92,
      }),
    );
    V.rotation.x = -Math.PI / 2;
    V.position.set(B, -1.55, 0);
    V.receiveShadow = true;
    r.add(V);
    let re = new IcosahedronGeometry(1, 0);
    let $ = da(4094778, {
      flatShading: true,
    });
    let ne = [];
    for (let be = 0; be < c * 70; be++) {
      let I = -220 + ua() * 440;
      if (I > -6 && I < 18) {
        continue;
      }
      let H = ua() < 0.5 ? -1 : 1;
      let w = 0.7 + ua() * 1.3;
      ne.push(transformar(B + H * (P / 2 + 0.8 + ua() * 4), w * 0.5, I, 0, ua() * 6, 0, w, w * 0.8, w));
    }
    r.add(Zi(re, $, ne));
  }
  let u = new CylinderGeometry(0.16, 0.26, 1, 7);
  let f = new IcosahedronGeometry(1, 1);
  let m = da(7032371, {
    roughness: 1,
  });
  let v = da(15234090, {
    flatShading: true,
  });
  let g = da(10336160, {
    flatShading: true,
  });
  function h(P, B, F, Z) {
    let J = [];
    let W = [];
    for (let [ue, D, V] of P) {
      J.push(transformar(ue, (F * V) / 2, D, 0, 0, 0, V, F * V, V));
      W.push(transformar(ue, F * V + Z[1] * V * 0.4, D, 0, ua() * 6, 0, Z[0] * V, Z[1] * V, Z[0] * V));
    }
    r.add(
      Zi(u, m, J, {
        sombra: !movil,
      }),
      Zi(f, B, W, {
        sombra: !movil,
      }),
    );
  }
  let _ = new Group();
  r.add(_);
  let M = [
    [104, 126],
    [144, 164],
  ];
  let y = [
    [111, 126],
    [144, 198],
  ];
  let T = 0;
  let E = P => Math.max(0, (-4.6 - P) * T);
  function z(P) {
    let B = [];
    let F = [];
    let Z = da(8018490, {
      roughness: 1,
    });
    let J = new CylinderGeometry(0.06, 0.08, 1.5, 6);
    for (let W of P) {
      for (let ue = 0; ue < W.length - 1; ue++) {
        let [D, V, re = 0] = W[ue];
        let [$, ne, be = 0] = W[ue + 1];
        let I = Math.max(1, Math.ceil(Math.hypot($ - D, ne - V) / 3));
        for (let H = 0; H < I; H++) {
          let w = H / I;
          B.push(transformar(D + ($ - D) * w, 0.75 + re + (be - re) * w, V + (ne - V) * w));
        }
        for (let H of [0.55, 0.95, 1.3]) {
          F.push(new Vector3(D, H + re, V), new Vector3($, H + be, ne));
        }
      }
    }
    _.add(
      Zi(J, Z, B),
      new LineSegments(
        new BufferGeometry().setFromPoints(F),
        new LineBasicMaterial({
          color: 5921370,
        }),
      ),
    );
  }
  {
    let P = da(6261308, {
      roughness: 1,
    });
    let B = crearLote();
    let F = [];
    let Z = new IcosahedronGeometry(0.62, 0);
    let J = da(3104300, {
      flatShading: true,
    });
    let W = bajo ? 2.6 : movil ? 2.1 : 1.6;
    let ue = 42;
    let D = Math.atan(T);
    let V = [];
    let re = [];
    for (let [pe, Me] of M) {
      let L = Me - pe;
      let N = ue / Math.cos(D);
      B.add(
        new PlaneGeometry(L, N).rotateX(-Math.PI / 2 + D),
        P,
        transformar((pe + Me) / 2, (ue * T) / 2 + 0.005, -4.6 - ue / 2),
      );
      for (let ve = -6.2; ve > -4.6 - ue + 1; ve -= 2.2) {
        for (let Re = pe + 1; Re < Me - 0.6; Re += W) {
          F.push(
            transformar(
              Re + (ua() - 0.5) * 0.3,
              E(ve) + 0.5,
              ve + (ua() - 0.5) * 0.3,
              0,
              ua() * 6,
              0,
              1,
              0.95 + ua() * 0.3,
              1,
            ),
          );
        }
      }
      for (let ve = 0; ve < Math.round((L / 6) * c) + 1; ve++) {
        let Re = -8 - ua() * 30;
        V.push([pe + 1.5 + ua() * (L - 3), Re, 0.9 + ua() * 0.5]);
      }
      re.push([
        [pe, -4.4],
        [Me, -4.4],
      ]);
      B.add(
        new PlaneGeometry(1.8, N).rotateX(-Math.PI / 2 + D),
        da(10259310, {
          roughness: 1,
        }),
        transformar(pe + L * 0.55, (ue * T) / 2 + 0.012, -4.6 - ue / 2),
      );
    }
    _.add(
      B.construir({
        sombra: false,
      }),
      Zi(Z, J, F),
    );
    let $ = [];
    let ne = [];
    for (let [pe, Me, L] of V) {
      let N = E(Me);
      $.push(transformar(pe, N + (L * 4.2) / 2, Me, 0, 0, 0, L, L * 4.2, L));
      ne.push(transformar(pe, N + L * 4.2 + L * 1.3 * 0.4, Me, 0, ua() * 6, 0, L * 2.4, L * 1.3, L * 2.4));
    }
    _.add(
      Zi(u, m, $, {
        sombra: !movil,
      }),
      Zi(f, v, ne, {
        sombra: !movil,
      }),
    );
    let be = y.map(([pe, Me]) => [
      [pe, 16.2],
      [Me, 16.2],
      [Me, 58],
      [pe, 58],
      [pe, 16.2],
    ]);
    z([...re, ...be]);
    let I = crearLote();
    let H = da(15921128);
    let w = da(2762276);
    let C = da(14263194);
    for (let [pe, Me, L] of [
      [120, 24, 0.4],
      [116, 34, 2.2],
      [152, 22, 1.1],
      [160, 31, 3.6],
      [175, 26, 1.8],
      [186, 40, 0.9],
    ].slice(0, bajo ? 3 : 6)) {
      let N = (ve, Re, Te) => {
        let Ve = Math.cos(L);
        let _e = Math.sin(L);
        return [pe + ve * Ve + Te * _e, Re, Me - ve * _e + Te * Ve];
      };
      I.add(new BoxGeometry(1.7, 0.8, 0.75), H, transformar(...N(0, 1, 0), 0, L, 0));
      I.add(new BoxGeometry(0.7, 0.55, 0.72), w, transformar(...N(0.25, 1.05, 0), 0, L, 0));
      I.add(new BoxGeometry(0.5, 0.45, 0.42), H, transformar(...N(1.05, 1.25, 0), 0, L, 0));
      I.add(new BoxGeometry(0.18, 0.2, 0.3), C, transformar(...N(1.32, 1.12, 0), 0, L, 0));
      for (let [ve, Re] of [
        [0.6, 0.25],
        [0.6, -0.25],
        [-0.6, 0.25],
        [-0.6, -0.25],
      ]) {
        I.add(new BoxGeometry(0.14, 0.62, 0.14), H, transformar(...N(ve, 0.31, Re), 0, L, 0));
      }
    }
    _.add(
      I.construir({
        sombra: !movil,
      }),
    );
    let q = [];
    for (let [pe, Me] of y) {
      for (let L = 0; L < Math.round(((Me - pe) / 9) * c) + 1; L++) {
        q.push([pe + 2 + ua() * (Me - pe - 4), 22 + ua() * 32, 0.9 + ua() * 0.4]);
      }
    }
    let oe = [];
    let ge = [];
    for (let [pe, Me, L] of q) {
      oe.push(transformar(pe, (L * 6.5) / 2, Me, 0, 0, 0, L, L * 6.5, L));
      ge.push(transformar(pe, L * 6.5 + L * 0.55 * 0.4, Me, 0, ua() * 6, 0, L * 2.8, L * 0.55, L * 2.8));
    }
    _.add(
      Zi(u, m, oe, {
        sombra: !movil,
      }),
      Zi(f, g, ge, {
        sombra: !movil,
      }),
    );
  }
  {
    let P = crearLote();
    let B = da(15779402);
    let F = da(16052714);
    let Z = da(1974566, {
      metalness: 0.5,
      roughness: 0.45,
    });
    let J = da(12986408);
    let W = da(9317922, {
      roughness: 0.6,
      metalness: 0.3,
    });
    let ue = da(2109503, {
      roughness: 0.1,
      metalness: 0.55,
    });
    let D = 16;
    let V = -8;
    let re = 1;
    P.add(new BoxGeometry(7, 3.4, 6), B, transformar(D, 1.7, V));
    P.add(new BoxGeometry(7.2, 0.3, 6.2), F, transformar(D, 3.45, V));
    P.add(new BoxGeometry(7.6, 0.12, 6.8), W, transformar(D, 3.7, V, re * 0.08, 0, 0));
    P.add(new BoxGeometry(4.6, 2, 0.06), ue, transformar(D - 0.6, 1.4, V + re * 3.02));
    P.add(new BoxGeometry(1, 2.2, 0.06), da(6966068), transformar(D + 2.4, 1.1, V + re * 3.02));
    for (let C = -2.8; C <= 1.6; C += 0.25) {
      P.add(new BoxGeometry(0.03, 2, 0.03), Z, transformar(D + C, 1.4, V + re * 3.08));
    }
    P.add(new BoxGeometry(7.2, 0.08, 1.6), J, transformar(D, 2.85, V + re * 3.75, re * 0.25, 0, 0));
    for (let C = -3.4; C <= 3.4; C += 0.8) {
      P.add(new BoxGeometry(0.4, 0.1, 1.61), da(16053492), transformar(D + C, 2.86, V + re * 3.76, re * 0.25, 0, 0));
    }
    P.add(
      new BoxGeometry(7.6, 0.05, 1.9),
      da(12170410, {
        roughness: 0.95,
      }),
      transformar(D, 0.03, V + re * 3.95),
    );
    P.add(new BoxGeometry(0.7, 1, 0.5), da(13840175), transformar(D - 3, 0.5, V + re * 3.5));
    let $ = 24;
    let ne = 15;
    P.add(new BoxGeometry(3.4, 0.08, 1.5), W, transformar($, 2.5, ne));
    for (let C of [-1.6, 1.6]) {
      P.add(new BoxGeometry(0.08, 2.4, 0.08), Z, transformar($ + C, 1.3, ne + 0.6));
    }
    P.add(
      new BoxGeometry(3.3, 2, 0.04),
      da(12573160, {
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
      }),
      transformar($, 1.3, ne + 0.72),
    );
    P.add(new BoxGeometry(2.6, 0.08, 0.45), da(7032371), transformar($, 0.55, ne + 0.4));
    P.add(new BoxGeometry(0.06, 2.6, 0.06), Z, transformar($ - 2.3, 1.45, ne - 0.4));
    P.add(new BoxGeometry(0.5, 0.5, 0.04), da(1990580), transformar($ - 2.3, 2.6, ne - 0.4));
    let be = da(7301988, {
      roughness: 0.95,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    for (let C of [2.76, 11.24]) {
      for (let q = -VUELTA; q < X1; q += 50) {
        if (q + 50 > RIO.x0 && q < RIO.x1) {
          P.add(new BoxGeometry(RIO.x0 - q, 0.012, 0.32), be, transformar((q + RIO.x0) / 2, 0.007, C));
          P.add(new BoxGeometry(q + 50 - RIO.x1, 0.012, 0.32), be, transformar((RIO.x1 + q + 50) / 2, 0.007, C));
          continue;
        }
        P.add(new BoxGeometry(50, 0.012, 0.32), be, transformar(q + 25, 0.007, C));
      }
      for (let q = -VUELTA + 12; q < X1; q += 24) {
        if (q < RIO.x0 - 1 || q > RIO.x1 + 1) {
          P.add(new BoxGeometry(0.9, 0.014, 0.3), Z, transformar(q, 0.009, C));
        }
      }
    }
    r.add(
      P.construir({
        sombra: !movil,
      }),
    );
    let I = document.createElement('canvas');
    I.width = 512;
    I.height = 128;
    let H = new CanvasTexture(I);
    H.colorSpace = SRGBColorSpace;
    lienzoNitido(I, H, C => {
      C.fillStyle = '#FFFFFF';
      C.fillRect(0, 0, 512, 128);
      C.fillStyle = '#C62828';
      C.fillRect(0, 0, 512, 20);
      C.fillRect(0, 108, 512, 20);
      C.fillStyle = '#1E3A6B';
      C.font = '900 34px Montserrat, sans-serif';
      C.textAlign = 'center';
      C.fillText('PULPERÍA LA ESQUINA', 256, 76);
    });
    let w = new Mesh(
      new BoxGeometry(5.4, 1, 0.06),
      new MeshStandardMaterial({
        map: H,
        roughness: 0.5,
      }),
    );
    w.position.set(D, 4.25, V + re * 3.45);
    r.add(w);
  }
  {
    let P = [];
    for (let ue = -VUELTA + 6; ue < X1; ue += 26) {
      if (ue < RIO.x0 - 3 || ue > RIO.x1 + 3) {
        P.push(ue);
      }
    }
    let B = new CylinderGeometry(0.07, 0.1, 7.6, 7);
    let F = new BoxGeometry(0.1, 0.1, 2.2);
    let Z = new BoxGeometry(0.5, 0.12, 0.22);
    let J = da(7172214, {
      roughness: 0.6,
    });
    let W = da(16773312, {
      emissive: 8943428,
    });
    r.add(
      Zi(
        B,
        J,
        P.map(ue => transformar(ue, 3.8, 14.4)),
        {
          sombra: !movil,
        },
      ),
      Zi(
        F,
        J,
        P.map(ue => transformar(ue, 7.5, 13.4)),
      ),
      Zi(
        Z,
        W,
        P.map(ue => transformar(ue, 7.42, 12.4)),
      ),
    );
  }
  let x = [];
  {
    let P = bajo ? 1 : movil ? 2 : 3;
    let B = [14241648, 3112383, 8368971, 14723386];
    let F = [13148794, 9267786, 14728340];
    for (let ue = 0; ue < P; ue++) {
      let D = new Group();
      let V = crearLote();
      let re = da(B[ue % B.length]);
      let $ = da(F[ue % F.length]);
      let ne = da(3095116);
      V.add(new CapsuleGeometry(0.2, 0.5, 4, 8), re, transformar(0, 1.15, 0));
      V.add(new SphereGeometry(0.15, 10, 8), $, transformar(0, 1.68, 0));
      for (let w of [-0.27, 0.27]) {
        V.add(new CapsuleGeometry(0.06, 0.45, 3, 6), re, transformar(w, 1.12, 0, 0, 0, w * 0.2));
      }
      D.add(
        V.construir({
          sombra: !movil,
        }),
      );
      let be = [-1, 1].map(w => {
        let C = new Group();
        C.position.set(w * 0.1, 0.85, 0);
        let q = new Mesh(new CapsuleGeometry(0.075, 0.62, 3, 6), ne);
        q.position.y = -0.42;
        q.castShadow = !movil;
        C.add(q);
        D.add(C);
        return C;
      });
      let I = -60 + ua() * 120;
      let H = ua() < 0.5 ? -1 : 1;
      D.position.set(I, 0.16, 13.4 + ua() * 1.3);
      D.rotation.y = H > 0 ? Math.PI / 2 : -Math.PI / 2;
      r.add(D);
      x.push({
        g: D,
        piernas: be,
        dir: H,
        vel: 1.1 + ua() * 0.4,
        fase: ua() * 6,
      });
    }
    let Z = new Group();
    let J = crearLote();
    let W = da(9067051);
    J.add(new BoxGeometry(0.7, 0.28, 0.26), W, transformar(0, 0.45, 0));
    J.add(new BoxGeometry(0.28, 0.24, 0.22), W, transformar(0.42, 0.62, 0));
    J.add(new BoxGeometry(0.12, 0.08, 0.12), da(2759184), transformar(0.58, 0.6, 0));
    for (let [ue, D] of [
      [0.25, 0.09],
      [0.25, -0.09],
      [-0.25, 0.09],
      [-0.25, -0.09],
    ]) {
      J.add(new BoxGeometry(0.07, 0.32, 0.07), W, transformar(ue, 0.18, D));
    }
    J.add(new BoxGeometry(0.3, 0.05, 0.05), W, transformar(-0.48, 0.58, 0, 0, 0, 0.6));
    Z.add(
      J.construir({
        sombra: !movil,
      }),
    );
    Z.position.set(-20, 0.16, 14.8);
    r.add(Z);
    x.push({
      g: Z,
      piernas: [],
      dir: 1,
      vel: 1.5,
      fase: 0,
      perro: true,
    });
  }
  r.updateMatrixWorld(true);
  for (let P of r.children) {
    if (!x.some(B => B.g === P)) {
      P.traverse(B => {
        B.matrixAutoUpdate = false;
        B.matrixWorldAutoUpdate = false;
      });
    }
  }
  r.matrixAutoUpdate = r.matrixWorldAutoUpdate = false;
  _.visible = false;
  function S(P, B) {
    if (p.tex) {
      p.tex.offset.y -= P * 0.25;
    }
    for (let F of x) {
      F.g.position.x += F.dir * F.vel * P;
      if (F.g.position.x > 70 || F.g.position.x < -70) {
        F.dir *= -1;
        F.g.rotation.y = F.perro ? (F.dir > 0 ? 0 : Math.PI) : F.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      F.fase += P * F.vel * 5;
      F.piernas.forEach((Z, J) => {
        Z.rotation.x = Math.sin(F.fase + J * Math.PI) * 0.5;
      });
      if (F.perro) {
        F.g.position.y = 0.16 + Math.abs(Math.sin(F.fase * 1.4)) * 0.04;
      }
    }
  }
  let A = new Color();
  function k(P = 1, B = null) {
    let F = 0.55 + Math.min(1, P) * 0.45;
    for (let { m: Z, haze = 0 } of s) {
      Z.color.setScalar(F);
      if (B != null) {
        Z.color.lerp(A.set(B).multiplyScalar(F), haze);
      }
    }
  }
  return {
    grupo: r,
    rural: _,
    actualizar: S,
    tintar: k,
    peatones: x,
    fondo: l,
  };
}
export { crearBarrio };
