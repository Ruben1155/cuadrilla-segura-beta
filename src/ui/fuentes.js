import montserrat500 from '../recursos/montserrat-500.woff2';
import montserrat700 from '../recursos/montserrat-700.woff2';
import montserrat800 from '../recursos/montserrat-800.woff2';
import montserrat900 from '../recursos/montserrat-900.woff2';
const fuentesListas = Promise.all(
  [
    [montserrat500, 500],
    [montserrat700, 700],
    [montserrat800, 800],
    [montserrat900, 900],
  ].map(([a, e]) =>
    new FontFace('Montserrat', `url(${a})`, {
      weight: String(e),
    })
      .load()
      .then(t => document.fonts.add(t))
      .catch(() => {}),
  ),
);
function lienzoNitido(a, e, t) {
  let n = () => {
    let i = a.getContext('2d');
    i.setTransform(1, 0, 0, 1, 0, 0);
    i.setLineDash([]);
    i.globalAlpha = 1;
    i.clearRect(0, 0, a.width, a.height);
    t(i);
    if (e) {
      e.needsUpdate = true;
    }
  };
  n();
  fuentesListas.then(n);
}
export { fuentesListas, lienzoNitido };
