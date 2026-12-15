import { BufferGeometry, Color, Float32BufferAttribute } from 'three';
const Ud = new Color();
function constructorGeometria() {
  let a = [];
  let e = [];
  let t = [];
  let n = [];
  function i(d, f, p, x, y, m) {
    let h = a.length / 3;
    Ud.set(y);
    for (let _ of [d, f, p, x]) {
      a.push(_[0], _[1], _[2]);
      e.push(Ud.r, Ud.g, Ud.b);
    }
    if (m) {
      t.push(...m);
    } else {
      t.push(0, 0, 0, 0, 0, 0, 0, 0);
    }
    n.push(h, h + 1, h + 2, h, h + 2, h + 3);
  }
  function o(d, f, p, x, { techo = x, bahia = 0, piso = 3.2 } = {}) {
    for (let _ = 0; _ < 4; _++) {
      let b = d[_];
      let g = d[(_ + 1) % 4];
      let S = bahia ? Math.max(1, Math.round(Math.hypot(g[0] - b[0], g[1] - b[1]) / bahia)) : 0;
      let A = bahia ? Math.max(1, Math.round((p - f) / piso)) : 0;
      i([b[0], f, b[1]], [g[0], f, g[1]], [g[0], p, g[1]], [b[0], p, b[1]], x, [0, 0, S, 0, S, A, 0, A]);
    }
    i([d[0][0], p, d[0][1]], [d[1][0], p, d[1][1]], [d[2][0], p, d[2][1]], [d[3][0], p, d[3][1]], techo);
  }
  function r(d, f, p, x, y, m, h, _ = 0, b) {
    let g = Math.cos(_);
    let S = Math.sin(_);
    let A = x / 2;
    let T = m / 2;
    o(
      [
        [-A, -T],
        [-A, T],
        [A, T],
        [A, -T],
      ].map(([v, E]) => [d + v * g + E * S, p - v * S + E * g]),
      f,
      f + y,
      h,
      b,
    );
  }
  let s = (d, f, p, x, y) =>
    Array.from(
      {
        length: x,
      },
      (m, h) => {
        let _ = y - (h * 2 * Math.PI) / x;
        return [d + p * Math.cos(_), f + p * Math.sin(_)];
      },
    );
  function l(d, f, p, x, y, m, h, _ = h, b = 0) {
    let g = s(d, f, p, x, b);
    for (let S = 0; S < x; S++) {
      let A = g[S];
      let T = g[(S + 1) % x];
      i([A[0], y, A[1]], [T[0], y, T[1]], [T[0], m, T[1]], [A[0], m, A[1]], h);
    }
    for (let S = 1; S < x - 1; S++) {
      i([g[0][0], m, g[0][1]], [g[S][0], m, g[S][1]], [g[S + 1][0], m, g[S + 1][1]], [g[S + 1][0], m, g[S + 1][1]], _);
    }
  }
  function c(d, f, p, x, y, m, h, _ = 0) {
    let b = s(d, f, p, x, _);
    let g = [d, y + m, f];
    for (let S = 0; S < x; S++) {
      let A = b[S];
      let T = b[(S + 1) % x];
      i([A[0], y, A[1]], [T[0], y, T[1]], g, g, h);
    }
  }
  function u() {
    let d = new BufferGeometry();
    d.setAttribute('position', new Float32BufferAttribute(a, 3));
    d.setAttribute('color', new Float32BufferAttribute(e, 3));
    d.setAttribute('uv', new Float32BufferAttribute(t, 2));
    d.setIndex(n);
    d.computeVertexNormals();
    return d;
  }
  return {
    quad: i,
    prisma: o,
    caja: r,
    poligono: l,
    cono: c,
    geometria: u,
  };
}
export { constructorGeometria };
