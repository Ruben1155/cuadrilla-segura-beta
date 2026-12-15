import { BufferAttribute, BufferGeometry, Color, Mesh, MeshStandardMaterial } from 'three';
const FS = 8;
const Nr = 60;
const Wd = 46;
const MEDIO = 3.6;
const NS = 15;
function crearCarreteras(a, e, t, n = []) {
  let i = a.map(h => {
    let _ = h.puntos;
    let b = [];
    let g = [];
    for (let v = 0; v < _.length - 1; v++) {
      let E = _[Math.max(0, v - 1)];
      let M = _[v];
      let I = _[v + 1];
      let P = _[Math.min(_.length - 1, v + 2)];
      let G = Math.max(1, Math.ceil(Math.hypot(I[0] - M[0], I[1] - M[1]) / FS));
      for (let N = 0; N < G; N++) {
        let L = N / G;
        let V = L * L;
        let Y = V * L;
        b.push(
          (M[0] * 2 +
            (I[0] - E[0]) * L +
            (E[0] * 2 - M[0] * 5 + I[0] * 4 - P[0]) * V +
            (M[0] * 3 - E[0] - I[0] * 3 + P[0]) * Y) *
            0.5,
        );
        g.push(
          (M[1] * 2 +
            (I[1] - E[1]) * L +
            (E[1] * 2 - M[1] * 5 + I[1] * 4 - P[1]) * V +
            (M[1] * 3 - E[1] - I[1] * 3 + P[1]) * Y) *
            0.5,
        );
      }
    }
    b.push(_.at(-1)[0]);
    g.push(_.at(-1)[1]);
    let S = b.length;
    let A = b.map((v, E) => Math.max(t + 1.5, e(v, g[E])));
    let T = new Uint8Array(S);
    if (h.y0 !== undefined) {
      A[0] = h.y0;
      T[0] = 1;
    }
    for (let v = 0; v < S; v++) {
      for (let E of n) {
        if (Math.hypot(b[v] - E.x, g[v] - E.z) < E.r * 0.6) {
          A[v] = Math.max(t + 1.5, E.y);
          T[v] = 1;
        }
      }
    }
    T[S - 1] = 1;
    return {
      n: h.n,
      X: b,
      Z: g,
      Y: A,
      fijo: T,
    };
  });
  let o = ({ X: h, Y: _, Z: b, fijo }) => {
    let S = 0;
    let A = h.length;
    for (let T = 1; T < A - 1; T++) {
      if (!fijo[T]) {
        _[T] = Math.max(t + 1.5, (_[T - 1] + _[T] * 2 + _[T + 1]) / 4);
      }
    }
    for (let T = 1; T < A; T++) {
      S = Math.max(S, Math.abs(_[T] - _[T - 1]) / Math.hypot(h[T] - h[T - 1], b[T] - b[T - 1]));
    }
    return S;
  };
  for (let h of i) {
    for (let _ = 0; _ < 6000 && (!(o(h) < 0.13) || !(_ > 20)); _++);
  }
  let r = [];
  let s = 0;
  for (let h of i) {
    r.push(s);
    s += h.X.length;
  }
  let l = Array.from(
    {
      length: s,
    },
    (h, _) => _,
  );
  let c = h => (l[h] === h ? h : (l[h] = c(l[h])));
  for (let h = 0; h < i.length; h++) {
    for (let _ = h + 1; _ < i.length; _++) {
      for (let b = 0; b < i[h].X.length; b++) {
        for (let g = 0; g < i[_].X.length; g++) {
          if (Math.hypot(i[h].X[b] - i[_].X[g], i[h].Z[b] - i[_].Z[g]) < NS) {
            l[c(r[h] + b)] = c(r[_] + g);
          }
        }
      }
    }
  }
  let u = new Map();
  i.forEach((h, _) =>
    h.X.forEach((b, g) => {
      let S = c(r[_] + g);
      (u.get(S) || u.set(S, []).get(S)).push([h, g]);
    }),
  );
  let d = [...u.values()].filter(h => new Set(h.map(_ => _[0])).size > 1);
  let f = () => {
    for (let h of d) {
      let _ = h.filter(([g, S]) => g.fijo[S]);
      let b = (_.length ? _ : h).reduce((g, [S, A]) => g + S.Y[A], 0) / (_.length || h.length);
      for (let [g, S] of h) {
        if (!g.fijo[S]) {
          g.Y[S] = b;
        }
      }
    }
  };
  for (let h = 0; h < 8000; h++) {
    let _ = 0;
    for (let b of i) {
      _ = Math.max(_, o(b));
    }
    f();
    if (_ < 0.13 && h > 20) {
      break;
    }
  }
  let p = i.map(h => {
    let { X: _, Z: b, Y: g } = h;
    let S = _.length;
    let A = new Array(S);
    let T = new Array(S);
    for (let v = 0; v < S; v++) {
      let E = Math.max(0, v - 1);
      let M = Math.min(S - 1, v + 1);
      let I = Math.hypot(_[M] - _[E], b[M] - b[E]) || 1;
      A[v] = (b[M] - b[E]) / I;
      T[v] = -(_[M] - _[E]) / I;
    }
    return {
      n: h.n,
      X: _,
      Z: b,
      Y: g,
      NX: A,
      NZ: T,
    };
  });
  let x = new Map();
  let y = (h, _) => (h + 2048) * 4096 + (_ + 2048);
  p.forEach((h, _) => {
    for (let b = 0; b < h.X.length - 1; b++) {
      let g = Math.floor((Math.min(h.X[b], h.X[b + 1]) - Wd) / Nr);
      let S = Math.floor((Math.max(h.X[b], h.X[b + 1]) + Wd) / Nr);
      let A = Math.floor((Math.min(h.Z[b], h.Z[b + 1]) - Wd) / Nr);
      let T = Math.floor((Math.max(h.Z[b], h.Z[b + 1]) + Wd) / Nr);
      for (let v = g; v <= S; v++) {
        for (let E = A; E <= T; E++) {
          let M = y(v, E);
          let I = x.get(M);
          if (!I) {
            x.set(M, (I = []));
          }
          I.push(_, b);
        }
      }
    }
  });
  function m(h, _, b) {
    b.dist = Infinity;
    let g = x.get(y(Math.floor(h / Nr), Math.floor(_ / Nr)));
    if (!g) {
      return b;
    }
    for (let S = 0; S < g.length; S += 2) {
      let A = p[g[S]];
      let T = g[S + 1];
      let v = A.X[T];
      let E = A.Z[T];
      let M = A.X[T + 1] - v;
      let I = A.Z[T + 1] - E;
      let P = M * M + I * I;
      let G = Math.max(0, Math.min(1, ((h - v) * M + (_ - E) * I) / P));
      let N = Math.hypot(h - v - M * G, _ - E - I * G);
      if (N < b.dist) {
        let L = Math.sqrt(P);
        b.dist = N;
        b.y = A.Y[T] + (A.Y[T + 1] - A.Y[T]) * G;
        b.ruta = g[S];
        b.tx = M / L;
        b.tz = I / L;
      }
    }
    return b;
  }
  return {
    rutas: p,
    cerca: m,
    MEDIO,
  };
}
function crearLineasVia(a, e = 1500) {
  let t = new Float32Array(e * 2 * 12);
  let n = new Float32Array(e * 2 * 12);
  let i = new Float32Array(e * 2 * 12);
  let o = new Uint32Array(e * 2 * 6);
  for (let p = 0; p < e * 2; p++) {
    o.set([p * 4, p * 4 + 1, p * 4 + 2, p * 4, p * 4 + 2, p * 4 + 3], p * 6);
    for (let x = 0; x < 4; x++) {
      i[p * 12 + x * 3 + 1] = 1;
    }
  }
  let r = new BufferGeometry();
  r.setAttribute('position', new BufferAttribute(t, 3));
  r.setAttribute('color', new BufferAttribute(n, 3));
  r.setAttribute('normal', new BufferAttribute(i, 3));
  r.setIndex(new BufferAttribute(o, 1));
  let s = new Mesh(
    r,
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
    }),
  );
  s.frustumCulled = false;
  s.receiveShadow = true;
  let l = new Color(3882564);
  let c = new Color(14924079);
  let u = 0;
  function d(p, x, y, m, h, _) {
    if (u >= e * 2) {
      return;
    }
    let b = u++ * 12;
    let g = x + 1;
    let S = [
      [x, y],
      [g, y],
      [g, m],
      [x, m],
    ];
    for (let A = 0; A < 4; A++) {
      let [T, v] = S[A];
      t[b + A * 3] = p.X[T] + p.NX[T] * v;
      t[b + A * 3 + 1] = p.Y[T] + h;
      t[b + A * 3 + 2] = p.Z[T] + p.NZ[T] * v;
      n[b + A * 3] = _.r;
      n[b + A * 3 + 1] = _.g;
      n[b + A * 3 + 2] = _.b;
    }
  }
  function f(p, x, y) {
    u = 0;
    for (let m of a.rutas) {
      for (let h = 0; h < m.X.length - 1; h++) {
        if (!(Math.abs(m.X[h] - p) > y) && !(Math.abs(m.Z[h] - x) > y)) {
          d(m, h, -a.MEDIO, a.MEDIO, 0.12, l);
          if (h % 2 === 0) {
            d(m, h, -0.09, 0.09, 0.15, c);
          }
        }
      }
    }
    r.setDrawRange(0, u * 6);
    r.attributes.position.needsUpdate = r.attributes.color.needsUpdate = true;
  }
  return {
    malla: s,
    rehacer: f,
  };
}
export { crearCarreteras, crearLineasVia };
