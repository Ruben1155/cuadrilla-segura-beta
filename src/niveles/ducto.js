import { Vector3 } from 'three';
import { esperar, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import { eventosTipo } from '../jornadas/registro.js';
const $R = (a, e, t) => new Vector3(a, e, t);
const nx = 1.8;
function crearNivelDucto({ mundo, ui, J: t, falta, acierto, mezclar, curvatura, SUELO }) {
  let { jugador, asistente, monitora } = mundo.personas;
  let p = () => mundo.registros.A;
  let u = () => p().centro;
  let f = (E = 1.2) => mundo.irCamara([u().x + 4.6, 3.2, u().z + 5.2], [u().x, 0.2, u().z], E);
  async function m() {
    await f(1.4);
    await Promise.all([
      mundo.caminar(jugador, u().x - 0.9, u().z + 0.9),
      mundo.caminar(asistente, u().x + 0.9, u().z + 0.9),
    ]);
    mundo.mirarA(jugador, u().x, u().z);
    mundo.mirarA(asistente, u().x, u().z);
    if (
      !(await ui.preguntar({
        kicker: 'Registro · Apertura',
        titulo: '¿Cómo se levanta la tapa del registro?',
        opciones: [
          {
            t: 'Con la herramienta levantatapas, entre dos, espalda recta y fuerza con las piernas',
            ok: true,
          },
          {
            t: 'Con los dedos por la ranura, de un tirón',
            ok: false,
          },
          {
            t: 'Haciendo palanca con un destornillador',
            ok: false,
          },
          {
            t: 'Solo, para no hacer perder tiempo al compañero',
            ok: false,
          },
        ],
        explicacion:
          'Las tapas son pesadas: se manipulan con herramienta y entre dos, con la espalda recta y la carga cerca del cuerpo (límite de carga manual 25 kg por trabajador).',
        ref: NORMA.carga,
      }))
    ) {
      falta(4, 'Apertura insegura de la tapa del registro', NORMA.carga);
    }
    mundo.pose(jugador, 'sostener');
    mundo.pose(asistente, 'sostener');
    await mundo.tapaRegistro('A', true);
    mundo.pose(jugador, 'idle');
    mundo.pose(asistente, 'idle');
    if (
      await ui.preguntar({
        kicker: 'Espacio confinado',
        titulo: 'La tapa está abierta. ¿Cuándo se entra al registro?',
        opciones: [
          {
            t: 'Después de dejarlo ventilar, revisando el olor y las condiciones, y con un compañero afuera atento',
            ok: true,
          },
          {
            t: 'De inmediato: es solo un hueco',
            ok: false,
          },
          {
            t: 'Cuando el compañero también esté adentro para ayudar',
            ok: false,
          },
          {
            t: 'Con la cabeza primero para revisar rápido',
            ok: false,
          },
        ],
        explicacion:
          'Un registro es un espacio confinado: aberturas limitadas, ventilación desfavorable y posible acumulación de gases o falta de oxígeno. Se ventila antes de entrar y siempre queda alguien afuera.',
        ref: NORMA.confinado,
      })
    ) {
      acierto(3, 'Registro ventilado antes de entrar, con un compañero afuera');
    } else {
      falta(8, 'Ibas a entrar a un espacio confinado sin ventilarlo', NORMA.confinado);
    }
    ui.toast('Ventilando el registro…', 'info');
    await esperar(1.6);
  }
  async function v() {
    await mundo.irCamara([u().x + 2.2, 2.4, u().z + 2.6], [u().x, -0.2, u().z], 1);
    await ui.decir('Andrey', 'Hay agua oscura, con olor fuerte y sedimento en el fondo… <b>son aguas residuales</b>.');
    if (
      !(await ui.preguntar({
        kicker: 'Limpieza del registro',
        titulo: '¿Con qué equipo se trabaja con aguas negras?',
        opciones: [
          {
            t: 'Traje tipo Tyvek, guantes y botas de hule, y mascarilla para gases',
            ok: true,
          },
          {
            t: 'Con el uniforme normal, rápido',
            ok: false,
          },
          {
            t: 'Solo con guantes de cuero',
            ok: false,
          },
          {
            t: 'Sin equipo: se saca el agua con las manos',
            ok: false,
          },
        ],
        explicacion:
          'Con aguas negras o especiales (residuales, aceites, hidrocarburos) el personal usa traje tipo Tyvek, guantes y botas de hule y, cuando se amerite, mascarilla para gases. Los residuos se disponen adecuadamente.',
        ref: NORMA.m_registro,
      }))
    ) {
      falta(8, 'EPP inadecuado para aguas residuales', NORMA.m_registro);
    }
    while (
      !(await ui.barraPrecision({
        kicker: 'Limpieza del registro',
        titulo: 'Extrae el agua y el sedimento',
        texto: 'Hazlo con cuidado: <b>sin dañar los cables existentes</b> del registro.',
        velocidad: 1,
        ancho: 0.2,
      }))
    ) {
      falta(3, 'Golpeaste un cable existente al limpiar el registro', NORMA.m_registro);
    }
    acierto(3, 'Registro limpio sin dañar los cables existentes');
  }
  async function g() {
    if (
      !(await ui.preguntar({
        kicker: 'Ingreso al registro',
        titulo: '¿Cómo se baja al registro?',
        opciones: [
          {
            t: 'Con escalera metálica (se recomienda de 30 cm × 3 m), de frente y con tres puntos de apoyo',
            ok: true,
          },
          {
            t: 'Saltando: son menos de 2 m',
            ok: false,
          },
          {
            t: 'Apoyándome en los cables y ductos',
            ok: false,
          },
          {
            t: 'Con la escalera de 28 pies del camión',
            ok: false,
          },
        ],
        explicacion:
          'El ingreso a los registros se hace por medio de escalera metálica cuando la profundidad lo amerita. Nunca se pisan ni se usan de apoyo los cables existentes.',
        ref: NORMA.m_registro,
      }))
    ) {
      falta(5, 'Ingreso inseguro al registro', NORMA.m_registro);
    }
    p().escaleraM.visible = true;
    sonidos.metal();
    mundo.colocar(jugador, u().x, u().z - 0.05, Math.PI, SUELO);
    mundo.pose(jugador, 'escalar', 0);
    mundo.colocar(asistente, u().x + 1.1, u().z + 1, -Math.PI * 0.75, SUELO);
    mundo.pose(asistente, 'idle');
    await mundo.irCamara([u().x + 1.2, 2.9, u().z + 2.4], [u().x, -0.6, u().z], 1);
    await ui.escalada({
      total: 6,
      inicio: 5,
      bajar: true,
      titulo: 'Baja al registro',
      alMover: z => {
        jugador.raiz.position.y = SUELO - ((5 - z) / 6) * nx;
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    jugador.raiz.position.y = SUELO - nx;
    mundo.pose(jugador, 'trabajar');
    acierto(2, 'Andrey queda afuera, atento a quien está en el registro');
  }
  async function h(E) {
    let z = `<svg viewBox="0 0 360 150" style="width:100%;max-width:420px;display:block;margin:8px auto"><rect x="6" y="6" width="348" height="138" rx="12" fill="#8E8A82"/>
      ${[
        [70, 'Cobre', '#B87333'],
        [150, '2', '#fff'],
        [230, '3', '#fff'],
        [310, 'F.O.', '#111'],
      ]
        .map(
          ([x, S, A], k) =>
            `<circle cx="${x}" cy="75" r="30" fill="#2B2F36" stroke="#5B6B7F" stroke-width="5"/>${k === 0 ? '<circle cx="70" cy="75" r="9" fill="#B87333"/><circle cx="58" cy="66" r="7" fill="#B87333"/><circle cx="82" cy="86" r="7" fill="#B87333"/>' : k === 3 ? '<circle cx="310" cy="75" r="10" fill="#111" stroke="#FFD627" stroke-width="2"/>' : ''}<text x="${x}" y="128" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="16" fill="#fff">Ducto ${k + 1}</text>`,
        )
        .join('')}</svg>`;
    for (eventosTipo(E, 'registro').length && (await t.evento('registro', E)); ;) {
      if (
        await ui.preguntar({
          kicker: 'Selección del ducto',
          titulo: '¿Por cuál ducto pasas la fibra?',
          texto:
            z + 'Ya hiciste la <b>prueba de soplado</b> de los ductos libres: el 2 pasa limpio; el 3 está obstruido.',
          opciones: [
            {
              t: 'Ducto 2: libre y con continuidad comprobada por soplado',
              ok: true,
            },
            {
              t: 'Ducto 1: junto al cable de cobre, hay espacio',
              ok: false,
            },
            {
              t: 'Ducto 3: libre, aunque el soplado no pasó',
              ok: false,
            },
            {
              t: 'Ducto 4: junto a la fibra existente, aunque se crucen en el registro',
              ok: false,
            },
          ],
          explicacion:
            'Se elige un ducto con continuidad verificada (soplado) y evitando cruces entre cables en los registros. En la medida de lo posible no se instala cobre y fibra en el mismo ducto.',
          ref: NORMA.m_subterranea,
          mezclarOpciones: true,
        })
      ) {
        acierto(3, 'Ducto libre, sin cobre y con continuidad comprobada');
        break;
      }
      t.stats.manualMal++;
      falta(5, 'Ducto mal elegido para la fibra', NORMA.m_subterranea);
    }
  }
  async function _(E) {
    if (
      !(await ui.preguntar({
        kicker: 'Instalación directa en ducto',
        titulo: 'Junto con el cable, ¿qué más se deja dentro del ducto?',
        opciones: [
          {
            t: 'Una guía para el halado de cables en el futuro',
            ok: true,
          },
          {
            t: 'Nada: el ducto queda lleno',
            ok: false,
          },
          {
            t: 'Agua para lubricar la próxima vez',
            ok: false,
          },
          {
            t: 'Un pedazo de cable de cobre de reserva',
            ok: false,
          },
        ],
        explicacion:
          'En la instalación directa en la ductería se coloca adicionalmente una guía para el halado de cables en el futuro por la misma ductería.',
        ref: NORMA.m_subterranea,
      }))
    ) {
      t.stats.manualMal++;
      falta(4, 'No dejaste guía en el ducto para futuros halados', NORMA.m_subterranea);
    }
    await curvatura(E);
    await Promise.all([
      mundo.caminar(asistente, mundo.camionMundo($R(5.3, 0, 0.1)).x - 0.6, 2),
      mundo.caminar(monitora, mundo.registros.B.centro.x + 1, mundo.registros.B.centro.z + 0.9),
    ]);
    await mundo.tapaRegistro('B', true, 0.6);
    await mundo.irCamara([u().x - 2.2, 6.2, u().z + 4.4], [u().x + 1.2, -2.2, u().z - 2], 1.2);
    while (
      !(await ui.barraPrecision({
        kicker: 'Halado del cable',
        titulo: 'Hala parejo, sin tirones',
        texto:
          'Andrey alimenta desde el carrete y Marta hala desde el otro registro. Un tirón puede dañar la fibra o el ducto.',
        velocidad: 1.1,
        ancho: 0.2,
      }))
    ) {
      falta(3, 'Tirón al halar: el cable sufre esfuerzos mayores a los permitidos', NORMA.m_subterranea);
    }
    await transicion(2.2, x => {
      mundo.cableDucto(x);
      t.metros = Math.round(E.metros * x);
      ui.hud({
        metros: t.metros,
      });
    });
    mundo.cableDucto(1);
    sonidos.tension();
    acierto(3, `${E.metros} m de cable halados por el ducto`);
  }
  async function M() {
    for (await mundo.irCamara([u().x + 2.2, 2.4, u().z + 2.6], [u().x, -0.2, u().z], 1); ;) {
      let z = await ui.deslizador({
        kicker: 'Reserva en el registro',
        titulo: 'Longitud del rollo de reserva',
        texto: 'En los registros, el rollo de reserva se arrolla sujeto con fajas plásticas en los paños principales.',
        min: 5,
        max: 50,
        paso: 1,
        valor: 12,
        formato: x => `${x} m`,
        evaluar: x =>
          x < 28
            ? [false, 'Muy corto: el mínimo es 28 m']
            : x > 35
              ? [false, 'Demasiado: el máximo es 35 m']
              : [true, '✓ Reserva dentro del rango'],
        boton: 'Dejar la reserva',
        autoValor: 30,
      });
      if (z >= 28 && z <= 35) {
        acierto(3, `Rollo de reserva de ${z} m en el registro`);
        break;
      }
      t.stats.manualMal++;
      falta(4, `Reserva de ${z} m: en registros va de 28 a 35 m`, NORMA.m_reserva_sub);
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Calcomanías reflectivas',
          titulo: 'Marca los 3 lugares donde van las calcomanías',
          texto: 'Dentro del registro se colocan tres calcomanías reflectivas de prevención (pueden ir tipo banderín).',
          items: mezclar([
            {
              t: 'En el cable, a la entrada del registro',
              mal: true,
            },
            {
              t: 'En la parte recta del rollo, donde se vea',
              mal: true,
            },
            {
              t: 'En el cable, a la salida del registro',
              mal: true,
            },
            {
              t: 'Sobre la tapa del registro',
              mal: false,
            },
            {
              t: 'En la pared, lejos del cable',
              mal: false,
            },
          ]),
          explicacion:
            'Van tres: una a la entrada, otra en la sección no curva del rollo (visible) y otra a la salida del registro.',
          ref: NORMA.m_reserva_sub,
          boton: 'Colocar',
        })
      ).ok
    ) {
      acierto(3, 'Tres calcomanías reflectivas en el registro');
    } else {
      t.stats.manualMal++;
      falta(3, 'Calcomanías mal ubicadas en el registro', NORMA.m_reserva_sub);
    }
  }
  async function y() {
    mundo.pose(jugador, 'escalar', 0);
    t.seguir = false;
    await mundo.irCamara([u().x + 1.2, 2.9, u().z + 2.4], [u().x, -0.6, u().z], 1);
    await ui.escalada({
      total: 6,
      inicio: -1,
      zona: [5, 5],
      titulo: 'Sube del registro',
      textoFijar: 'Salir',
      alMover: z => {
        jugador.raiz.position.y = SUELO - ((5 - Math.max(-1, z)) / 6) * nx;
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    ui.callarDialogo();
    mundo.colocar(jugador, u().x - 0.9, u().z + 0.9, Math.PI * 0.8, SUELO);
    mundo.pose(jugador, 'idle');
    p().escaleraM.visible = false;
    if (
      !(await ui.preguntar({
        kicker: 'Cierre del registro',
        titulo: 'Terminado el trabajo, ¿qué se hace con la tapa?',
        opciones: [
          {
            t: 'Se coloca asegurada, reinstalando sus dispositivos de seguridad; si faltan o están dañados, se reporta',
            ok: true,
          },
          {
            t: 'Se deja apoyada, otra cuadrilla la asegura',
            ok: false,
          },
          {
            t: 'Se deja abierta para que se siga ventilando',
            ok: false,
          },
          {
            t: 'Se tapa con los conos',
            ok: false,
          },
        ],
        explicacion:
          'Al terminar, las tapas de los registros se colocan debidamente aseguradas con sus dispositivos de seguridad. Los casos sin dispositivos o con dispositivos dañados se reportan.',
        ref: NORMA.m_tapas,
      }))
    ) {
      falta(5, 'La tapa del registro debe quedar asegurada con sus dispositivos', NORMA.m_tapas);
    }
    mundo.pose(jugador, 'sostener');
    mundo.pose(asistente, 'sostener');
    await Promise.all([mundo.tapaRegistro('A', false), mundo.tapaRegistro('B', false)]);
    mundo.pose(jugador, 'idle');
    mundo.pose(asistente, 'idle');
    acierto(2, 'Tapas de los registros aseguradas');
  }
  async function T() {
    await mundo.irCamara([u().x + 6, 4.5, u().z + 7], [u().x, 0.5, u().z], 1.2);
    await ui.decir(
      'Marta',
      '¡Excelente trabajo! Retiramos la señalización <b>solo después</b> de asegurar las tapas. Sitio limpio y ordenado.',
    );
    mundo.quitarConos();
    sonidos.cono();
    acierto(2, 'Sitio ordenado y señalización retirada');
    await esperar(0.6);
  }
  return {
    tAbrir: m,
    tLimpieza: v,
    tIngreso: g,
    tDucto: h,
    tHalado: _,
    tReserva: M,
    tSalida: y,
    tOrden: T,
  };
}
export { crearNivelDucto };
