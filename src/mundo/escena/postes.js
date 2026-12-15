const Eg = [6.3, 6.48, 6.66];
function Lr(a, e, t, n, i, o = 0) {
  let r = Math.cos(t);
  let s = Math.sin(t);
  return [a + n * r + o * s, i, e - n * s + o * r];
}
function Zs(a, e, t = Eg) {
  let n = -e * 0.3;
  let i = -e * 0.22;
  return [
    [-0.9, a - 0.2, 0.8, 4870230],
    [0.9, a - 0.2, 0.8, 4870230],
    [0, a + 0.35, 0.8, 4870230],
    [n, a - 2.3, 0.5, 1710878],
    [n, a - 2.5, 0.5, 1710878],
    [n, a - 2.7, 0.5, 1710878],
    [n, a - 3, 0.5, 9080982],
    ...t.map(o => [i, o, 0.55, 921361]),
  ];
}
function Fr(a, e, t, n, i, o, r) {
  let s = [t[0] - e[0], t[1] - e[1], t[2] - e[2]];
  let l = [n[0] - e[0], n[1] - e[1], n[2] - e[2]];
  let c = [s[1] * l[2] - s[2] * l[1], s[2] * l[0] - s[0] * l[2], s[0] * l[1] - s[1] * l[0]];
  if (c[0] * ((e[0] + n[0]) / 2 - o[0]) + c[1] * ((e[1] + n[1]) / 2 - o[1]) + c[2] * ((e[2] + n[2]) / 2 - o[2]) >= 0) {
    a.quad(e, t, n, i, r);
  } else {
    a.quad(i, n, t, e, r);
  }
}
function ka(a, [e, t, n], i, o, r, s, l, c, u = 8) {
  let d = Math.cos(i);
  let f = Math.sin(i);
  let p = [];
  let x = [];
  for (let m = 0; m < u; m++) {
    let h = Math.cos((m * 6.2832) / u);
    let _ = Math.sin((m * 6.2832) / u);
    if (o === 'y') {
      p.push([e + s * h, t, n + s * _]);
      x.push([e + l * h, t + r, n + l * _]);
    } else {
      let b = (g, S) => [e + g * h * d + S * f, t + g * _, n - g * h * f + S * d];
      p.push(b(s, -r / 2));
      x.push(b(l, r / 2));
    }
  }
  let y = o === 'y' ? [e, t + r / 2, n] : [e, t, n];
  for (let m = 0; m < u; m++) {
    Fr(a, p[m], p[(m + 1) % u], x[(m + 1) % u], x[m], y, c);
  }
  for (let m = 1; m < u - 2; m += 2) {
    for (let h of [p, x]) {
      Fr(a, h[0], h[m], h[m + 1], h[m + 2], y, c);
    }
  }
}
function TS(a, e, t, n, i, o) {
  let r = [t[0] - e[0], t[1] - e[1], t[2] - e[2]];
  let s = Math.hypot(...r);
  let l = r.map(y => y / s);
  let c = [Math.cos(o), 0, -Math.sin(o)];
  let u = [l[1] * c[2] - l[2] * c[1], l[2] * c[0] - l[0] * c[2], l[0] * c[1] - l[1] * c[0]];
  let d = y =>
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([m, h]) => [0, 1, 2].map(_ => y[_] + ((m * c[_] + h * u[_]) * n) / 2));
  let f = d(e);
  let p = d(t);
  let x = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, (e[2] + t[2]) / 2];
  for (let y = 0; y < 4; y++) {
    Fr(a, f[y], f[(y + 1) % 4], p[(y + 1) % 4], p[y], x, i);
  }
  Fr(a, ...f, x, i);
  Fr(a, ...p, x, i);
}
function AS(a, [e, t, n], i, o, r, s = 0.022, l = 12) {
  let c = u =>
    [
      [-s, o + s],
      [s, o + s],
      [s, o - s],
      [-s, o - s],
    ].map(([d, f]) => Lr(e, n, i, d, t + f * Math.sin(u), f * Math.cos(u)));
  for (let u = 0; u < l; u++) {
    let d = c((u * 6.2832) / l);
    let f = c(((u + 1) * 6.2832) / l);
    let p = Lr(e, n, i, 0, t + o * Math.sin(((u + 0.5) * 6.2832) / l), o * Math.cos(((u + 0.5) * 6.2832) / l));
    for (let x = 0; x < 4; x++) {
      Fr(a, d[x], d[(x + 1) % 4], f[(x + 1) % 4], f[x], p, r);
    }
  }
}
const wS = 10134440;
const Cf = 1776671;
const Hd = 15910144;
function crearPoste(a, e, t, n, i, o = {}) {
  let { H: r = 11, calle = -1, tel = Eg, extra = false } = o;
  let u = -calle * 0.3;
  let d = -calle * 0.22;
  let f = (b, g, S = 0) => Lr(e, t, i, b, g, S);
  let p = (b, g, S, A, T, v, E) => {
    let M = f(b, 0, S);
    a.caja(M[0], g, M[2], A, T, v, E, i);
  };
  let x = r - n;
  let y = b => 0.19 - ((b - n) * 0.09) / x;
  if (!extra) {
    if (o.metal) {
      ka(a, [e, n, t], i, 'y', 1, 0.24, 0.22, 11117980, 10);
      ka(a, [e, n + 1, t], i, 'y', x - 1, 0.14, 0.08, 9212569, 10);
    } else {
      ka(a, [e, n, t], i, 'y', x, 0.19, 0.1, 11117980, 10);
    }
    if (o.franja) {
      [
        [1.2, Hd],
        [1.6, 1579034],
        [2, Hd],
      ].forEach(([b, g]) => ka(a, [e, n + b, t], i, 'y', 0.4, y(n + b) + 0.006, y(n + b + 0.4) + 0.006, g, 10));
    }
    p(0, r - 0.55, 0, 2.2, 0.09, 0.1, 8022616);
    for (let b of [-0.9, 0.9]) {
      ka(a, f(b, r - 0.46), i, 'y', 0.2, 0.035, 0.055, 13619919, 6);
    }
    ka(a, [e, r, t], i, 'y', 0.24, 0.035, 0.055, 13619919, 6);
    p(u / 2, r - 2.55, 0, Math.abs(u), 0.05, 0.08, 7041141);
    p(u, r - 3.15, 0, 0.05, 0.95, 0.05, 7041141);
    for (let b of [2.3, 2.5, 2.7, 3]) {
      p(u, r - b - 0.04, 0, 0.09, 0.08, 0.12, 13619919);
    }
    p(d / 2, tel[1] - 0.025, 0, Math.abs(d), 0.05, 0.06, 7041141);
    p(d, tel[0] - 0.12, 0, 0.05, tel[2] - tel[0] + 0.24, 0.05, 7041141);
    for (let b of tel) {
      p(d, b - 0.035, 0, 0.07, 0.07, 0.16, 2961203);
    }
    p(-calle * 0.165, 2.2, 0, 0.02, 0.16, 0.2, 15592934);
  }
  if (o.trafo) {
    let b = calle * 0.42;
    p(calle * 0.21, r - 1.48, 0, 0.42, 0.06, 0.08, 7041141);
    p(b, r - 1.48, 0, 0.08, 0.06, 0.9, 7041141);
    ka(a, f(b, r - 3.3), i, 'y', 0.85, 0.27, 0.27, wS, 10);
    ka(a, f(b, r - 2.45), i, 'y', 0.06, 0.29, 0.29, 6186603, 10);
    for (let g of [-0.2, 0, 0.2]) {
      ka(a, f(b, r - 2.39, g), i, 'y', 0.14, 0.025, 0.025, 2829099, 6);
      ka(a, f(b, r - 1.9, g), i, 'y', 0.42, 0.04, 0.04, 13218426, 6);
      p(b, r - 2.25, g, 0.025, 0.35, 0.025, Cf);
    }
  }
  if (o.luminaria) {
    p(calle * 0.8, r - 2, 0, 1.6, 0.07, 0.07, 6712176);
    p(calle * 1.7, r - 2.08, 0, 0.55, 0.1, 0.24, 8028036);
    p(calle * 1.7, r - 2.1, 0, 0.5, 0.02, 0.2, 16773560);
  }
  if (o.calco) {
    for (let b of tel) {
      for (let g of [-0.3, 0.3]) {
        p(d, b - 0.026, g, 0.052, 0.052, 0.1, Hd);
      }
    }
  }
  if (o.cierre) {
    ka(a, f(d, tel[1] + 0.02, 0.75), i, 'z', 0.5, 0.07, 0.07, Cf, 8);
  }
  if (o.nap) {
    p(d, tel[0] - 0.44, -0.8, 0.2, 0.3, 0.38, 3027253);
  }
  if (o.reserva) {
    for (let b of [-1.5, 1.5]) {
      AS(a, f(d, tel[0] - 0.21, b), i, 0.23, Cf);
    }
  }
  if (!o.retenida) {
    return null;
  }
  let m = f(0, 6.9, -0.05);
  let h = f(0, n, -3.2);
  let _ = b => [m[0] + (h[0] - m[0]) * b, m[1] + (h[1] - m[1]) * b, m[2] + (h[2] - m[2]) * b];
  TS(a, _(0.65), _(0.95), 0.1, Hd, i);
  return [m, h];
}
export { Lr, Zs, crearPoste };
