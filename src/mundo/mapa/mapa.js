import { LUGARES, au } from './lugares.js';
function crearMapa(a, e, t, n = []) {
  let i = [...t.rutas, ...n];
  let { w: o, h: r, paso, x0, z0 } = e;
  let u = document.createElement('canvas');
  u.width = o;
  u.height = r;
  let d = u.getContext('2d');
  let f = d.createImageData(o, r);
  let p = f.data;
  for (let P = 0; P < r; P++) {
    for (let G = 0; G < o; G++) {
      let N = P * o + G;
      let L = a[N];
      let V = au.length - 2;
      while (V > 0 && L < au[V][0]) {
        V--;
      }
      let Y = au[V];
      let U = au[V + 1];
      let W = Math.max(0, Math.min(1, (L - Y[0]) / (U[0] - Y[0])));
      let C =
        L > 0
          ? Math.max(
              0.55,
              Math.min(1.3, 1 + ((a[N - 1] ?? L) - (a[N + 1] ?? L) + (a[N - o] ?? L) - (a[N + o] ?? L)) / 520),
            )
          : 1;
      for (let $ = 0; $ < 3; $++) {
        p[N * 4 + $] = Math.min(255, (Y[$ + 1] + (U[$ + 1] - Y[$ + 1]) * W) * C);
      }
      p[N * 4 + 3] = 255;
    }
  }
  d.putImageData(f, 0, 0);
  let x = P => (P - x0) / paso;
  let y = P => (P - z0) / paso;
  d.lineJoin = d.lineCap = 'round';
  for (let [P, G] of [
    [3.2, 'rgba(40,30,20,.75)'],
    [1.6, '#F6E7A8'],
  ]) {
    d.lineWidth = P;
    d.strokeStyle = G;
    for (let N of t.rutas) {
      d.beginPath();
      for (let L = 0; L < N.X.length; L += 3) {
        d.lineTo(x(N.X[L]), y(N.Z[L]));
      }
      d.lineTo(x(N.X.at(-1)), y(N.Z.at(-1)));
      d.stroke();
    }
  }
  d.font = '600 11px system-ui, Arial, sans-serif';
  d.textBaseline = 'middle';
  d.lineWidth = 3;
  for (let P of Object.values(LUGARES)) {
    let G = x((P.lon - e.lon0) * e.kx);
    let N = y(-(P.lat - e.lat0) * e.kz);
    let L = P.n.split(' · ')[0];
    d.fillStyle = P.r ? '#fff' : '#FFD627';
    d.strokeStyle = 'rgba(0,20,40,.85)';
    d.beginPath();
    d.arc(G, N, P.r ? 3 : 2.4, 0, 7);
    d.fill();
    d.stroke();
    let V = G > o - 110;
    d.textAlign = V ? 'right' : 'left';
    d.strokeText(L, G + (V ? -6 : 6), N);
    d.fillText(L, G + (V ? -6 : 6), N);
  }
  let m = {
    cx: o / 2,
    cy: r / 2,
    z: 1,
  };
  let h = () => {
    m.cx = Math.max(0, Math.min(o, m.cx));
    m.cy = Math.max(0, Math.min(r, m.cy));
  };
  let _ = (P, G) => [m.cx + (P - o / 2) / m.z, m.cy + (G - r / 2) / m.z];
  let b = () => {
    m.cx = o / 2;
    m.cy = r / 2;
    m.z = 1;
  };
  let g = (P, G = o / 2, N = r / 2) => {
    let [L, V] = _(G, N);
    m.z = Math.max(1, Math.min(12, m.z * P));
    m.cx = L - (G - o / 2) / m.z;
    m.cy = V - (N - r / 2) / m.z;
    h();
  };
  let S = (P, G) => {
    m.cx -= P / m.z;
    m.cy -= G / m.z;
    h();
  };
  let A = (P, G) => {
    let [N, L] = _(P, G);
    return {
      x: x0 + N * paso,
      z: z0 + L * paso,
    };
  };
  let T = (P, G, N, L = 14) => Math.hypot((N.x - x0) / paso - _(P, G)[0], (N.z - z0) / paso - _(P, G)[1]) * m.z < L;
  function v(P, G, N) {
    P.width = o;
    P.height = r;
    let L = P.getContext('2d');
    L.save();
    L.translate(o / 2, r / 2);
    L.scale(m.z, m.z);
    L.translate(-m.cx, -m.cy);
    L.drawImage(u, 0, 0);
    if (N?.length > 1) {
      M(L, N, x, y, 5.5 / m.z, '#FF2FA0', 8 / m.z);
    }
    for (let V of [...G].reverse()) {
      I(L, x(V.x), y(V.z), V, 1 / m.z);
    }
    L.restore();
  }
  function E(P, G, N, L, V, Y = 0) {
    let U = P.width;
    let W = U / 2 / G;
    let C = P.getContext('2d');
    let $ = Le => U / 2 + (Le - N.x) * W;
    let le = Le => U / 2 + (Le - N.z) * W;
    let be = Math.cos(Y);
    let Oe = Math.sin(Y);
    C.clearRect(0, 0, U, U);
    C.fillStyle = '#00305A';
    C.fillRect(0, 0, U, U);
    C.lineJoin = C.lineCap = 'round';
    C.save();
    C.translate(U / 2, U / 2);
    C.rotate(Y);
    C.translate(-U / 2, -U / 2);
    let Re = G * 1.3;
    for (let [Le, oe] of [
      [U / 30, 'rgba(0,12,26,.8)'],
      [U / 62, '#F6E7A8'],
    ]) {
      C.lineWidth = Le;
      C.strokeStyle = oe;
      C.beginPath();
      for (let me of i) {
        let Ie = false;
        for (let Ge = 0; Ge < me.X.length; Ge++) {
          let J = Math.abs(me.X[Ge] - N.x) < Re && Math.abs(me.Z[Ge] - N.z) < Re;
          if (J) {
            C[Ie ? 'lineTo' : 'moveTo']($(me.X[Ge]), le(me.Z[Ge]));
          }
          Ie = J;
        }
      }
      C.stroke();
    }
    if (V?.length > 1) {
      M(C, V, $, le, U / 36, '#FF2FA0', U / 24);
    }
    C.restore();
    for (let Le of [...L].reverse()) {
      let oe = $(Le.x) - U / 2;
      let me = le(Le.z) - U / 2;
      let Ie = U / 2 + oe * be - me * Oe;
      let Ge = U / 2 + oe * Oe + me * be;
      let J = Math.hypot(Ie - U / 2, Ge - U / 2);
      let xe = U / 2 - U / 17;
      if (J > xe) {
        if (!Le.pin) {
          continue;
        }
        Ie = U / 2 + ((Ie - U / 2) * xe) / J;
        Ge = U / 2 + ((Ge - U / 2) * xe) / J;
      }
      I(
        C,
        Ie,
        Ge,
        Le.rumbo === undefined
          ? Le
          : {
              ...Le,
              rumbo: Le.rumbo - Y,
            },
        U / 170,
      );
    }
    C.fillStyle = '#fff';
    C.font = `800 ${U / 12}px system-ui, sans-serif`;
    C.textAlign = 'center';
    C.textBaseline = 'middle';
    C.fillText('N', U / 2 + U * 0.4 * Oe, U / 2 - U * 0.4 * be);
  }
  let M = (P, G, N, L, V, Y, U) => {
    P.lineJoin = P.lineCap = 'round';
    P.beginPath();
    G.forEach(([W, C], $) => P[$ ? 'lineTo' : 'moveTo'](N(W), L(C)));
    P.lineWidth = U;
    P.strokeStyle = '#00182F';
    P.stroke();
    P.lineWidth = V;
    P.strokeStyle = Y;
    P.stroke();
  };
  function I(P, G, N, L, V) {
    if (L.icono) {
      P.save();
      P.font = `${V * 14}px system-ui, sans-serif`;
      P.textAlign = 'center';
      P.textBaseline = 'middle';
      P.fillText(L.icono, G, N);
      P.restore();
      return;
    }
    P.save();
    P.translate(G, N);
    P.scale(V, V);
    P.fillStyle = L.color;
    P.strokeStyle = L.pin ? '#fff' : '#00182F';
    P.lineWidth = 2;
    if (L.rumbo !== undefined) {
      P.rotate(-L.rumbo + Math.PI);
      P.beginPath();
      P.moveTo(0, -9);
      P.lineTo(6, 7);
      P.lineTo(0, 3.5);
      P.lineTo(-6, 7);
      P.closePath();
    } else {
      P.beginPath();
      P.arc(0, 0, L.pin ? 7 : 4.5, 0, 7);
    }
    P.stroke();
    P.fill();
    P.restore();
  }
  return {
    dibujar: v,
    mini: E,
    zoom: g,
    pan: S,
    aMundo: A,
    toca: T,
    reiniciar: b,
  };
}
function crearGrafoRutas(a, e = 15) {
  let t = [];
  let n = [];
  let i = [];
  let o = [];
  let r = new Map();
  let s = (c, u) => c * 100003 + u;
  let l = (c, u) => {
    let d = Math.hypot(t[c] - t[u], n[c] - n[u]);
    o[c].push([u, d]);
    o[u].push([c, d]);
  };
  a.forEach((c, u) => {
    for (let d = 0; d < c.X.length; d++) {
      let f = t.length;
      let p = Math.floor(c.X[d] / e);
      let x = Math.floor(c.Z[d] / e);
      t.push(c.X[d]);
      n.push(c.Z[d]);
      i.push(u);
      o.push([]);
      if (d) {
        l(f - 1, f);
      }
      for (let y = -1; y <= 1; y++) {
        for (let m = -1; m <= 1; m++) {
          for (let h of r.get(s(p + y, x + m)) ?? []) {
            if (i[h] !== u && Math.hypot(t[h] - c.X[d], n[h] - c.Z[d]) < e) {
              l(f, h);
            }
          }
        }
      }
      if (!r.has(s(p, x))) {
        r.set(s(p, x), []);
      }
      r.get(s(p, x)).push(f);
    }
  });
  return {
    nx: t,
    nz: n,
    ady: o,
  };
}
const ox = (a, e, t) => {
  let n = 0;
  let i = Infinity;
  for (let o = 0; o < a.nx.length; o++) {
    let r = (a.nx[o] - e) ** 2 + (a.nz[o] - t) ** 2;
    if (r < i) {
      i = r;
      n = o;
    }
  }
  return n;
};
function rutaEntre(a, e, t, n, i) {
  if (!a.nx.length) {
    return null;
  }
  let o = ox(a, e, t);
  let r = ox(a, n, i);
  let s = a.nx.length;
  let l = new Float64Array(s).fill(Infinity);
  let c = new Int32Array(s).fill(-1);
  let u = y => Math.hypot(a.nx[y] - a.nx[r], a.nz[y] - a.nz[r]);
  let d = [[u(o), o]];
  let f = y => {
    while (y > 0) {
      let m = (y - 1) >> 1;
      if (d[m][0] <= d[y][0]) {
        break;
      }
      [d[m], d[y]] = [d[y], d[m]];
      y = m;
    }
  };
  let p = y => {
    while (true) {
      let m = y;
      for (let h of [y * 2 + 1, y * 2 + 2]) {
        if (h < d.length && d[h][0] < d[m][0]) {
          m = h;
        }
      }
      if (m === y) {
        return;
      }
      [d[m], d[y]] = [d[y], d[m]];
      y = m;
    }
  };
  for (l[o] = 0; d.length;) {
    let [y, m] = d[0];
    let h = d.pop();
    if (d.length) {
      d[0] = h;
      p(0);
    }
    if (m === r) {
      break;
    }
    if (!(y > l[m] + u(m) + 1e-9)) {
      for (let [_, b] of a.ady[m]) {
        if (l[m] + b < l[_]) {
          l[_] = l[m] + b;
          c[_] = m;
          d.push([l[_] + u(_), _]);
          f(d.length - 1);
        }
      }
    }
  }
  if (!Number.isFinite(l[r])) {
    return null;
  }
  let x = [];
  for (let y = r; y >= 0; y = c[y]) {
    x.push([a.nx[y], a.nz[y]]);
  }
  x.reverse();
  return {
    pts: x,
    dist: l[r] + Math.hypot(a.nx[o] - e, a.nz[o] - t) + Math.hypot(a.nx[r] - n, a.nz[r] - i),
  };
}
export { crearGrafoRutas, crearMapa, rutaEntre };
