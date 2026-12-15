const consultaMedia = a =>
  typeof matchMedia == 'function'
    ? matchMedia(a)
    : {
        matches: false,
        addEventListener() {},
      };
const ES_TACTIL =
  consultaMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints > 0 && consultaMedia('(hover: none)').matches);
const ES_IOS =
  /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ES_INSTALADA =
  consultaMedia('(display-mode: standalone)').matches ||
  consultaMedia('(display-mode: fullscreen)').matches ||
  navigator.standalone === true;
const PARAMS_DISPOSITIVO = new URLSearchParams(location.search);
const TONOS = {
  aces: 'aces',
  agx: 'agx',
  neutral: 'neutral',
};
const VISUAL = {
  variante: PARAMS_DISPOSITIVO.get('visual') === 'nuevo' ? 'nuevo' : 'base',
  get nuevo() {
    return this.variante === 'nuevo';
  },
  tono: TONOS[PARAMS_DISPOSITIVO.get('tono')] ?? null,
};
function perfilDispositivo() {
  let a = window.devicePixelRatio || 1;
  let e = navigator.deviceMemory ?? 8;
  let t = navigator.hardwareConcurrency ?? 8;
  let n = ES_TACTIL && (e <= 3 || t <= 4);
  if (ES_TACTIL) {
    return {
      movil: true,
      bajo: n,
      pixelRatio: Math.min(a, n ? 1.15 : 1.5),
      minPixelRatio: 0.8,
      sombra: n ? 512 : 1024,
      antialias: a < 2,
      lluvia: n ? 0.35 : 0.55,
      autosPorCarril: n ? 2 : 3,
    };
  } else {
    return {
      movil: false,
      bajo: false,
      pixelRatio: Math.min(a, 1.75),
      minPixelRatio: 1,
      sombra: 2048,
      antialias: true,
      lluvia: 1,
      autosPorCarril: 4,
    };
  }
}
function avisoGirar(a, e) {
  if (!ES_TACTIL) {
    return;
  }
  let t = document.createElement('div');
  t.className = 'girar';
  t.innerHTML = `<div class="girar-ico"><div class="tel"></div></div>
    <b>Gira tu tel\xE9fono para jugar</b><span>Cuadrilla Segura se juega en horizontal</span>`;
  a.appendChild(t);
  let n = consultaMedia('(orientation: portrait)');
  let i = () => {
    let o = n.matches;
    t.classList.toggle('visible', o);
    e?.(o);
  };
  n.addEventListener?.('change', i);
  addEventListener('resize', i);
  i();
}
async function pantallaCompleta() {
  if (ES_TACTIL) {
    try {
      let a = document.documentElement;
      if (!document.fullscreenElement && a.requestFullscreen) {
        await a.requestFullscreen({
          navigationUI: 'hide',
        });
      }
    } catch {}
    try {
      await screen.orientation?.lock?.('landscape');
    } catch {}
  }
}
export { ES_INSTALADA, ES_IOS, ES_TACTIL, VISUAL, avisoGirar, pantallaCompleta, perfilDispositivo };
