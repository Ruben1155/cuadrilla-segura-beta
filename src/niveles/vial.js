import { BoxGeometry, CylinderGeometry, DodecahedronGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { CURVAS, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import { crearConduccion } from './conduccion.js';
const C5 = (a, e, t) => new Vector3(a, e, t);
const t_ = [55, 230];
const Fi = 166;
const vx = 100;
const hc = 52;
const yx = 30;
const Ex = [
  {
    id: 'cinturon',
    nombre: 'Cinturón de seguridad',
    ico: '🪢',
    ok: 'Retráctil, sin cortes y abrocha bien.',
    ver: 'cabina',
  },
  {
    id: 'llantas',
    nombre: 'Llantas, tuercas y espárragos',
    ico: '🛞',
    ok: 'Sin abultamientos y con todas las tuercas.',
    ver: 'costado',
  },
  {
    id: 'frenos',
    nombre: 'Frenos y sistema hidráulico',
    ico: '🛑',
    ok: 'Pedal firme y sin fugas de líquido.',
    ver: 'costado',
  },
  {
    id: 'luces',
    nombre: 'Luces, bocina y dos juegos de triángulos',
    ico: '💡',
    ok: 'Luces y bocina funcionan; hay dos juegos de triángulos.',
    ver: 'frente',
  },
  {
    id: 'extintor',
    nombre: 'Extintor cargado',
    ico: '🧯',
    ok: 'Con la aguja en la zona verde.',
    ver: 'atras',
  },
  {
    id: 'direccion',
    nombre: 'Sistema mecánico y dirección',
    ico: '⚙️',
    ok: 'Sin holgura ni ruidos al girar.',
    ver: 'frente',
  },
  {
    id: 'parabrisas',
    nombre: 'Parabrisas, escobilla y espejos',
    ico: '🪟',
    ok: 'Vidrio sano, escobilla bien y espejos completos.',
    ver: 'frente',
  },
  {
    id: 'herramientas',
    nombre: 'Gata, llave y maneral',
    ico: '🔧',
    ok: 'Completas, para cambiar una llanta.',
    ver: 'atras',
  },
  {
    id: 'tablero',
    nombre: 'Indicadores del tablero',
    ico: '📟',
    ok: 'Aceite, temperatura y batería normales.',
    ver: 'cabina',
  },
  {
    id: 'permiso',
    nombre: 'Permiso de conducir y documentos',
    ico: '📄',
    ok: 'Permiso del ICE vigente y documentos al día.',
    ver: 'cabina',
  },
];
const DEFECTOS_J12 = [
  {
    id: 'llantas',
    texto: 'La llanta delantera izquierda tiene un abultamiento en el costado.',
    falta: 'una llanta con abultamiento',
  },
  {
    id: 'parabrisas',
    texto: 'La escobilla del lado del conductor está rota.',
    falta: 'una escobilla rota',
  },
  {
    id: 'extintor',
    texto: 'El extintor tiene la aguja en la zona roja: está descargado.',
    falta: 'el extintor descargado',
  },
  {
    id: 'luces',
    texto: 'Solo hay un juego de triángulos: deben ser dos.',
    falta: 'solo un juego de triángulos',
  },
];
const _x = [
  {
    id: 'parabrisas',
    nombre: 'Parabrisas y escobillas',
    ico: '🪟',
    ok: 'Limpian bien el vidrio.',
    ver: 'frente',
  },
  {
    id: 'luces',
    nombre: 'Luces e intermitentes',
    ico: '💡',
    ok: 'Todas funcionan.',
    ver: 'frente',
  },
  {
    id: 'llantas',
    nombre: 'Llantas',
    ico: '🛞',
    ok: 'Sin abultamientos.',
    ver: 'costado',
  },
  {
    id: 'frenos',
    nombre: 'Frenos',
    ico: '🛑',
    ok: 'Pedal firme.',
    ver: 'costado',
  },
];
function crearNivelVial({ mundo, ui, J: t, falta, acierto, mezclar, SUELO, plantel, preguntas }) {
  let { jugador, asistente, monitora, supervisor, peaton } = mundo.personas;
  let m = mundo.escena;
  let { conducir, leerTransito } = crearConduccion({
    mundo,
    ui,
    falta,
    acierto,
    SUELO,
  });
  let h = {
    errarUsado: false,
    grupo: null,
    triangulos: null,
    rocas: null,
    defecto: null,
    estado: null,
    st: null,
  };
  let _ = mundo.PL;
  let [M, y] = _.camion;
  let T = () => t.nivel?.id === 13;
  function E(L, { errar = false } = {}) {
    let ve = ui.preguntar({
      ...L,
      mezclarOpciones: false,
    });
    if (errar && ui.estado.auto && ui.estado.errar && !h.errarUsado) {
      h.errarUsado = true;
      setTimeout(() => {
        [...document.querySelectorAll('.velo .modal')].at(-1)?.querySelectorAll('.opcion')[1]?.click();
      }, 500 / reloj.velocidad);
    }
    return ve;
  }
  let z = L =>
    L.traverse(N => {
      N.geometry?.dispose();
      [].concat(N.material ?? []).forEach(ve => ve.dispose?.());
    });
  let x = (L, N, ve) => {
    L.position.set(N, 0, ve);
    return L;
  };
  function S() {
    let L = new Group();
    let N = new MeshStandardMaterial({
      color: 14034984,
      roughness: 0.5,
    });
    let ve = new MeshStandardMaterial({
      color: 16119285,
      roughness: 0.6,
    });
    let Re = new Mesh(new CylinderGeometry(0.42, 0.42, 0.05, 3), N);
    let Te = new Mesh(new CylinderGeometry(0.27, 0.27, 0.06, 3), ve);
    for (let _e of [Re, Te]) {
      _e.rotation.x = Math.PI / 2;
      _e.rotation.y = Math.PI;
      _e.position.y = 0.36;
    }
    L.add(Re, Te);
    L.rotation.y = Math.PI / 2;
    let Ve = new Mesh(new BoxGeometry(0.05, 0.06, 0.5), N);
    Ve.position.y = 0.03;
    L.add(Ve);
    return L;
  }
  function A() {
    let L = new Group();
    let N = new MeshStandardMaterial({
      color: 7827562,
      roughness: 0.95,
      flatShading: true,
    });
    let ve = new MeshStandardMaterial({
      color: 7032375,
      roughness: 1,
      flatShading: true,
    });
    let Re = [
      [1, 0, 6.3, 0.8],
      [0.7, 1.1, 5.7, 0.55],
      [0.8, -1, 6.8, 0.6],
      [0.6, 0.3, 7.3, 0.5],
      [0.9, -0.4, 5.5, 0.7],
      [0.5, 1.6, 6.9, 0.4],
      [1.3, 0, 6.2, 1.1],
    ];
    for (let [Ve, _e, Ne, De] of Re) {
      let Q = new Mesh(new DodecahedronGeometry(Ve, 0), N);
      Q.position.set(_e, De * 0.6, Ne - 6.3);
      Q.rotation.set(_e, Ve, Ne);
      Q.castShadow = Q.receiveShadow = true;
      L.add(Q);
    }
    let Te = new Mesh(new CylinderGeometry(2.6, 3, 0.35, 10), ve);
    Te.position.set(0, 0.15, 0);
    Te.scale.z = 0.75;
    Te.receiveShadow = true;
    L.add(Te);
    return L;
  }
  function k() {
    let L = new Group();
    h.rocas = x(A(), hc, 6.3);
    h.rocas.position.z = 6.3;
    h.triangulos = [S(), S()];
    h.triangulos.forEach(N => {
      N.visible = false;
    });
    L.add(h.rocas, ...h.triangulos);
    L.updateMatrixWorld(true);
    return L;
  }
  function P(L) {
    B();
    h.errarUsado = false;
    h.defecto = null;
    h.st = null;
    h.grupo = new Group();
    m.add(h.grupo);
    if (L.id === 12) {
      plantel.preparar();
      for (let N of ['casco', 'lentes', 'guantes', 'arnes']) {
        jugador.equipar(N, true);
        asistente.equipar(N, true);
      }
    } else {
      mundo.ciudad.mostrarRuta(true);
      mundo.poseCamion(Fi, 6.3, 0);
      mundo.conduccion.intermitentes = false;
      mundo.cargaABordo(true);
      for (let N of [jugador, asistente, monitora]) {
        N.raiz.visible = false;
      }
      m.fog.near = 28;
      m.fog.far = 150;
      h.grupo.add(k());
      mundo.obstaculosExtra.set('derrumbe', {
        x: hc,
        z: 6.3,
        r: 1.6,
        tipo: 'alto',
      });
      mundo.camara.position.set(Fi + 11, 4.6, 9);
      mundo.controles.target.set(Fi - 3, 1.3, 6.3);
    }
  }
  function B() {
    if (h.grupo) {
      m.remove(h.grupo);
      z(h.grupo);
      h.grupo = null;
    }
    h.triangulos = null;
    h.rocas = null;
    m.fog.near = t_[0];
    m.fog.far = t_[1];
    mundo.obstaculosExtra?.delete('derrumbe');
    mundo.zonaParqueo.visible = false;
  }
  let F = () => C5(T() ? Fi : M, 0, T() ? 6.3 : y);
  async function Z(L) {
    if (L.id === 12) {
      await mundo.irCamara([M + 9, 6.5, y + 9], [M - 4, 1.2, y - 5], 1.6);
    } else {
      await mundo.irCamara([Fi + 9, 3.6, 10.5], [Fi - 4, 1.2, 6.3], 1.4);
    }
    await ui.decir('Marta', `\xA1Buenos d\xEDas, cuadrilla! ${L.intro}`);
    await ui.decir('Marta', L.textoCharla);
    await preguntas(L);
  }
  async function J() {
    await mundo.irCamara([M + 7, 3.4, y + 7], [M - 2, 1.4, y - 3], 1.2);
    await ui.decir(
      'Andrey',
      'Buenos días. Perdón, tomé un antigripal anoche y hoy ando medio adormilado… pero estoy bien, puedo manejar yo.',
    );
    if (
      await ui.preguntar({
        kicker: 'GS-101 §5.8 a) y r)',
        titulo: '¿Quién maneja el camión hoy?',
        opciones: [
          {
            t: 'Manejas tú: tienes el permiso y estás en condiciones. Andrey no, por el medicamento que da sueño',
            ok: true,
          },
          {
            t: 'Maneja Andrey: dice que se siente bien',
            ok: false,
          },
          {
            t: 'Maneja el que conozca mejor la ruta, aunque haya tomado medicamento',
            ok: false,
          },
          {
            t: 'Se turnan cada hora, empezando por Andrey',
            ok: false,
          },
        ],
        explicacion:
          'Solo conduce quien tiene el permiso del ICE y está en condiciones. No se conduce bajo los efectos de medicamentos que causen somnolencia.',
        ref: NORMA.sv_alcohol,
      })
    ) {
      acierto(3, 'Manejas tú: Andrey no conduce con un medicamento que da sueño');
    } else {
      falta(10, 'Se puso a manejar a alguien con un medicamento que causa somnolencia', NORMA.sv_alcohol);
    }
    ui.callarDialogo();
  }
  let W = {
    frente: () => [M + 1, 2.2, y - 8.5],
    costado: () => [M + 6.5, 1.4, y + 1.2],
    atras: () => [M - 1.2, 2, y + 8.5],
    cabina: () => [M + 4.5, 2.8, y + 3.5],
  };
  async function ue() {
    let L = mezclar(DEFECTOS_J12)[0];
    h.defecto = L;
    let N = new Map([[L.id, L.texto]]);
    await mundo.irCamara(W.costado(), [M, 1.1, y], 1);
    await ui.decir(
      'Marta',
      'Antes de salir, <b>los nueve mínimos de seguridad vehicular, todos los días</b>, y el permiso y los documentos. Da la vuelta al camión y revisa cada parte, aunque vayamos con tiempo justo.',
    );
    let ve = await ui.revisionVehiculo({
      titulo: 'Revisa el camión',
      texto: 'Toca «Revisar» en cada parte. Lo que tenga un daño se reporta.',
      items: Ex,
      defectos: N,
      alVer: async Te => {
        await mundo.irCamara(W[Te.ver](), [M, 1.1, y], 0.6);
      },
    });
    let Re = Ex.filter(Te => !ve.revisados.has(Te.id));
    if (Re.length) {
      falta(
        Math.min(12, 3 + Re.length * 2),
        `Saliste a la revisi\xF3n sin mirar: ${Re.map(Te => Te.nombre.toLowerCase()).join(', ')}`,
        NORMA.sv_minimos,
      );
    } else {
      acierto(3, 'Revisaste los nueve mínimos y el permiso antes de salir');
    }
    h.visto = ve.vistos.has(L.id);
    if (!h.visto) {
      sonidos.alerta();
      await ui.decir('Marta', `Un momento: <b>${L.texto}</b> Eso se ve en la revisi\xF3n, y no se sale as\xED.`);
      falta(
        10,
        `No viste el da\xF1o del cami\xF3n (${L.falta}) por no revisarlo: el da\xF1o que no ves es el que te saca de la carretera`,
        NORMA.sv_minimos,
      );
    }
    ui.callarDialogo();
  }
  async function D() {
    let L = h.defecto;
    mundo.colocar(supervisor, _.garita[0] + 1.8, _.garita[1] - 2, Math.PI * 0.25, 0.02);
    supervisor.raiz.visible = true;
    await mundo.irCamara([M + 8, 3, y - 3], [M, 1.4, y - 4], 1);
    if (!h.visto) {
      ui.callarDialogo();
      await ui.decir('Don Mario', 'Ya lo cambiamos en la bodega. Para la próxima, la revisión antes de salir.');
      return;
    }
    await ui.decir(
      'Don Mario',
      `Ahorita me avisan de la central que vamos tarde. \xBF${L.falta[0].toUpperCase()}${L.falta.slice(1)}? Eso es poca cosa, salgan igual y lo reportan despu\xE9s.`,
    );
    if (
      await E(
        {
          kicker: 'GS-101 §5.8 q)',
          titulo: 'El supervisor te pide salir ya, con el daño. ¿Qué haces?',
          opciones: [
            {
              t: 'Reportar el daño y no salir hasta corregirlo: el tiempo se recupera, un accidente no',
              ok: true,
            },
            {
              t: 'Salir igual y reportarlo al volver',
              ok: false,
            },
            {
              t: 'Salir y arreglarlo en el camino si se pone peor',
              ok: false,
            },
            {
              t: 'No decir nada: son solo unos minutos de atraso',
              ok: false,
            },
          ],
          explicacion:
            'Los daños que se observan se reportan; no se ocultan, porque pueden producir un accidente. La prisa es un estado que lleva a no revisar el vehículo.',
          ref: NORMA.sv_danos,
        },
        {
          errar: true,
        },
      )
    ) {
      acierto(4, 'Reportaste el daño del camión pese a la prisa');
    } else {
      falta(
        15,
        `Saliste con ${L.falta}: la prisa llev\xF3 a ocultar un da\xF1o que puede producir un accidente`,
        NORMA.sv_danos,
      );
    }
    ui.callarDialogo();
    supervisor.raiz.visible = false;
  }
  async function V() {
    await mundo.irCamara(W.cabina(), [M - 0.5, 1.5, y - 0.5], 1);
    await ui.decir(
      'Andrey',
      'Subí unas cajas de materiales al asiento de atrás, y dejé mi celular y una botella por ahí.',
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'GS-101 §5.8 g), h) e i)',
          titulo: 'Antes de arrancar: la cabina',
          texto: 'Marca todo lo que hay que corregir.',
          items: mezclar([
            {
              t: 'Cajas de materiales sueltas en el asiento de atrás',
              mal: true,
            },
            {
              t: 'El celular de Andrey suelto sobre el tablero',
              mal: true,
            },
            {
              t: 'Una botella que rueda por el piso, cerca de los pedales',
              mal: true,
            },
            {
              t: 'Cinturón de seguridad puesto en los dos asientos',
              mal: false,
            },
            {
              t: 'La escalera amarrada en el rack',
              mal: false,
            },
            {
              t: 'El extintor en su soporte',
              mal: false,
            },
          ]),
          explicacion:
            'Lo que va suelto en un frenazo, un giro o un vuelco se vuelve proyectil: se asegura. Nada suelto en el tablero ni objetos rodando bajo los pedales. El cinturón va siempre puesto.',
          ref: NORMA.sv_carga,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Cabina ordenada: carga asegurada y nada suelto');
    } else {
      falta(
        8,
        'En la cabina quedaron objetos sueltos (cajas, celular o botella) que son un riesgo en un frenazo',
        NORMA.sv_carga,
      );
    }
    ui.callarDialogo();
  }
  async function re() {
    await ui.decir(
      'Marta',
      'Tú manejas. <b>Máximo 40 km/h</b>, el celular guardado, atentos al paso peatonal… y <b>sin prisa</b>. Estaciona en la <b>zona amarilla junto al poste</b>, pegado al cordón.',
      {
        boton: '¡Vamos!',
      },
    );
    ui.callarDialogo();
    await plantel.salirDelPlantel();
    await conducir({
      limite: 40,
      eventos: [
        {
          x: 150,
          fn: async () => {
            if (
              (
                await ui.decisionRapida({
                  ico: '📦',
                  titulo: 'Se cayó algo al piso de la cabina',
                  texto: 'Rueda hacia los pedales.',
                  limite: 9,
                  porDefecto: 1,
                  opciones: [
                    {
                      t: 'Seguir con las manos en el volante y recogerlo cuando pare en un lugar seguro',
                      ok: true,
                    },
                    {
                      t: 'Agacharme a recogerlo mientras manejo',
                      ok: false,
                    },
                  ],
                })
              ).ok
            ) {
              acierto(2, 'No recogiste objetos del piso mientras conducías');
            } else {
              falta(8, 'Te agachaste a recoger algo del piso mientras conducías', NORMA.sv_tablero);
            }
          },
        },
        {
          x: 92,
          fn: async () => {
            if (
              (
                await ui.decisionRapida({
                  ico: '⏱️',
                  titulo: 'Andrey: «¡Métale, que vamos tarde!»',
                  texto: 'Sientes la prisa.',
                  limite: 9,
                  porDefecto: 1,
                  opciones: [
                    {
                      t: 'Mantener el límite: llegar tarde se arregla, un accidente no',
                      ok: true,
                    },
                    {
                      t: 'Acelerar un poco para recuperar el tiempo',
                      ok: false,
                    },
                  ],
                })
              ).ok
            ) {
              acierto(3, 'Resististe la prisa y mantuviste el límite de velocidad');
            } else {
              falta(8, 'Aceleraste por la prisa: el estado «prisa» produce el exceso de velocidad', NORMA.sv_ley);
            }
          },
        },
        {
          x: 56,
          fn: async () => {
            sonidos.bocina();
            if (
              (
                await ui.decisionRapida({
                  ico: '😠',
                  titulo: 'Un conductor te pita y te hace gestos',
                  texto: 'Te sientes frustrado.',
                  limite: 9,
                  porDefecto: 1,
                  opciones: [
                    {
                      t: 'Respirar, mantener la calma y no responderle',
                      ok: true,
                    },
                    {
                      t: 'Pitarle de vuelta y pegarte a su auto',
                      ok: false,
                    },
                  ],
                })
              ).ok
            ) {
              acierto(3, 'Mantuviste la calma ante otro conductor');
            } else {
              falta(8, 'Respondiste a otro conductor: la frustración lleva a perder el control', NORMA.sv_calma);
            }
          },
        },
      ],
      refs: {
        celular: NORMA.sv_celular,
        exceso: NORMA.sv_ley,
        choque: NORMA.sv_ley,
        peaton: NORMA.sv_ley,
        cordon: NORMA.sv_ley,
        estacionar: NORMA.sv_estacionar,
      },
    });
    mundo.cargaABordo(false);
    mundo.ciudad.mostrarRuta(false);
    mundo.grupoPlantel.visible = false;
    peaton.raiz.visible = false;
    supervisor.raiz.visible = false;
    mundo.colocar(jugador, M * 0 + 6, 2.2, 0, SUELO);
    mundo.colocar(asistente, 8.1, 2.2, 0, SUELO);
    mundo.colocar(monitora, 7.2, 1.4, 0, SUELO);
    for (let N of [jugador, asistente, monitora]) {
      N.raiz.visible = true;
      mundo.pose(N, 'idle');
    }
    await mundo.irCamara([16.6, 4.2, 8.5], [8.6, 1.2, 3.8], 1.2);
  }
  async function $() {
    await ui.decir(
      'Marta',
      'Llegamos. Antes de bajar a la calzada: <b>ojos en la tarea, fuera de la línea de fuego</b>. Mira el tránsito y espera una brecha segura.',
    );
    await plantel.tConos();
  }
  async function ne() {
    await mundo.irCamara([16.6, 4.2, 8.5], [8.6, 1.2, 3.8], 1.2);
    await ui.decir(
      'Marta',
      '<b>Basado en un caso real del ICE (2026)</b>: una unidad de fibra circulaba por encima del límite del tramo, según el GPS. Se estalló una llanta, el conductor perdió el control, trató de esquivar una barrera y chocó con una señal. En la cabina iban cajas sueltas y el acompañante resultó lesionado.',
    );
    if (
      await ui.preguntar({
        kicker: 'Lección del caso',
        titulo: 'En el análisis del caso, ¿qué estado llevó a los errores?',
        opciones: [
          {
            t: 'La prisa: no se revisó el vehículo y se manejó con exceso de velocidad',
            ok: true,
          },
          {
            t: 'La complacencia: el conductor se confió porque conocía el camino',
            ok: false,
          },
          {
            t: 'El cansancio: el conductor llevaba muchas horas sin dormir',
            ok: false,
          },
          {
            t: 'La frustración: el conductor discutió con otro automovilista',
            ok: false,
          },
        ],
        explicacion:
          'El análisis del caso dice: estado «prisa»; errores: no revisar el vehículo y exceso de velocidad.',
        ref: NORMA.sv_estados,
      })
    ) {
      acierto(3, 'Relacionaste el estado «prisa» con sus errores');
    } else {
      falta(4, 'No relacionaste el estado «prisa» con sus errores', NORMA.sv_estados);
    }
    await ui.decir(
      'Marta',
      'Hoy hiciste lo contrario: decidiste quién manejaba, revisaste el camión y la cabina, y manejaste sin prisa. <i>Contenido en revisión por Salud Ocupacional.</i>',
    );
    ui.callarDialogo();
  }
  let be = (L, N = 1) => mundo.irCamara([L.x + 9, 3.8, L.z + 5], [L.x - 2, 1.3, L.z], N);
  async function I() {
    await mundo.irCamara([Fi - 9, 2.4, 10], [Fi, 1.1, 6.3], 1);
    let L = {
      id: 'parabrisas',
      texto: 'La escobilla del lado del conductor está rota y no limpia bien el vidrio.',
    };
    h.defecto = L;
    await ui.decir(
      'Marta',
      'Terminó el trabajo y se puso a llover. Antes de arrancar: <b>escobillas, luces, llantas y frenos</b>. Con lluvia, ver y agarrarse al piso es todo.',
    );
    let N = {
      frente: () => [Fi - 9, 2.2, 6.3],
      costado: () => [Fi - 1, 1.4, 11.5],
    };
    let ve = await ui.revisionVehiculo({
      kicker: 'Antes de salir · lluvia',
      titulo: 'Revisa el camión',
      texto: 'Toca «Revisar» en cada parte.',
      items: _x,
      defectos: new Map([[L.id, L.texto]]),
      alVer: async Te => {
        await mundo.irCamara(N[Te.ver] ? N[Te.ver]() : N.frente(), [Fi, 1.1, 6.3], 0.6);
      },
    });
    let Re = _x.filter(Te => !ve.revisados.has(Te.id));
    if (Re.length) {
      falta(
        8,
        `Arrancaste con lluvia sin revisar: ${Re.map(Te => Te.nombre.toLowerCase()).join(', ')}`,
        NORMA.sv_minimos,
      );
    }
    if (ve.vistos.has(L.id)) {
      if (
        await ui.preguntar({
          kicker: 'GS-101 §5.8 q)',
          titulo: 'La escobilla está rota y llueve. ¿Qué haces?',
          opciones: [
            {
              t: 'Reportarlo y no salir hasta cambiarla: con lluvia no se ve',
              ok: true,
            },
            {
              t: 'Salir despacio y mirar por el lado que sí limpia',
              ok: false,
            },
            {
              t: 'Salir y avisar al llegar',
              ok: false,
            },
            {
              t: 'Que el compañero vaya limpiando el vidrio con la mano',
              ok: false,
            },
          ],
          explicacion: 'Los daños se reportan y no se ocultan; con lluvia, la escobilla es parte de la visibilidad.',
          ref: NORMA.sv_danos,
        })
      ) {
        acierto(3, 'Reportaste la escobilla rota antes de salir con lluvia');
      } else {
        falta(10, 'Saliste con la escobilla rota con lluvia: sin visibilidad no se conduce', NORMA.sv_danos);
      }
    } else {
      falta(10, 'Saliste con lluvia sin ver que la escobilla estaba rota', NORMA.sv_minimos);
    }
    ui.callarDialogo();
  }
  let H = () => ({
    limite: yx,
    agarre: 0.6,
    vPiloto: 8,
    xAvance: [Fi, 20],
    etiquetas: {
      origen: 'Zarcero',
      destino: 'Plantel',
    },
    destino: null,
    peatonEn: null,
    llamadaEn: null,
    refs: {
      exceso: NORMA.sv_mojado,
      choque: NORMA.sv_mojado,
      cordon: NORMA.sv_mojado,
      celular: NORMA.sv_celular,
      peaton: NORMA.sv_ley,
      obstaculo: NORMA.sv_derrumbe,
    },
  });
  async function w() {
    await ui.decir(
      'Marta',
      `T\xFA manejas. Con lluvia, el piso se pone resbaloso (\xABuna especie de jab\xF3n\xBB) y el cami\xF3n <b>tarda m\xE1s en frenar</b>: m\xE1ximo <b>${yx} km/h</b> en este tramo (es la regla del juego, no de la norma) y m\xE1s distancia con el de adelante.`,
      {
        boton: '¡Vamos!',
      },
    );
    ui.callarDialogo();
    mundo.cargaABordo(true);
    let L = {
      x: 128,
      fn: async () => {
        sonidos.bocina();
        if (
          (
            await ui.decisionRapida({
              ico: '🚗',
              titulo: 'Un auto te pita por detrás: quiere que vayas más rápido',
              texto: 'La calle está mojada.',
              limite: 9,
              porDefecto: 1,
              opciones: [
                {
                  t: 'Mantener la velocidad prudente y la calma',
                  ok: true,
                },
                {
                  t: 'Acelerar para que te deje en paz',
                  ok: false,
                },
              ],
            })
          ).ok
        ) {
          acierto(3, 'Mantuviste la velocidad prudente con lluvia pese a la presión');
        } else {
          falta(8, 'Aceleraste con el piso mojado porque otro conductor te presionó', NORMA.sv_mojado);
        }
      },
    };
    h.st = await conducir({
      ...H(),
      inicio: {
        x: Fi,
        z: 6.3,
        psi: 0,
        v: 6,
      },
      fin: N => N.x < vx,
      eventos: [L],
    });
    h.st.v = 0;
    mundo.conduccion.vx = 0;
  }
  let C = (L, N = 2) => {
    let ve = m.fog.near;
    let Re = m.fog.far;
    let Te = L ? 6 : 28;
    let Ve = L ? 48 : 150;
    return transicion(N, _e => {
      m.fog.near = ve + (Te - ve) * _e;
      m.fog.far = Re + (Ve - Re) * _e;
    });
  };
  async function q() {
    let L = h.st ?? {
      x: vx,
      z: 6.3,
      psi: 0,
    };
    await be(L, 1);
    await C(true, 2);
    sonidos.alerta();
    await ui.decir('Marta', 'El aguacero se cierra: <b>casi no se ve el camino</b>.');
    if (
      await E(
        {
          kicker: 'Capacitación, diap. 40 · GS-101 §5.8 e)',
          titulo: 'La falta de visibilidad es excesiva. ¿Qué haces?',
          opciones: [
            {
              t: 'Detener el camión a un costado, en un lugar seguro, con las intermitentes, y esperar que pase la tormenta',
              ok: true,
            },
            {
              t: 'Seguir pegado a las luces del vehículo de adelante',
              ok: false,
            },
            {
              t: 'Poner las luces altas y seguir igual',
              ok: false,
            },
            {
              t: 'Acelerar para salir pronto del aguacero',
              ok: false,
            },
          ],
          explicacion:
            'Si la falta de visibilidad es excesiva, se detiene el vehículo a un costado de la carretera y se espera que pase la tormenta. Al estacionar, se señaliza.',
          ref: NORMA.sv_visibilidad,
        },
        {
          errar: true,
        },
      )
    ) {
      acierto(4, 'Te detuviste a un costado cuando la visibilidad era excesiva');
    } else {
      falta(15, 'Seguiste manejando con visibilidad excesivamente baja', NORMA.sv_visibilidad);
    }
    let ve = L.z;
    let Re = L.x;
    await transicion(1.6, Ve => {
      let _e = CURVAS.suave(Ve);
      mundo.poseCamion(Re, ve + (4 - ve) * _e, 0);
    });
    L.z = 4;
    mundo.conduccion.intermitentes = true;
    mundo.colocar(jugador, L.x + 3.8, 2.4, 0, SUELO);
    mundo.colocar(asistente, L.x + 5, 2.4, 0, SUELO);
    for (let Ve of [jugador, asistente]) {
      Ve.raiz.visible = true;
      mundo.pose(Ve, 'idle');
    }
    await mundo.irCamara([L.x + 11, 3.8, 9], [L.x + 3, 1, 4.4], 1);
    await ui.decir(
      'Marta',
      'Ahora <b>señaliza</b>: dos triángulos detrás del camión, de cara al tránsito. Pero antes de bajar a la calzada, <b>mira el tránsito</b>.',
    );
    let Te = await ui.mirarTransito({
      texto: 'Vas a bajar a poner los triángulos detrás del camión. Los autos vienen desde tu derecha.',
      leer: () => leerTransito(L.x + 8),
    });
    if (Te.seguro) {
      acierto(3, 'Miraste el tránsito antes de bajar a poner los triángulos');
    } else {
      falta(
        8,
        `Bajaste a la calzada con poca visibilidad sin una brecha segura (veh\xEDculo a ${Math.round(Te.distancia)} m)`,
        NORMA.sv_estacionar,
      );
    }
    for (let [Ve, _e] of (h.triangulos ?? []).entries()) {
      let Ne = L.x + 7 + Ve * 7;
      await mundo.caminar(jugador, Ne - 0.8, 3.3, {
        vel: 1.9,
      });
      _e.position.set(Ne, 0, 4.7);
      _e.scale.setScalar(0.01);
      _e.visible = true;
      sonidos.cono();
      await transicion(0.35, De => {
        _e.scale.setScalar(0.01 + De * 0.99);
      });
    }
    acierto(4, 'Triángulos colocados detrás del camión, de cara al tránsito');
    await mundo.caminar(jugador, L.x + 3.8, 2.4, {
      vel: 1.9,
    });
    await ui.decir('Andrey', 'Pasó el aguacero más fuerte. Ya se ve más.');
    await C(false, 1.6);
    ui.callarDialogo();
  }
  async function oe() {
    let L = h.st;
    for (let ve of h.triangulos ?? []) {
      ve.visible = false;
    }
    for (let ve of [jugador, asistente]) {
      ve.raiz.visible = false;
    }
    mundo.conduccion.intermitentes = false;
    await ui.decir(
      'Marta',
      'Seguimos, con calma. Si alguien te pita, <b>no pierdas el control</b>. Y más adelante, ojo a los derrumbes que deja la lluvia.',
      {
        boton: '¡Vamos!',
      },
    );
    ui.callarDialogo();
    h.st = await conducir({
      ...H(),
      inicio: {
        x: L.x,
        z: L.z,
        psi: 0,
        v: 0,
      },
      fin: ve => ve.x < hc + 26,
      obstaculos: [
        {
          x: hc,
          z: 6.3,
          th: 0,
          hl: 2.6,
          hw: 1.7,
          puntos: 12,
          texto: 'Chocaste con el derrumbe que cerraba el carril',
          ref: NORMA.sv_derrumbe,
        },
      ],
    });
    h.st.v = 0;
    mundo.conduccion.vx = 0;
    mundo.conduccion.intermitentes = true;
    await mundo.irCamara([h.st.x + 12, 3.6, 10], [hc, 1, 6.3], 1.2);
    await ui.decir('Marta', '¡Derrumbe! Las rocas cierran el carril. <b>El agua de la lluvia lo provocó.</b>');
    if (
      await ui.preguntar({
        kicker: 'Capacitación, diap. 38',
        titulo: 'Hay un derrumbe en tu carril. ¿Qué haces?',
        opciones: [
          {
            t: 'Detenerme antes con las intermitentes, no pasar y avisar a la jefatura',
            ok: true,
          },
          {
            t: 'Pasar despacio por encima de las rocas pequeñas',
            ok: false,
          },
          {
            t: 'Rebasar por el carril contrario sin ver qué viene',
            ok: false,
          },
          {
            t: 'Esperar que otro conductor pase primero para seguirlo',
            ok: false,
          },
        ],
        explicacion:
          'Los derrumbes son una sub-causa de la lluvia. Se detiene el vehículo antes, se señaliza y se avisa; no se intenta pasar (decisión conservadora, en revisión).',
        ref: NORMA.sv_derrumbe,
      })
    ) {
      acierto(4, 'Te detuviste ante el derrumbe y avisaste');
    } else {
      falta(12, 'Intentaste pasar un derrumbe en la vía en lugar de detenerte y avisar', NORMA.sv_derrumbe);
    }
    ui.callarDialogo();
  }
  async function ge() {
    let L = h.st;
    await mundo.irCamara([L.x + 8, 3, 8.5], [L.x - 1, 1.5, L.z], 1.2);
    await ui.decir(
      'Andrey',
      '(bostezando) Uf, ya son las cinco y tantas… llevamos todo el día. Se me cierran los ojos.',
    );
    let N = await ui.preguntar({
      kicker: 'GS-101 §5.8 m)',
      titulo: 'Sientes cansancio mientras manejas. ¿Qué haces?',
      opciones: [
        {
          t: 'Detenerme en un sitio seguro, bajarme, caminar y respirar; si Andrey está en condiciones, que maneje él',
          ok: true,
        },
        {
          t: 'Subir el volumen de la música y seguir',
          ok: false,
        },
        {
          t: 'Abrir la ventana y acelerar para llegar antes',
          ok: false,
        },
        {
          t: 'Tomar un café y seguir manejando sin parar',
          ok: false,
        },
      ],
      explicacion:
        'Con cansancio o fatiga: se detiene el vehículo en un sitio seguro, se baja uno, camina y respira unos minutos; si va acompañado, cede la conducción.',
      ref: NORMA.sv_fatiga,
    });
    if (N) {
      acierto(4, 'Te detuviste a descansar y cediste la conducción');
    } else {
      falta(12, 'Seguiste manejando con cansancio: el cansancio saca los ojos y la mente de la tarea', NORMA.sv_fatiga);
    }
    if (N) {
      mundo.colocar(jugador, L.x + 3.4, 2.4, 0, SUELO);
      jugador.raiz.visible = true;
      await mundo.caminar(jugador, L.x + 9.5, 2.4, {
        vel: 1.5,
      });
      await mundo.caminar(jugador, L.x + 3.4, 2.4, {
        vel: 1.5,
      });
      jugador.raiz.visible = false;
    }
    ui.callarDialogo();
  }
  async function pe() {
    await mundo.irCamara([h.st.x + 9, 2.6, 8], [h.st.x, 0.8, h.st.z], 1);
    await ui.decir(
      'Andrey',
      'Oiga… al pasar ese hueco el camión pegó fuerte. Creo que la llanta delantera quedó golpeada, pero casi no se nota.',
    );
    if (
      await ui.preguntar({
        kicker: 'GS-101 §5.8 q)',
        titulo: 'El camión pegó en un hueco y la llanta pudo quedar dañada. ¿Qué haces?',
        opciones: [
          {
            t: 'Reportar el daño: no se oculta, puede producir un accidente',
            ok: true,
          },
          {
            t: 'No decir nada: casi no se nota',
            ok: false,
          },
          {
            t: 'Esperar a ver si la llanta da problemas',
            ok: false,
          },
          {
            t: 'Arreglarlo por mi cuenta sin avisar a nadie',
            ok: false,
          },
        ],
        explicacion:
          'Los daños que se observen o causen al vehículo se reportan; ocultarlos puede producir un accidente.',
        ref: NORMA.sv_danos,
      })
    ) {
      acierto(4, 'Reportaste el daño del camión');
    } else {
      falta(12, 'No reportaste un posible daño en la llanta tras el hueco', NORMA.sv_danos);
    }
    ui.callarDialogo();
  }
  async function Me() {
    await be(h.st, 1.2);
    await ui.decir(
      'Marta',
      'El cansancio es la falta de fuerzas después de un esfuerzo o por no descansar, y <b>saca los ojos y la mente de la tarea</b>. Hoy lo viste: la lluvia, la poca visibilidad y el cansancio se manejan con decisiones, no con valentía.',
    );
    if (
      await ui.preguntar({
        kicker: 'Lección del día',
        titulo: '¿Qué errores produce el estado «cansancio»?',
        opciones: [
          {
            t: 'Ojos o mente fuera de la tarea, entre otros',
            ok: true,
          },
          {
            t: 'Ninguno, si se toma café',
            ok: false,
          },
          {
            t: 'Solo errores de velocidad',
            ok: false,
          },
          {
            t: 'Solo se cansan las piernas',
            ok: false,
          },
        ],
        explicacion:
          'Los estados (prisa, frustración, cansancio y complacencia) producen errores: ojos o mente fuera de la tarea, entrar en la línea de fuego, pérdida de equilibrio, tracción o agarre.',
        ref: NORMA.sv_estados,
      })
    ) {
      acierto(3, 'Relacionaste el cansancio con sus errores');
    } else {
      falta(4, 'No relacionaste el cansancio con sus errores', NORMA.sv_estados);
    }
    await ui.decir('Marta', '<i>Contenido en revisión por Salud Ocupacional.</i>');
    ui.callarDialogo();
  }
  return {
    pasos: {
      charla: Z,
      aptitud: J,
      revision: ue,
      reportar: D,
      cabina: V,
      manejo: re,
      conos: $,
      cierre: ne,
      antes: I,
      tramo1: w,
      triangulos: q,
      tramo2: oe,
      fatiga: ge,
      reporte: pe,
      leccion: Me,
    },
    centroArea: F,
    peligros: () => [],
    preparar: P,
    limpiar: B,
    _datos: {
      ITEMS_J12: Ex,
      DEFECTOS_J12,
      ITEMS_J13: _x,
      X_DERRUMBE: hc,
      X_FIN_TRAMO1: vx,
      LIMITE_LLUVIA: yx,
    },
  };
}
export { crearNivelVial };
