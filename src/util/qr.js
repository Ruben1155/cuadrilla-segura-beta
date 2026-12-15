import qrcode from 'qrcode-generator';
function matrizQr(a, e = 'M') {
  let t = qrcode(0, e);
  t.addData(a);
  t.make();
  let n = t.getModuleCount();
  return Array.from(
    {
      length: n,
    },
    (i, o) =>
      Array.from(
        {
          length: n,
        },
        (r, s) => t.isDark(o, s),
      ),
  );
}
function svgQr(a, { margen = 2, color = '#0A2342', fondo = '#FFFFFF', clase = '' } = {}) {
  let o = matrizQr(a);
  let r = o.length;
  let s = r + margen * 2;
  let l = '';
  o.forEach((c, d) =>
    c.forEach((p, u) => {
      if (p) {
        l += `M${u + margen} ${d + margen}h1v1h-1z`;
      }
    }),
  );
  return `<svg class="${clase}" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="C\xF3digo QR: ${a}">
    <rect width="${s}" height="${s}" fill="${fondo}"/><path d="${l}" fill="${color}"/></svg>`;
}
export { matrizQr, svgQr };
