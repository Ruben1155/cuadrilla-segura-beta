const crearElemento = (a, e = '', t = '') => {
  let n = document.createElement(a);
  if (e) {
    n.className = e;
  }
  if (t) {
    n.innerHTML = t;
  }
  return n;
};
const barajar = a => {
  let e = [...a];
  for (let t = e.length - 1; t > 0; t--) {
    let n = Math.floor(Math.random() * (t + 1));
    [e[t], e[n]] = [e[n], e[t]];
  }
  return e;
};
const LETRAS = 'ABCD';
const MODO_PRUEBA = typeof location !== 'undefined' && new URLSearchParams(location.search).has('prueba');
const NOMBRES_TIPO = {
  ducto: 'Fibra por ducto',
  techo: 'Acometida en techo',
  media: 'Media tensión',
  poste: 'Inspección de postería',
  poda: 'Poda junto a la red',
  galeria: 'Galería de cables',
  eri: 'Emergencia en altura',
  vial: 'Seguridad vial',
  ats: 'ATS del día · GS-31',
  recorrido: 'Recorrido de inspección',
};
NOMBRES_TIPO.solar = 'Planta solar';
NOMBRES_TIPO.mediovano = 'Medio vano · GS-101 §5.6.6';
NOMBRES_TIPO.cala = 'Cala y reparación de ducto';
NOMBRES_TIPO.cielorraso = 'Cielorraso · oficina';
NOMBRES_TIPO.electrico = 'Riesgo eléctrico en obra';
const ENFOCABLES =
  'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
function atraparFoco(a, e) {
  e.preventDefault();
  let t = [...a.querySelectorAll(ENFOCABLES)].filter(o => o.getClientRects().length);
  if (!t.length) {
    a.focus({
      preventScroll: true,
    });
    return;
  }
  let n = t.indexOf(document.activeElement);
  let i = e.shiftKey ? (n <= 0 ? t.length - 1 : n - 1) : n < 0 || n === t.length - 1 ? 0 : n + 1;
  t[i].focus({
    preventScroll: true,
  });
}
export { LETRAS, MODO_PRUEBA, NOMBRES_TIPO, atraparFoco, barajar, crearElemento };
