function crearColisiones(a, e, t, n) {
  let i = {};
  let o = {};
  return function (s, l) {
    for (let f of t) {
      let p = s.x - f.x;
      let x = s.z - f.z;
      let y = f.r + l;
      let m = p * p + x * x;
      if (m < y * y && m > 1e-9) {
        let h = y / Math.sqrt(m);
        s.x = f.x + p * h;
        s.z = f.z + x * h;
      }
    }
    a.aVia(s.x, s.z, i);
    let c = Math.max(n.d0, Math.min(n.d1, i.d));
    let u = Math.max(-n.a, Math.min(n.a, i.a));
    let d = c !== i.d || u !== i.a;
    i.d = c;
    i.a = u;
    for (let f of e) {
      if (i.d <= f.d0 - l || i.d >= f.d1 + l || i.a <= f.a0 - l || i.a >= f.a1 + l) {
        continue;
      }
      let p = i.d - (f.d0 - l);
      let x = f.d1 + l - i.d;
      let y = i.a - (f.a0 - l);
      let m = f.a1 + l - i.a;
      let h = Math.min(p, x, y, m);
      if (h === p) {
        i.d = f.d0 - l;
      } else if (h === x) {
        i.d = f.d1 + l;
      } else if (h === y) {
        i.a = f.a0 - l;
      } else {
        i.a = f.a1 + l;
      }
      d = true;
    }
    if (d) {
      a.en(i.d, i.a, o);
      s.x = o.x;
      s.z = o.z;
    }
    return s;
  };
}
export { crearColisiones };
