import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { esperar, reloj } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import { PELIGROS } from '../datos/peligros.js';
const eo = (a, e, t) => new Vector3(a, e, t);
const n5 = a => Math.min(1, Math.max(0, a));
const In = -66;
const ei = -4.6;
const Kr = 3.2;
const es = 6;
const Zh = 1;
const i5 = MathUtils.degToRad(75);
const sx = Math.atan2(Zh, es);
const lx = 1.2;
const lu = 8;
const px = 6;
const cx = a => In - lu / 2 + a + 0.5;
const Xh = a => ei - (px - 1 - a) - 0.5;
const Yh = a => Kr + (Zh * (ei - a)) / es;
const o5 = (a, e) => a === 0 || a === lu - 1 || e === 0 || e === px - 1;
const LE = a => a === 2 || a === 5;
const dx = [
  [3, 3],
  [4, 3],
  [3, 4],
  [4, 4],
  [6, 1],
];
const DE = (a, e) => dx.some(([t, n]) => t === a && n === e);
const Jo = [5, 5];
const uc = [3, 2];
const r5 = [
  [5, 4],
  [5, 3],
  [5, 2],
  [4, 2],
  [3, 2],
];
const s5 = (a, e) => Math.abs(a[0] - e[0]) + Math.abs(a[1] - e[1]) === 1;
const ux = (a, e) => a[0] === e[0] && a[1] === e[1];
const l5 = (a, e) => a.some(t => ux(t, e));
const c5 = a => a / Math.tan(i5);
function crearNivelTecho({ mundo, ui, J: t, falta, acierto, mezclar, SUELO }) {
  let { jugador, asistente, monitora } = mundo.personas;
  let d = mundo.escena;
  let p = {
    top: Kr + lx,
    errarUsado: false,
  };
  let u = null;
  let f = null;
  let m = {
    base: () => eo(In + 1.5, 0, ei + c5(p.top)),
    tope: () => eo(In + 1.5, p.top, ei),
  };
  let v = (D, V) => eo(cx(D), Yh(Xh(V)), Xh(V));
  function g() {
    u = new Group();
    let D = new MeshStandardMaterial({
      color: 15326403,
      roughness: 0.92,
    });
    let V = new Mesh(new BoxGeometry(lu, Kr, es), D);
    V.position.set(In, Kr / 2, ei - es / 2);
    u.add(V);
    let re = new Mesh(
      new BoxGeometry(1, 2.1, 0.08),
      new MeshStandardMaterial({
        color: 7032618,
      }),
    );
    re.position.set(In - 2.2, 1.05, ei + 0.04);
    u.add(re);
    let $ = new Mesh(
      new BoxGeometry(1.4, 1.1, 0.08),
      new MeshStandardMaterial({
        color: 10274020,
        roughness: 0.3,
      }),
    );
    $.position.set(In + 2.2, 1.9, ei + 0.04);
    u.add($);
    let ne = document.createElement('canvas');
    ne.width = 64;
    ne.height = 64;
    let be = ne.getContext('2d');
    be.fillStyle = '#9AA3AD';
    be.fillRect(0, 0, 64, 64);
    for (let oe = 0; oe < 64; oe += 16) {
      be.fillStyle = '#7F8891';
      be.fillRect(oe, 0, 6, 64);
      be.fillStyle = '#C5CCD3';
      be.fillRect(oe + 6, 0, 3, 64);
    }
    let I = new CanvasTexture(ne);
    I.colorSpace = SRGBColorSpace;
    I.wrapS = I.wrapT = RepeatWrapping;
    I.repeat.set(3, 3);
    let H = Math.hypot(es, Zh);
    let w = new Mesh(
      new BoxGeometry(lu + 0.4, 0.06, H),
      new MeshStandardMaterial({
        map: I,
        metalness: 0.55,
        roughness: 0.45,
      }),
    );
    w.position.set(In, (Kr + Kr + Zh) / 2, ei - es / 2);
    w.rotation.x = sx;
    u.add(w);
    let C = new MeshStandardMaterial({
      color: 7032618,
      roughness: 0.8,
    });
    for (let oe of [2, 5]) {
      let ge = new Mesh(new BoxGeometry(0.1, 0.08, H), C);
      ge.position.set(cx(oe), Yh(ei - es / 2) + 0.06, ei - es / 2);
      ge.rotation.x = sx;
      u.add(ge);
    }
    let q = new MeshStandardMaterial({
      color: 12577279,
      transparent: true,
      opacity: 0.55,
      roughness: 0.2,
    });
    for (let [oe, ge] of dx) {
      let pe = v(oe, ge);
      let Me = new Mesh(new BoxGeometry(1, 0.05, 1), q);
      Me.position.set(pe.x, pe.y + 0.05, pe.z);
      Me.rotation.x = sx;
      u.add(Me);
    }
    u.traverse(oe => {
      if (oe.isMesh) {
        oe.receiveShadow = true;
        oe.castShadow = !oe.material.transparent;
      }
    });
    d.add(u);
    u.traverse(oe => {
      oe.matrixAutoUpdate = true;
    });
    u.updateMatrixWorld(true);
    u.traverse(oe => {
      oe.matrixAutoUpdate = false;
    });
  }
  function h() {
    if (f) {
      u.remove(f);
      _(f);
    }
    f = new Group();
    let D = new MeshStandardMaterial({
      color: 12107462,
      metalness: 0.8,
      roughness: 0.3,
    });
    let V = m.base();
    let re = m.tope();
    let $ = (be, I, H) => {
      let w = I.clone().sub(be);
      let C = new Mesh(new CylinderGeometry(H, H, w.length(), 6), D);
      C.position.copy(be).add(I).multiplyScalar(0.5);
      C.quaternion.setFromUnitVectors(eo(0, 1, 0), w.normalize());
      return C;
    };
    for (let be of [-0.2, 0.2]) {
      f.add($(V.clone().add(eo(be, 0, 0)), re.clone().add(eo(be, 0, 0)), 0.03));
    }
    let ne = Math.round(V.distanceTo(re) / 0.3);
    for (let be = 1; be < ne; be++) {
      let I = V.clone().lerp(re, be / ne);
      f.add($(I.clone().add(eo(-0.2, 0, 0)), I.clone().add(eo(0.2, 0, 0)), 0.016));
    }
    u.add(f);
  }
  function _(D) {
    D.traverse(V => {
      V.geometry?.dispose();
      [].concat(V.material ?? []).forEach(re => {
        re.map?.dispose();
        re.dispose();
      });
    });
  }
  async function M() {
    mundo.colocar(jugador, In + 2.2, -1.8, Math.PI, SUELO);
    mundo.pose(jugador, 'idle');
    mundo.colocar(asistente, In + 4.6, -1.2, Math.PI, SUELO);
    mundo.pose(asistente, 'idle');
    mundo.colocar(monitora, In - 1.4, -1.3, Math.PI, SUELO);
    mundo.pose(monitora, 'idle');
    await mundo.irCamara([In + 8, 4.6, 6], [In + 1, 2.4, -6], 1.8);
    await ui.decir('Marta', 'Llegamos a la casa. Miramos el techo <b>desde el piso</b> antes de subir.');
  }
  function y({ kicker, titulo, cuerpo = '', opciones, explicacion = '', ref = '', elegirAuto = null }) {
    ui.callarDialogo();
    return new Promise(H => {
      let w = document.createElement('div');
      w.className = 'velo';
      let C = document.createElement('div');
      C.className = 'modal techo-modal';
      C.innerHTML = `<div class="kicker">${kicker}</div><h2>${titulo}</h2>${cuerpo ? `<p>${cuerpo}</p>` : ''}<div class="opciones"></div><div class="pie-modal"></div>`;
      w.appendChild(C);
      document.getElementById('juego').appendChild(w);
      let q = C.querySelector('.opciones');
      let oe = opciones.map((Me, L) => ({
        ...Me,
        i: L,
      }));
      let ge = false;
      oe.forEach((Me, L) => {
        let N = document.createElement('button');
        N.className = 'opcion';
        N.dataset.ok = Me.ok ? '1' : '0';
        N.innerHTML = `<span class="letra">${String.fromCharCode(65 + L)}</span><span>${Me.t}</span>`;
        N.onclick = () => pe(Me, N);
        q.appendChild(N);
      });
      function pe(Me, L) {
        if (ge) {
          return;
        }
        ge = true;
        q.querySelectorAll('.opcion').forEach(ve => (ve.disabled = true));
        L.classList.add(Me.ok ? 'correcta' : 'incorrecta');
        if (!Me.ok) {
          q.querySelector('[data-ok="1"]')?.classList.add('correcta');
        }
        if (Me.ok) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        let N = C.querySelector('.pie-modal');
        N.innerHTML = `<div class="retro"><b>${Me.ok ? '¡Correcto!' : 'No es lo indicado.'}</b> ${explicacion}${ref ? `<small>${ref}</small>` : ''}</div><div class="techo-pie"><button class="btn amarillo">Continuar</button></div>`;
        N.querySelector('button').onclick = () => {
          w.remove();
          H({
            ok: !!Me.ok,
            idx: Me.i,
          });
        };
      }
      if (ui.estado.auto) {
        setTimeout(() => {
          let Me = [...q.querySelectorAll('.opcion')];
          let L = elegirAuto ? elegirAuto(oe) : oe.findIndex(N => N.ok);
          Me[L]?.click();
        }, 900 / reloj.velocidad);
      }
      if (ui.estado.auto) {
        setTimeout(() => C.querySelector('.techo-pie button, .pie-modal button')?.click(), 2600 / reloj.velocidad);
      }
    });
  }
  async function T(D) {
    await M();
    if (
      !(await ui.preguntar({
        kicker: 'Evaluación desde el piso · clima',
        titulo: 'Hoy hay viento de 42 km/h y el techo está seco. ¿Se puede subir al techo?',
        opciones: [
          {
            t: 'Sí: no hay lluvia, el techo está seco y el viento no supera 60 km/h',
            ok: true,
          },
          {
            t: 'No: cualquier viento impide subir al techo',
            ok: false,
          },
          {
            t: 'Sí, aunque el techo esté mojado, si se usa el arnés',
            ok: false,
          },
          {
            t: 'Sí, aunque llegue a 70 km/h si es una ráfaga',
            ok: false,
          },
        ],
        explicacion: 'No se trabaja en techos con lluvia, con el techo mojado, granizo o vientos superiores a 60 km/h.',
        ref: NORMA.t_techo_clima,
      }))
    ) {
      falta(6, 'Ibas a subir al techo sin revisar las condiciones del clima', NORMA.t_techo_clima);
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Evaluación desde el piso · techo',
          titulo: 'Marca lo que hay que identificar antes de subir',
          texto: 'Mira el techo desde el piso. Marca lo que hay que identificar antes de subir.',
          items: mezclar([
            {
              t: 'Láminas plásticas, de policarbonato o tragaluces visibles',
              mal: true,
            },
            {
              t: 'Zinc corriente con corrosión y ondulación',
              mal: true,
            },
            {
              t: 'Los clavadores, por donde se camina',
              mal: false,
            },
            {
              t: 'Zinc en buen estado, sin corrosión ni ondulación',
              mal: false,
            },
          ]),
          explicacion:
            'Las láminas plásticas, de policarbonato y tragaluces se identifican desde el piso. No se camina sobre zinc con corrosión y ondulación: se busca otra opción.',
          ref: NORMA.t_techo_caminar,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(2, 'Techo evaluado desde el piso: clima y láminas');
    } else {
      falta(4, 'Riesgos del techo sin identificar desde el piso', NORMA.t_techo_caminar);
    }
  }
  async function E(D) {
    await mundo.irCamara([In + 6.5, 4.2, -0.4], [In + 1.5, 2.2, -5], 1.4);
    await ui.decir('Andrey', 'La escalera va apoyada en la fachada. ¿Dónde la ponemos?');
    if (
      !(await ui.preguntar({
        kicker: 'Escalera · lugar',
        titulo: '¿Dónde se apoya la escalera?',
        opciones: [
          {
            t: 'En el lugar más seguro de la edificación, lo más cercano posible a donde entran las acometidas',
            ok: true,
          },
          {
            t: 'En la esquina más alejada, para no estorbar la entrada',
            ok: false,
          },
          {
            t: 'En cualquier punto, si el suelo está firme',
            ok: false,
          },
        ],
        explicacion:
          'La escalera se coloca en el lugar más seguro de la edificación y lo más cercano posible a donde entran las acometidas.',
        ref: NORMA.t_techo_escalera,
      }))
    ) {
      falta(4, 'Escalera en un lugar que no es el más seguro o lejos de la acometida', NORMA.t_techo_escalera);
    }
    let re;
    while (
      ((re = await ui.deslizador({
        kicker: 'Escalera · sobrepaso',
        titulo: '¿Cuánto sobrepasa la escalera el alero?',
        texto: 'La escalera debe sobrepasar la estructura a la que se apoya <b>1 metro o tres peldaños</b>.',
        min: 0,
        max: 2,
        paso: 0.1,
        valor: 0.4,
        formato: be => `${be.toFixed(1).replace('.', ',')} m`,
        evaluar: be => (be >= 1 ? [true, '✓ Sobrepasa 1 m o más'] : [false, 'Muy corta: debe sobrepasar al menos 1 m']),
        boton: 'Colocar la escalera',
        autoValor: lx,
      })),
      !(re >= 1))
    ) {
      t.stats.manualMal++;
      falta(
        4,
        `Escalera que sobrepasa ${re.toFixed(1).replace('.', ',')} m: debe sobrepasar 1 m o tres pelda\xF1os`,
        NORMA.t_techo_escalera,
      );
    }
    p.top = Kr + re;
    h();
    sonidos.metal();
    let $ = m.base();
    await mundo.caminar(asistente, In + 3.4, $.z + 0.4);
    mundo.mirarA(asistente, $.x, $.z);
    if (
      !(
        await y({
          kicker: 'Escalera · sostén',
          titulo: 'En este sitio no hay amarre seguro. ¿Qué se hace con la base?',
          opciones: [
            {
              t: 'Un compañero de trabajo sostiene la escalera mientras se sube o se baja',
              ok: true,
            },
            {
              t: 'Se deja apoyada sola, si el suelo está firme',
              ok: false,
            },
            {
              t: 'Se amarra a la lámina de zinc del techo',
              ok: false,
            },
            {
              t: 'Suben dos personas a la vez',
              ok: false,
            },
          ],
          explicacion:
            'Si el sitio no permite un amarre seguro, es obligatorio que un compañero sostenga la escalera. Solo un trabajador puede estar sobre la escalera portátil.',
          ref: NORMA.t_techo_escalera,
        })
      ).ok
    ) {
      falta(6, 'Escalera sin sostén: no hay amarre seguro y nadie la sostiene', NORMA.t_techo_escalera);
    }
    mundo.pose(asistente, 'sostener');
  }
  async function z(D) {
    let V = m.base();
    await mundo.irCamara([V.x + 5.5, 8.5, V.z + 7], [V.x, 0, V.z - 0.4], 1.6);
    await ui.decir(
      'Marta',
      'Delimita el área: <b>perímetro mínimo de 2 m</b> alrededor de la escalera. Coloca los conos haciendo clic en el suelo; la cinta se pone cuando el área quede cerrada.',
    );
    let re = new Mesh(
      new RingGeometry(1.97, 2.03, 64),
      new MeshBasicMaterial({
        color: 15026253,
        transparent: true,
        opacity: 0.8,
      }),
    );
    re.rotation.x = -Math.PI / 2;
    re.position.set(V.x, SUELO + 0.01, V.z);
    d.add(re);
    let $ = new Mesh(
      new CircleGeometry(0.25, 24),
      new MeshBasicMaterial({
        color: 16766503,
        transparent: true,
        opacity: 0.8,
      }),
    );
    $.rotation.x = -Math.PI / 2;
    $.position.set(V.x, SUELO + 0.012, V.z);
    d.add($);
    ui.instruccion(
      'Haz clic en el suelo para colocar conos <b>fuera del círculo rojo</b>, rodeando la escalera por los lados libres (mínimo 4). La pared de la casa cuenta como cierre.',
    );
    await new Promise(ne => {
      let be = [];
      let I = () => {
        if (be.length < 4) {
          return false;
        }
        let C = [...be].sort((q, oe) => q - oe);
        for (let q = 0; q < C.length; q++) {
          let oe = (C[(q + 1) % C.length] - C[q] + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2;
          let ge = C[q] + oe / 2;
          let pe = V.z + Math.sin(ge) * 2.6 < ei;
          if (oe > Math.PI * 0.72 && !pe) {
            return false;
          }
        }
        return true;
      };
      let H = C => {
        let q = Math.hypot(C.x - V.x, C.z - V.z);
        if (C.z < ei) {
          ui.toast('Ahí está la casa: coloca el cono en el suelo, fuera de la pared', 'info');
          return;
        }
        if (q < 2) {
          ui.toast(`Muy cerca: ${q.toFixed(1).replace('.', ',')} m. El per\xEDmetro m\xEDnimo es 2 m`, 'mal');
          sonidos.error();
          return;
        }
        if (q > 4.5) {
          ui.toast('Demasiado lejos: acerca el cono al área de trabajo', 'info');
          return;
        }
        if (!(mundo.conos.length >= 8)) {
          mundo.ponerCono(C.x, C.z);
          be.push(Math.atan2(C.z - V.z, C.x - V.x));
          if (I()) {
            w();
            ne();
          }
        }
      };
      let w = mundo.clicsEnSuelo(H);
      if (ui.estado.auto) {
        [20, 75, 130, 170].forEach((C, q) =>
          setTimeout(
            () => H(eo(V.x + Math.cos((C * Math.PI) / 180) * 2.6, 0, V.z + Math.sin((C * Math.PI) / 180) * 2.6)),
            (500 + q * 450) / reloj.velocidad,
          ),
        );
      }
    });
    mundo.ponerCinta(V);
    sonidos.cuerda();
    d.remove(re, $);
    _(re);
    _($);
    ui.callarDialogo();
    acierto(3, 'Área delimitada con conos y cinta, a más de 2 m de la escalera');
    await esperar(0.6);
  }
  async function x(D) {
    if (
      !(
        await y({
          kicker: 'Sin anclaje en el techo',
          titulo: 'En el techo no hay dónde asegurarse. ¿Qué se hace con la escalera?',
          opciones: [
            {
              t: 'Se amarra la escalera con la cuerda de 12 m: nudo alondra al último peldaño de la parte fija y nudo 8 al primer peldaño con tensión, para usarla como línea de vida',
              ok: true,
            },
            {
              t: 'Se sube sin nada: la escalera ya sostiene a la persona',
              ok: false,
            },
            {
              t: 'Se amarra la línea a la lámina de policarbonato del techo',
              ok: false,
            },
            {
              t: 'Se sube con el arnés sin conectarlo, si hay un compañero',
              ok: false,
            },
          ],
          explicacion:
            'Si no hay posibilidad de asegurarse en el techo, la escalera se amarra con la cuerda de 12 m y se usa como línea de vida para subir y bajar. Las láminas de plástico visibles o pintadas se verifican para no pararse en ellas.',
          ref: NORMA.t_techo_anclaje,
        })
      ).ok
    ) {
      falta(8, 'Subiste al techo sin asegurar la escalera con la cuerda de 12 m', NORMA.t_techo_anclaje);
    }
    ui.toast('Escalera asegurada con la cuerda de 12 m', 'bien');
    mundo.pose(asistente, 'idle');
  }
  let S = (D, V, re) => {
    let $ = n5((D + 1) / 6);
    return V.clone()
      .lerp(re, $)
      .add(eo(0, 0, 0.45));
  };
  async function A(D) {
    let V = m.base();
    let re = m.tope();
    mundo.colocar(jugador, V.x, V.z + 0.45, Math.PI, SUELO);
    mundo.pose(jugador, 'escalar', 0);
    await mundo.irCamara([V.x + 3.8, re.y * 0.6 + 1.2, V.z + 4.2], [In, 2.2, ei - 2], 1.2);
    await ui.escalada({
      total: 6,
      inicio: -1,
      zona: [5, 5],
      titulo: 'Sube con la línea anclada',
      textoFijar: 'Subir al techo',
      alMover: ne => {
        jugador.raiz.position.copy(S(ne, V, re));
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    let $ = v(Jo[0], Jo[1]);
    mundo.colocar(jugador, $.x, $.z, Math.PI, $.y);
    mundo.pose(jugador, 'idle');
    acierto(2, 'Subida con tres puntos de apoyo y la cuerda de la escalera como línea');
  }
  async function k(D) {
    await ui.decir(
      'Marta',
      'Estás en el techo, frente a la escalera. Marca la ruta hasta el punto de trabajo, <b>por los clavadores y los lugares céntricos</b>, sin pisar láminas translúcidas.',
    );
    let V = document.createElement('div');
    V.className = 'velo';
    let re = document.createElement('div');
    re.className = 'modal techo-modal techo-ruta';
    re.innerHTML = `<div class="kicker">Techo \xB7 recorrido desde arriba</div><h2>Marca la ruta hasta el punto de trabajo</h2>
      <div class="techo-cuerpo"><div class="techo-tablero"></div>
      <div class="techo-info"><div class="techo-leyenda">
        <span><i class="ct cl"></i>Clavador (camino seguro)</span><span><i class="ct in"></i>Zona c\xE9ntrica (1 m o m\xE1s del borde)</span>
        <span><i class="ct bd"></i>Borde (menos de 1 m)</span><span><i class="ct tr"></i>L\xE1mina transl\xFAcida: no se pisa</span>
        <span><i class="ct me"></i>Punto de trabajo</span></div>
        <p class="techo-estado">Desde la escalera: toca una casilla vecina a la \xFAltima de la ruta.</p></div></div>`;
    V.appendChild(re);
    document.getElementById('juego').appendChild(V);
    let $ = re.querySelector('.techo-tablero');
    let ne = re.querySelector('.techo-estado');
    let be = new Map();
    for (let oe = 0; oe < px; oe++) {
      for (let ge = 0; ge < lu; ge++) {
        let pe = document.createElement('button');
        let Me = DE(ge, oe)
          ? 'tr'
          : ge === uc[0] && oe === uc[1]
            ? 'me'
            : o5(ge, oe)
              ? LE(ge)
                ? 'cl'
                : 'bd'
              : LE(ge)
                ? 'cl'
                : 'in';
        pe.className = `techo-celda ${Me}`;
        pe.dataset.c = ge;
        pe.dataset.r = oe;
        pe.setAttribute('aria-label', `casilla ${ge + 1}, ${oe + 1}`);
        if (ge === Jo[0] && oe === Jo[1]) {
          pe.classList.add('ini');
          pe.textContent = '▲';
        }
        if (Me === 'me') {
          pe.textContent = '◎';
        }
        $.appendChild(pe);
        be.set(`${ge},${oe}`, pe);
      }
    }
    let I = [Jo];
    be.get(`${Jo[0]},${Jo[1]}`).classList.add('ruta');
    let H = !!ui.estado.errar;
    let w = r5.slice();
    let C = () => (H && !p.errarUsado && I.length === 3 ? ((p.errarUsado = true), [4, 3]) : w.shift());
    let q = () =>
      new Promise(oe => {
        let ge = pe => {
          let Me = pe.target.closest?.('.techo-celda');
          if (Me) {
            $.removeEventListener('click', ge);
            oe([+Me.dataset.c, +Me.dataset.r]);
          }
        };
        $.addEventListener('click', ge);
        if (ui.estado.auto) {
          let pe = C();
          if (pe) {
            setTimeout(() => be.get(`${pe[0]},${pe[1]}`)?.click(), 700 / reloj.velocidad);
          }
        }
      });
    while (true) {
      let oe = I.at(-1);
      let [ge, pe] = await q();
      if (!s5(oe, [ge, pe])) {
        ui.toast('Ruta continua: elige una casilla vecina a la última', 'info');
        continue;
      }
      if (!l5(I, [ge, pe])) {
        if (DE(ge, pe)) {
          be.get(`${ge},${pe}`).classList.add('mal');
          falta(
            10,
            'Pisaste una lámina translúcida o un tragaluz: se ve desde el piso y no se pisa',
            NORMA.t_techo_caminar,
          );
          continue;
        }
        I.push([ge, pe]);
        be.get(`${ge},${pe}`).classList.add('ruta');
        ne.textContent = `Ruta: ${I.length} casillas. ${ux([ge, pe], uc) ? '¡Punto de trabajo!' : 'Sigue hacia el punto de trabajo.'}`;
        if (ux([ge, pe], uc)) {
          break;
        }
      }
    }
    V.remove();
    acierto(3, 'Ruta segura hasta el punto de trabajo: clavadores y lugares céntricos, sin pisar láminas translúcidas');
  }
  async function P(D) {
    let V = PELIGROS.viento;
    sonidos.alerta();
    if (
      (
        await y({
          kicker: '⚠ Evento · viento',
          titulo: V.titulo,
          cuerpo: 'El anemómetro marca más de 60 km/h. ¿Qué se hace?',
          opciones: mezclar(
            V.opciones.map($ => ({
              t: $.t,
              ok: $.ok,
            })),
          ),
          explicacion: `${V.explicacion}`,
          ref: V.ref,
          elegirAuto: $ => (ui.estado.errar ? $.findIndex(ne => !ne.ok) : $.findIndex(ne => ne.ok)),
        })
      ).ok
    ) {
      acierto(3, 'Ráfaga atendida: se suspende y se baja del techo anclado');
    } else {
      falta(15, 'Seguiste en el techo con viento superior a 60 km/h', V.ref);
    }
  }
  async function B(D) {
    if (
      !(
        await y({
          kicker: 'Traslado al techo',
          titulo: 'Ya estás en el techo. ¿Cuándo puedes quitarte el equipo de altura?',
          opciones: [
            {
              t: 'Cuando retires la línea de vida y te alejes al menos 1 m del borde',
              ok: true,
            },
            {
              t: 'En cuanto pises el techo',
              ok: false,
            },
            {
              t: 'Al quedarte en el borde para vigilar la calle',
              ok: false,
            },
            {
              t: 'Cuando el compañero llegue al techo',
              ok: false,
            },
          ],
          explicacion:
            'Al llegar al nivel del techo se coloca la línea de vida anclada al primer peldaño, se traslada al techo, retira su línea de vida y se retira como mínimo a 1 metro del borde. Solo entonces puede retirar su equipo de altura.',
          ref: NORMA.t_techo_traslado,
        })
      ).ok
    ) {
      falta(6, 'Quitaste el equipo de altura antes de alejarte 1 m del borde', NORMA.t_techo_traslado);
    }
    let re = v(uc[0], uc[1]);
    mundo.colocar(jugador, re.x, re.z, 0, re.y);
    mundo.pose(jugador, 'trabajar');
    await esperar(1.6);
    mundo.pose(jugador, 'idle');
    t.metros = D.metros;
    ui.hud({
      metros: t.metros,
    });
    acierto(3, `${D.metros} m de acometida instalados desde el punto de trabajo`);
  }
  async function F(D) {
    await P(D);
    if (
      !(
        await y({
          kicker: 'Antes de bajar',
          titulo: '¿Cómo se desciende del techo?',
          opciones: [
            {
              t: 'Colocándose todo igual que al subir y descendiendo anclado a la línea vertical de la escalera',
              ok: true,
            },
            {
              t: 'Bajando por el borde del techo, sin línea',
              ok: false,
            },
            {
              t: 'Bajando de un salto, para ganar tiempo',
              ok: false,
            },
            {
              t: 'Sin equipo, porque ya se está en el techo',
              ok: false,
            },
          ],
          explicacion:
            'Al culminar, para el descenso del techo, debe colocarse todo igualmente y descender anclado a la línea vertical colocada en la escalera.',
          ref: NORMA.t_techo_traslado,
        })
      ).ok
    ) {
      falta(6, 'Descenso del techo sin línea anclada a la escalera', NORMA.t_techo_traslado);
    }
    let re = m.base();
    let $ = m.tope();
    await mundo.caminar(jugador, cx(Jo[0]), Xh(Jo[1]), {
      y: Yh(Xh(Jo[1])),
      vel: 1.2,
      alto: (ne, be) => Yh(be),
    });
    mundo.colocar(jugador, $.x, $.z + 0.45, Math.PI, $.y);
    mundo.pose(jugador, 'escalar', 0);
    await mundo.irCamara([re.x + 3.8, $.y * 0.5 + 1.2, re.z + 4.2], [In, 2.2, ei - 2], 1.2);
    await ui.escalada({
      total: 6,
      inicio: 5,
      bajar: true,
      titulo: 'Descenso anclado a la escalera',
      alMover: ne => {
        jugador.raiz.position.copy(S(ne, re, $));
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    mundo.colocar(jugador, re.x - 1.2, re.z + 0.9, Math.PI, SUELO);
    mundo.pose(jugador, 'idle');
    acierto(2, 'Descenso anclado a la línea vertical de la escalera');
  }
  async function Z(D) {
    await mundo.irCamara([In + 9, 4.5, ei + 6], [In, 0.5, ei - 3], 1.2);
    await ui.decir(
      'Marta',
      'Sitio limpio y ordenado: la escalera se guarda entre dos y los conos se retiran al final.',
    );
    mundo.pose(jugador, 'sostener');
    mundo.pose(asistente, 'sostener');
    await esperar(0.6);
    if (f) {
      f.visible = false;
    }
    mundo.pose(jugador, 'idle');
    mundo.pose(asistente, 'idle');
    mundo.quitarConos();
    sonidos.cono();
    acierto(2, 'Sitio ordenado: escalera guardada entre dos y conos retirados');
    await esperar(0.4);
  }
  function J() {
    if (u) {
      W();
    }
    p.top = Kr + lx;
    p.errarUsado = false;
    g();
    h();
    f.visible = false;
  }
  function W() {
    if (u) {
      d.remove(u);
      _(u);
      u = null;
      f = null;
    }
  }
  function ue() {
    let D = dx.map(([V, re]) => ({
      pos: v(V, re).add(eo(0, 0.6, 0)),
      texto: 'Lámina translúcida: no se pisa',
    }));
    if (!mundo.conos.length) {
      D.push({
        pos: m.base().add(eo(0, 0.6, 1.2)),
        texto: 'Escalera sin señalizar',
      });
    }
    return D;
  }
  return {
    pasos: {
      evaluar: T,
      escalera: E,
      senalizacion: z,
      anclaje: x,
      ascenso: A,
      ruta: k,
      trabajo: B,
      descenso: F,
      orden: Z,
    },
    centroArea: () => m.base(),
    peligros: ue,
    preparar: J,
    limpiar: W,
  };
}
export { crearNivelTecho };
