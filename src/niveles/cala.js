import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  TorusGeometry,
  Vector3,
} from 'three';
import { esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
const Mx = {
  largo: 150,
  ancho: 100,
};
const wx = 50;
const mc = 40;
const u_ = a => a + wx;
const gc = [
  {
    id: 'arena',
    nombre: 'Arena suelta, alrededor y sobre el ducto',
  },
  {
    id: 'cinta',
    nombre: 'Cinta preventiva ICE',
  },
  {
    id: 'material',
    nombre: 'Material de la excavación, compactado al 95 % del Proctor estándar',
  },
  {
    id: 'lastre',
    nombre: 'Lastre, 0,15 m',
  },
  {
    id: 'tobacemento',
    nombre: 'Tobacemento, 0,15 m',
  },
  {
    id: 'asfalto',
    nombre: 'Asfalto, 0,05 m mínimo o el espesor existente',
  },
];
const Bs = 75;
const p_ = 60;
const Tx = (a, e, t) => new Vector3(a, e, t);
const Ht = {
  x: -84,
  z: 3.9,
};
const Ns = 1.8;
const pu = 1.2;
const y1 = 1.2;
const Os = 0.75;
const js = 0.5;
const f_ = 0.2;
const h_ = mc / 200;
const Us = [
  [-2.7, -2],
  [2.7, -2],
  [2.7, 1.35],
  [-2.7, 1.35],
];
const tr = {
  x: 2.9,
  z: -1.9,
  alto: 6.4,
};
const m_ = 5.9;
const L5 = ['senalizar', 'medir', 'rellenar'];
const xc = a => (Ht.z + a < 2.5 ? 0.16 : 0);
const D5 = [
  {
    id: 'arena',
    y0: 0.2,
    y1: 0.32,
    color: 14206094,
  },
  {
    id: 'cinta',
    y0: 0.32,
    y1: 0.35,
    color: 15909424,
  },
  {
    id: 'material',
    y0: 0.35,
    y1: 0.85,
    color: 10193520,
  },
  {
    id: 'lastre',
    y0: 0.85,
    y1: 1,
    color: 10986394,
  },
  {
    id: 'tobacemento',
    y0: 1,
    y1: 1.15,
    color: 13354680,
  },
  {
    id: 'asfalto',
    y0: 1.15,
    y1,
    color: 3816770,
  },
];
const formato = a => `${a} cm`;
const k5 = a => a * a * (3 - a * 2);
const F5 = (a, e, t, n) => {
  let i = 300 / n;
  let o = t * i;
  let r = Math.min(e, n) * i;
  let s = e >= t;
  return `<svg class="media-svg" viewBox="0 0 300 56" role="img" aria-label="${a} de la cala: ${formato(e)}, m\xEDnimo ${formato(t)}">
    <text x="6" y="12" font-size="12" font-weight="700" fill="#FFFFFF">${a}: ${formato(e)} \xB7 m\xEDnimo ${formato(t)}</text>
    <rect x="0" y="22" width="300" height="20" rx="6" fill="#E3E8EF"/>
    <rect x="0" y="22" width="${r}" height="20" rx="6" fill="${s ? '#2E9E6A' : '#E5484D'}"/>
    <line x1="${o}" y1="18" x2="${o}" y2="46" stroke="#FFD627" stroke-width="3" stroke-dasharray="4 3"/></svg>`;
};
const B5 = a => {
  let n = mc * 1.2;
  let i = a * 1.2;
  return `<svg class="media-svg" viewBox="0 0 300 56" role="img" aria-label="Pieza frente a la abertura del ducto">
    <text x="6" y="11" font-size="12" font-weight="700" fill="#FFFFFF">Pieza ${formato(a)} \xB7 abertura ${formato(mc)}</text>
    <rect x="${150 - i / 2}" y="16" width="${i}" height="12" rx="6" fill="#F57C1F"/>
    <rect x="10" y="38" width="280" height="8" rx="4" fill="#8FA3B8"/>
    <rect x="${150 - n / 2}" y="34" width="${n}" height="16" fill="#0E1218"/></svg>`;
};
const N5 = a => {
  let e = 1.7333333333333334;
  let t = 20 + a * e;
  let n = 20 + Bs * e;
  return `<svg class="media-svg" viewBox="0 0 300 56" role="img" aria-label="Cierre de empalme a ${formato(a)} del poste">
    <text x="6" y="11" font-size="12" font-weight="700" fill="#FFFFFF">Cierre a ${formato(a)} del poste \xB7 debe ir a ${formato(Bs)}</text>
    <rect x="0" y="22" width="14" height="30" fill="#B5B8BD"/>
    <line x1="14" y1="37" x2="290" y2="37" stroke="#C9D1DC" stroke-width="3"/>
    <line x1="${n}" y1="26" x2="${n}" y2="48" stroke="#FFD627" stroke-width="3" stroke-dasharray="4 3"/>
    <circle cx="${t}" cy="37" r="7" fill="#F57C1F"/></svg>`;
};
function crearNivelCala({ mundo, ui, J: t, falta, acierto, mezclar }) {
  let r = mundo.escena;
  let { jugador, asistente, monitora } = mundo.personas;
  let d = ($, ne, be) => Tx(Ht.x + $, ne, Ht.z + be);
  let p = $ => ($ * 1000) / reloj.velocidad;
  let u = new Map();
  let f = ($, ne = {}) => {
    let be = $ + JSON.stringify(ne);
    if (!u.has(be)) {
      u.set(
        be,
        new MeshStandardMaterial({
          color: $,
          roughness: 0.9,
          ...ne,
        }),
      );
    }
    return u.get(be);
  };
  let m = {
    errado: {},
    abierta: false,
    colocados: new Set(),
    largoPieza: 0,
  };
  let v = null;
  let g = null;
  let h = null;
  let _ = () => !!ui.estado.auto && !!ui.estado.errar;
  let M = $ => (_() && L5.includes($) && !m.errado[$] ? ((m.errado[$] = true), true) : false);
  function y() {
    v = new Group();
    v.position.set(Ht.x, 0, Ht.z);
    let $ = (pe, Me, L, N, ve, Re, Te, Ve = false) => {
      let _e = new Mesh(new BoxGeometry(pe, Me, L), N);
      _e.position.set(ve, Re, Te);
      _e.receiveShadow = true;
      _e.castShadow = Ve;
      v.add(_e);
      return _e;
    };
    $(Ns * 2, f_, pu * 2, f(7232067), 0, f_ / 2, 0, true);
    let ne = {};
    for (let pe of D5) {
      let Me = pe.y1 - pe.y0;
      let L = (pe.y0 + pe.y1) / 2;
      let N = f(pe.color);
      $(Ns * 2, Me, pu - js, N, 0, L, -(pu + js) / 2);
      $(Ns * 2, Me, pu - js, N, 0, L, (pu + js) / 2);
      $(Ns - Os, Me, js * 2, N, -(Ns + Os) / 2, L, 0);
      $(Ns - Os, Me, js * 2, N, (Ns + Os) / 2, L, 0);
      ne[pe.id] = $(Os * 2, Me, js * 2, N, 0, L, 0);
      ne[pe.id].visible = false;
    }
    ne.asfalto.visible = true;
    let be = new Group();
    be.visible = false;
    v.add(be);
    let I = (pe, Me, L, N, ve, Re, Te) => {
      let Ve = new Mesh(new CylinderGeometry(L, L, Me - pe, 12), N);
      Ve.rotation.z = Math.PI / 2;
      Ve.position.set((pe + Me) / 2, ve, Re);
      Te.add(Ve);
      return Ve;
    };
    I(
      -Os,
      -h_,
      0.025,
      f(9413560, {
        roughness: 0.5,
      }),
      0.26,
      0,
      be,
    );
    I(
      h_,
      Os,
      0.025,
      f(9413560, {
        roughness: 0.5,
      }),
      0.26,
      0,
      be,
    );
    let H = new Mesh(
      new CylinderGeometry(0.13, 0.17, tr.alto, 12),
      f(11909309, {
        roughness: 0.8,
      }),
    );
    H.position.set(tr.x, tr.alto / 2 + xc(tr.z), tr.z);
    H.castShadow = true;
    v.add(H);
    let w = I(-2.4, tr.x, 0.012, f(2303531), m_, tr.z, v);
    w.visible = true;
    let C = new Group();
    let q = new Mesh(
      new CylinderGeometry(0.06, 0.06, 0.42, 14),
      f(2830134, {
        roughness: 0.6,
      }),
    );
    q.rotation.z = Math.PI / 2;
    C.add(q);
    C.position.set(tr.x - 1.5, m_, tr.z);
    v.add(C);
    let oe = Us.map(([pe, Me]) => {
      let L = new Group();
      let N = new Mesh(
        new ConeGeometry(0.17, 0.6, 12),
        f(16088095, {
          roughness: 0.6,
        }),
      );
      N.position.y = 0.3;
      L.add(N);
      let ve = new Mesh(new BoxGeometry(0.34, 0.03, 0.34), f(2830134));
      ve.position.y = 0.015;
      L.add(ve);
      L.position.set(pe, xc(Me), Me);
      L.visible = false;
      v.add(L);
      return L;
    });
    let ge = new Group();
    ge.visible = false;
    v.add(ge);
    for (let pe = 0; pe < 4; pe++) {
      let [Me, L] = Us[pe];
      let [N, ve] = Us[(pe + 1) % 4];
      let Re = new Mesh(
        new BoxGeometry(0.04, 0.07, Math.hypot(N - Me, ve - L)),
        f(16766503, {
          roughness: 0.6,
        }),
      );
      Re.position.set((Me + N) / 2, 0.5, (L + ve) / 2);
      Re.rotation.y = Math.atan2(N - Me, ve - L);
      ge.add(Re);
    }
    r.add(v);
    v.updateMatrixWorld(true);
    v.traverse(pe => {
      pe.matrixAutoUpdate = false;
    });
    C.matrixAutoUpdate = true;
    g = {
      tapa: ne.asfalto,
      rellenos: ne,
      ductos: be,
      conos: oe,
      cinta: ge,
      cierre: C,
    };
  }
  function T($) {
    let ne = new Group();
    let be = new Mesh(
      new CylinderGeometry(0.032, 0.032, $, 16),
      f(16088095, {
        roughness: 0.45,
      }),
    );
    be.rotation.z = Math.PI / 2;
    ne.add(be);
    let I = new Mesh(new BoxGeometry($ * 0.98, 0.01, 0.022), f(1974824));
    I.position.y = 0.034;
    ne.add(I);
    ne.position.set(2.4, 0.032, 0.2);
    v.add(ne);
    ne.matrixAutoUpdate = true;
    return ne;
  }
  function E($, ne) {
    for (let be of [-ne / 2 + 0.04, 0, ne / 2 - 0.04]) {
      let I = new Mesh(
        new TorusGeometry(0.037, 0.008, 6, 16),
        f(12107462, {
          metalness: 0.7,
          roughness: 0.35,
        }),
      );
      I.rotation.y = Math.PI / 2;
      I.position.set(be, 0, 0);
      $.add(I);
    }
  }
  let z = $ =>
    $.traverse(ne => {
      ne.geometry?.dispose();
    });
  async function x() {
    mundo.colocar(jugador, Ht.x - 1, Ht.z - 1.7, 0, xc(-1.7));
    mundo.colocar(asistente, Ht.x + 1.1, Ht.z - 1.6, 0, xc(-1.6));
    mundo.colocar(monitora, Ht.x - 2.2, Ht.z - 1.8, 0, xc(-1.8));
    for (let $ of [jugador, asistente, monitora]) {
      mundo.mirarA($, Ht.x, Ht.z);
      mundo.pose($, 'idle');
    }
    await mundo.irCamara([Ht.x + 6.2, 4.6, Ht.z - 6.4], [Ht.x, 0.5, Ht.z], 1.6);
  }
  async function S() {
    await x();
    await ui.decir(
      'Marta',
      'Llegamos a la calle, donde está la cala. Antes de tocar el suelo, <b>delimitamos el área de trabajo</b>: conos en las esquinas y cinta amarilla.',
    );
    while (m.colocados.size < Us.length) {
      let $ = Us.map((H, w) => ({
        c: H,
        i: w,
      }))
        .filter(({ i: H }) => !m.colocados.has(H))
        .map(({ c: H, i: w }) => ({
          id: 'c' + w,
          pos: d(H[0], xc(H[1]) + 0.02, H[1]),
          texto: 'Cono aquí',
        }));
      $.push({
        id: 'mal',
        pos: d(0, 1.35, 0),
        texto: 'Dentro de la cala',
        color: 15026253,
      });
      let ne = ui.estado.auto ? (M('senalizar') ? 'mal' : $[0].id) : null;
      let be = await mundo.elegirEn3D($, {
        auto: ne,
      });
      if (be === 'mal') {
        falta(4, 'Cono dentro de la cala: el área de trabajo queda sin delimitar', NORMA.demarcacion);
        sonidos.error();
        continue;
      }
      let I = +be.slice(1);
      m.colocados.add(I);
      g.conos[I].visible = true;
      sonidos.cono();
      if (m.colocados.size === Us.length) {
        g.cinta.visible = true;
        acierto(3, 'Área de trabajo delimitada con conos y cinta amarilla');
      }
    }
  }
  async function A({ id, nombre, min, max, valor, minimo, texto, boton, auto }) {
    let ge = nombre[0].toUpperCase() + nombre.slice(1);
    while (true) {
      let pe = (
        await ui.deslizadores({
          kicker: 'Cala · medida mínima · §6.2.6.2',
          titulo: `Marca el ${nombre} de la cala`,
          texto,
          controles: [
            {
              id,
              etiqueta: ge,
              min,
              max,
              paso: 5,
              valor,
              formato,
              banda: [minimo, max],
            },
          ],
          evaluar: Me =>
            Me[id] >= minimo ? [true, '✓ Medida válida'] : [false, `Menor que el m\xEDnimo de ${formato(minimo)}`],
          visual: Me => F5(ge, Me[id], minimo, max),
          boton,
          autoValores: {
            [id]: auto,
          },
        })
      )[id];
      if (pe >= minimo) {
        return;
      }
      falta(5, `${ge} de ${formato(pe)}: por debajo del m\xEDnimo de ${formato(minimo)}`, NORMA.cala_abertura);
    }
  }
  async function k() {
    await mundo.irCamara([Ht.x + 2.8, 2.5, Ht.z - 3.9], [Ht.x, 0.45, Ht.z], 1.3);
    await A({
      id: 'largo',
      nombre: 'largo',
      min: 80,
      max: 260,
      valor: 120,
      minimo: Mx.largo,
      texto: 'Mínimo <b>1,5 m</b>. Puede ser más grande; no más chica.',
      boton: 'Siguiente',
      auto: 160,
    });
    await A({
      id: 'ancho',
      nombre: 'ancho',
      min: 60,
      max: 150,
      valor: 70,
      minimo: Mx.ancho,
      texto: 'Mínimo <b>1 m</b>. Puede ser más grande; no más chica.',
      boton: 'Abrir la cala',
      auto: 110,
    });
    acierto(3, 'Cala con la medida mínima o más');
    m.abierta = true;
    g.tapa.visible = false;
    g.ductos.visible = true;
    sonidos.metal();
    ui.toast('Cala abierta: se ve el ducto dañado', 'info');
    await esperar(0.5);
  }
  async function P() {
    await mundo.irCamara([Ht.x + 2.6, 2.6, Ht.z - 3.6], [Ht.x + 0.2, 0.5, Ht.z], 1.2);
    await ui.decir(
      'Marta',
      `La abertura entre los extremos del ducto mide <b>${formato(mc)}</b>. La pieza de reparaci\xF3n se corta a partir de esa medida.`,
    );
    let $ = u_(mc);
    while (true) {
      let ne = M('medir');
      let be = await ui.deslizadores({
        kicker: 'Pieza de reparación · §6.2.6.3',
        titulo: 'Corta el tubo de PVC',
        texto: `La pieza mide la abertura <b>m\xE1s ${wx} cm</b>.`,
        controles: [
          {
            id: 'largo',
            etiqueta: 'Largo de la pieza',
            min: 50,
            max: 150,
            paso: 5,
            valor: 110,
            formato,
          },
        ],
        evaluar: ({ largo }) =>
          largo === $
            ? [true, '✓ Largo correcto']
            : largo < $
              ? [false, `Muy corta: faltan ${$ - largo} cm`]
              : [false, `Muy larga: sobran ${largo - $} cm`],
        visual: I => B5(I.largo),
        boton: 'Cortar la pieza',
        autoValores: {
          largo: ne ? 110 : $,
        },
      });
      if (be.largo === $) {
        acierto(3, `Pieza cortada: ${formato($)}`);
        break;
      }
      falta(5, `Pieza de ${formato(be.largo)}: debe medir la abertura m\xE1s 50 cm (${formato($)})`, NORMA.cala_pieza);
    }
    m.largoPieza = $;
    if (h) {
      v.remove(h);
      z(h);
    }
    h = T($);
  }
  async function B() {
    await mundo.irCamara([Ht.x + 3.4, 2.4, Ht.z - 2.8], [Ht.x, 0.4, Ht.z], 1.2);
    if (
      await ui.preguntar({
        kicker: 'Reparación del ducto · §6.2.6.3',
        titulo: '¿Hacia dónde queda la abertura del corte?',
        opciones: [
          {
            t: 'Hacia arriba',
            ok: true,
          },
          {
            t: 'Hacia abajo, contra el ducto',
            ok: false,
          },
          {
            t: 'Hacia un costado',
            ok: false,
          },
          {
            t: 'No importa la posición',
            ok: false,
          },
        ],
        explicacion: 'La abertura del corte longitudinal queda en la parte superior del tubo.',
        ref: NORMA.cala_ranura,
      })
    ) {
      acierto(2, 'Abertura de la pieza hacia arriba');
    } else {
      falta(4, 'Abertura de la pieza mal orientada: debe quedar arriba', NORMA.cala_ranura);
    }
    if (
      await ui.preguntar({
        kicker: 'Reparación del ducto · §6.2.6.3',
        titulo: '¿Cómo se cierra la abertura?',
        opciones: [
          {
            t: 'Con dos medias secciones de PVC y pegamento',
            ok: true,
          },
          {
            t: 'Con cinta adhesiva, sin pegamento',
            ok: false,
          },
          {
            t: 'Se deja abierta',
            ok: false,
          },
        ],
        explicacion: 'Un tubo se corta a lo largo en dos secciones similares; las dos se pegan sobre la abertura.',
        ref: NORMA.cala_ranura,
      })
    ) {
      acierto(2, 'Abertura cerrada con dos medias secciones de PVC y pegamento');
    } else {
      falta(3, 'Abertura de la pieza sin cerrar como indica el Manual', NORMA.cala_ranura);
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Reparación del ducto · §6.2.6.3',
          titulo: 'Marca dónde van las 3 amarras',
          texto: 'Son cintas metálicas o tipo gaza con tornillo sin fin.',
          items: mezclar([
            {
              t: 'En un extremo de la pieza',
              mal: true,
            },
            {
              t: 'En el otro extremo',
              mal: true,
            },
            {
              t: 'En el centro',
              mal: true,
            },
            {
              t: 'A un cuarto de la longitud',
              mal: false,
            },
            {
              t: 'Dos juntas en el centro',
              mal: false,
            },
          ]),
          explicacion: 'Una en cada extremo y otra en el centro: tres amarras.',
          ref: NORMA.cala_amarras,
          boton: 'Colocar',
        })
      ).ok
    ) {
      acierto(3, 'Tres amarras: en cada extremo y en el centro');
    } else {
      falta(4, 'Amarras mal ubicadas en la reparación', NORMA.cala_amarras);
    }
    let I = h.position.clone();
    let H = Tx(0, 0.26, 0);
    sonidos.metal();
    await transicion(1.2, w => h.position.lerpVectors(I, H, k5(w)));
    E(h, m.largoPieza);
  }
  async function F() {
    await mundo.irCamara([Ht.x + 0.8, 4.6, Ht.z - 3.6], [Ht.x, 0.9, Ht.z], 1.3);
    await ui.decir(
      'Marta',
      'Ahora el cierre: <b>capas en el orden de la figura 2a</b>, de abajo hacia arriba. Cada capa tiene su material y su espesor.',
    );
    if ((await Z(M('rellenar'))).errores) {
      falta(5, 'Capas repuestas fuera de orden: el cierre sigue la figura 2a', NORMA.cala_capas);
    } else {
      acierto(4, 'Capas repuestas en el orden de la figura 2a');
    }
  }
  function Z($) {
    ui.callarDialogo();
    return new Promise(ne => {
      let be = mezclar([...gc]);
      let { m: I, cerrar } = ui.modal(
        `<div class="kicker">Relleno por capas \xB7 \xA76.2.6.4 y Figura 2a</div><h2>Rep\xF3n las capas de abajo hacia arriba</h2>
        <p>Empieza por la capa que va sobre el ducto. El asfalto va al final.</p>
        <div class="opciones cala-capas">${be.map(Me => `<button class="opcion" data-id="${Me.id}"><span class="letra">\u2610</span><span>${Me.nombre}</span></button>`).join('')}</div>
        <div class="pie-modal"></div>`,
        {
          ancho: 680,
        },
      );
      let w = [...I.querySelectorAll('.opcion')];
      let C = I.querySelector('.pie-modal');
      let q = 0;
      let oe = 0;
      let ge = false;
      let pe = Me => {
        if (!!Me && !Me.disabled && !ge) {
          if (Me.dataset.id !== gc[q].id) {
            oe++;
            sonidos.error();
            Me.classList.add('incorrecta');
            C.innerHTML = '<div class="retro"><b>Todavía no.</b> Esa capa va en otro lugar del orden.</div>';
            setTimeout(() => Me.classList.remove('incorrecta'), p(0.6));
            return;
          }
          sonidos.clip();
          Me.disabled = true;
          Me.classList.add('correcta');
          Me.querySelector('.letra').textContent = '☑';
          g.rellenos[Me.dataset.id].visible = true;
          if (!(++q < gc.length)) {
            ge = true;
            sonidos.ok();
            C.innerHTML = `<div class="retro"><b>${oe ? 'Revisa el orden de la figura 2a.' : '¡Muy bien!'}</b> La cinta preventiva va entre la arena y el material compactado.</div>`;
            setTimeout(() => {
              cerrar();
              ne({
                errores: oe,
              });
            }, p(1.2));
          }
        }
      };
      w.forEach(Me => {
        Me.onclick = () => pe(Me);
      });
      if (ui.estado.auto) {
        let Me = $;
        let L = setInterval(() => {
          if (ge) {
            return clearInterval(L);
          }
          if (Me) {
            Me = false;
            pe(w.find(N => N.dataset.id !== gc[q].id));
            return;
          }
          pe(w.find(N => N.dataset.id === gc[q].id));
        }, p(0.5));
      }
    });
  }
  async function J() {
    await mundo.irCamara([Ht.x + 5, 5.4, Ht.z - 4.4], [Ht.x + 2, 5.4, Ht.z - 1.4], 1.4);
    await ui.decir(
      'Marta',
      `En el poste, el cable sube y el <b>cierre de empalme</b> va colgado del cable a\xE9reo. El preformado de este tramo mide <b>${formato(p_)}</b>.`,
    );
    while (true) {
      let $ = (
        await ui.deslizadores({
          kicker: 'Cierre de empalme · §6.4.3.2',
          titulo: '¿A qué distancia del poste va el cierre?',
          texto: 'Con preformado de 75 cm o menos, el cierre va a <b>75 cm del poste</b>.',
          controles: [
            {
              id: 'd',
              etiqueta: 'Distancia al poste',
              min: 0,
              max: 150,
              paso: 5,
              valor: 150,
              formato,
            },
          ],
          evaluar: ne =>
            ne.d === Bs
              ? [true, '✓ Distancia correcta']
              : [false, ne.d < Bs ? 'Muy cerca del poste' : 'Muy lejos del poste'],
          visual: ne => N5(ne.d),
          alCambiar: ne => {
            g.cierre.position.x = tr.x - ne.d / 100;
          },
          boton: 'Fijar el cierre',
          autoValores: {
            d: Bs,
          },
        })
      ).d;
      if ($ === Bs) {
        acierto(3, 'Cierre de empalme a 75 cm del poste');
        break;
      }
      falta(4, `Cierre de empalme a ${formato($)} del poste: debe ir a 75 cm`, NORMA.cala_empalme);
    }
  }
  async function W() {
    await mundo.irCamara([Ht.x + 6, 4.2, Ht.z - 5.6], [Ht.x, 1, Ht.z], 1.2);
    await ui.decir(
      'Marta',
      'Planificamos el tramo nuevo: es <b>recto y mide 1,2 km</b>, y cruza una vía con un vano de <b>85 m</b> en terreno plano.',
    );
    if (
      await ui.preguntar({
        kicker: 'Anclas de seguridad · §6.2.8.15',
        titulo: '¿Dónde van las anclas de seguridad?',
        opciones: [
          {
            t: 'Cada 500 m a lo largo del tramo, y también en el cruce de la vía',
            ok: true,
          },
          {
            t: 'Solo cada 500 m, sin anclas en el cruce',
            ok: false,
          },
          {
            t: 'Solo en el cruce de la vía',
            ok: false,
          },
          {
            t: 'Solo al inicio y al final del tramo',
            ok: false,
          },
        ],
        explicacion:
          'En tramos rectos de 1 km o más, cada 500 m. Y en un cruce de vía con vano mayor de 80 m y terreno plano.',
        ref: NORMA.cala_anclas,
      })
    ) {
      acierto(3, 'Anclas cada 500 m y en el cruce de la vía');
    } else {
      falta(4, 'Anclas mal planificadas en el tramo', NORMA.cala_anclas);
    }
    if (
      await ui.preguntar({
        kicker: 'Anclas de seguridad · §6.2.8.15',
        titulo: '¿A qué distancia del poste se pone cada ancla?',
        opciones: [
          {
            t: 'La mitad de la altura del poste, medida del herraje a la base',
            ok: true,
          },
          {
            t: 'Un metro, sin importar la altura',
            ok: false,
          },
          {
            t: 'Lo mismo que la altura del poste',
            ok: false,
          },
          {
            t: 'Cinco metros, siempre',
            ok: false,
          },
        ],
        explicacion: 'Una ancla a cada lado del poste, en dirección de la red de acceso.',
        ref: NORMA.cala_ancla_distancia,
      })
    ) {
      acierto(3, 'Distancia del ancla: la mitad de la altura');
    } else {
      falta(4, 'Distancia del ancla mal calculada', NORMA.cala_ancla_distancia);
    }
  }
  async function ue() {
    await mundo.irCamara([Ht.x + 5.4, 4.8, Ht.z - 5.2], [Ht.x, 0.4, Ht.z], 1.4);
    await ui.decir(
      'Marta',
      'La cala está cerrada y repuesta. Retiramos la señalización <b>al terminar el trabajo</b>.',
    );
    if (
      await ui.preguntar({
        kicker: 'Orden del sitio · GS-101 §5.6.2',
        titulo: '¿Cuándo se retiran los conos y la cinta?',
        opciones: [
          {
            t: 'Al terminar el trabajo, con la cala cerrada',
            ok: true,
          },
          {
            t: 'Antes de rellenar, para despejar el área',
            ok: false,
          },
          {
            t: 'Se dejan puestos siempre',
            ok: false,
          },
        ],
        explicacion: 'La demarcación delimita la zona de trabajo: se retira cuando el trabajo termina.',
        ref: NORMA.demarcacion,
      })
    ) {
      acierto(2, 'Señalización retirada al terminar el trabajo');
    } else {
      falta(3, 'Señalización retirada antes de terminar el trabajo', NORMA.demarcacion);
    }
    g.conos.forEach(ne => {
      ne.visible = false;
    });
    g.cinta.visible = false;
    sonidos.cono();
    await esperar(0.6);
  }
  function D() {
    let $ = [];
    if (m.colocados.size < Us.length) {
      $.push({
        pos: d(2.7, 1, -2),
        texto: 'Área de trabajo sin señalizar',
      });
    }
    if (m.abierta) {
      $.push({
        pos: d(0, 1.5, 0),
        texto: 'Cala abierta: caída al interior',
      });
    }
    return $;
  }
  function V() {
    if (v) {
      re();
    }
    y();
  }
  function re() {
    if (v) {
      r.remove(v);
      z(v);
      for (let $ of u.values()) {
        $.dispose();
      }
      u.clear();
      v = null;
      g = null;
      h = null;
      m.errado = {};
      m.abierta = false;
      m.colocados = new Set();
      m.largoPieza = 0;
    }
  }
  return {
    pasos: {
      senalizar: S,
      abrir: k,
      medir: P,
      reparar: B,
      rellenar: F,
      empalme: J,
      anclas: W,
      orden: ue,
    },
    centroArea: () => Tx(Ht.x, 0, Ht.z),
    peligros: D,
    preparar: V,
    limpiar: re,
  };
}
export { crearNivelCala };
