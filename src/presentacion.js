import { URL_PUBLICA } from './config.js';
import { NORMA } from './datos/normativa.js';
import { JORNADAS } from './datos/jornadas.js';
import { svgQr } from './util/qr.js';
const Zo = [
  {
    jornada: 1,
    paso: 'llegada',
    dur: 15,
    ref: 'demarcacion',
    titulo: 'Llegada al sitio',
    texto: 'Antes de bajar a la calzada, el camión se señaliza con intermitentes y conos del lado del tránsito.',
  },
  {
    jornada: 1,
    paso: 'senalizacion',
    dur: 15,
    ref: 'escaleras',
    titulo: 'Área de trabajo',
    texto: 'Perímetro mínimo de 2 m alrededor de la escalera, con conos y cinta antes de subir.',
  },
  {
    jornada: 1,
    paso: 'ascenso',
    dur: 15,
    ref: 'altura',
    titulo: 'Subida con arnés',
    texto:
      'Más de 1,80 m es trabajo en altura: arnés, línea de vida sobre la cabeza, tres puntos de apoyo y sin pisar los tres peldaños superiores.',
  },
  {
    jornada: 4,
    paso: 'labor:cruce',
    dur: 15,
    ref: 'cuadrillas',
    titulo: 'Cruce de calle',
    texto:
      'Conos de transición en ambos sentidos y bandereros con paleta: ALTO cuando haya brecha, y el cable a 5 m o más del suelo.',
  },
  {
    jornada: 5,
    paso: 'abrir',
    dur: 15,
    ref: 'confinado',
    titulo: 'Registro subterráneo',
    texto: 'Un registro es un espacio confinado: se abre la tapa, se deja ventilar y se entra con un compañero afuera.',
  },
  {
    jornada: 6,
    paso: 'pizarra',
    dur: 15,
    ref: 'gs31_ats',
    titulo: 'ATS del día',
    texto:
      'Antes de empezar, toda la cuadrilla hace el análisis de trabajo seguro: tareas, riesgos y controles en la pizarra.',
  },
  {
    jornada: 7,
    paso: 'amarre',
    dur: 15,
    ref: 'mv_dos_puntos',
    titulo: 'Escalera a medio vano',
    texto:
      'A medio vano la escalera se apoya en el camión y se amarra a dos puntos: el pantógrafo y el eje de una llanta.',
  },
  {
    jornada: 8,
    paso: 'local',
    dur: 15,
    ref: 'insp_poste',
    titulo: 'Inspección de postería',
    texto:
      'Antes de subir se revisan el poste anterior, el local y el posterior: si un poste no está firme, no se sube.',
  },
  {
    jornada: 10,
    paso: 'caida',
    dur: 15,
    ref: 'eri_despejar',
    titulo: 'Emergencia en altura',
    texto: 'Compañero caído: se suspende la labor de inmediato y se despeja el área antes de moverse.',
  },
];
const WR = 6;
const XR = 20;
const YR = 1;
const ZR = 0.04;
const JR = 150;
function crearPresentacion({
  raiz,
  parametros,
  ui,
  J: n,
  reloj,
  mundo,
  jugarNivel,
  pausarPor,
  alCuadro,
  iniciarAudio,
  fijarVolumen,
  logo,
  volumen = 1,
}) {
  let f = Math.max(0, Math.min(Zo.length - 1, (parseInt(parametros.get('escena'), 10) || 1) - 1));
  let m = !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let v = {
    activa: false,
    alcanzadas: [],
    saltadas: [],
    terminado: false,
    escena: null,
    recargas: 0,
  };
  window.__presentacion = v;
  raiz.classList.add('presentando');
  let g = document.createElement('div');
  g.className = 'pres';
  g.innerHTML = `
    <div class="pres-fundido oscuro"></div>
    <div class="pres-titulo"><img src="${logo}" alt="Logo ICE"><div class="pres-kicker">Simulador de seguridad \xB7 Tendido de fibra \xF3ptica</div>
      <h1>Cuadrilla <span>Segura</span></h1><p>Fibra al poste</p></div>
    <img class="pres-marca" src="${logo}" alt="">
    <div class="pres-barra"><div class="pres-kicker"></div><div class="pres-norma"></div><div class="pres-texto"></div></div>
    <div class="pres-pausa">Pausa \xB7 Espacio para continuar</div>
    <div class="pres-cierre"></div>`;
  raiz.appendChild(g);
  let h = $ => g.querySelector($);
  let _ = h('.pres-fundido');
  let M = h('.pres-titulo');
  let y = h('.pres-barra');
  let T = h('.pres-pausa');
  let E = h('.pres-cierre');
  let z = $ =>
    new Promise(ne => {
      let be = 0;
      let I = alCuadro(() => {
        if (!reloj.pausa) {
          be += reloj.real;
          if (be >= $) {
            I();
            ne();
          }
        }
      });
    });
  let x = f;
  let S = null;
  let A = [];
  let k = 0;
  let P = false;
  alCuadro(() => {
    if (!reloj.pausa && !!v.activa) {
      if (S) {
        S.resta -= reloj.real;
        if (S.resta <= 0) {
          F();
        } else if (!m && !n.seguir && mundo.controles.enabled) {
          let $ = mundo.camara;
          let ne = mundo.controles;
          let be = $.position.clone().sub(ne.target);
          be.applyAxisAngle($.up, ZR * reloj.real);
          $.position.copy(ne.target).add(be);
        }
      } else if (x < Zo.length) {
        k += reloj.real;
        if (k > JR) {
          W(x);
        }
      }
    }
  });
  function B() {
    reloj.velocidad = XR;
    _.classList.add('oscuro');
    y.classList.remove('on');
    v.escena = null;
  }
  function F() {
    S = null;
    B();
    let $ = A;
    A = [];
    $.forEach(ne => ne());
  }
  async function Z($) {
    let ne = Zo[$];
    x = $ + 1;
    k = 0;
    S = {
      k: $,
      resta: ne.dur,
    };
    v.escena = $ + 1;
    v.alcanzadas.push({
      k: $,
      jornada: ne.jornada,
      paso: ne.paso,
    });
    reloj.velocidad = YR;
    h('.pres-barra .pres-kicker').textContent = `${$ + 1} / ${Zo.length} \xB7 ${ne.titulo}`;
    h('.pres-norma').textContent = NORMA[ne.ref];
    h('.pres-texto').textContent = ne.texto;
    y.classList.add('on');
    M.classList.add('ido');
    _.classList.remove('oscuro');
  }
  async function J($, ne) {
    if (!v.activa) {
      return;
    }
    let be = Zo[x];
    if (be && be.jornada === $.id && be.paso === ne) {
      await Z(x);
      return;
    }
    if (S) {
      await new Promise(I => A.push(I));
    }
    B();
  }
  function W($) {
    if ($ < 0 || $ >= Zo.length) {
      return;
    }
    v.recargas++;
    let ne = new URLSearchParams(location.search);
    ne.set('escena', String($ + 1));
    location.search = ne.toString();
  }
  function ue() {
    P = !P;
    pausarPor('presentacion', P);
    T.classList.toggle('on', P);
  }
  function D($) {
    let ne = S ? S.k : (v.alcanzadas.at(-1)?.k ?? f - 1);
    W(ne + $);
  }
  addEventListener(
    'keydown',
    $ => {
      if (!v.activa) {
        return;
      }
      let ne = $.target;
      if (!(ne instanceof HTMLElement) || !/^(INPUT|TEXTAREA|SELECT)$/.test(ne.tagName)) {
        $.stopImmediatePropagation();
        if ($.key === ' ') {
          $.preventDefault();
          if (!$.repeat) {
            ue();
          }
        } else if ($.key === 'ArrowRight') {
          D(1);
        } else if ($.key === 'ArrowLeft') {
          D(-1);
        } else if ($.key === 'Escape') {
          location.search = '';
        }
      }
    },
    true,
  );
  function V($) {
    v.terminado = true;
    v.escena = null;
    y.classList.remove('on');
    let ne = $.map(be => `<span><b>J${be.nivel.id}</b> ${'★'.repeat(be.estrellas) || 'sin estrellas'}</span>`).join('');
    E.innerHTML = `<div class="pres-cierre-caja">
      <div class="pres-kicker">Recorrido de la cuadrilla</div>
      <h2>Cuadrilla <span>Segura</span></h2>
      <div class="pres-filas">${ne}</div>
      <p class="pres-frase">En altura, el anclaje correcto no es opcional.</p>
      <p>Cada decisi\xF3n del juego sale del GS-101 y del Manual de instalaci\xF3n de cables de fibra \xF3ptica. Lo que aqu\xED cuesta puntos, en campo puede costar una vida.</p>
      <div class="pres-qr">${svgQr(URL_PUBLICA)}<span><b>Escanea el QR para jugar</b><small>\xC1brelo en tu tel\xE9fono</small></span></div>
      <small class="pres-esc">Esc: volver al inicio</small></div>`;
    E.classList.add('on');
  }
  async function re() {
    ui.estado.auto = true;
    v.activa = true;
    B();
    iniciarAudio?.();
    fijarVolumen?.(volumen);
    await z(WR);
    let $ = [...new Set(Zo.slice(f).map(be => be.jornada))];
    let ne = [];
    for (let be of $) {
      let I = JORNADAS.find(H => H.id === be);
      for (ne.push(await jugarNivel(I)); x < Zo.length && Zo[x].jornada === be;) {
        v.saltadas.push(Zo[x].paso);
        x++;
      }
    }
    n.terminado = true;
    B();
    V(ne);
    return ne;
  }
  return {
    paso: J,
    correr: re,
    reg: v,
    desde: f,
  };
}
export { crearPresentacion };
