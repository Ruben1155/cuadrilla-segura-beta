import {
  CircleGeometry,
  CylinderGeometry,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  RingGeometry,
  Vector3,
} from 'three';
import { alCuadro, animar, esperar, reloj } from '../motor/reloj.js';
import { crearLote } from '../graficos/geometria.js';
import { CAMION } from '../escena/camion.js';
import { CAM_Z } from '../escena/mundo.js';
import { NORMA } from '../datos/normativa.js';
const G_ = {
  24: {
    largo: 7.32,
    maxUso: 6.42,
  },
  28: {
    largo: 8.53,
    maxUso: 7.63,
  },
  30: {
    largo: 9.14,
    maxUso: 8.24,
  },
  32: {
    largo: 9.75,
    maxUso: 8.85,
  },
};
const H_ = (a, e) => !!G_[a] && e <= G_[a].maxUso;
const Mu = Math.PI * 2;
const gm = a => ((a % Mu) + Mu) % Mu;
function q_(a, e = null) {
  if (a.length < 4) {
    return false;
  }
  let t = a.map(gm).sort((o, r) => o - r);
  let n = e ? gm(e[1] - e[0]) : 0;
  let i = 0;
  t.forEach((o, r) => {
    let l = (r + 1 < t.length ? t[r + 1] : t[0] + Mu) - o;
    if (n && gm(e[0] - o) < l && gm(e[1] - o) < l) {
      l -= n;
    }
    i = Math.max(i, l);
  });
  return i <= Math.PI * 0.72;
}
function V_(a, e, t, n = 2) {
  let i = null;
  let o = null;
  for (let r = 0; r < 720; r++) {
    let s = (r * Mu) / 720;
    let l = a + n * Math.cos(s);
    let c = e + n * Math.sin(s);
    if (l >= t.x0 && l <= t.x1 && c >= t.z0 && c <= t.z1) {
      if (i === null) {
        i = s;
      }
      o = s;
    }
  }
  if (i === null) {
    return null;
  } else {
    return [i, o];
  }
}
const $_ = (a, e, t, n = 0) => e >= a.x0 - n && e <= a.x1 + n && t >= a.z0 - n && t <= a.z1 + n;
const ti = (a, e, t) => new Vector3(a, e, t);
const Bx = a => a.toFixed(1).replace('.', ',');
const wu = 0.3;
const d4 = 24;
const jx = MathUtils.degToRad(75);
const Tu = 18;
const u4 = (Tu + 1) * wu;
const p4 = 0.25;
const W_ = 5.8;
const X_ = 0.5;
const xm = CAM_Z;
const bm = {
  x: 0.95,
  y: 2.42,
};
const f4 = Tu - 2;
const h4 = [13, 15];
const vm = 2;
const m4 = 4.5;
const Au = (a, e) => a.clone().add(ti(0, Math.sin(jx) * e, -Math.cos(jx) * e));
const Nx = (a, e) => Au(e, Math.max(0, a) * wu).add(ti(0, 0.02, 0.1));
const Y_ = (a, e, t) => ti(a.x + e * Math.cos((t * Math.PI) / 180), 0, a.z + e * Math.sin((t * Math.PI) / 180));
const Ox = a => {
  a.updateMatrixWorld(true);
  a.traverse(e => {
    e.matrixAutoUpdate = false;
  });
};
function g4(a) {
  let e = crearLote();
  let t = new MeshStandardMaterial({
    color: 15909424,
    roughness: 0.5,
    metalness: 0.1,
  });
  let n = (o, r, s) => {
    let l = r.clone().sub(o);
    let c = new Matrix4().compose(
      o.clone().add(r).multiplyScalar(0.5),
      new Quaternion().setFromUnitVectors(ti(0, 1, 0), l.clone().normalize()),
      ti(1, 1, 1),
    );
    e.add(new CylinderGeometry(s, s, l.length(), 6), t, c);
  };
  let i = Au(a, u4);
  for (let o of [-0.22, 0.22]) {
    n(a.clone().add(ti(o, 0, 0)), i.clone().add(ti(o, 0, 0)), 0.025);
  }
  for (let o = 1; o <= Tu; o++) {
    let r = Au(a, o * wu);
    n(r.clone().add(ti(-0.22, 0, 0)), r.clone().add(ti(0.22, 0, 0)), 0.016);
  }
  return e.construir();
}
function Z_(a) {
  a.traverse(e => {
    e.geometry?.dispose();
    [].concat(e.material ?? []).forEach(t => {
      t.map?.dispose();
      t.dispose();
    });
  });
}
function crearNivelMediovano({ mundo, ui, falta, acierto, SUELO }) {
  let { jugador } = mundo.personas;
  let r = mundo.escena;
  let s = () => -mundo.vano / 2;
  let l = p4 + 0.05 + (W_ - X_ - SUELO) / Math.tan(jx);
  let c = () => ti(s(), SUELO, l);
  let d = () => {
    let F = jugador.raiz.position;
    return [ti(F.x - 6.2, F.y + 2.8, F.z + 0.7), ti(F.x, F.y + 0.9, F.z)];
  };
  let p = () => {
    m.seguir = alCuadro(() => {
      let [F, Z] = d();
      mundo.controles.target.lerp(Z, 0.08);
      mundo.camara.position.lerp(F, 0.04);
    });
  };
  let u = () => {
    m.seguir?.();
    m.seguir = null;
  };
  let f = () => ({
    x0: s() - 3,
    x1: s() + 3,
    z0: xm - 1.45,
    z1: xm + 1.45,
  });
  let m = {
    errarUsado: false,
    escalera: null,
    visuales: [],
    cuerdas: [],
    ocultos: null,
    camion: null,
    peldano: -1,
    seguir: null,
  };
  let v = () => !!ui.estado.auto && !!ui.estado.errar;
  function g(F) {
    if (!v()) {
      return ui.preguntar(F);
    }
    let Z = F.opciones.find(W => !W.ok);
    let J = ui.preguntar(F);
    setTimeout(() => {
      [...document.querySelectorAll('.modal .opcion')].find(ue => ue.textContent.includes(Z.t))?.click();
    }, 500 / reloj.velocidad);
    return J;
  }
  async function h(F, { falla, logro, puntos = 4 }) {
    let ue = await g(F);
    if (ue) {
      acierto(2, logro);
    } else {
      falta(puntos, falla, F.ref);
    }
    return ue;
  }
  function _() {
    y();
    m.errarUsado = false;
    m.camion = {
      x: mundo.camion.grupo.position.x,
      z: mundo.camion.grupo.position.z,
      psi: mundo.camion.grupo.rotation.y,
    };
    m.escalera = g4(c());
    m.escalera.visible = false;
    r.add(m.escalera);
    Ox(m.escalera);
    m.ocultos = [mundo.escalera.grupo.visible, mundo.escalera.segunda.visible];
    mundo.escalera.grupo.visible = false;
    mundo.escalera.segunda.visible = false;
    mundo.tenderFibra(W_, X_);
  }
  function M() {
    m.cuerdas.forEach(F => F.quitar());
    m.cuerdas = [];
    m.visuales.forEach(F => {
      r.remove(F);
      Z_(F);
    });
    m.visuales = [];
  }
  function y() {
    u();
    mundo.quitarConos();
    M();
    if (m.escalera) {
      r.remove(m.escalera);
      Z_(m.escalera);
      m.escalera = null;
    }
    if (m.ocultos) {
      [mundo.escalera.grupo.visible, mundo.escalera.segunda.visible] = m.ocultos;
      m.ocultos = null;
    }
    if (m.camion) {
      mundo.poseCamion(m.camion.x, m.camion.z, m.camion.psi);
      m.camion = null;
    }
  }
  async function T() {
    let F = c();
    m.escalera.visible = true;
    await mundo.irCamara([F.x - 4, F.y + 2.6, F.z + 6], [F.x, F.y + 2.6, F.z - 1], 1.4);
    await ui.decir(
      'Marta',
      'La escalera es de <b>24 pies (7,32 m)</b>. Se revisa <b>cada vez que se usa</b>, antes de subir. Luego hay que ver si llega.',
    );
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Escalera · GS-101 §5.6.4 c), l), t) y u)',
          titulo: '¿Qué revisas antes de subir?',
          texto: 'Marca lo que sí se revisa.',
          items: [
            {
              t: 'Peldaños sin doblar ni dañados',
              mal: true,
            },
            {
              t: 'Uniones ajustadas y largueros sin fisuras',
              mal: true,
            },
            {
              t: 'Peldaños limpios, sin desechos ni derrames',
              mal: true,
            },
            {
              t: 'Patas sobre terreno firme, niveladas y sin calzas',
              mal: true,
            },
            {
              t: 'El color de la escalera',
              mal: false,
            },
            {
              t: 'La marca del fabricante',
              mal: false,
            },
          ],
          explicacion:
            'Antes de subir: peldaños, uniones, largueros, limpieza y patas sobre terreno firme, sin calzas (GS-101 §5.6.4 c, l, t y u).',
          ref: NORMA.mv_inspeccion,
        })
      ).ok
    ) {
      acierto(3, 'Escalera revisada antes de usarla');
    } else {
      falta(4, 'Escalera sin revisar por completo antes de usarla', NORMA.mv_inspeccion);
    }
    let J = mundo.yFibraEn(F.x);
    await h(
      {
        kicker: 'Escalera · Tabla N° 2',
        titulo: `El cable a medio vano queda a ${Bx(J)} m. \xBFEsta escalera sirve?`,
        opciones: [
          {
            t: `S\xED: de 24 pies, la altura m\xE1xima de uso es 6,42 m, y el cable queda a ${Bx(J)} m`,
            ok: H_(d4, J),
          },
          {
            t: 'No: mide 7,32 m, y una escalera de ese largo no llega a ningún cable',
            ok: false,
          },
          {
            t: 'Sí, cualquier escalera sirve si el camión está cerca',
            ok: false,
          },
        ],
        explicacion:
          'La Tabla N° 2 (§5.6.4 f) da la altura máxima de uso de cada escalera: 6,42 m para la de 24 pies. Sirve hasta esa altura.',
        ref: NORMA.mv_tabla2,
      },
      {
        falla: 'Altura de la escalera mal leída en la Tabla N° 2',
        logro: 'Escalera de 24 pies: sirve hasta 6,42 m, por encima del cable',
        puntos: 5,
      },
    );
  }
  async function E() {
    mundo.quitarConos();
    await h(
      {
        kicker: 'Camión · GS-101 §5.8 e)',
        titulo: 'No hay poste en el medio del vano. ¿Dónde se estaciona el camión?',
        opciones: [
          {
            t: 'Bajo el vano, del lado de la calle, en un lugar seguro y señalizado',
            ok: true,
          },
          {
            t: 'Junto a un poste, para tener la escalera más cerca',
            ok: false,
          },
          {
            t: 'En medio de la calle, con las luces de emergencia y sin señalizar',
            ok: false,
          },
        ],
        explicacion:
          'A medio vano el camión es el apoyo. Se estaciona en un lugar seguro y se señaliza (GS-101 §5.8 e). Junto al poste ya no sería medio vano.',
        ref: NORMA.mv_camion,
      },
      {
        falla: 'Camión estacionado donde no es seguro o no es medio vano',
        logro: 'Camión bajo el vano, en un lugar seguro',
        puntos: 5,
      },
    );
    mundo.poseCamion(s(), xm, 0);
    await ui.decir('Marta', 'El camión queda <b>bajo el vano</b>. Desde aquí se apoya la escalera.');
  }
  async function z() {
    let F = c();
    let Z = f();
    let J = [];
    let W = new Mesh(
      new RingGeometry(vm - 0.03, vm + 0.03, 64),
      new MeshBasicMaterial({
        color: 15026253,
        transparent: true,
        opacity: 0.8,
      }),
    );
    W.rotation.x = -Math.PI / 2;
    W.position.set(F.x, SUELO + 0.01, F.z);
    r.add(W);
    m.visuales.push(W);
    Ox(W);
    let ue = new Mesh(
      new CircleGeometry(0.25, 24),
      new MeshBasicMaterial({
        color: 16766503,
        transparent: true,
        opacity: 0.8,
      }),
    );
    ue.rotation.x = -Math.PI / 2;
    ue.position.set(F.x, SUELO + 0.012, F.z);
    r.add(ue);
    m.visuales.push(ue);
    Ox(ue);
    await mundo.irCamara([F.x + 4, F.y + 8, F.z - 5.5], [F.x, F.y, F.z - 0.2], 1.6);
    await ui.decir(
      'Marta',
      'Cierra el área: <b>conos a 2 m o más de la base de la escalera</b>, por todos los lados. Del lado del camión, el camión ya hace de barrera. La zona de trabajo va con conos alrededor.',
    );
    ui.instruccion('Haz clic en el suelo para poner los conos (mínimo 4), fuera del camión y a 2 m o más de la base.');
    let D = () => q_(J, V_(F.x, F.z, Z, vm));
    await new Promise(V => {
      let re = false;
      let $ = I => {
        if (re) {
          return;
        }
        if ($_(Z, I.x, I.z, 0.25)) {
          return ui.toast('Ahí está el camión: los conos van fuera de él', 'info');
        }
        let H = Math.hypot(I.x - F.x, I.z - F.z);
        if (H > m4) {
          return ui.toast('Demasiado lejos: acerca el cono al área de trabajo', 'info');
        }
        mundo.ponerCono(I.x, I.z);
        if (H < vm) {
          falta(2, `Cono a ${Bx(H)} m de la escalera: el per\xEDmetro m\xEDnimo es de 2 m`, NORMA.mv_senalizacion);
          return ui.toast('Ese cono queda a menos de 2 m de la escalera', 'info');
        }
        J.push(Math.atan2(I.z - F.z, I.x - F.x));
        if (D()) {
          ne();
        }
      };
      let ne = () => {
        if (!re) {
          re = true;
          be();
          acierto(3, 'Área cerrada con conos, a 2 m o más de la escalera');
          V();
        }
      };
      let be = mundo.clicsEnSuelo($);
      if (ui.estado.auto) {
        (async () => {
          if (v()) {
            await esperar(0.4);
            $(Y_(F, 1.2, 270));
          }
          for (let I of [200, 250, 300, 350]) {
            await esperar(0.35);
            $(Y_(F, 2.4, I));
          }
        })();
      }
    });
    ui.callarDialogo();
  }
  async function x() {
    let F = c();
    await mundo.irCamara([F.x + 2, F.y + 6.5, F.z - 6], [F.x + 0.3, F.y + 1.6, F.z + 1], 1.6);
    await ui.decir(
      'Marta',
      'No hay poste: el <b>camión es el apoyo</b>. La cuerda va a <b>dos puntos del vehículo</b>: el pantógrafo (el rack del techo) y el eje de una llanta.',
    );
    let Z = (I, H, w) => mundo.camionMundo(ti(I, H, w));
    let J = () => Z(CAMION.espejo.x, CAMION.espejo.y, -CAMION.espejo.z);
    let W = {
      eje_del: Z(-2.15, 0.44, -1),
      eje_tra: Z(1.95, 0.44, -1),
    };
    let ue = [
      {
        id: 'pant',
        pos: Z(bm.x, bm.y, -1),
        texto: 'Riel del pantógrafo (rack del techo)',
      },
      {
        id: 'cabina',
        pos: Z(CAMION.cabina.x, CAMION.cabina.y, CAMION.cabina.z),
        texto: 'Techo de la cabina',
      },
      {
        id: 'espejo',
        pos: J(),
        texto: 'Espejo lateral',
      },
    ];
    let D = [
      {
        id: 'eje_del',
        pos: W.eje_del.clone(),
        texto: 'Eje de la llanta delantera',
      },
      {
        id: 'eje_tra',
        pos: W.eje_tra.clone(),
        texto: 'Eje de la llanta trasera',
      },
      {
        id: 'espejo',
        pos: J(),
        texto: 'Espejo lateral',
      },
    ];
    let V = v() && !m.errarUsado;
    if (V) {
      m.errarUsado = true;
    }
    if (
      (await mundo.elegirEn3D(ue, {
        auto: ui.estado.auto ? (V ? 'cabina' : 'pant') : null,
      })) === 'pant'
    ) {
      acierto(2, 'La cuerda va al pantógrafo, por detrás de sus rieles');
    } else {
      falta(
        4,
        'Ese punto no es el pantógrafo: el amarre va al pantógrafo y al eje (GS-101 §5.6.6)',
        NORMA.mv_dos_puntos,
      );
    }
    let $ = await mundo.elegirEn3D(D, {
      auto: ui.estado.auto ? 'eje_tra' : null,
    });
    if ($ === 'eje_del' || $ === 'eje_tra') {
      acierto(2, 'Segundo punto: el eje de una llanta');
    } else {
      falta(4, 'Ese punto no es un eje de llanta: el amarre se repite en el eje (GS-101 §5.6.6)', NORMA.mv_dos_puntos);
    }
    if (
      (
        await ui.seleccionMultiple({
          kicker: 'Amarre · nudos · GS-101 §5.6.6',
          titulo: '¿Qué nudos lleva el amarre a medio vano?',
          texto: 'Marca los que pide el GS-101 para cada punto.',
          items: [
            {
              t: 'Nudo ocho aplicado: da tensión a la cuerda',
              mal: true,
            },
            {
              t: 'Pata de chancho (nudo ballestrinque): termina el amarre',
              mal: true,
            },
            {
              t: 'Nudo alondra',
              mal: false,
            },
            {
              t: 'Nudo gaza simple (de camionero)',
              mal: false,
            },
            {
              t: 'Nudo ocho en línea',
              mal: false,
            },
          ],
          explicacion:
            'A medio vano: nudo ocho aplicado para tensar y pata de chancho para terminar, en cada punto (§5.6.6). Alondra, gaza y 8 en línea son del amarre a poste (§5.6.5 c).',
          ref: NORMA.mv_nudos,
        })
      ).ok
    ) {
      acierto(3, 'Nudos del amarre: ocho aplicado y pata de chancho');
    } else {
      falta(5, 'Nudos del amarre que no son los de medio vano', NORMA.mv_nudos);
    }
    let be = (I, H) => {
      let w = Au(F, I).add(ti(Math.sign(H.x - F.x) * 0.22, 0, 0.02));
      return mundo.tuboTemporal(
        [
          w,
          w
            .clone()
            .lerp(H, 0.5)
            .add(ti(0, -0.18, 0)),
          H,
        ],
        15887133,
        0.022,
      );
    };
    m.cuerdas.push(be(wu * 9, Z(bm.x, bm.y, -1)));
    m.cuerdas.push(be(wu, W[$] ?? W.eje_tra));
    await ui.decir(
      'Marta',
      'Dos puntos, dos nudos iguales. <b>La escalera queda sujeta al vehículo</b>, lista para subir.',
    );
  }
  async function S() {
    let F = c();
    mundo.colocar(jugador, F.x, F.z + 0.45, Math.PI, SUELO);
    mundo.pose(jugador, 'escalar', 0);
    await h(
      {
        kicker: 'Subida · GS-101 §5.6.6',
        titulo: '¿Cómo subes por la escalera a medio vano?',
        opciones: [
          {
            t: 'Con la cuerda de seguridad sujetada a la escalera, de frente y con tres puntos de apoyo',
            ok: true,
          },
          {
            t: 'Con la cuerda en el hombro, sin sujetarla a la escalera',
            ok: false,
          },
          {
            t: 'Con las dos manos llenas de herramientas',
            ok: false,
          },
        ],
        explicacion:
          'Para subir y bajar, la cuerda de seguridad va sujetada a la escalera (GS-101 §5.6.6). Se sube de frente y con tres puntos de apoyo (§5.6.4 j).',
        ref: NORMA.mv_subida,
      },
      {
        falla: 'Subida sin la cuerda de seguridad sujetada a la escalera',
        logro: 'Subida con la cuerda de seguridad sujetada a la escalera',
        puntos: 6,
      },
    );
    let [Z, J] = d();
    await mundo.irCamara(Z.toArray(), J.toArray(), 1.2);
    p();
    m.peldano = await ui.escalada({
      total: Tu,
      inicio: -1,
      zona: h4,
      prohibido: f4,
      titulo: 'Sube hasta la altura del cable',
      textoFijar: 'Estoy a la altura del cable',
      alMover: W => {
        jugador.raiz.position.copy(Nx(W, F));
        mundo.fase(jugador, Math.PI / 2);
      },
      alProhibido: () => falta(5, 'Subiste a los tres peldaños superiores de la escalera', NORMA.mv_tres),
    });
    u();
    ui.callarDialogo();
  }
  async function A() {
    let F = c();
    jugador.raiz.position.copy(Nx(m.peldano, F));
    mundo.pose(jugador, 'trabajar');
    await mundo.irCamara([F.x - 6.5, F.y + 5.3, F.z + 1.8], [F.x, F.y + 4.95, F.z - 1], 1.2);
    await h(
      {
        kicker: 'Trabajo en el cable · GS-101 §5.6.4 Tabla N° 2',
        titulo: 'El cable queda a esta altura. ¿Hasta qué peldaño trabajas?',
        opciones: [
          {
            t: 'Hasta el peldaño que alcanza el cable, sin llegar a los tres superiores',
            ok: true,
          },
          {
            t: 'Hasta el último, para alcanzar mejor',
            ok: false,
          },
          {
            t: 'En el tercero de arriba, si el cable queda alto',
            ok: false,
          },
        ],
        explicacion:
          'En toda escalera se prohíbe usar los tres peldaños superiores (GS-101 §5.6.4, nota de la Tabla N° 2). Si el cable queda alto, se cambia la escalera.',
        ref: NORMA.mv_tres,
      },
      {
        falla: 'Se trabaja en los tres peldaños superiores',
        logro: 'Trabajo desde un peldaño seguro, debajo de los tres superiores',
        puntos: 6,
      },
    );
    await h(
      {
        kicker: 'Trabajo en el cable · GS-101 §5.6.4 k)',
        titulo: 'Las herramientas tienen que subir al cable. ¿Cómo?',
        opciones: [
          {
            t: 'Con bolso, mecate o cuerda',
            ok: true,
          },
          {
            t: 'En la mano, con las dos manos ocupadas',
            ok: false,
          },
          {
            t: 'Metidas en el bolsillo del pantalón',
            ok: false,
          },
        ],
        explicacion:
          'Los materiales y herramientas se suben o bajan con bolso, mecate o cuerda (GS-101 §5.6.4 k). Las manos quedan libres para sujetarse.',
        ref: NORMA.mv_herramientas,
      },
      {
        falla: 'Herramientas subidas en la mano o en el bolsillo',
        logro: 'Herramientas subidas con bolso o cuerda',
        puntos: 4,
      },
    );
    await ui.decir('Marta', 'Trabajo hecho en el cable. <b>La cuerda sigue sujeta a la escalera</b>.');
  }
  async function k() {
    let F = c();
    await h(
      {
        kicker: 'Descenso · GS-101 §5.6.4 j)',
        titulo: '¿Cómo bajas?',
        opciones: [
          {
            t: 'De frente, con tres puntos de apoyo y la cuerda sujetada a la escalera',
            ok: true,
          },
          {
            t: 'De espaldas, para ver el suelo',
            ok: false,
          },
          {
            t: 'Saltando los últimos peldaños',
            ok: false,
          },
        ],
        explicacion:
          'Se baja de frente a la escalera, con tres puntos de apoyo y la cuerda de seguridad sujetada a ella (GS-101 §5.6.4 j y §5.6.6).',
        ref: NORMA.mv_bajada,
      },
      {
        falla: 'Descenso de espaldas o saltando',
        logro: 'Descenso de frente, con tres puntos de apoyo',
        puntos: 5,
      },
    );
    p();
    await ui.escalada({
      total: Tu,
      inicio: m.peldano,
      bajar: true,
      titulo: 'Baja de frente, con tres puntos de apoyo',
      alMover: Z => {
        jugador.raiz.position.copy(Nx(Z, F));
        mundo.fase(jugador, Math.PI / 2);
      },
    });
    u();
    ui.callarDialogo();
    mundo.colocar(jugador, F.x, F.z + 0.45, Math.PI, SUELO);
    mundo.pose(jugador, 'idle');
  }
  async function P() {
    await h(
      {
        kicker: 'Orden · GS-101 §5.6.4 h)',
        titulo: 'Hay que mover la escalera. ¿Quién puede hacerlo?',
        opciones: [
          {
            t: 'Nadie, mientras haya una persona sobre ella',
            ok: true,
          },
          {
            t: 'Se mueve despacio, si un compañero la sostiene',
            ok: false,
          },
          {
            t: 'Cualquiera, mientras la persona de arriba se agarre',
            ok: false,
          },
        ],
        explicacion: 'La escalera no se mueve ni se extiende mientras haya personal sobre ella (GS-101 §5.6.4 h).',
        ref: NORMA.mv_mover,
      },
      {
        falla: 'Escalera movida con personal encima',
        logro: 'Escalera sin mover mientras había personal sobre ella',
        puntos: 6,
      },
    );
    await h(
      {
        kicker: 'Orden · GS-101 §5.6.4 a) y d)',
        titulo: '¿Cómo se guarda la escalera?',
        opciones: [
          {
            t: 'Entre dos, depositándola sin tirarla, y con los peldaños limpios',
            ok: true,
          },
          {
            t: 'Se tira al suelo, para ahorrar tiempo',
            ok: false,
          },
          {
            t: 'Se deja tirada junto a los conos',
            ok: false,
          },
        ],
        explicacion:
          'La escalera se maneja entre dos y se deposita, no se tira; los desechos de los peldaños se limpian (GS-101 §5.6.4 a y d).',
        ref: NORMA.mv_guardar,
      },
      {
        falla: 'Escalera tirada al guardarla',
        logro: 'Escalera guardada entre dos, sin tirarla',
        puntos: 4,
      },
    );
    m.escalera.visible = false;
    M();
    for (let F of [...mundo.conos]) {
      await animar(
        F.scale,
        {
          x: 0.01,
          y: 0.01,
          z: 0.01,
        },
        0.15,
      );
    }
    mundo.quitarConos();
    await ui.decir(
      'Marta',
      'Escalera guardada <b>entre dos</b>, conos recogidos y el sitio limpio. Así se cierra un medio vano.',
    );
  }
  return {
    pasos: {
      escalera: T,
      camion: E,
      senalizar: z,
      amarre: x,
      ascenso: S,
      trabajo: A,
      descenso: k,
      orden: P,
    },
    centroArea: () => c(),
    peligros: () => [
      {
        pos: Au(c(), 3.5),
        texto: 'Sube con la cuerda de seguridad sujetada a la escalera',
      },
      {
        pos: ti(s(), 1.2, xm + 2.1),
        texto: 'Calle con tránsito: la zona va con conos',
      },
    ],
    preparar: _,
    limpiar: y,
  };
}
export { crearNivelMediovano };
