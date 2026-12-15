import {
  BoxGeometry,
  CatmullRomCurve3,
  ConeGeometry,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Vector3,
} from 'three';
import { CURVAS, alCuadro, esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import { EPP } from '../datos/epp.js';
import { COMENTARIOS_EPP, EPP_PLANTEL, items } from '../jornadas/tareas.js';
import { descripcionTrabajo } from '../jornadas/registro.js';
import { crearConduccion } from './conduccion.js';
const bn = (a, e, t) => new Vector3(a, e, t);
const ax = ['atras', 'medio', 'adelante'];
const ME = a => a[Math.floor(Math.random() * a.length)];
const qL = EPP_PLANTEL.filter(a => !a.prohibido).map(a => a.id);
const VL = Object.fromEntries(EPP_PLANTEL.map(a => [a.id, a.nombre.toLowerCase()]));
function crearPlantel({ mundo, ui, J: t, falta, acierto, charla, CAM_X, CAM_Z, SUELO, defectosDelDia }) {
  let { jugador, asistente, monitora, supervisor, peaton } = mundo.personas;
  let v = mundo.PL;
  let [g, h] = v.camion;
  let _ = Math.PI / 2;
  let M = () => bn(g, 0, h - 3.6);
  let y = [true, true];
  let T = v.casilleros;
  let { conducir, leerTransito, recorrer } = crearConduccion({
    mundo,
    ui,
    falta,
    acierto,
    SUELO,
  });
  async function S() {
    await Promise.all([
      mundo.caminar(jugador, T.x + 0.6, T.z - 1.6, {
        y: 0.02,
      }),
      mundo.caminar(asistente, T.x + 2.3, T.z - 1.6, {
        y: 0.02,
      }),
    ]);
    mundo.mirarA(jugador, T.x + 0.6, T.z);
    mundo.mirarA(asistente, T.x + 2.3, T.z);
  }
  function A() {
    mundo.ciudad.mostrarRuta(true);
    mundo.grupoPlantel.visible = true;
    mundo.poseCamion(g, h, _);
    y = [mundo.escalera.grupo.visible, mundo.escalera.segunda.visible];
    mundo.escalera.acostada(169, 1.02, -24.15);
    mundo.escalera.grupo.visible = true;
    mundo.escalera.segundaEnSoporte(169, 0.62, -24.15);
    mundo.camion.carrete.visible = false;
    Object.values(mundo.materiales).forEach(I => {
      I.visible = true;
      I.position.copy(I.userData.inicio.p);
      I.rotation.y = I.userData.inicio.r;
    });
    mundo.porton.position.x = (v.puertaX[0] + v.puertaX[1]) / 2;
    mundo.conduccion.intermitentes = false;
    mundo.conduccion.vx = 0;
    supervisor.raiz.visible = true;
    mundo.colocar(supervisor, v.garita[0] + 1.8, v.garita[1] - 2, Math.PI * 0.25, 0.02);
    mundo.colocar(jugador, 181.5, -10.5, Math.PI * 0.2, 0.02);
    mundo.colocar(asistente, 182.6, -11.2, Math.PI * 0.1, 0.02);
    mundo.colocar(monitora, 181.4, -12.6, Math.PI * 0.6, 0.02);
    for (let I of [jugador, asistente, monitora]) {
      mundo.pose(I, 'idle');
    }
    for (let I of ['casco', 'lentes', 'guantes', 'arnes']) {
      jugador.equipar(I, false);
      asistente.equipar(I, false);
    }
    jugador.equipar('reloj', true);
    mundo.camara.position.set(g + 12, 9, h + 10);
    mundo.controles.target.set(g - 3, 1, h - 5);
  }
  let k = (I = 1.4) => mundo.irCamara([g + 9, 6.5, h + 9], [g - 4, 1.2, h - 5], I);
  async function P(I) {
    await k(1.6);
    await ui.decir('Marta', `\xA1Buenos d\xEDas! Hoy salimos desde el plantel. ${I.intro}`);
    await charla(I);
  }
  async function B() {
    await S();
    await mundo.irCamara([T.x + 1.6, 2.6, T.z - 6.2], [T.x + 1.4, 1.1, T.z], 1.2);
    await ui.decir(
      'Marta',
      'Al casillero: <b>cada pieza se revisa antes de ponérsela</b>, para los dos. Lo dañado se reporta y se cambia en la bodega, y el reloj y los anillos se guardan. Don Mario, el supervisor, revisa en el portón y no abre si algo no está bien.',
    );
    let I = defectosDelDia(t.nivel);
    let H = (C, q) => {
      jugador.equipar(C, q);
      if (C !== 'reloj') {
        asistente.equipar(C, q);
      }
    };
    let w = EPP;
    for (let C = 1; ; C++) {
      let q = await ui.panelEPP(
        w,
        I,
        {
          falta: (Me, L) => falta(Me, L, NORMA.epp),
          acierto,
          equipar: H,
        },
        {
          titulo: C === 1 ? 'Revisa y colócate el EPP (tú y Andrey)' : 'Corrige lo que señaló el supervisor',
        },
      );
      await Promise.all([
        mundo.caminar(jugador, v.garita[0] + 2.6, v.garita[1] - 3.2, {
          y: 0.02,
        }),
        mundo.caminar(asistente, v.garita[0] + 3.6, v.garita[1] - 2.8, {
          y: 0.02,
        }),
      ]);
      mundo.mirarA(supervisor, jugador.raiz.position.x, jugador.raiz.position.z);
      mundo.pose(supervisor, 'senalar');
      await mundo.irCamara(
        [v.garita[0] - 1.6, 2.3, v.garita[1] - 6.8],
        [v.garita[0] + 2.6, 1.2, v.garita[1] - 2.6],
        1.1,
      );
      let oe = w.filter(Me => q[Me.id] === 'usar' && (Me.alhaja || I.has(Me.id)));
      if (!oe.length) {
        await ui.decir('Don Mario', ME(COMENTARIOS_EPP.ok));
        acierto(
          4,
          C === 1
            ? 'EPP revisado y completo a la primera: el supervisor abrió el portón'
            : 'EPP corregido: el supervisor abrió el portón',
        );
        mundo.pose(supervisor, 'idle');
        return;
      }
      let ge = oe[0];
      let pe = ge.alhaja
        ? ME(COMENTARIOS_EPP.reloj)
        : `\xBFEse equipo est\xE1 da\xF1ado y lo llevan puesto? \xAB${ge.nombre}\xBB: ${I.get(ge.id)?.charAt(0).toLowerCase()}${I.get(ge.id)?.slice(1)} As\xED no salen: se cambia en la bodega.`;
      sonidos.alerta();
      await ui.decir(
        'Don Mario',
        `${pe}<br><small>${oe.map(Me => (Me.alhaja ? 'Lleva puesto: ' : 'Dañado: ') + Me.nombre).join(' · ')}</small>`,
        {
          boton: 'Volver al casillero',
        },
      );
      falta(
        4,
        `En el port\xF3n: ${oe.map(Me => (Me.alhaja ? 'llevaba ' : 'equipo dañado: ') + Me.nombre.toLowerCase()).join(', ')}`,
        NORMA.epp,
      );
      mundo.pose(supervisor, 'idle');
      w = oe;
      await S();
      await mundo.irCamara([T.x + 1.6, 2.6, T.z - 6.2], [T.x + 1.4, 1.1, T.z], 0.9);
    }
  }
  async function F(I) {
    await mundo.irCamara([v.garita[0] - 1.2, 1.9, v.garita[1] - 6.6], [v.garita[0] + 2.6, 1.2, v.garita[1] - 3.2], 1);
    mundo.pose(jugador, 'sostener');
    let H = I.ajustes.guanteConFuga;
    for (let w of [1, 2]) {
      let C = await ui.inflarGuante({
        kicker: `Prueba de aire \xB7 guante ${w} de 2`,
        titulo: `Guante diel\xE9ctrico clase 0 (${w === 1 ? 'izquierdo' : 'derecho'})`,
        fuga: w === H,
      });
      if (w === H) {
        if (C === 'descartar') {
          sonidos.ok();
          acierto(4, 'Detectaste la fuga del guante y lo reemplazaste');
        } else {
          falta(10, 'Usaste un guante dieléctrico que pierde aire: no aísla y debe reemplazarse', NORMA.epp);
        }
      } else if (C === 'descartar') {
        ui.toast('Ese guante estaba bien: se cambió sin necesidad', 'info');
      }
    }
    mundo.pose(jugador, 'idle');
    await ui.decir(
      'Marta',
      'Recuerden: el guante dieléctrico va <b>debajo del guante de cuero</b>, que lo protege de pinchazos y rasgaduras.',
    );
  }
  let Z = {
    bobina: {
      solo: false,
      alto: 0.45,
      mano: 0.55,
      radio: 0.32,
      girar: true,
    },
    conos: {
      solo: true,
      alto: 0.25,
      mano: 0.75,
      adelante: 0.42,
    },
    herrajes: {
      solo: true,
      alto: 0.78,
      mano: 0.2,
      adelante: 0.45,
    },
  };
  async function J(I) {
    let H = mundo.materiales[I];
    let w = Z[I];
    let C = H.position.clone();
    let q = M();
    let oe = w.solo ? [jugador] : [jugador, asistente];
    let ge = mundo.irCamara([q.x + 3.6, 3.3, q.z + 2.2], [C.x, 0.9, C.z + 1.2], 1);
    let pe = Math.max(C.z + 1.1, v.estante.z + 0.05);
    let Me = w.solo
      ? [[C.x, pe]]
      : [
          [C.x - 0.7, pe],
          [C.x + 0.7, pe],
        ];
    await Promise.all([
      ge,
      ...oe.map((De, Q) =>
        mundo.caminar(De, Me[Q][0], Me[Q][1], {
          y: 0.02,
        }),
      ),
    ]);
    oe.forEach(De => mundo.mirarA(De, C.x, C.z));
    let L = oe.map(() => bn(0, 0, 0));
    let N = alCuadro(() =>
      oe.forEach((De, Q) => {
        let He = L[Q].set(H.position.x, H.position.y + w.mano, H.position.z);
        if (w.solo) {
          return;
        }
        let Ze = De.raiz.position.x - He.x;
        let U = De.raiz.position.z - He.z;
        let b = Math.hypot(Ze, U) || 1;
        He.x += (Ze / b) * w.radio;
        He.z += (U / b) * w.radio;
      }),
    );
    oe.forEach((De, Q) => {
      mundo.agarrar(De, L[Q]);
      mundo.pose(De, 'cargar', 7);
    });
    let ve = H.position.y;
    let Re = H.rotation.y;
    await transicion(0.6, De => {
      let Q = CURVAS.suave(De);
      H.position.y = ve + Q * (w.alto - ve);
      if (w.girar) {
        H.rotation.y = Re + (Q * Math.PI) / 2;
      }
    });
    let Te = w.solo
      ? [[q.x, q.z - 0.9]]
      : [
          [q.x - 0.7, q.z - 0.9],
          [q.x + 0.7, q.z - 0.9],
        ];
    let Ve = Promise.all(
      oe.map((De, Q) =>
        mundo.caminar(De, Te[Q][0], Te[Q][1], {
          tipo: 'cargar',
          y: 0.02,
        }),
      ),
    );
    let _e = alCuadro(() => {
      if (w.solo) {
        let De = jugador.raiz;
        H.position.set(
          De.position.x + Math.sin(De.rotation.y) * w.adelante,
          w.alto,
          De.position.z + Math.cos(De.rotation.y) * w.adelante,
        );
      } else {
        let De = jugador.raiz.position;
        let Q = asistente.raiz.position;
        H.position.set((De.x + Q.x) / 2, w.alto, (De.z + Q.z) / 2);
      }
    });
    await Ve;
    _e();
    oe.forEach(De => mundo.mirarA(De, q.x, q.z));
    let Ne = H.position.clone();
    await transicion(0.7, De => {
      H.position.lerpVectors(Ne, bn(q.x, 0.95, q.z + 0.6), CURVAS.suave(De));
    });
    N();
    oe.forEach(De => {
      mundo.agarrar(De, null);
      mundo.pose(De, 'idle');
    });
    H.visible = false;
    sonidos.metal();
  }
  async function W(I, H, { numero }) {
    let C = I.position.y;
    await Promise.all([
      mundo.caminar(jugador, 169.6, -23.3, {
        y: 0.02,
      }),
      mundo.caminar(asistente, 174.8, -23.3, {
        y: 0.02,
      }),
    ]);
    mundo.mirarA(jugador, 169.6, -24.5);
    mundo.mirarA(asistente, 174.8, -24.5);
    await mundo.irCamara([173.5, 3, -17.5], [172, 0.8, -23.5], 1);
    if (
      (await ui.cooperativo({
        kicker: `Carga entre dos \xB7 escalera ${numero} de 2`,
        titulo: 'Levanten la escalera de 28 pies',
        texto:
          'Por su largo y peso, la escalera de 28 pies (8,53 m) se traslada <b>entre dos personas</b>, de estatura similar.',
      })) > 1
    ) {
      falta(2, 'Intentaste levantar la escalera de 28 pies tú solo: se maneja entre dos', NORMA.escaleras);
    }
    let oe = [bn(0, 0, 0), bn(0, 0, 0)];
    let ge = alCuadro(() => {
      oe[0].set(jugador.raiz.position.x, I.position.y + 0.02, I.position.z);
      oe[1].set(asistente.raiz.position.x, I.position.y + 0.02, I.position.z);
    });
    mundo.agarrar(jugador, oe[0]);
    mundo.agarrar(asistente, oe[1]);
    mundo.pose(jugador, 'cargar', 7);
    mundo.pose(asistente, 'cargar', 7);
    jugador.raiz.rotation.y = Math.PI / 2;
    asistente.raiz.rotation.y = Math.PI / 2;
    await transicion(0.5, Re => {
      I.position.y = C + Re * (1.05 - C);
    });
    let pe = g - 1.5;
    let Me = h - 2.6;
    let L = jugador.raiz.position.clone();
    let N = asistente.raiz.position.clone();
    let ve = I.position.clone();
    mundo.irCamara([g + 6, 4.2, h - 9], [g - 3, 1, h - 3.5], 1.2);
    await transicion(2.4, Re => {
      let Te = CURVAS.suave(Re);
      I.position.set(ve.x + (pe - 3.3 - ve.x) * Te, 1.05, ve.z + (Me - ve.z) * Te);
      jugador.raiz.position.set(L.x + (pe - 3.3 - 0.3 - L.x) * Te, 0.02, L.z + (Me + 0.5 - L.z) * Te);
      asistente.raiz.position.set(N.x + (pe + 3 - N.x) * Te, 0.02, N.z + (Me + 0.5 - N.z) * Te);
      mundo.fase(jugador, 0.12);
      mundo.fase(asistente, 0.12);
    });
    ge();
    mundo.agarrar(jugador, null);
    mundo.agarrar(asistente, null);
    H();
    sonidos.metal();
    mundo.pose(jugador, 'idle');
    mundo.pose(asistente, 'idle');
  }
  async function ue() {
    await W(mundo.escalera.grupo, () => mundo.escalera.aBordo(), {
      numero: 1,
    });
    await ui.decir(
      'Marta',
      'Falta la <b>segunda escalera</b>: siempre se lleva una de repuesto, por si la primera sale dañada en la inspección.',
    );
    await W(mundo.escalera.segunda, () => mundo.escalera.segundaABordo(), {
      numero: 2,
    });
    acierto(3, 'Las dos escaleras de 28 pies cargadas entre dos');
  }
  async function D(I) {
    await k(1.2);
    let H = descripcionTrabajo(I);
    await ui.decir(
      'Marta',
      `Orden de trabajo de hoy: <b>${I.cable.nombre}</b>, ${H} en ${I.lugar}. Carguen <b>solo lo necesario</b>, pero que no falte nada.`,
    );
    t.cargados = await ui.cargaMateriales({
      items,
      alCargar: async C =>
        C.id === 'aluminio'
          ? (falta(
              6,
              'La escalera de aluminio no se usa donde hay riesgo eléctrico: la de la cuadrilla es de fibra de vidrio',
              NORMA.escaleras,
            ),
            await ui.decir(
              'Marta',
              'Esa no: en postes con líneas energizadas, la escalera es <b>de fibra de vidrio (dieléctrica)</b>. La de aluminio se queda en el plantel.',
            ),
            false)
          : (C.id === 'bobina' &&
              ((await ui.preguntar({
                kicker: 'Carga manual',
                titulo: 'La bobina pesa unos 45 kg. ¿Cómo la suben?',
                opciones: [
                  {
                    t: 'Entre dos, espalda recta, la carga cerca del cuerpo y fuerza con las piernas',
                    ok: true,
                  },
                  {
                    t: 'La levanto yo solo, rápido',
                    ok: false,
                  },
                  {
                    t: 'La rodamos y la subimos de un tirón doblando la espalda',
                    ok: false,
                  },
                  {
                    t: 'Que la suba el más joven',
                    ok: false,
                  },
                ],
                explicacion:
                  'El límite de carga manual es de 25 kg por trabajador (20 kg para una trabajadora). Al levantar: espalda recta, fuerza con brazos y piernas.',
                ref: NORMA.carga,
              })) ||
                falta(4, 'Carga manual insegura de la bobina (más de 25 kg para una persona)', NORMA.carga)),
            C.id === 'escalera' ? (await ue(), true) : (await J(C.id), true)),
    });
    if (!t.cargados.has('escalera')) {
      sonidos.alerta();
      await ui.decir('Don Mario', '¿Y la escalera? ¿Van a tender fibra brincando? Regresen por ella.', {
        boton: 'Ir por la escalera',
      });
      falta(5, 'Ibas a salir sin la escalera', NORMA.escaleras);
      await ue();
      t.cargados.add('escalera');
    }
    let w = items.filter(C => C.necesario && !t.cargados.has(C.id));
    if (w.length) {
      ui.toast(`Salen sin: ${w.map(C => C.nombre.split(' (')[0].toLowerCase()).join(', ')}`, 'mal', 4500);
    }
  }
  async function V() {
    for (let oe of [jugador, asistente, monitora]) {
      oe.raiz.visible = false;
    }
    mundo.cargaABordo(true);
    mundo.pose(supervisor, 'senalar');
    sonidos.cuerda();
    await mundo.irCamara([v.puertaX[1] + 6, 4, 9], [g - 2, 1.2, -4], 1.2);
    await transicion(1.4, oe => {
      mundo.porton.position.x = (v.puertaX[0] + v.puertaX[1]) / 2 + oe * 9.2;
    });
    let I = (oe, ge) => {
      let pe = oe.getPointAt(ge);
      let Me = oe.getTangentAt(Math.min(0.999, ge));
      mundo.poseCamion(pe.x, pe.z, Math.atan2(Me.z, -Me.x));
      return pe;
    };
    let H = oe => {
      let ge = bn(-Math.cos(mundo.camion.grupo.rotation.y), 0, Math.sin(mundo.camion.grupo.rotation.y));
      mundo.camara.position.lerp(bn(oe.x - ge.x * 10 + 2, 4.6, oe.z - ge.z * 10 + 3), 0.06);
      mundo.controles.target.lerp(bn(oe.x + ge.x * 5, 1.2, oe.z + ge.z * 5), 0.1);
    };
    let w = new CatmullRomCurve3([bn(g, 0, h), bn(g - 0.4, 0, -8), bn(g - 0.8, 0, -3.2)]);
    await recorrer(w, 2.6, I, H);
    mundo.pose(supervisor, 'idle');
    await mundo.irCamara([g - 4, 3.4, -5.5], [g + 12, 1, 6.3], 1);
    let C = await ui.mirarTransito({
      titulo: 'Mira antes de salir a la calle',
      boton: 'Salir a la calle',
      texto: 'Vas a incorporarte al carril cercano. Los autos vienen desde tu derecha: sal solo con una brecha segura.',
      leer: () => leerTransito(g - 4),
    });
    if (C.seguro) {
      acierto(2, 'Miraste el tránsito y saliste del plantel con una brecha segura');
    } else {
      falta(
        4,
        `Saliste a la calle sin una brecha segura (veh\xEDculo a ${Math.round(C.distancia)} m)`,
        NORMA.vehiculos,
      );
    }
    let q = new CatmullRomCurve3([
      bn(g - 0.8, 0, -3.2),
      bn(g - 1.4, 0, -0.6),
      bn(g - 2.6, 0, 3.6),
      bn(g - 6.2, 0, 6),
      bn(166, 0, 6.3),
    ]);
    mundo.conduccion.intermitentes = false;
    await recorrer(q, 3.2, I, H);
  }
  async function re(I) {
    await ui.decir(
      'Marta',
      'Tú manejas. <b>Máximo 40 km/h</b>, el celular guardado y atentos al paso peatonal. Estaciona en la <b>zona amarilla junto al poste</b>, pegado al cordón, sin bloquear el carril.',
      {
        boton: '¡Vamos!',
      },
    );
    ui.callarDialogo();
    await V();
    await conducir();
    mundo.cargaABordo(false);
    [mundo.escalera.grupo.visible, mundo.escalera.segunda.visible] = y;
    mundo.ciudad.mostrarRuta(false);
    mundo.grupoPlantel.visible = false;
    peaton.raiz.visible = false;
    supervisor.raiz.visible = false;
    let H = CAM_X + 4.6;
    mundo.colocar(jugador, CAM_X - 1.6, 2.2, 0, SUELO);
    mundo.colocar(asistente, CAM_X + 0.5, 2.2, 0, SUELO);
    mundo.colocar(monitora, CAM_X - 0.4, 1.4, 0, SUELO);
    for (let w of [jugador, asistente, monitora]) {
      w.raiz.visible = true;
      mundo.pose(w, 'idle');
    }
    mundo.controles.enabled = true;
    await mundo.irCamara([CAM_X + 9, 4.2, CAM_Z + 8.5], [CAM_X + 1, 1.2, CAM_Z], 1.2);
  }
  function $(I) {
    let C = [
      {
        id: 'atras',
        n: 1,
        nombre: 'Atrás',
        x0: I + 3.3,
        x1: I + 8,
      },
      {
        id: 'medio',
        n: 2,
        nombre: 'Al medio',
        x0: I - 2.2,
        x1: I + 2.2,
      },
      {
        id: 'adelante',
        n: 3,
        nombre: 'Adelante',
        x0: I - 8,
        x1: I - 3.2,
      },
    ];
    for (let L of C) {
      let N = L.x1 - L.x0;
      let ve = (L.x0 + L.x1) / 2;
      L.mat = new MeshBasicMaterial({
        color: 16747008,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      });
      L.malla = new Mesh(new PlaneGeometry(N, 1.0499999999999998), L.mat);
      L.malla.rotation.x = -Math.PI / 2;
      L.malla.position.set(ve, 0.02, 10.95 / 2);
      L.malla.renderOrder = 2;
      L.borde = new LineSegments(
        new EdgesGeometry(new PlaneGeometry(N, 1.0499999999999998)),
        new LineBasicMaterial({
          color: 16766503,
        }),
      );
      L.borde.rotation.x = -Math.PI / 2;
      L.borde.position.set(ve, 0.025, 10.95 / 2);
      mundo.escena.add(L.malla, L.borde);
      L.et = mundo.etiqueta(`Cono ${L.n} \xB7 ${L.nombre}`, bn(ve, 0.35, 10.95 / 2), 'info');
    }
    let q = mundo.etiqueta('⟵ Tránsito que viene', bn(I + 11.5, 0.5, 6.3), 'peligro');
    let oe = (L, N) => (N < 4.95 || N > 6 ? null : (C.find(ve => L > ve.x0 && L < ve.x1) ?? null));
    let ge = L =>
      C.forEach(N => {
        if (!N.listo) {
          N.mat.color.setHex(16747008);
          N.mat.opacity = N.n === L ? 0.55 : 0.14;
          N.borde.visible = N.n === L;
        }
      });
    let pe = L => {
      let N = C.find(ve => ve.id === L);
      N.listo = true;
      N.mat.color.setHex(3524479);
      N.mat.opacity = 0.38;
      N.borde.visible = true;
      N.et?.quitar();
      N.et = null;
    };
    let Me = () => {
      q.quitar();
      C.forEach(L => {
        mundo.escena.remove(L.malla, L.borde);
        L.malla.geometry.dispose();
        L.borde.geometry.dispose();
        L.et?.quitar();
      });
    };
    ge(1);
    return {
      de: oe,
      marcar: pe,
      quitar: Me,
      resaltar: ge,
    };
  }
  function ne() {
    let I = new MeshBasicMaterial({
      color: 3524479,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    let H = new Group();
    let w = new Mesh(new ConeGeometry(0.24, 0.88, 16), I);
    w.position.y = 0.5;
    let C = new Mesh(new BoxGeometry(0.56, 0.06, 0.56), I);
    C.position.y = 0.03;
    H.add(w, C);
    H.visible = false;
    mundo.escena.add(H);
    return {
      mover: (q, oe) => {
        if (!q) {
          H.visible = false;
          return;
        }
        H.visible = true;
        H.position.set(q.x, 0.02, q.z);
        I.color.setHex(oe ? 3524479 : 15026253);
      },
      quitar: () => {
        mundo.escena.remove(H);
        w.geometry.dispose();
        C.geometry.dispose();
        I.dispose();
      },
    };
  }
  async function be({ llegada = false } = {}) {
    let H = CAM_X;
    let w = CAM_Z;
    if (t.cargados && !t.cargados.has('conos')) {
      sonidos.alerta();
      await ui.decir(
        'Andrey',
        '¡Dejamos los conos en el plantel! Sin señalización no podemos trabajar… Pido prestados conos a la cuadrilla de la otra calle.',
        {
          boton: 'Esperar los conos',
        },
      );
      falta(8, 'Saliste del plantel sin conos: 15 minutos sin poder señalizar', NORMA.demarcacion);
      t.tiempo += 900;
      ui.hud({
        tiempo: t.tiempo,
      });
    }
    if (llegada) {
      mundo.conduccion.intermitentes = true;
      await ui.decir(
        'Marta',
        'Llegamos al sitio y el camión quedó junto al poste, con las intermitentes encendidas. Lo primero, antes de la charla: <b>3 conos grandes del lado del camión que da a la calle</b>, en este orden: <b>1 atrás</b> (de cara al tránsito que viene), <b>2 al medio</b> y <b>3 adelante</b>. Así, el primero ya avisa a los conductores mientras pones los otros dos. Pero antes de bajar a la calzada… <b>mira el tránsito</b>.',
      );
    } else {
      await ui.decir(
        'Marta',
        'Apenas se estaciona: <b>3 conos grandes del lado del camión que da a la calle</b>, en este orden: <b>1 atrás</b> (de cara al tránsito que viene), <b>2 al medio</b> y <b>3 adelante</b>. Así, el primero ya avisa a los conductores mientras pones los otros dos. Pero antes de bajar a la calzada… <b>mira el tránsito</b>.',
      );
    }
    mundo.colocar(asistente, H + 3.9, w - 1.25, Math.PI / 2, SUELO);
    await mundo.irCamara([H + 13, 4.8, w + 7.5], [H + 2, 0.8, w + 1.4], 1.2);
    let C = await ui.mirarTransito({
      texto:
        'Andrey va a bajar a la calzada a colocar los conos. Los autos del carril cercano vienen desde atrás del camión.',
      leer: () => leerTransito(H + 4),
    });
    if (C.seguro) {
      acierto(3, 'Miraste el tránsito y esperaste una brecha segura antes de bajar a la calzada');
    } else {
      falta(
        6,
        `Bajaste a la calzada sin una brecha segura (veh\xEDculo a ${Math.round(C.distancia)} m)`,
        NORMA.demarcacion,
      );
    }
    await mundo.irCamara([H - 2.2, 12.5, w + 10.5], [H - 2.2, 0, w + 1.2], 1);
    let q = $(H);
    let oe = ne();
    let ge = {
      atras: 'atrás',
      medio: 'al medio',
      adelante: 'adelante',
    };
    let pe = [];
    ui.instruccion(
      'Coloca los conos <b>en orden</b>, tocando la zona naranja resaltada: <b>1 · atrás</b> (de cara al tránsito), <b>2 · al medio</b> y <b>3 · adelante</b>.',
    );
    let Me = false;
    await new Promise(L => {
      let N = false;
      let ve = async Te => {
        if (N || pe.length >= 3) {
          return;
        }
        let Ve = q.de(Te.x, Te.z);
        let _e = Ve?.id;
        if (!_e) {
          ui.toast(
            'Ahí no: los conos grandes van en las zonas naranjas, pegados al costado del camión que da a la calle',
            'info',
          );
          return;
        }
        if (pe.some(De => De.zona === _e)) {
          ui.toast(`Ya hay un cono ${ge[_e]}`, 'info');
          return;
        }
        let Ne = ax[pe.length];
        if (_e !== Ne) {
          if (!Me) {
            Me = true;
            falta(
              3,
              'Los conos grandes van en orden: 1 atrás (de cara al tránsito que se acerca), 2 al medio y 3 adelante',
              NORMA.vehiculos,
            );
          }
          ui.toast(
            `Ahora va el cono ${pe.length + 1}: ${ge[Ne]}${Ne === 'atras' ? ', de cara al tránsito que viene' : ''}`,
            'mal',
          );
          sonidos.error();
          return;
        }
        N = true;
        oe.mover(null);
        await mundo.caminar(asistente, Te.x, Te.z + 0.55, {
          y: 0,
          vel: 1.9,
        });
        mundo.ponerConoGrande(Te.x, Math.min(5.3, Math.max(5.05, Te.z)));
        q.marcar(_e);
        pe.push({
          zona: _e,
        });
        N = false;
        if (pe.length < 3) {
          q.resaltar(pe.length + 1);
          ui.toast(
            `Cono ${pe.length} de 3 (${ge[_e]}) \u2713 \xB7 sigue el ${pe.length + 1}: ${ge[ax[pe.length]]}`,
            'bien',
          );
        }
        if (pe.length >= 3) {
          Re();
          L();
        }
      };
      let Re = mundo.clicsEnSuelo(ve, {
        alMover: Te => {
          if (N || !Te) {
            return oe.mover(null);
          }
          let Ve = q.de(Te.x, Te.z);
          oe.mover(Te, Ve?.id === ax[pe.length]);
        },
      });
      if (ui.estado.auto) {
        let Te = [bn(H + 5, 0, 5.2), bn(H, 0, 5.2), bn(H - 4.6, 0, 5.2)];
        let Ve = 0;
        let _e = setInterval(() => {
          if (!N && Ve < 3) {
            ve(Te[Ve++]);
          }
          if (Ve >= 3) {
            clearInterval(_e);
          }
        }, 300 / reloj.velocidad);
      }
    });
    q.quitar();
    oe.quitar();
    ui.callarDialogo();
    if (llegada) {
      await mundo.caminar(asistente, H + 4.3, w - 1, {
        vel: 1.9,
      });
      mundo.mirarA(asistente, H + 4.6, w + 0.5);
    } else {
      await mundo.caminar(asistente, H - 1.4, 1.8, {
        vel: 1.9,
      });
    }
    acierto(
      4,
      Me
        ? '3 conos grandes colocados del lado de la calle'
        : '3 conos grandes del lado de la calle, en orden: atrás, al medio y adelante',
    );
    await esperar(0.3);
  }
  return {
    preparar: A,
    salirDelPlantel: V,
    tConos: be,
    pasos: {
      'pl.charla': P,
      'pl.casillero': B,
      'pl.guantes': F,
      'pl.carga': D,
      'pl.manejo': re,
      'pl.conos': () => be(),
    },
    tLlegada: () =>
      be({
        llegada: true,
      }),
  };
}
export { crearPlantel };
