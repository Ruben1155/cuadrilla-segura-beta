import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RingGeometry,
  Vector3,
} from 'three';
import { CURVAS, esperar, reloj, transicion } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { NORMA } from '../datos/normativa.js';
import { PERSONAJES } from '../datos/jornadas.js';
import { EPP } from '../datos/epp.js';
const R5 = (a, e, t = 2.6) => Math.hypot(a.x - e.x, a.z - e.z) <= t;
const i_ = (a, e, t = 2.6) => a.filter(n => R5(n, e, t)).map(n => n.nombre);
const o_ = [
  {
    id: 'botiquin',
    t: 'Botiquín básico de primeros auxilios',
    exigido: true,
  },
  {
    id: 'cuerdas',
    t: 'Cuerdas de seguridad para rescate vertical',
    exigido: true,
  },
  {
    id: 'mosquetones',
    t: 'Mosquetones',
    exigido: true,
  },
  {
    id: 'pullLift',
    t: 'Pull-lift',
    exigido: true,
  },
  {
    id: 'caja',
    t: 'Caja de herramientas del camión',
    exigido: false,
  },
  {
    id: 'improvisar',
    t: 'Nada: el rescate se improvisa con la escalera',
    exigido: false,
  },
];
const r_ = [
  {
    id: 'ubicacion',
    t: 'Dónde estamos: la dirección o un punto de referencia',
    exigido: true,
  },
  {
    id: 'queResulto',
    t: 'Qué pasó: una caída desde la escalera',
    exigido: true,
  },
  {
    id: 'estado',
    t: 'Cómo está la persona, según lo que se ve desde el lugar',
    exigido: true,
  },
  {
    id: 'culpa',
    t: 'Quién tuvo la culpa del accidente',
    exigido: false,
  },
  {
    id: 'jefatura',
    t: 'Nada: se avisa a la jefatura y ella llama al 9-1-1',
    exigido: false,
  },
  {
    id: 'hayAccidente',
    t: 'Solo que hay un accidente, sin decir dónde',
    exigido: false,
  },
];
const Ao = (a, e, t) => new Vector3(a, e, t);
const l_ = 75;
const P5 = EPP.filter(a => ['casco', 'lentes', 'arnes'].includes(a.id));
const z5 = new Map([['arnes', 'Costura reventada en la pernera izquierda.']]);
const Sx = {
  x: -6,
  dz: 3.2,
};
const c_ = {
  x: 4.6,
  z: 4.4,
};
function crearNivelEri({ mundo, ui, J: t, falta, acierto, mezclar }) {
  let { jugador, asistente, monitora, peaton } = mundo.personas;
  let d = mundo.escena;
  let p = mundo.NIVEL_SUELO;
  let u = {
    errarUsado: false,
    grupoAmb: null,
    anillo: null,
    cartel: null,
    mats: null,
  };
  let f = () => Ao(0, p, mundo.escalera.baseZ(l_));
  let m = () => {
    let $ = f();
    return Ao(0.9, p, $.z + 0.6);
  };
  function v() {
    let $ = new Group();
    let ne = new MeshStandardMaterial({
      color: 16053492,
      roughness: 0.5,
    });
    let be = new MeshStandardMaterial({
      color: 13840175,
      roughness: 0.6,
    });
    let I = new MeshStandardMaterial({
      color: 1710618,
      roughness: 0.8,
    });
    let H = new Mesh(new BoxGeometry(2.6, 1.2, 1.2), ne);
    H.position.set(-0.2, 0.95, 0);
    let w = new Mesh(new BoxGeometry(2.62, 0.16, 1.22), be);
    w.position.set(-0.2, 0.72, 0);
    let C = new Mesh(new BoxGeometry(0.9, 0.95, 1.1), ne);
    C.position.set(1.25, 0.7, 0);
    let q = new Mesh(new BoxGeometry(0.5, 0.08, 0.5), be);
    q.position.set(-0.2, 1.56, 0);
    $.add(H, w, C, q);
    for (let [oe, ge] of [
      [-0.9, 0.62],
      [-0.9, -0.62],
      [1.25, 0.6],
      [1.25, -0.6],
    ]) {
      let pe = new Mesh(new CylinderGeometry(0.27, 0.27, 0.18, 12), I);
      pe.rotation.x = Math.PI / 2;
      pe.position.set(oe, 0.27, ge);
      $.add(pe);
    }
    $.traverse(oe => {
      if (oe.isMesh) {
        oe.castShadow = true;
        oe.receiveShadow = true;
      }
    });
    $.position.set(Sx.x, p, f().z + Sx.dz);
    $.visible = false;
    return $;
  }
  function g() {
    h();
    let $ = m();
    u.anillo = new Mesh(
      new RingGeometry(2.5500000000000003, 2.6, 48),
      new MeshBasicMaterial({
        color: 15026253,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
    );
    u.anillo.rotation.x = -Math.PI / 2;
    u.anillo.position.set($.x, p + 0.02, $.z);
    d.add(u.anillo);
  }
  function h() {
    if (u.anillo) {
      d.remove(u.anillo);
      u.anillo.geometry.dispose();
      u.anillo.material.dispose();
      u.anillo = null;
    }
  }
  function _() {
    let $ = f();
    mundo.colocar(jugador, -1.6, $.z + 1.2, Math.PI / 2, p);
    mundo.pose(jugador, 'idle');
    mundo.colocar(asistente, 0.05, $.z + 0.45, Math.PI, p);
    mundo.pose(asistente, 'idle');
    mundo.colocar(monitora, -2.8, $.z + 0.6, Math.PI / 2, p);
    mundo.pose(monitora, 'idle');
    peaton.raiz.visible = false;
  }
  function M($, { errar = false } = {}) {
    let be = ui.preguntar({
      ...$,
      mezclarOpciones: false,
    });
    if (errar && ui.estado.auto && ui.estado.errar && !u.errarUsado) {
      u.errarUsado = true;
      setTimeout(() => {
        [...document.querySelectorAll('.velo .modal')].at(-1)?.querySelectorAll('.opcion')[1]?.click();
      }, 500 / reloj.velocidad);
    }
    return be;
  }
  async function y($, ne, be) {
    while (true) {
      let I = await mundo.elegirEn3D($, {
        auto: ui.estado.auto ? ne : null,
      });
      if (I === ne) {
        return I;
      }
      let H = $.find(w => w.id === I);
      falta(4, H?.motivo || 'Elegiste una parte que no corresponde', be);
    }
  }
  async function T() {
    _();
    await mundo.irCamara([5.2, 3.6, f().z + 7.5], [0, 2.4, f().z - 1], 1.6);
    await ui.decir(
      'Marta',
      'Antes de subir: ¿hay <b>equipo ERI</b> y kit de rescate listos? Este trabajo es a unos 6 m (dato del escenario).',
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Planificación · GS-101 §5.7 a) y b)',
          titulo: '¿Qué hay que confirmar antes de empezar?',
          texto: 'Marca todo lo que debe estar listo antes de subir.',
          items: mezclar([
            {
              t: 'Personal capacitado como equipo ERI y en rescate vertical',
              mal: true,
            },
            {
              t: 'Botiquín básico de primeros auxilios y equipos para rescate vertical en el sitio',
              mal: true,
            },
            {
              t: 'Solo hace falta un sistema de rescate si el trabajo pasa de 12 m',
              mal: false,
            },
            {
              t: 'Nada: con el equipo de altura basta',
              mal: false,
            },
          ]),
          explicacion:
            'El equipo ERI, el botiquín y los equipos de rescate vertical se piden antes de cualquier trabajo en altura. El sistema de rescate en el sitio es para más de 12 m.',
          ref: NORMA.eri_antes,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Equipo ERI, botiquín y rescate vertical confirmados antes de subir');
    } else {
      falta(4, 'Antes de empezar no se confirmó el equipo ERI, el botiquín o el rescate vertical', NORMA.eri_antes);
    }
    if (
      await ui.preguntar({
        kicker: 'Planificación · GS-101 §5.7 d)',
        titulo: 'El trabajo es a unos 6 m. ¿Qué cambia?',
        opciones: [
          {
            t: 'No es muy crítico, pero el equipo ERI y el botiquín siguen siendo necesarios',
            ok: true,
          },
          {
            t: 'Nada: el equipo ERI solo se pide para más de 12 m',
            ok: false,
          },
          {
            t: 'Hay que pedir un helicóptero antes de subir',
            ok: false,
          },
          {
            t: 'Se sube sin rescate, porque la altura es poca',
            ok: false,
          },
        ],
        explicacion:
          'Muy crítico es lo que pasa de 12 m. Por debajo, el equipo ERI y el botiquín se mantienen: se piden en cualquier trabajo en altura.',
        ref: NORMA.eri_criticas,
      })
    ) {
      acierto(2, 'Altura evaluada: por debajo de 12 m, pero el equipo ERI se mantiene');
    } else {
      falta(4, 'Se pasó por alto que el equipo ERI y el botiquín se piden en cualquier altura', NORMA.eri_criticas);
    }
    ui.callarDialogo();
  }
  async function E() {
    await mundo.irCamara([-3.6, 3.4, f().z + 4.6], [-0.6, 1.6, f().z], 1.4);
    await ui.decir('Marta', 'Revisa el equipo de altura <b>pieza por pieza</b>. Si una tiene daño, no se usa.');
    await ui.panelEPP(
      P5,
      z5,
      {
        falta: ($, ne) => falta($, ne, NORMA.altura),
        acierto,
        equipar: ($, ne) => jugador.equipar($, ne),
      },
      {
        titulo: 'Inspecciona y colócate el equipo de altura',
      },
    );
  }
  async function z() {
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Kit de rescate · GS-101 §5.7 b)',
          titulo: '¿Qué debe llevar el kit en el sitio?',
          texto: 'Marca lo que debe estar en el sitio antes de subir.',
          items: mezclar(
            o_.map(ne => ({
              t: ne.t,
              mal: ne.exigido,
            })),
          ),
          explicacion:
            'El botiquín básico y los equipos para rescate vertical (cuerdas de seguridad, mosquetones y pull-lift) deben estar en el sitio. El contenido exacto del botiquín está en revisión.',
          ref: NORMA.eri_antes,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Kit de rescate y botiquín confirmados en el sitio');
    } else {
      falta(
        4,
        'Kit de rescate incompleto: falta el botiquín, las cuerdas, los mosquetones o el pull-lift',
        NORMA.eri_antes,
      );
    }
  }
  async function x() {
    let $ = mundo.escalera;
    await mundo.irCamara([3.4, 4.2, f().z + 4.2], [0, 4.2, 0.6], 1.6);
    await ui.decir(
      'Marta',
      'Antes de subir, revisa el <b>sistema contra caídas</b>: la línea de vida de la escalera, el freno y el arnés. Haz clic en el componente que esté <b>dañado</b>.',
    );
    await y(
      [
        {
          id: 'linea',
          pos: $.posPeldano(17).add(Ao(-0.35, 0.15, 0.18)),
          texto: 'Línea de vida',
          radio: 0.26,
        },
        {
          id: 'freno',
          pos: $.posPeldano(9).add(Ao(0.35, 0, 0.18)),
          texto: 'Freno para cuerda',
          radio: 0.26,
          motivo: 'El freno está bien: el daño está en otra parte del sistema.',
        },
        {
          id: 'arnes',
          pos: $.posPeldano(3).add(Ao(0.35, 0.3, 0.2)),
          texto: 'Arnés',
          radio: 0.26,
          motivo: 'El arnés está bien: el daño está en otra parte del sistema.',
        },
      ],
      'linea',
      NORMA.eri_sistema,
    );
    ui.callarDialogo();
    if (
      await ui.preguntar({
        kicker: 'Sistema contra caídas · GS-101 §5.7 c)',
        titulo: 'La línea de vida tiene un daño. ¿Qué se hace?',
        opciones: [
          {
            t: 'Se reporta el deterioro a la jefatura y esa línea no se usa',
            ok: true,
          },
          {
            t: 'Se usa con cuidado, porque la escalera igual sostiene',
            ok: false,
          },
          {
            t: 'Se cubre el daño con cinta y se sigue',
            ok: false,
          },
          {
            t: 'Se guarda sin avisar, para no atrasar la cuadrilla',
            ok: false,
          },
        ],
        explicacion: 'Se reporta el deterioro o daño de los sistemas contra caídas antes de usarlos (GS-101 §5.7 c).',
        ref: NORMA.eri_sistema,
      })
    ) {
      acierto(3, 'Daño en el sistema contra caídas encontrado y reportado antes de subir');
    } else {
      falta(6, 'Se iba a usar un sistema contra caídas dañado sin reportarlo', NORMA.eri_sistema);
    }
  }
  async function S() {
    let $ = mundo.escalera;
    let ne = f();
    await mundo.irCamara([4.2, 3.2, ne.z + 5.6], [0, 2.6, ne.z - 1.2], 1.4);
    mundo.colocar(jugador, -0.6, ne.z + 0.5, Math.PI, p);
    mundo.pose(jugador, 'sostener');
    await ui.decir(
      'Marta',
      'El trabajo arriba empieza. Mientras tanto, la base de la escalera <b>no se deja sola</b>.',
    );
    mundo.pose(asistente, 'escalar', 0);
    await transicion(2.4, I => {
      let H = Math.round(I * 10);
      let w = $.posPeldano(H).add(Ao(0, 0, 0.45));
      asistente.raiz.position.copy(w);
      mundo.fase(asistente, Math.PI / 2);
    });
    mundo.pose(asistente, 'trabajar');
    if (
      await ui.preguntar({
        kicker: 'Trabajo con compañero · GS-101 §5.6.7 c)',
        titulo: 'Tu compañero trabaja arriba. ¿Qué haces tú?',
        opciones: [
          {
            t: 'Sostengo la base de la escalera y observo al compañero, sin distraerme',
            ok: true,
          },
          {
            t: 'Me pongo a conversar con la monitora, de espaldas a la escalera',
            ok: false,
          },
          {
            t: 'Me alejo a buscar material y dejo la escalera sola',
            ok: false,
          },
          {
            t: 'Miro el celular mientras él trabaja',
            ok: false,
          },
        ],
        explicacion:
          'Sin amarre seguro, un compañero sostiene la escalera (GS-101 §5.6.7 c). Observar al compañero es práctica de la cuadrilla: está en PENDIENTES_SST.md.',
        ref: NORMA.escaleras,
      })
    ) {
      acierto(2, 'La base sostenida y el compañero observado');
    } else {
      ui.toast('La base no se deja sola y alguien observa al que sube', 'info');
    }
    ui.callarDialogo();
  }
  async function A() {
    let $ = mundo.escalera;
    let ne = f();
    await mundo.irCamara([ne.x + 4.4, 3.2, ne.z + 4.8], [0, 1.6, ne.z - 0.4], 1.4);
    sonidos.alerta();
    let be = asistente.raiz.position.clone();
    let I = m().add(Ao(-0.6, 0, -0.4));
    mundo.pose(asistente, 'caida', 14);
    await transicion(0.9, w => {
      let C = w * w;
      let q = be.clone().lerp(I, C);
      q.y = p + (be.y - p) * (1 - C);
      asistente.raiz.position.copy(q);
      asistente.raiz.rotation.set(C * -1.5, 0, 0);
    });
    sonidos.golpe();
    mundo.pose(asistente, 'tendido');
    asistente.raiz.rotation.set(-1.5, 0, 0);
    asistente.raiz.position.copy(I);
    g();
    peaton.raiz.visible = true;
    mundo.colocar(peaton, 5.6, ne.z + 2.6, 0, p);
    await mundo.caminar(peaton, m().x + 1.3, ne.z + 1.2, {
      vel: 1.5,
      tipo: 'celular',
      y: p,
    });
    await ui.decir(
      'Marta',
      `\xA1${PERSONAJES.asistente.nombre} cay\xF3 de la escalera y no se mueve! Lo que se haga ahora cuenta.`,
      {
        boton: 'Continuar',
      },
    );
    if (
      await ui.preguntar({
        kicker: 'Compañero caído · GS-101 §5.7 c)',
        titulo: 'Tu compañero está en el suelo. ¿Qué haces primero?',
        opciones: [
          {
            t: 'Suspendo la labor de inmediato y pido que se despeje el área',
            ok: true,
          },
          {
            t: 'Bajo corriendo a levantarlo',
            ok: false,
          },
          {
            t: 'Sigo con el cable: ya está abajo',
            ok: false,
          },
          {
            t: 'Subo a revisar la escalera antes de decir nada',
            ok: false,
          },
        ],
        explicacion:
          'Las actividades se suspenden de inmediato (GS-101 §5.7 c). Después se despeja el área y no se acerca nadie sin comprobarla.',
        ref: NORMA.suspender,
      })
    ) {
      acierto(3, 'Labor suspendida de inmediato tras la caída');
    } else {
      falta(15, 'No se suspendió la labor de inmediato después de la caída', NORMA.suspender);
    }
    ui.callarDialogo();
  }
  async function k() {
    await mundo.irCamara([4.6, 3.8, f().z + 6.4], [0, 1, f().z - 0.4], 1.4);
    await ui.decir('Marta', 'El área debe quedar <b>despejada</b>. Saca de la zona roja a quien esté dentro.');
    let $ = Ao(c_.x, p, f().z + c_.z);
    while (
      i_(
        [
          {
            nombre: 'curioso',
            x: peaton.raiz.position.x,
            z: peaton.raiz.position.z,
          },
        ],
        m(),
      ).length
    ) {
      let ne = peaton.raiz.position;
      await y(
        [
          {
            id: 'curioso',
            pos: Ao(ne.x, ne.y + 1.8, ne.z),
            texto: 'Sacar de la zona',
            radio: 0.3,
          },
        ],
        'curioso',
        NORMA.eri_despejar,
      );
      ui.callarDialogo();
      await mundo.caminar(peaton, $.x, $.z, {
        vel: 1.6,
        tipo: 'caminar',
        y: p,
      });
    }
    acierto(3, 'Área despejada: nadie quedó dentro de la zona roja');
    ui.callarDialogo();
  }
  async function P() {
    if (
      await M(
        {
          kicker: 'Acercarse · GS-101 §5.7 b) y g)',
          titulo: '¿Cómo te acercas a tu compañero caído?',
          opciones: [
            {
              t: 'Me mantengo a distancia prudente y, antes de acercarme, compruebo que el área es segura y que yo estoy protegido',
              ok: true,
            },
            {
              t: 'Me acerco de inmediato a levantarlo, sin mirar el área',
              ok: false,
            },
            {
              t: 'Me acerco por debajo de la escalera, por el camino más corto',
              ok: false,
            },
            {
              t: 'Me meto a la zona de la caída para ver mejor',
              ok: false,
            },
          ],
          explicacion:
            'Antes de un rescate se comprueba que el área es segura y que uno está protegido. Hasta entonces, se mantiene una distancia prudente y segura (GS-101 §5.7 b y g).',
          ref: NORMA.eri_distancia,
        },
        {
          errar: true,
        },
      )
    ) {
      acierto(3, 'Distancia prudente: área comprobada antes de acercarte');
    } else {
      falta(10, 'Te acercaste sin comprobar que el área era segura', NORMA.eri_distancia);
    }
    ui.callarDialogo();
  }
  async function B() {
    await ui.decir('Marta', 'Ahora, <b>9-1-1</b>. Quien atiende necesita saber lo esencial. Marca lo que le dices.');
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Llamada al 9-1-1 · GS-101 §5.7 e)',
          titulo: '¿Qué le dices a quien atiende el 9-1-1?',
          texto: 'Marca lo que se informa. El orden de la llamada no lo trae la fuente.',
          items: mezclar(
            r_.map(ne => ({
              t: ne.t,
              mal: ne.exigido,
            })),
          ),
          explicacion:
            'Se informa la ubicación, qué pasó y cómo está la persona. Los datos de culpa o de otra persona no son parte de la llamada.',
          ref: NORMA.eri_911,
          boton: 'Verificar',
        })
      ).ok
    ) {
      acierto(3, 'Llamada al 9-1-1: ubicación, qué pasó y cómo está la persona');
    } else {
      falta(6, 'La llamada al 9-1-1 no decía lo esencial o incluía datos que no corresponden', NORMA.eri_911);
    }
    ui.toast('La ayuda tarda en llegar. Se mantiene el área y no se mueve a la persona.', 'info', 4200);
    await esperar(1.2);
  }
  async function F() {
    if (
      await ui.preguntar({
        kicker: 'La persona caída · GS-101 §5.7 d) y Después b)',
        titulo: 'La persona está en el suelo. ¿Qué se hace mientras llega la ayuda?',
        opciones: [
          {
            t: 'No se mueve, salvo que haya un peligro para la seguridad. Se le habla para darle tranquilidad',
            ok: true,
          },
          {
            t: 'La levantamos y la llevamos a la sombra',
            ok: false,
          },
          {
            t: 'La sentamos y le damos agua',
            ok: false,
          },
          {
            t: 'La subimos a la camioneta para llevarla al hospital',
            ok: false,
          },
        ],
        explicacion:
          'No se mueve a la víctima salvo por razón de seguridad. Mientras tanto se le brinda tranquilidad (GS-101 §5.7 d y Después b).',
        ref: NORMA.eri_no_mover,
      })
    ) {
      acierto(3, 'Víctima sin mover y con tranquilidad mientras llega la ayuda');
    } else {
      falta(10, 'Se movió a la víctima sin una razón de seguridad', NORMA.eri_no_mover);
    }
  }
  async function Z() {
    if (
      await ui.preguntar({
        kicker: 'Llamada de una persona externa · GS-101 §5.7 h)',
        titulo: 'Por teléfono, alguien pregunta qué pasó y cómo está la persona. ¿Qué haces?',
        opciones: [
          {
            t: 'No doy información: solo la dirección o el personal autorizado habla, con comunicados oficiales',
            ok: true,
          },
          {
            t: 'Le cuento lo que pasó, sin dar nombres',
            ok: false,
          },
          {
            t: 'Le doy el nombre de la persona para que avise a la familia',
            ok: false,
          },
          {
            t: 'Le digo cómo está la persona y a qué hospital la llevarán',
            ok: false,
          },
        ],
        explicacion:
          'Ningún trabajador informa a personas u organizaciones externas en una emergencia. Solo la dirección o el personal autorizado, con comunicados oficiales (GS-101 §5.7 h).',
        ref: NORMA.eri_terceros,
      })
    ) {
      acierto(3, 'Ninguna información a personas externas: solo la dirección');
    } else {
      falta(8, 'Diste información a una persona externa durante la emergencia', NORMA.eri_terceros);
    }
  }
  async function J() {
    if (
      await ui.preguntar({
        kicker: 'Reporte · GS-101 §5.6 b) y d)',
        titulo: '¿Cuándo y cómo se reporta el accidente?',
        opciones: [
          {
            t: 'De inmediato a la jefatura, con el formulario F07-GS-52, antes de terminar la jornada',
            ok: true,
          },
          {
            t: 'Al final de la semana, con el informe de rutina',
            ok: false,
          },
          {
            t: 'Solo si la persona queda incapacitada',
            ok: false,
          },
          {
            t: 'No se reporta si fue una caída pequeña',
            ok: false,
          },
        ],
        explicacion:
          'El accidente se reporta de inmediato a la jefatura con el formulario F07-GS-52, antes de terminar la jornada.',
        ref: NORMA.reportes,
      })
    ) {
      acierto(3, 'Accidente reportado de inmediato con el F07-GS-52');
    } else {
      falta(8, 'El accidente no se reportó de inmediato a la jefatura', NORMA.reportes);
    }
    if (
      await ui.preguntar({
        kicker: 'Equipo de la caída · GS-101 §5.5 n)',
        titulo: 'El equipo de altura de tu compañero sufrió una caída. ¿Qué pasa con él?',
        opciones: [
          {
            t: 'Queda fuera de servicio',
            ok: true,
          },
          {
            t: 'Se lava y se usa mañana si pasa una revisión rápida',
            ok: false,
          },
          {
            t: 'Se guarda para usarlo en otra emergencia',
            ok: false,
          },
          {
            t: 'Se usa solo para bajar de la escalera',
            ok: false,
          },
        ],
        explicacion:
          'Los equipos para trabajo en altura que hayan sufrido una caída libre quedan fuera de servicio (GS-101 §5.5 n).',
        ref: NORMA.eri_fuera,
      })
    ) {
      acierto(2, 'Equipo de la caída fuera de servicio');
    } else {
      falta(6, 'Se dejó en servicio el equipo que sufrió una caída', NORMA.eri_fuera);
    }
    ui.callarDialogo();
  }
  async function W() {
    h();
    let $ = u.grupoAmb;
    await mundo.irCamara([1.8, 3.6, f().z + 7.6], [-5, 1.2, f().z + 2.6], 1.6);
    await ui.decir(
      'Marta',
      '<b>Basado en un caso real del ICE (2026)</b>: una persona cayó desde una escalera, a unos 4 m. Tenía el equipo de altura, pero no lo usó: sin línea de vida ni carrito, y el portaganchos plástico se rompió al moverse de lado. Hubo lesiones graves.',
    );
    $.visible = true;
    $.position.x = -34;
    sonidos.bocina();
    await transicion(3.2, ne => {
      $.position.x = -34 + (Sx.x + 34) * CURVAS.suave(ne);
    });
    sonidos.alerta();
    await ui.decir(
      'Marta',
      'En el caso real, <b>compañeros activaron el 9-1-1</b> y dieron atención en el sitio mientras llegaba la ayuda. La ayuda tarda en llegar: por eso el 9-1-1 se llama de inmediato y el área se despeja.',
    );
    await ui.decir(
      'Marta',
      'Esta jornada no cierra el tema: <i>contenido en revisión por Salud Ocupacional</i>. Recuerda: lo que pasa de <b>12 m</b> es muy crítico (GS-101 §5.7 d).',
    );
    acierto(2, 'Lección del caso: 9-1-1 de inmediato, área despejada y equipo fuera de servicio');
    ui.callarDialogo();
  }
  function ue() {
    D();
    u.errarUsado = false;
    u.grupoAmb = v();
    d.add(u.grupoAmb);
    mundo.escalera.poner(l_);
    mundo.escalera.est.montada = true;
    mundo.ciudad.grupo.traverse($ => {
      if (
        $.isMesh &&
        $.geometry?.type === 'BoxGeometry' &&
        Math.abs($.position.x + 17) < 0.01 &&
        Math.abs($.position.y - 3) < 0.01 &&
        Math.abs($.position.z - 2) < 0.01
      ) {
        $.visible = false;
        u.cartel = $;
      }
    });
  }
  function D() {
    h();
    if (u.grupoAmb) {
      d.remove(u.grupoAmb);
      V(u.grupoAmb);
      u.grupoAmb = null;
    }
    if (u.cartel) {
      u.cartel.visible = true;
      u.cartel = null;
    }
    if (peaton) {
      peaton.raiz.visible = false;
    }
    if (mundo.escalera.est.montada) {
      mundo.escalera.est.montada = false;
      mundo.escalera.enRack();
    }
    mundo.quitarConos();
  }
  function V($) {
    $.traverse(ne => {
      ne.geometry?.dispose();
      [].concat(ne.material ?? []).forEach(be => be.dispose?.());
    });
  }
  function re() {
    return [
      {
        pos: mundo.escalera.posPeldano(19).add(Ao(0, 0.6, 0)),
        texto: 'Revisa la línea de vida antes de subir',
      },
      {
        pos: m().add(Ao(0, 1.2, 0)),
        texto: 'Zona del accidente: sin personas dentro',
      },
    ];
  }
  return {
    pasos: {
      planificar: T,
      epp: E,
      kit: z,
      sistema: x,
      observar: S,
      caida: A,
      despejar: k,
      distancia: P,
      llamar: B,
      victima: F,
      terceros: Z,
      reportar: J,
      cierre: W,
    },
    centroArea: () => f(),
    peligros: re,
    preparar: ue,
    limpiar: D,
  };
}
export { crearNivelEri };
