import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Euler,
  Group,
  LineCurve3,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RingGeometry,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
} from 'three';
import { CONDICIONES_ANTES_DE_SUBIR, CONDICIONES_POSTE, REF_POSTE } from '../datos/inspeccion-poste.js';
import { PELIGROS } from '../datos/peligros.js';
import { elegirOpcion } from '../ui/opciones.js';
const Ko = (a, e, t) => new Vector3(a, e, t);
const jE = 0.14;
const wo = {
  anterior: 'el poste anterior',
  local: 'el poste local',
  posterior: 'el poste posterior',
  tendido: 'el tendido entre postes',
};
const m5 = {
  c: Ko(0.45, 5.2, 0.3),
  g: Ko(0.62, 1.6, 0.23),
  h: Ko(0.45, 3.4, 0.26),
};
const g5 = a =>
  ['anterior', 'local', 'posterior', 'tendido'].flatMap(e =>
    a.inspeccion[e].fallas.map(t => ({
      el: e,
      falla: t,
    })),
  );
function x5(a, e) {
  let o = document.createElement('canvas');
  o.width = 256;
  o.height = 2048;
  let r = o.getContext('2d');
  let s = a ? 7 : 11;
  let l = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let c = u => (1 - u / 9.4) * 2048;
  let d = u => {
    u(0);
    u(256);
  };
  if (a) {
    r.fillStyle = '#7A5232';
    r.fillRect(0, 0, 256, 2048);
    for (let f = 0; f < 160; f++) {
      r.strokeStyle = `rgba(${l() < 0.5 ? '40,24,12' : '150,110,72'},${0.12 + l() * 0.2})`;
      r.lineWidth = 1 + l() * 2.5;
      let m = l() * 256;
      r.beginPath();
      r.moveTo(m, 0);
      for (let v = 0; v <= 2048; v += 64) {
        r.lineTo(m + Math.sin(v * 0.01 + f) * 3, v);
      }
      r.stroke();
    }
    for (let f = 0; f < 9; f++) {
      let m = l() * 256;
      let v = l() * 2048;
      r.fillStyle = 'rgba(45,26,12,.55)';
      r.beginPath();
      r.ellipse(m, v, 5 + l() * 5, 9 + l() * 8, 0, 0, 7);
      r.fill();
    }
    let u = r.createLinearGradient(0, 0, 0, 716.8);
    u.addColorStop(0, 'rgba(150,150,140,.35)');
    u.addColorStop(1, 'rgba(150,150,140,0)');
    r.fillStyle = u;
    r.fillRect(0, 0, 256, 716.8);
  } else {
    r.fillStyle = '#A7AFB7';
    r.fillRect(0, 0, 256, 2048);
    for (let u = 0; u < 90; u++) {
      r.fillStyle = `rgba(${l() < 0.5 ? '255,255,255' : '60,66,72'},${0.04 + l() * 0.07})`;
      r.fillRect(l() * 256, 0, 1 + l() * 3, 2048);
    }
    r.fillStyle = 'rgba(70,76,82,.6)';
    r.fillRect(0, c(4.7) - 2, 256, 4);
  }
  if (e.includes('g')) {
    let u = c(1.6);
    d(f => {
      r.fillStyle = '#A88560';
      r.beginPath();
      for (let v = 0; v < 6.3; v += 0.3) {
        let g = 1 + l() * 0.25;
        r.lineTo(f + Math.cos(v) * 78 * g, u + Math.sin(v) * 120 * g);
      }
      r.fill();
      let m = r.createRadialGradient(f, u, 8, f, u, 95);
      m.addColorStop(0, '#120A05');
      m.addColorStop(0.7, '#2E1C0E');
      m.addColorStop(1, 'rgba(46,28,14,0)');
      r.fillStyle = m;
      r.beginPath();
      for (let v = 0; v < 6.3; v += 0.25) {
        let g = 0.8 + l() * 0.25;
        r.lineTo(f + Math.cos(v) * 66 * g, u + Math.sin(v) * 104 * g);
      }
      r.fill();
      r.strokeStyle = 'rgba(170,135,95,.8)';
      r.lineWidth = 1.5;
      for (let v = 0; v < 40; v++) {
        let g = l() * 6.3;
        let h = f + Math.cos(g) * 60;
        let _ = u + Math.sin(g) * 96;
        r.beginPath();
        r.moveTo(h, _);
        r.lineTo(h - Math.cos(g) * 14, _ - Math.sin(g) * 14 + 6);
        r.stroke();
      }
      for (let v = 0; v < 26; v++) {
        let g = l() * 6.3;
        let h = 1.05 + l() * 0.4;
        r.fillStyle = l() < 0.5 ? 'rgba(235,232,215,.9)' : 'rgba(150,170,110,.85)';
        r.beginPath();
        r.arc(f + Math.cos(g) * 70 * h, u + Math.sin(g) * 110 * h, 2 + l() * 4, 0, 7);
        r.fill();
      }
      for (let [v, g, h] of [
        [-36, 3.4, 0.5],
        [30, 3, 0.7],
        [6, 2.6, 2],
      ]) {
        r.strokeStyle = '#0E0804';
        r.lineWidth = 5;
        r.beginPath();
        let _ = f + v;
        r.moveTo(_, c(g));
        for (let M = g; M > h; M -= 0.08) {
          _ += (l() - 0.5) * 6;
          r.lineTo(_, c(M));
        }
        r.stroke();
      }
    });
  }
  if (e.includes('h')) {
    let u = c(3.4);
    d(f => {
      for (let m = 0; m < 70; m++) {
        let v = f + (l() - 0.5) * 150;
        let g = u + (l() - 0.5) * 260;
        let h = 14 + l() * 34;
        let _ = ['139,58,14', '163,74,18', '181,101,29', '107,42,10', '194,122,58'][m % 5];
        let M = r.createRadialGradient(v, g, 1, v, g, h);
        M.addColorStop(0, `rgba(${_},.95)`);
        M.addColorStop(1, `rgba(${_},0)`);
        r.fillStyle = M;
        r.fillRect(v - h, g - h, h * 2, h * 2);
      }
      for (let m = 0; m < 26; m++) {
        let v = f + (l() - 0.5) * 140;
        let g = u + 40 + l() * 80;
        let h = 80 + l() * 220;
        let _ = r.createLinearGradient(0, g, 0, g + h);
        _.addColorStop(0, 'rgba(140,60,18,.8)');
        _.addColorStop(1, 'rgba(140,60,18,0)');
        r.fillStyle = _;
        r.fillRect(v, g, 2 + l() * 3, h);
      }
      for (let m = 0; m < 60; m++) {
        r.fillStyle = 'rgba(214,150,90,.8)';
        r.fillRect(f + (l() - 0.5) * 130, u + (l() - 0.5) * 220, 2 + l() * 3, 2 + l() * 3);
      }
      for (let [m, v, g] of [
        [-22, -50, 20],
        [26, 10, 16],
        [-6, 70, 13],
      ]) {
        let h = f + m;
        let _ = u + v;
        r.fillStyle = '#5A220A';
        r.beginPath();
        for (let M = 0; M < 6.3; M += 0.35) {
          let y = 1.25 + l() * 0.3;
          r.lineTo(h + Math.cos(M) * g * y, _ + Math.sin(M) * g * 1.2 * y);
        }
        r.fill();
        r.fillStyle = '#050505';
        r.beginPath();
        for (let M = 0; M < 6.3; M += 0.35) {
          let y = 0.85 + l() * 0.3;
          r.lineTo(h + Math.cos(M) * g * y, _ + Math.sin(M) * g * 1.2 * y);
        }
        r.fill();
      }
    });
  }
  let p = new CanvasTexture(o);
  p.colorSpace = SRGBColorSpace;
  p.anisotropy = 4;
  return p;
}
function crearNivelPoste({ mundo, ui, falta, acierto }) {
  let { reg, vaciar, fijarArbol } = mundo.recursos;
  let s = () => document.getElementById('juego') ?? document.body;
  let l = {
    grupo: null,
    cinta: null,
    poles: {},
    hayFallas: false,
    errado: {
      presion: false,
      clasif: false,
      veredicto: false,
      dictamen: false,
    },
  };
  let c = 0.42;
  function d(E, z, x) {
    let S = new Group();
    S.position.set(x, 0, 0);
    let A = z.material === 'madera';
    let k = z.fallas.includes('c');
    let P = new Group();
    P.rotation.z = k ? jE : 0;
    S.add(P);
    let B = new Mesh(
      reg(new CylinderGeometry(0.13, 0.17, 9.4, 24)),
      reg(
        new MeshStandardMaterial({
          map: reg(x5(A, z.fallas)),
          roughness: A ? 0.92 : 0.5,
          metalness: A ? 0 : 0.45,
        }),
      ),
    );
    B.position.y = 4.7;
    B.castShadow = true;
    P.add(B);
    let F = new Mesh(
      reg(new BoxGeometry(2.2, 0.12, 0.12)),
      reg(
        new MeshStandardMaterial({
          color: A ? 7031342 : 8026746,
        }),
      ),
    );
    F.position.y = 8.7;
    P.add(F);
    let Z = new Mesh(
      reg(new TubeGeometry(new LineCurve3(Ko(0, 6.4, 0.12), Ko(1.9, 0, -1.6)), 2, 0.012, 4)),
      reg(
        new MeshStandardMaterial({
          color: 2764081,
        }),
      ),
    );
    S.add(Z);
    for (let D of z.fallas) {
      if (D !== 'c' && D !== 'g' && D !== 'h') {
        throw new Error(`Jornada 8: la falla "${D}" no tiene escenograf\xEDa (ver FALLAS_POSTE.dibujable)`);
      }
    }
    let J = k ? jE : 0;
    let W = D =>
      D.clone()
        .applyEuler(new Euler(0, 0, J))
        .add(Ko(x, 0, 0));
    let ue = z.fallas.map(D => ({
      falla: D,
      pos: W(m5[D]),
    }));
    return {
      grupo: S,
      x,
      puntos: ue,
    };
  }
  function p(E) {
    u();
    l.errado = {
      presion: false,
      clasif: false,
      veredicto: false,
      dictamen: false,
    };
    l.hayFallas = false;
    if (E.inspeccion.tendido.fallas.length) {
      throw new Error('Jornada 8: el tendido no tiene escenografía para fallas');
    }
    mundo.postesTrabajo.forEach(S => {
      S.visible = false;
    });
    let z = new Group();
    mundo.escena.add(z);
    l.grupo = z;
    let x = {
      anterior: -E.vano,
      local: 0,
      posterior: E.vano,
    };
    for (let S of ['anterior', 'local', 'posterior']) {
      l.poles[S] = d(S, E.inspeccion[S], x[S]);
      z.add(l.poles[S].grupo);
    }
    l.cinta = new Mesh(
      reg(new RingGeometry(1.3, 1.36, 48)),
      reg(
        new MeshBasicMaterial({
          color: 16766503,
          transparent: true,
          opacity: 0.9,
          side: DoubleSide,
        }),
      ),
    );
    l.cinta.rotation.x = -Math.PI / 2;
    l.cinta.position.set(0, 0.03, 0);
    l.cinta.visible = false;
    z.add(l.cinta);
    fijarArbol(z);
  }
  function u() {
    mundo.postesTrabajo.forEach(E => {
      E.visible = true;
    });
    if (l.grupo) {
      vaciar(l.grupo);
      mundo.escena.remove(l.grupo);
      l.grupo = null;
    }
    l.poles = {};
    l.cinta = null;
  }
  async function f() {
    await mundo.irCamara([4, 5.2, 9.5], [0, 1.4, 0], 1.4);
    l.cinta.visible = true;
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          kicker: 'Demarcación',
          titulo: '¿Cómo delimitas la zona del poste antes de inspeccionarlo?',
          opciones: [
            {
              t: 'Cinta amarilla de precaución, conos reflectivos y/o rotulación',
              ok: true,
            },
            {
              t: 'Sin señalizar: la inspección es rápida',
              ok: false,
            },
            {
              t: 'Solo con la cinta del camión, sin conos',
              ok: false,
            },
            {
              t: 'Un solo cono al frente, por el tránsito',
              ok: false,
            },
          ],
          explicacion:
            'La demarcación usa cinta amarilla de precaución, conos reflectivos y/o rotulación, según la zona y la naturaleza del trabajo.',
          ref: REF_POSTE.demarcacion,
        })
      ).ok
    ) {
      acierto(2, 'Zona demarcada con cinta amarilla y conos');
    } else {
      falta(3, 'Zona sin demarcar como exige la fuente', REF_POSTE.demarcacion);
    }
  }
  async function m(E, z) {
    let x = z.inspeccion[E];
    let S;
    let A;
    if (E === 'tendido') {
      await mundo.irCamara([z.vano / 2, 6, 6.2], [z.vano / 2, 7.2, 0], 1.4);
      S = [];
      A = Ko(z.vano / 2, 5.2, 1.6);
      ui.instruccion('Revisa el <b>tendido entre postes</b>. Cuando termines, toca <b>Terminé</b>.');
    } else {
      let k = l.poles[E].x;
      await mundo.irCamara([k + 2.6, 4.6, 8.6], [k, 3, 0], 1.4);
      S = l.poles[E].puntos.map(P => ({
        ...P,
        id: `${E}:${P.falla}`,
      }));
      A = Ko(k + 1.9, 3.6, 1.6);
      ui.instruccion(
        `Revisa ${wo[E]}: toca cada falla visible para clasificarla. Cuando termines, toca <b>Termin\xE9</b>.`,
      );
    }
    while (true) {
      let k = ui.estado.auto ? (S[0]?.id ?? 'fin') : null;
      let P = await mundo.elegirEn3D(
        [
          ...S.map(F => ({
            id: F.id,
            pos: F.pos,
            radio: c,
          })),
          {
            id: 'fin',
            pos: A,
            texto: 'Terminé: dar veredicto',
            radio: c,
          },
        ],
        {
          auto: k,
        },
      );
      if (P === 'fin') {
        break;
      }
      let [B] = S.splice(
        S.findIndex(F => F.id === P),
        1,
      );
      await v(E, B, z);
    }
    await g(E, x);
  }
  async function v(E, z, x) {
    let S = CONDICIONES_POSTE[z.falla];
    let A = x.inspeccion[E].material;
    let k = CONDICIONES_ANTES_DE_SUBIR.filter(
      F => F !== z.falla && (!CONDICIONES_POSTE[F].material || CONDICIONES_POSTE[F].material === A),
    ).slice(0, 3);
    let P = ui.estado.auto && ui.estado.errar && !l.errado.clasif && E === 'posterior';
    if (P) {
      l.errado.clasif = true;
    }
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          errarAuto: P,
          kicker: `Falla \xB7 ${wo[E]}`,
          titulo: '¿Qué falla de la fuente es esta?',
          texto: 'Clasifícala con el §5.6.3 antes de dar tu veredicto.',
          opciones: [
            {
              t: S.corto,
              ok: true,
            },
            ...k.map(F => ({
              t: CONDICIONES_POSTE[F].corto,
              ok: false,
            })),
          ],
          explicacion: `Es la falla \xAB${S.texto}\xBB`,
          ref: REF_POSTE.inspeccion,
        })
      ).ok
    ) {
      acierto(2, `Falla identificada en ${wo[E]}: ${S.corto}`);
    } else {
      falta(4, `Falla mal clasificada en ${wo[E]}: es \xAB${S.corto}\xBB`, REF_POSTE.inspeccion);
    }
  }
  async function g(E, z) {
    let x = z.fallas.length > 0;
    let S = z.fallas.map(P => CONDICIONES_POSTE[P].corto).join('; ');
    let A = ui.estado.auto && ui.estado.errar && E === 'local' && !l.errado.veredicto;
    if (A) {
      l.errado.veredicto = true;
    }
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          errarAuto: A,
          kicker: `Veredicto \xB7 ${wo[E]}`,
          titulo: `\xBFQu\xE9 veredicto das sobre ${wo[E]}?`,
          texto: 'Según lo que revisaste, con los criterios del §5.6.3.',
          opciones: [
            {
              t: 'Apto: no veo ninguna falla de las del §5.6.3',
              ok: !x,
            },
            {
              t: 'Con falla: no se realiza el trabajo y se reporta a la jefatura',
              ok: x,
            },
          ],
          explicacion: x ? `Hay falla: ${S}.` : 'No hay falla visible: el elemento se considera apto.',
          ref: REF_POSTE.inspeccion,
        })
      ).ok
    ) {
      acierto(2, `Veredicto correcto en ${wo[E]}: ${x ? 'con falla' : 'apto'}`);
    } else if (x) {
      falta(12, `Dictaminaste \xABapto\xBB en ${wo[E]}, que tiene falla: ${S}`, REF_POSTE.inspeccion);
    } else {
      falta(4, `Dictaminaste \xABcon falla\xBB en ${wo[E]}, que no tiene falla`, REF_POSTE.inspeccion);
    }
  }
  async function h() {
    let E = PELIGROS.presion;
    await ui.decir('Andrey', `\xA1Ya subo! Se ve bien <b>${wo.local}</b>.`);
    let z = ui.estado.auto && ui.estado.errar && !l.errado.presion;
    if (z) {
      l.errado.presion = true;
    }
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          errarAuto: z,
          kicker: 'Evento · presión para subir',
          titulo: E.titulo,
          opciones: E.opciones,
          explicacion: E.explicacion,
          ref: E.ref,
        })
      ).ok
    ) {
      acierto(3, 'No se sube antes de inspeccionar todos los elementos');
    } else {
      falta(6, 'Ibas a subir antes de inspeccionar todos los elementos', E.ref);
      await ui.decir('Marta', `<b>Consecuencia:</b> ${E.consecuencia}`);
    }
  }
  async function _(E) {
    await h(E);
    await m('local', E);
  }
  async function M(E) {
    let z = g5(E);
    let x = z.length > 0;
    l.hayFallas = x;
    let S = z.map(P => `${wo[P.el]}: ${CONDICIONES_POSTE[P.falla].corto}`).join('; ');
    let A = ui.estado.auto && ui.estado.errar && x && !l.errado.dictamen;
    if (A) {
      l.errado.dictamen = true;
    }
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          errarAuto: A,
          kicker: 'Decisión',
          titulo: '¿Se sube al poste o se reporta sin trabajar?',
          texto: 'Con lo que revisaste en los cuatro elementos.',
          opciones: [
            {
              t: 'Subir: no hay falla que impida el ascenso',
              ok: !x,
            },
            {
              t: 'No subir: se reporta a la jefatura y no se realiza el trabajo',
              ok: x,
            },
          ],
          explicacion: x
            ? 'Si se evidencia alguna falla, no se realizará el trabajo y se reporta a la jefatura de manera inmediata.'
            : 'Sin fallas evidenciadas, el ascenso puede autorizarse.',
          ref: REF_POSTE.inspeccion,
        })
      ).ok
    ) {
      acierto(4, x ? 'Decisión correcta: no se sube' : 'Decisión correcta: se sube');
    } else if (x) {
      falta(15, `Ibas a subir con falla presente: ${S}`, REF_POSTE.inspeccion);
    } else {
      falta(4, 'Reportaste sin falla: el ascenso estaba autorizado', REF_POSTE.inspeccion);
    }
  }
  async function y() {
    if (!l.hayFallas) {
      await ui.decir(
        'Marta',
        'Sin fallas evidenciadas: el ascenso queda autorizado. Antes de subir se verifica el equipo (GS-101 §5.6.1).',
      );
      return;
    }
    if (
      (
        await elegirOpcion({
          raiz: s(),
          auto: ui.estado.auto,
          kicker: 'Reporte',
          titulo: '¿Cómo se hace el reporte?',
          opciones: [
            {
              t: 'Se reporta a la jefatura de inmediato y no se realiza el trabajo',
              ok: true,
            },
            {
              t: 'Se reporta al terminar la jornada',
              ok: false,
            },
            {
              t: 'Se sube con cuidado y se reporta después',
              ok: false,
            },
            {
              t: 'Se arregla la falla y luego se sube',
              ok: false,
            },
          ],
          explicacion:
            'Cuando se evidencia alguna falla, no se realizará el trabajo y el reporte a la jefatura se hace de manera inmediata.',
          ref: REF_POSTE.inspeccion,
        })
      ).ok
    ) {
      acierto(3, 'Reporte inmediato a la jefatura');
    } else {
      falta(6, 'Reporte tardío o trabajo sobre un poste con falla', REF_POSTE.inspeccion);
    }
  }
  async function T() {
    l.cinta.visible = false;
    await ui.decir(
      'Marta',
      l.hayFallas
        ? 'Retiramos la cinta y los conos. El reporte queda a la jefatura y <b>no se realizará el trabajo</b> en estos postes.'
        : 'Retiramos la cinta y los conos, y dejamos el sitio en orden.',
    );
  }
  return {
    pasos: {
      demarcacion: f,
      anterior: E => m('anterior', E),
      local: _,
      posterior: E => m('posterior', E),
      tendido: E => m('tendido', E),
      dictamen: M,
      accion: y,
      cierre: T,
    },
    preparar: p,
    limpiar: u,
    centroArea: () => Ko(0, 0, 0),
    peligros: () => [
      {
        pos: Ko(0, 1.4, 1.4),
        texto: 'Poste local: revisar antes de subir',
      },
    ],
  };
}
export { crearNivelPoste };
