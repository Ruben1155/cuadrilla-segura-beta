function crearVia(a) {
  let e = [];
  let t = 0;
  for (let r = 0; r < a.length - 1; r++) {
    let [s, l] = a[r];
    let [c, u] = a[r + 1];
    let d = Math.hypot(c - s, u - l);
    e.push({
      x0: s,
      z0: l,
      tx: (c - s) / d,
      tz: (u - l) / d,
      l: d,
      d0: t,
    });
    t += d;
  }
  let n = r => {
    let s = e[0];
    for (let l of e) {
      if (l.d0 <= r) {
        s = l;
      } else {
        break;
      }
    }
    return s;
  };
  function i(r, s = 0, l = {}) {
    let c = n(r);
    let u = r - c.d0;
    l.x = c.x0 + c.tx * u + c.tz * s;
    l.z = c.z0 + c.tz * u - c.tx * s;
    l.tx = c.tx;
    l.tz = c.tz;
    return l;
  }
  function o(r, s, l = {}) {
    let c = Infinity;
    for (let u = 0; u < e.length; u++) {
      let d = e[u];
      let f = r - d.x0;
      let p = s - d.z0;
      let x = f * d.tx + p * d.tz;
      if (u > 0) {
        x = Math.max(0, x);
      }
      if (u < e.length - 1) {
        x = Math.min(d.l, x);
      }
      let y = f - d.tx * x;
      let m = p - d.tz * x;
      let h = y * y + m * m;
      if (h < c) {
        c = h;
        l.d = d.d0 + x;
        l.a = y * d.tz - m * d.tx;
      }
    }
    return l;
  }
  return {
    largo: t,
    en: i,
    aVia: o,
  };
}
export { crearVia };
