import { reloj } from '../motor/reloj.js';
import { NORMA } from '../datos/normativa.js';
const x_ = [
  'Accidentes de tránsito',
  'Plataformas de trabajo',
  'Caídas en alturas',
  'Caídas de objetos',
  'Contacto eléctrico',
  'Golpeado por equipo en movimiento',
];
const b_ = [
  {
    v: 0,
    t: 'Sin lesión o enfermedad, sin pérdida de días',
  },
  {
    v: 2,
    t: 'Lesión o enfermedad leve, sin pérdida de días',
  },
  {
    v: 4,
    t: 'Lesión o enfermedad moderada, con incapacidad temporal',
  },
  {
    v: 6,
    t: 'Pérdida de vida o de una parte del cuerpo, incapacidad permanente',
  },
];
const v_ = [
  {
    v: -1,
    t: 'Menor que el promedio',
  },
  {
    v: -0.5,
    t: 'Justo por debajo del promedio',
  },
  {
    v: 0,
    t: 'El promedio',
  },
  {
    v: 0.5,
    t: 'Justo por encima del promedio',
  },
  {
    v: 1,
    t: 'Mayor que el promedio',
  },
];
const O5 = [
  [1, 1, 2],
  [1, 2, 3],
  [2, 3, 3],
];
const j5 = ['moderadamente', 'frecuentemente', 'continuamente'];
function y_(a, e) {
  let t = a <= 2 ? 0 : a <= 5 ? 1 : 2;
  let n = j5.indexOf(e);
  if (n < 0) {
    throw new Error(`frecuencia desconocida: ${e}`);
  }
  return O5[t][n];
}
const E_ = (a, e, t) => a + e + t;
const __ = a => (a >= 8 ? 'alta' : a > 4 ? 'moderada' : 'baja');
const Ei = {
  tarea: 'Tendido aéreo con escalera en un poste compartido con la red eléctrica de baja tensión',
  gravedad: 4,
  colaboradores: 2,
  frecuencia: 'continuamente',
  probabilidad: 1,
};
const U5 =
  'Hoy: <b>tendido aéreo con escalera</b> en un poste compartido con la red eléctrica de baja tensión, en una calle con tránsito. El camión <b>retrocede</b> para estacionarse junto al poste. No se usa canasta ni andamio.';
