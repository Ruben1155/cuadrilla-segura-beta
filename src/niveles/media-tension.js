import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from 'three';
import { reloj } from '../motor/reloj.js';
import { NORMA } from '../datos/normativa.js';
import { DISTANCIAS_MINIMAS, DISTANCIAS_SITIO, PREGUNTAS_N5 } from '../jornadas/tareas.js';
const fx = (a, e, t) => new Vector3(a, e, t);
const Qo = (a, e = 2) => a.toFixed(e).replace('.', ',');
const vr = 8.7;
const d5 = 60;
const Un = {
  x: 2.6,
  z: -4,
};
function FE(a = DISTANCIAS_SITIO) {
  if (a.primaria < DISTANCIAS_MINIMAS.primaria || a.contacto || a.sobreSecundario) {
    return 'suspender';
  } else if (a.secundario < DISTANCIAS_MINIMAS.secundario || a.neutro < DISTANCIAS_MINIMAS.neutro) {
    return 'criterio';
  } else {
    return 'continuar';
  }
}
function u5({ base, sentido, lineas, cintas }) {
  let i = s => base + sentido * s * d5;
  let o = lineas
    .map(
      s => `<line x1="20" x2="300" y1="${i(s.d)}" y2="${i(s.d)}" stroke="${s.c}" stroke-width="5" stroke-linecap="round"/>
    <text x="24" y="${i(s.d) - 8}" font-family="Montserrat" font-weight="700" font-size="13" fill="${s.c}">${s.t}</text>`,
    )
    .join('');
  let r = cintas
    .map(
      s => `<line x1="${s.x}" x2="${s.x}" y1="${base}" y2="${i(s.v)}" stroke="#FFD627" stroke-width="5"/>
    <text x="${s.x + 8}" y="${(base + i(s.v)) / 2}" font-family="Montserrat" font-weight="800" font-size="14" fill="#FFD627">${Qo(s.v)} m</text>`,
    )
    .join('');
  return `<svg class="media-svg" viewBox="0 0 320 200" role="img" aria-label="Vista lateral del poste con la cinta m\xE9trica">
    <rect x="150" y="0" width="16" height="200" fill="#8B6B4A"/>
    ${o}
    <line x1="20" x2="300" y1="${base}" y2="${base}" stroke="#5B6B7F" stroke-width="4"/>
    <text x="24" y="${base + 18}" font-family="Montserrat" font-weight="700" font-size="13" fill="#CFE3F5">Cable de telecomunicaciones</text>
    ${r}</svg>`;
}
function p5() {
  let a = new Group();
  let e = (s, l = {}) =>
    new MeshStandardMaterial({
      color: s,
      roughness: 0.6,
      ...l,
    });
  let t = (s, l, c, d, p, u = 0) => {
    let f = new Mesh(s, l);
    f.position.set(c, d, p);
    f.rotation.z = u;
    a.add(f);
    return f;
  };
  let n = e(9136970, {
    roughness: 0.9,
  });
  t(new CylinderGeometry(0.14, 0.2, 9.5, 10), n, 0, 4.75, 0);
  t(new BoxGeometry(2.2, 0.12, 0.12), n, 0, vr - 0.2, 0);
  t(new BoxGeometry(1.6, 0.12, 0.12), n, 0, vr - 0.2 - DISTANCIAS_MINIMAS.primaria - 0.6, 0);
  let i = e(14039610, {
    emissive: 3801088,
  });
  for (let s of [-0.3, 0, 0.3]) {
    t(new CylinderGeometry(0.035, 0.035, 8, 6), i, 0, vr, s, Math.PI / 2);
  }
  t(
    new BoxGeometry(0.6, 0.9, 0.5),
    e(8029849, {
      metalness: 0.3,
    }),
    0.9,
    vr - 1,
    0.4,
  );
  t(new CylinderGeometry(0.025, 0.025, 1, 5), i, 0.9, vr - 0.3, 0.4);
  let o = vr - DISTANCIAS_SITIO.primaria;
  t(new CylinderGeometry(0.03, 0.03, 8, 6), e(1118481), 0, o, 0.15, Math.PI / 2);
  let r = new Mesh(
    new BoxGeometry(3.4, DISTANCIAS_MINIMAS.primaria * 2, 1.1),
    new MeshBasicMaterial({
      color: 15026253,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    }),
  );
  r.position.set(0, vr, 0);
  a.add(r);
  a.traverse(s => {
    if (s.isMesh) {
      s.castShadow = s !== r;
      s.receiveShadow = true;
    }
  });
  return a;
}
function crearNivelMedia({ mundo, ui, J: t, falta, acierto, mezclar, SUELO }) {
  let { asistente } = mundo.personas;
  let l = DISTANCIAS_SITIO;
  let c = () => !!ui.estado.auto && !!ui.estado.errar;
  let d = null;
  let p = (P = 1.2) => mundo.irCamara([Un.x + 4.2, 7, Un.z + 6], [Un.x, 7.4, Un.z], P);
  function u(P) {
    if (!c()) {
      return ui.preguntar(P);
    }
    let B = P.opciones.find(Z => !Z.ok);
    let F = ui.preguntar(P);
    setTimeout(() => {
      [...document.querySelectorAll('.modal .opcion')].find(J => J.textContent.includes(B.t))?.click();
    }, 500 / reloj.velocidad);
    return F;
  }
  function f() {
    m();
    d = p5();
    d.position.set(Un.x, SUELO, Un.z);
    mundo.escena.add(d);
  }
  function m() {
    if (d) {
      mundo.escena.remove(d);
      d.traverse(P => {
        P.geometry?.dispose();
        [].concat(P.material ?? []).forEach(B => B.dispose());
      });
      d = null;
    }
  }
  async function v() {
    await ui.decir(
      'Marta',
      'Hoy el poste <b>comparte la red con media tensión</b>. Tres preguntas sobre líneas energizadas.',
    );
    let P = mezclar(PREGUNTAS_N5).slice(0, 3);
    for (let B of P) {
      if (
        !(await u({
          kicker: 'Charla · líneas energizadas',
          titulo: B.p,
          opciones: B.o.map((Z, J) => ({
            t: Z,
            ok: J === 0,
          })),
          explicacion: B.e,
          ref: B.ref,
        }))
      ) {
        falta(4, 'Respuesta incorrecta en la charla sobre líneas energizadas', B.ref);
      }
    }
    acierto(2, 'Charla sobre líneas energizadas completada');
  }
  async function g() {
    if (
      await u({
        kicker: 'EPP · proximidad de líneas energizadas',
        titulo: '¿Qué equipo se usa para trabajar cerca de estas líneas?',
        opciones: [
          {
            t: 'Arnés de cuerpo completo, línea de vida de 0,90 m, faja, freno para cuerda, guantes dieléctricos, casco con barbiquejo, anteojos y ropa y calzado institucionales',
            ok: true,
          },
          {
            t: 'Casco, anteojos y guantes de cuero: con eso basta',
            ok: false,
          },
          {
            t: 'Solo el arnés: lo demás es opcional',
            ok: false,
          },
        ],
        explicacion:
          'El GS-101 §5.6.9 lista el EPP completo para trabajar cerca de líneas energizadas. Los guantes de cuero no sirven para trabajos en presencia de tensión (§5.3.4 b).',
        ref: NORMA.mt_epp,
      })
    ) {
      acierto(3, 'EPP completo para proximidad de líneas energizadas');
    } else {
      falta(6, 'EPP incompleto para trabajar cerca de líneas energizadas', NORMA.mt_epp);
    }
  }
  async function h() {
    await p(1.4);
    if (
      await u({
        kicker: 'Identificar la red',
        titulo: 'En el poste hay primaria, transformador, secundario y telecomunicaciones. ¿Cuál es la fase elevada?',
        opciones: [
          {
            t: 'La que va conectada a un banco de transformadores: es media tensión',
            ok: true,
          },
          {
            t: 'La de abajo, junto al cable de telecomunicaciones',
            ok: false,
          },
          {
            t: 'El neutro, porque es el de menor voltaje',
            ok: false,
          },
        ],
        explicacion:
          'La fase elevada siempre está conectada a un banco de transformadores. Todas las líneas eléctricas se consideran activas hasta verificar lo contrario con la distribuidora.',
        ref: NORMA.mt_identificar,
      })
    ) {
      acierto(3, 'Media tensión identificada: la fase elevada del banco de transformadores');
    } else {
      falta(5, 'No identificaste la línea de media tensión antes de actuar', NORMA.mt_identificar);
    }
  }
  async function _() {
    if (
      await u({
        kicker: 'Demarcación · nivel de suelo',
        titulo: '¿Cómo se marca el límite de la zona restringida?',
        opciones: [
          {
            t: 'Con conos, cinta preventiva o banderines a nivel de suelo',
            ok: true,
          },
          {
            t: 'No hace falta: el poste ya se ve',
            ok: false,
          },
          {
            t: 'Solo avisando de palabra a la cuadrilla',
            ok: false,
          },
        ],
        explicacion:
          'La zona de trabajo se señaliza a nivel de suelo para que se vea con facilidad el límite de la zona restringida.',
        ref: NORMA.mt_senal,
      })
    ) {
      acierto(2, 'Zona restringida marcada a nivel de suelo');
    } else {
      falta(4, 'Zona de la línea sin señalizar a nivel de suelo', NORMA.mt_senal);
    }
  }
  async function M({ kicker, titulo, texto, controles, base, sentido, lineas, ids, ref, msg }) {
    await p(1.2);
    let $ = await ui.deslizadores({
      kicker,
      titulo,
      texto,
      controles,
      evaluar: ne => [true, controles.map(be => `${be.etiqueta}: ${Qo(ne[be.id])} m`).join(' · ')],
      visual: ne =>
        u5({
          base,
          sentido,
          lineas,
          cintas: controles.map((be, I) => ({
            x: 120 + I * 60,
            v: ne[be.id],
          })),
        }),
      boton: 'Fijar la medida',
      autoValores: Object.fromEntries(ids.map(([ne, be]) => [ne, c() ? be + 0.35 : be])),
    });
    for (let [ne, be] of ids) {
      if (Math.abs($[ne] - be) <= DISTANCIAS_MINIMAS.tolerancia) {
        acierto(2, `${msg(ne)}: ${Qo(be)} m`);
      } else {
        falta(6, `Medida mal tomada (${msg(ne)}): la cinta marca ${Qo($[ne])} m`, ref);
      }
    }
    return $;
  }
  async function y() {
    await M({
      kicker: 'Cinta métrica · media tensión',
      titulo: 'Mide: cable de telecom. a la primaria',
      texto:
        'Estira la cinta desde el cable de telecomunicaciones hasta la línea primaria de media tensión (roja). La distancia de esta medida decide si se puede trabajar.',
      controles: [
        {
          id: 'primaria',
          etiqueta: 'Primaria',
          min: 0,
          max: 1.6,
          paso: 0.01,
          valor: 0.3,
          formato: P => `${Qo(P)} m`,
        },
      ],
      base: 150,
      sentido: -1,
      lineas: [
        {
          d: l.primaria,
          c: '#E5484D',
          t: 'Primaria MT',
        },
      ],
      ids: [['primaria', l.primaria]],
      ref: NORMA.mt_suspender,
      msg: () => 'primaria',
    });
  }
  async function T() {
    await M({
      kicker: 'Cinta métrica · secundario y neutro',
      titulo: 'Mide: al secundario y al neutro',
      texto: 'Secundario: 40 cm como mínimo. Neutro: 80 cm como mínimo. Mide con la cinta cada uno.',
      controles: [
        {
          id: 'secundario',
          etiqueta: 'Secundario',
          min: 0,
          max: 2.5,
          paso: 0.01,
          valor: 0.3,
          formato: P => `${Qo(P)} m`,
        },
        {
          id: 'neutro',
          etiqueta: 'Neutro',
          min: 0,
          max: 2.5,
          paso: 0.01,
          valor: 0.3,
          formato: P => `${Qo(P)} m`,
        },
      ],
      base: 60,
      sentido: 1,
      lineas: [
        {
          d: l.secundario,
          c: '#7FB0E0',
          t: 'Secundario 120/240 V',
        },
        {
          d: l.neutro,
          c: '#CFE3F5',
          t: 'Neutro',
        },
      ],
      ids: [
        ['secundario', l.secundario],
        ['neutro', l.neutro],
      ],
      ref: NORMA.mt_distancias,
      msg: P => P,
    });
  }
  async function E() {
    let P = FE(l);
    let B = P === 'suspender' ? NORMA.mt_suspender : P === 'criterio' ? NORMA.mt_distancias : NORMA.mt_tabla4;
    if (
      await u({
        kicker: 'Decisión con las medidas',
        titulo: '¿Qué decides con estas distancias?',
        texto: `Primaria ${Qo(l.primaria)} m \xB7 secundario ${Qo(l.secundario)} m \xB7 neutro ${Qo(l.neutro)} m`,
        opciones: [
          {
            t: 'Continuar: las distancias se cumplen',
            ok: P === 'continuar',
          },
          {
            t: 'Pedir el criterio de personal calificado en electricidad',
            ok: P === 'criterio',
          },
          {
            t: 'Suspender y coordinar con la distribuidora la desconexión del circuito durante el trabajo',
            ok: P === 'suspender',
          },
        ],
        explicacion:
          'Con la primaria a menos de 80 cm no se realiza ningún trabajo: se coordina con la distribuidora la desconexión del circuito. Si solo fallan las distancias al secundario o al neutro, se pide el criterio de personal calificado.',
        ref: B,
      })
    ) {
      acierto(4, 'Decisión correcta con las distancias medidas');
    } else {
      falta(10, 'Decisión incorrecta frente a las distancias medidas', B);
    }
  }
  async function z() {
    let P = FE(l);
    if (P === 'continuar') {
      acierto(1, 'Sin desconexión: las distancias se cumplen');
      return;
    }
    if (P === 'criterio') {
      if (
        await u({
          kicker: 'Criterio técnico',
          titulo: '¿A quién se le pide el criterio?',
          opciones: [
            {
              t: 'Al personal calificado en electricidad',
              ok: true,
            },
            {
              t: 'A la cuadrilla, con la experiencia del día',
              ok: false,
            },
            {
              t: 'A quien pase por la calle',
              ok: false,
            },
          ],
          ref: NORMA.mt_distancias,
        })
      ) {
        acierto(2, 'Criterio de personal calificado solicitado');
      } else {
        falta(6, 'El criterio sobre distancias lo da personal calificado en electricidad', NORMA.mt_distancias);
      }
      return;
    }
    await ui.decir(
      'Marta',
      'Hay que parar. Llamamos a la <b>distribuidora</b>: la desconexión del circuito se coordina con ellos durante el trabajo.',
    );
    if (
      await u({
        kicker: 'Coordinación de la desconexión',
        titulo: '¿Con quién se coordina la desconexión del circuito?',
        opciones: [
          {
            t: 'Con la empresa de distribución eléctrica, durante el tiempo del trabajo',
            ok: true,
          },
          {
            t: 'Con un compañero, que la corta desde el suelo',
            ok: false,
          },
          {
            t: 'Con nadie: se trabaja igual, con cuidado',
            ok: false,
          },
        ],
        explicacion:
          'La desconexión del circuito la coordina la cuadrilla con la empresa de distribución durante el tiempo que dure el trabajo.',
        ref: NORMA.mt_suspender,
      })
    ) {
      acierto(3, 'Desconexión coordinada con la empresa de distribución');
    } else {
      falta(8, 'La desconexión no se coordinó con la empresa de distribución', NORMA.mt_suspender);
    }
  }
  async function x() {
    if (
      await u({
        kicker: 'Escalera cerca de la línea',
        titulo: '¿Qué escalera se usa junto a la línea eléctrica?',
        opciones: [
          {
            t: 'Escalera dieléctrica de fibra de vidrio, sin apoyarla en estructuras metálicas cercanas',
            ok: true,
          },
          {
            t: 'Escalera de aluminio, la que hay en el camión',
            ok: false,
          },
        ],
        explicacion:
          'La escalera dieléctrica y el EPP forman el aislamiento: no se sujeta uno de estructuras metálicas cercanas (§5.1 d). Las escaleras de abrir son de fibra de vidrio, y la de aluminio solo sirve donde no exista riesgo eléctrico (§5.6.4 q y nota).',
        ref: NORMA.mt_rigidez,
      })
    ) {
      acierto(3, 'Escalera dieléctrica de fibra de vidrio, sin estructuras metálicas de apoyo');
    } else {
      falta(6, 'Escalera de aluminio junto a una línea de media tensión', NORMA.mt_escalera);
    }
  }
  async function S() {
    await mundo.caminar(asistente, Un.x + 2.2, Un.z + 1.8);
    mundo.mirarA(asistente, Un.x, Un.z);
    if (
      await u({
        kicker: 'Un compañero se acerca',
        titulo: 'Andrey, sin calificación en electricidad, se acerca a la zona de la línea. ¿Qué haces?',
        opciones: [
          {
            t: 'Lo detienes fuera del límite: solo cruza acompañado de una persona calificada',
            ok: true,
          },
          {
            t: 'Lo dejas pasar: quiere ayudar con la cinta',
            ok: false,
          },
          {
            t: 'Le pides que rodee el poste por la zona restringida',
            ok: false,
          },
        ],
        explicacion:
          'Las personas no calificadas no deben cruzar el límite de aproximación a menos que estén acompañadas por una persona calificada (GS-101 §5.2 w).',
        ref: NORMA.mt_frontera,
      })
    ) {
      acierto(4, 'Límite de la línea protegido: solo cruza personal calificado');
    } else {
      falta(10, 'Dejaste cruzar el límite de la línea a una persona no calificada', NORMA.mt_frontera);
    }
    mundo.colocar(asistente, Un.x + 2.6, Un.z + 2.2, -Math.PI * 0.75, SUELO);
  }
  async function A() {
    if (
      await u({
        kicker: 'Tendido cerca de la línea',
        titulo: '¿Qué distancia mínima se mantiene de la línea primaria durante el tendido (más de 1 kV hasta 33 kV)?',
        opciones: [
          {
            t: '0,80 m',
            ok: true,
          },
          {
            t: '0,55 m',
            ok: false,
          },
          {
            t: '0,70 m',
            ok: false,
          },
        ],
        explicacion:
          'La Tabla N° 4 del GS-101 da 0,80 m para más de 1 kV hasta 33 kV. El encargado define las medidas para que el trabajador permanezca fuera de esa distancia.',
        ref: NORMA.mt_tabla4,
      })
    ) {
      acierto(3, 'Distancia mínima de 0,80 m mantenida durante el tendido');
    } else {
      falta(6, 'Distancia de trabajo menor a la de la Tabla N° 4', NORMA.mt_tabla4);
    }
  }
  async function k() {
    await ui.decir(
      'Marta',
      'Bien. Revisamos el sitio: la zona queda <b>señalizada</b> hasta terminar, y nadie cruza el límite sin personal calificado.',
    );
    acierto(2, 'Sitio revisado y zona señalizada');
  }
  return {
    pasos: {
      charla: v,
      epp: g,
      identificar: h,
      senalizar: _,
      medir_primaria: y,
      medir_secundaria: T,
      decision: E,
      coordinar: z,
      escalera: x,
      evento: S,
      trabajo: A,
      cierre: k,
    },
    centroArea: () => fx(Un.x, 0, Un.z),
    peligros: () => [
      {
        pos: fx(Un.x, vr, Un.z),
        texto: 'Primaria de media tensión: no acercarse a menos de 0,80 m',
      },
      {
        pos: fx(Un.x + 0.4, vr - l.primaria, Un.z),
        texto: 'Cable de telecomunicaciones a menos de 80 cm de la primaria',
      },
    ],
    preparar: f,
    limpiar: m,
  };
}
const LETRAS_MEDIA = 'ABCD';
export { LETRAS_MEDIA, crearNivelMedia };
