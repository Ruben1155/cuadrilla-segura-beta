import { BufferAttribute, IcosahedronGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const azar = a => () => {
  a = (a + 1831565813) | 0;
  let e = Math.imul(a ^ (a >>> 15), a | 1);
  e = (e + Math.imul(e ^ (e >>> 7), e | 61)) ^ e;
  return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
};
function Od() {
  let a = azar(11);
  let e = [];
  for (let n = 0; n < 6; n++) {
    let i = (n / 6) * 6.283;
    let o = n ? 0.58 : 0;
    let r = (0.58 + a() * 0.2) * (n ? 1 : 1.15);
    let s = new IcosahedronGeometry(r, 0)
      .rotateX(a() * 3)
      .rotateY(a() * 3)
      .translate(Math.cos(i) * o, (n % 2 ? 0.22 : -0.08) + (n ? 0 : 0.12), Math.sin(i) * o)
      .toNonIndexed();
    let l = [1, 0.86, 0.74][n % 3];
    let c = new Float32Array(s.attributes.position.count * 3).fill(l);
    s.setAttribute('color', new BufferAttribute(c, 3));
    s.deleteAttribute('uv');
    e.push(s);
  }
  let t = mergeGeometries(e);
  t.computeVertexNormals();
  return t;
}
export { Od, azar };