const bc = a => String(a).replace('.', ',');
function crearNivelAts({ ui, falta, acierto }) {
  let n = () => !!ui.estado.auto && !!ui.estado.errar;
  function i(p) {
    if (!n()) {
      return ui.preguntar(p);
    }
    let u = p.opciones.find(m => !m.ok);
    let f = ui.preguntar(p);
    setTimeout(() => {
      [...document.querySelectorAll('.modal .opcion')].find(v => v.textContent.includes(u.t))?.click();
    }, 500 / reloj.velocidad);
    return f;
  }
  async function o(p, { falla, logro, puntos = 4 }) {
    let v = await i(p);
    if (v) {
      acierto(2, logro);
    } else {
      falta(puntos, falla, p.ref);
    }
    return v;
  }
  async function r() {
    await ui.decir(
      'Marta',
      'Antes de tocar una escalera, el <b>ATS del día</b>: el análisis de trabajo seguro, aquí mismo y con todos.',
    );
    await o(
      {
        kicker: 'ATS · GS-31 §5.2.4',
        titulo: '¿Cuándo y con quién se hace el ATS?',
        opciones: [
          {
            t: 'Antes de empezar las labores del día, con todos los trabajadores y liderado por el encargado o técnico de la cuadrilla',
            ok: true,
          },
          {
            t: 'Al final de la jornada, solo el encargado, para el informe',
            ok: false,
          },
          {
            t: 'Lo llena Salud Ocupacional en la oficina y lo envía',
            ok: false,
          },
        ],
        explicacion:
          'El ATS se hace siempre antes del turno, en el mismo lugar de trabajo y con la participación de todos (GS-31 §5.2.4; Liderazgo, diap. 45).',
        ref: NORMA.gs31_ats,
      },
      {
        falla: 'ATS fuera de tiempo o sin toda la cuadrilla',
        logro: 'ATS antes de empezar, con toda la cuadrilla',
      },
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'ATS · la pizarra',
          titulo: '¿Qué se anota en la pizarra del ATS?',
          texto: 'Marca todo lo que lleva la pizarra.',
          items: [
            {
              t: 'Obra y fecha',
              mal: true,
            },
            {
              t: 'Cantidad de personal',
              mal: true,
            },
            {
              t: 'Actividades numeradas, con frases cortas y directas',
              mal: true,
            },
            {
              t: 'Herramientas y equipos necesarios',
              mal: true,
            },
            {
              t: 'La placa del camión',
              mal: false,
            },
            {
              t: 'El pronóstico del resto de la semana',
              mal: false,
            },
          ],
          explicacion:
            'El encargado define el trabajo; la pizarra lleva obra, fecha, cantidad de personal, las actividades numeradas y las herramientas y equipos.',
          ref: NORMA.ats_pizarra,
        })
      ).ok
    ) {
      acierto(2, 'Pizarra del ATS completa');
    } else {
      falta(3, 'Pizarra del ATS incompleta o con datos que no van', NORMA.ats_pizarra);
    }
  }
  async function s() {
    await ui.decir('Marta', U5);
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'ATS · factores de muerte',
          titulo: '¿Qué factores de muerte hay en el trabajo de hoy?',
          texto: 'Marca los que aplican a este trabajo.',
          items: x_.map(u => ({
            t: u,
            mal: u !== 'Plataformas de trabajo',
          })),
          explicacion:
            'Calle con tránsito, escalera, herramientas en altura, red eléctrica y un camión en retroceso: cinco factores de muerte. Sin canasta ni andamio, no hay plataformas de trabajo.',
          ref: NORMA.ats_muerte,
        })
      ).ok
    ) {
      acierto(3, 'Los cinco factores de muerte del trabajo identificados');
    } else {
      falta(6, 'Factores de muerte mal identificados en el ATS', NORMA.ats_muerte);
    }
    await o(
      {
        kicker: 'ATS · factores de muerte',
        titulo: 'La pizarra tiene factores de muerte. ¿Qué sigue?',
        opciones: [
          {
            t: 'Revisar en conjunto, con toda la cuadrilla, las acciones para cada uno antes de empezar',
            ok: true,
          },
          {
            t: 'Empezar: ya quedaron anotados',
            ok: false,
          },
          {
            t: 'Que el técnico más nuevo los resuelva sobre la marcha',
            ok: false,
          },
        ],
        explicacion:
          'Si la actividad tiene uno o más factores de muerte, las acciones a implementar se revisan en conjunto.',
        ref: NORMA.ats_muerte,
      },
      {
        falla: 'Factores de muerte sin revisar en conjunto',
        logro: 'Acciones revisadas en conjunto para cada factor de muerte',
        puntos: 6,
      },
    );
  }
  async function l() {
    await o(
      {
        kicker: 'ATS · riesgos de cada actividad',
        titulo: 'La actividad 3 es «Tender el cable junto a la red eléctrica». ¿Cómo se anota su riesgo?',
        opciones: [
          {
            t: 'Con el mismo número 3: contacto eléctrico, y su acción preventiva',
            ok: true,
          },
          {
            t: 'En una lista aparte, sin número',
            ok: false,
          },
          {
            t: 'No se anota: ya está en los factores de muerte',
            ok: false,
          },
        ],
        explicacion:
          'Cada actividad lleva la identificación específica de sus riesgos, manteniendo la numeración de las tareas.',
        ref: NORMA.ats_riesgos,
      },
      {
        falla: 'Riesgos de las actividades sin su numeración',
        logro: 'Riesgos anotados con la numeración de cada actividad',
      },
    );
  }
  async function c() {
    await ui.decir(
      'Marta',
      'Diez y cuarenta: llega <b>un técnico de otra cuadrilla</b> a ayudar y traen <b>otra escalera</b>, de extensión y más larga.',
    );
    await o(
      {
        kicker: 'Cambio de condiciones · GS-31 §5.2.5',
        titulo: 'Cambió el personal y el equipo. ¿Qué hacemos?',
        opciones: [
          {
            t: 'Detener y aplicar de nuevo el ATS con todos, incluido el compañero nuevo, antes de seguir',
            ok: true,
          },
          {
            t: 'Seguir: el ATS de la mañana sigue valiendo',
            ok: false,
          },
          {
            t: 'Explicarle al compañero solo su parte mientras trabaja',
            ok: false,
          },
        ],
        explicacion:
          'Si la planificación inicial cambia (obra, proceso, equipos o personal), se aplica de nuevo el ATS y se toma en cuenta para actualizar el análisis de riesgos.',
        ref: NORMA.gs31_cambios,
      },
      {
        falla: 'Cambió el personal y el equipo y no se rehízo el ATS',
        logro: 'ATS rehecho con el compañero y la escalera nuevos',
        puntos: 8,
      },
    );
  }
  async function d() {
    let p = y_(Ei.colaboradores, Ei.frecuencia);
    let u = E_(Ei.gravedad, p, Ei.probabilidad);
    let f = __(u);
    await ui.decir(
      'Marta',
      `Una tarea es cr\xEDtica: <b>${Ei.tarea.toLowerCase()}</b>. Salud Ocupacional estim\xF3: la p\xE9rdida m\xE1s probable es una <b>lesi\xF3n moderada con incapacidad temporal</b>; la hacen <b>2 t\xE9cnicos durante toda la jornada</b>; y con la lluvia de la tarde, la probabilidad queda <b>por encima del promedio</b>.`,
    );
    await o(
      {
        kicker: 'Tarea crítica · Gravedad (G)',
        titulo: '¿Qué valor de gravedad tiene la pérdida más probable?',
        opciones: b_
          .map(v => ({
            t: `${v.v} \xB7 ${v.t}`,
            ok: v.v === Ei.gravedad,
          }))
          .sort((v, g) => g.ok - v.ok),
        explicacion: `Lesi\xF3n moderada con incapacidad temporal: G = ${Ei.gravedad}.`,
        ref: NORMA.gs31_gravedad,
      },
      {
        falla: 'Gravedad mal asignada en la tarea crítica',
        logro: `Gravedad G = ${Ei.gravedad}`,
      },
    );
    await o(
      {
        kicker: 'Tarea crítica · Repetitividad (R)',
        titulo: '2 técnicos, toda la jornada. ¿Cuánto vale la repetitividad?',
        opciones: [1, 2, 3]
          .map(v => ({
            t: `R = ${v}`,
            ok: v === p,
          }))
          .sort((v, g) => g.ok - v.ok),
        explicacion: `Pocos colaboradores (1 a 2) que la hacen continuamente (100 % de la jornada): R = ${p}.`,
        ref: NORMA.gs31_repetitividad,
      },
      {
        falla: 'Repetitividad mal leída en la tabla',
        logro: `Repetitividad R = ${p}`,
      },
    );
    await o(
      {
        kicker: 'Tarea crítica · Probabilidad (P)',
        titulo: 'Por encima del promedio. ¿Qué valor de probabilidad corresponde?',
        opciones: v_
          .map(v => ({
            t: `${v.v > 0 ? '+' : ''}${bc(v.v)} \xB7 ${v.t}`,
            ok: v.v === Ei.probabilidad,
          }))
          .sort((v, g) => g.ok - v.ok),
        explicacion: `Mayor que la probabilidad promedio de p\xE9rdida: P = +${bc(Ei.probabilidad)}.`,
        ref: NORMA.gs31_probabilidad,
      },
      {
        falla: 'Probabilidad mal asignada en la tarea crítica',
        logro: `Probabilidad P = +${bc(Ei.probabilidad)}`,
      },
    );
    await o(
      {
        kicker: 'Tarea crítica · grado de criticidad',
        titulo: `GC = G + R + P = ${Ei.gravedad} + ${p} + ${bc(Ei.probabilidad)} = ${bc(u)}. \xBFQu\xE9 criticidad es?`,
        opciones: ['moderada', 'baja', 'alta'].map(v => ({
          t: `Criticidad ${v}`,
          ok: v === f,
        })),
        explicacion:
          'De 0 a 4, baja; más de 4 y menos de 8, moderada; 8 o más, alta. Las tareas se atienden de mayor a menor criticidad.',
        ref: NORMA.gs31_criticidad,
      },
      {
        falla: 'Nivel de criticidad mal clasificado',
        logro: `Criticidad ${f} (GC = ${bc(u)})`,
      },
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Tarea crítica · controles',
          titulo: '¿Qué controles mínimos se definen para la tarea?',
          texto: 'Marca todos los que pide el GS-31.',
          items: [
            {
              t: 'EPP y dispositivos de seguridad requeridos',
              mal: true,
            },
            {
              t: 'Capacitación y orientación de trabajo',
              mal: true,
            },
            {
              t: 'El protocolo de trabajo seguro aplicable',
              mal: true,
            },
            {
              t: 'La legislación y normativa que respaldan los controles',
              mal: true,
            },
            {
              t: 'Ninguno: la criticidad no es alta',
              mal: false,
            },
          ],
          explicacion:
            'Con el grado de criticidad, el equipo SST define los controles; como mínimo: EPP y dispositivos, capacitación, el protocolo de trabajo seguro y la normativa que los respalda.',
          ref: NORMA.gs31_controles,
        })
      ).ok
    ) {
      acierto(3, 'Controles mínimos de la tarea crítica definidos');
    } else {
      falta(5, 'Controles mínimos de la tarea crítica incompletos', NORMA.gs31_controles);
    }
    await o(
      {
        kicker: 'Tarea crítica · el formulario',
        titulo: '¿En qué formulario se evalúa una tarea crítica?',
        opciones: [
          {
            t: 'F02-GS-31 Análisis de Tarea Crítica',
            ok: true,
          },
          {
            t: 'F01-GS-31 Planificación SST para obras o procesos temporales',
            ok: false,
          },
          {
            t: 'F03-GS-31 Programa de SST para obras permanentes',
            ok: false,
          },
        ],
        explicacion:
          'Las actividades con riesgos de situación crítica se evalúan con el F02-GS-31 Análisis de Tarea Crítica.',
        ref: NORMA.gs31_f02,
      },
      {
        falla: 'Formulario equivocado para la tarea crítica',
        logro: 'Tarea crítica evaluada en el F02-GS-31',
        puntos: 3,
      },
    );
    await ui.decir(
      'Marta',
      'ATS hecho, rehecho cuando cambió la cuadrilla y la tarea crítica evaluada. <b>Ahora sí</b>, a trabajar.',
    );
  }
  return {
    pasos: {
      pizarra: r,
      muerte: s,
      riesgos: l,
      cambio: c,
      critica: d,
    },
  };
}
export { crearNivelAts };
