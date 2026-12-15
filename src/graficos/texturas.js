import { CanvasTexture, Color, Float32BufferAttribute, RepeatWrapping, SRGBColorSpace } from 'three';
function azarSemilla(a) {
  let e = a >>> 0;
  return () => {
    e = (e + 1831565813) >>> 0;
    let t = e;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function lienzo(a, e, t) {
  let n = document.createElement('canvas');
  n.width = a;
  n.height = e;
  let i = n.getContext('2d');
  t(i, a, e);
  let o = new CanvasTexture(n);
  o.wrapS = o.wrapT = RepeatWrapping;
  o.colorSpace = SRGBColorSpace;
  o.anisotropy = 4;
  return o;
}
let Ch = null;
function texturasBase() {
  if (Ch) {
    return Ch;
  }
  let a = azarSemilla(7);
  let e = lienzo(256, 256, (s, l, c) => {
    s.fillStyle = '#f2f2f2';
    s.fillRect(0, 0, l, c);
    for (let d = 0; d < 4200; d++) {
      s.fillStyle = `rgba(${a() < 0.5 ? '90,90,90' : '255,255,255'},${0.03 + a() * 0.07})`;
      s.fillRect(a() * l, a() * c, 1 + a() * 2.5, 1 + a() * 2.5);
    }
    for (let d = 0; d < 26; d++) {
      let p = a() * l;
      let u = s.createLinearGradient(p, 0, p + 6, 0);
      u.addColorStop(0, 'rgba(0,0,0,0)');
      u.addColorStop(0.5, 'rgba(60,60,60,.05)');
      u.addColorStop(1, 'rgba(0,0,0,0)');
      s.fillStyle = u;
      s.fillRect(p, a() * c * 0.4, 6, c);
    }
  });
  let t = lienzo(256, 256, (s, l, c) => {
    for (let d = 0; d < l; d++) {
      let p = 0.5 + Math.sin((d / l) * Math.PI * 2 * 8) * 0.5;
      let u = Math.round(150 + p * 90);
      s.fillStyle = `rgb(${u},${u},${u + 4})`;
      s.fillRect(d, 0, 1, c);
    }
    for (let d = 0; d < 90; d++) {
      s.fillStyle = `rgba(120,70,40,${0.04 + a() * 0.09})`;
      s.fillRect(a() * l, a() * c, 2 + a() * 10, 1 + a() * 14);
    }
    s.fillStyle = 'rgba(0,0,0,.22)';
    s.fillRect(0, c - 3, l, 3);
  });
  let n = lienzo(256, 256, (s, l, c) => {
    s.fillStyle = '#dedad1';
    s.fillRect(0, 0, l, c);
    for (let [d, p] of [
      [0, 0],
      [l / 2, 0],
      [0, c / 2],
      [l / 2, c / 2],
    ]) {
      let u = Math.round(a() * 18 - 9);
      s.fillStyle = `rgba(${u > 0 ? '255,255,255' : '60,55,50'},${Math.abs(u) / 100})`;
      s.fillRect(d, p, l / 2, c / 2);
    }
    for (let d = 0; d < 2600; d++) {
      s.fillStyle = `rgba(${a() < 0.5 ? '80,80,80' : '255,255,255'},${0.04 + a() * 0.08})`;
      s.fillRect(a() * l, a() * c, 1 + a() * 2, 1 + a() * 2);
    }
    for (let d = 0; d < 5; d++) {
      let p = s.createRadialGradient(0, 0, 0, 0, 0, 18 + a() * 24);
      p.addColorStop(0, 'rgba(70,60,50,.12)');
      p.addColorStop(1, 'rgba(70,60,50,0)');
      s.save();
      s.translate(a() * l, a() * c);
      s.fillStyle = p;
      s.fillRect(-45, -45, 90, 90);
      s.restore();
    }
    s.strokeStyle = 'rgba(70,66,58,.55)';
    s.lineWidth = 3;
    s.strokeRect(1.5, 1.5, l - 3, c - 3);
    s.beginPath();
    s.moveTo(l / 2, 0);
    s.lineTo(l / 2, c);
    s.moveTo(0, c / 2);
    s.lineTo(l, c / 2);
    s.stroke();
    s.strokeStyle = 'rgba(255,255,255,.25)';
    s.lineWidth = 1;
    s.beginPath();
    s.moveTo(l / 2 + 2, 0);
    s.lineTo(l / 2 + 2, c);
    s.moveTo(0, c / 2 + 2);
    s.lineTo(l, c / 2 + 2);
    s.stroke();
  });
  let i = lienzo(512, 512, (s, l, c) => {
    s.fillStyle = '#585d65';
    s.fillRect(0, 0, l, c);
    for (let d = 0; d < 22000; d++) {
      let p = 70 + Math.floor(a() * 90);
      s.fillStyle = `rgba(${p},${p},${p},${0.1 + a() * 0.22})`;
      s.fillRect(a() * l, a() * c, 1 + a() * 2, 1 + a() * 2);
    }
    for (let d = 0; d < 3; d++) {
      let p = 40 + a() * 90;
      let u = 30 + a() * 70;
      let f = a() * (l - p);
      let m = a() * (c - u);
      s.fillStyle = `rgba(35,38,42,${0.25 + a() * 0.2})`;
      s.fillRect(f, m, p, u);
      s.strokeStyle = 'rgba(20,20,22,.35)';
      s.lineWidth = 2;
      s.strokeRect(f, m, p, u);
    }
    for (let d = 0; d < 4; d++) {
      let p = s.createRadialGradient(0, 0, 0, 0, 0, 14 + a() * 18);
      p.addColorStop(0, 'rgba(15,15,20,.35)');
      p.addColorStop(1, 'rgba(15,15,20,0)');
      s.save();
      s.translate(a() * l, a() * c);
      s.scale(1.8, 1);
      s.fillStyle = p;
      s.fillRect(-40, -40, 80, 80);
      s.restore();
    }
    s.strokeStyle = 'rgba(20,20,22,.45)';
    s.lineWidth = 1.2;
    for (let d = 0; d < 9; d++) {
      s.beginPath();
      let p = a() * l;
      let u = a() * c;
      s.moveTo(p, u);
      for (let f = 0; f < 7; f++) {
        p += (a() - 0.5) * 60;
        u += (a() - 0.5) * 60;
        s.lineTo(p, u);
      }
      s.stroke();
    }
  });
  let o = lienzo(512, 512, (s, l, c) => {
    s.fillStyle = '#86ad70';
    s.fillRect(0, 0, l, c);
    for (let d = 0; d < 14; d++) {
      let p = s.createRadialGradient(0, 0, 0, 0, 0, 40 + a() * 90);
      let u = a() < 0.5 ? '60,120,50' : '170,200,110';
      p.addColorStop(0, `rgba(${u},.18)`);
      p.addColorStop(1, `rgba(${u},0)`);
      s.save();
      s.translate(a() * l, a() * c);
      s.fillStyle = p;
      s.fillRect(-130, -130, 260, 260);
      s.restore();
    }
    for (let d = 0; d < 20000; d++) {
      let p = a();
      s.fillStyle =
        p < 0.45
          ? `rgba(40,100,40,${0.08 + a() * 0.16})`
          : p < 0.8
            ? `rgba(180,215,120,${0.08 + a() * 0.14})`
            : `rgba(110,90,50,${0.05 + a() * 0.08})`;
      s.fillRect(a() * l, a() * c, 1, 2 + a() * 4);
    }
  });
  let r = lienzo(128, 256, (s, l, c) => {
    s.fillStyle = '#d8d8d8';
    s.fillRect(0, 0, l, c);
    for (let d = 0; d < l; d += 3) {
      s.fillStyle = `rgba(60,60,60,${0.05 + a() * 0.16})`;
      s.fillRect(d, 0, 1 + a() * 2, c);
    }
    for (let d = 0; d < 40; d++) {
      s.fillStyle = 'rgba(40,40,40,.18)';
      s.beginPath();
      s.ellipse(a() * l, a() * c, 2 + a() * 3, 6 + a() * 12, 0, 0, 7);
      s.fill();
    }
  });
  Ch = {
    estuco: e,
    zinc: t,
    acera: n,
    asfalto: i,
    pasto: o,
    madera: r,
  };
  return Ch;
}
function repetirTextura(a, e, t) {
  let n = a.clone();
  n.repeat.set(e, t);
  n.needsUpdate = true;
  return n;
}
function claveMaterial(a) {
  return JSON.stringify([
    a.type,
    a.map?.uuid ?? null,
    a.roughness,
    a.metalness,
    a.transparent,
    a.opacity,
    a.side,
    a.depthWrite,
    a.depthTest,
    a.emissive?.getHex(),
    a.emissiveIntensity,
    a.vertexColors,
    a.fog,
    a.flatShading,
    a.polygonOffset,
    a.polygonOffsetFactor,
    a.polygonOffsetUnits,
    a.envMapIntensity,
    a.toneMapped,
    a.alphaTest,
    a.blending,
  ]);
}
function materialVertexColor(a) {
  let e = a.clone();
  e.color.set(16777215);
  e.vertexColors = true;
  e.needsUpdate = true;
  return e;
}
function pintarGeometria(a, e, t) {
  let n = a.index ? a.toNonIndexed() : a.clone();
  for (let i of Object.keys(n.attributes)) {
    if (!['position', 'normal', 'uv', 'color'].includes(i)) {
      n.deleteAttribute(i);
    }
  }
  if (!n.attributes.uv) {
    n.setAttribute('uv', new Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
  }
  if (!n.attributes.normal) {
    n.computeVertexNormals();
  }
  if (t && !n.attributes.color) {
    let i = e.color ?? new Color(1, 1, 1);
    let o = n.attributes.position.count;
    let r = new Float32Array(o * 3);
    for (let s = 0; s < o; s++) {
      r[s * 3] = i.r;
      r[s * 3 + 1] = i.g;
      r[s * 3 + 2] = i.b;
    }
    n.setAttribute('color', new Float32BufferAttribute(r, 3));
  }
  if (!t) {
    n.deleteAttribute('color');
  }
  return n;
}
export { claveMaterial, materialVertexColor, pintarGeometria, repetirTextura, texturasBase };
