import { Vector3 } from 'three';
import { ES_TACTIL } from '../dispositivo.js';
import { CURVAS, alCuadro, transicion } from '../motor/reloj.js';
import { fijarBucle, sonidos } from '../audio/sonido.js';
import { aceleracionIDM } from '../graficos/geometria.js';
import { CAM_X, CAM_Z } from '../escena/mundo.js';
import { NORMA } from '../datos/normativa.js';
const Vh = (a, e, t) => new Vector3(a, e, t);
function tx(a, e) {
  let t = [
    [Math.cos(a.th), -Math.sin(a.th)],
    [Math.sin(a.th), Math.cos(a.th)],
    [Math.cos(e.th), -Math.sin(e.th)],
    [Math.sin(e.th), Math.cos(e.th)],
  ];
  let n = (s, l) =>
    s.hl * Math.abs(Math.cos(s.th) * l[0] - Math.sin(s.th) * l[1]) +
    s.hw * Math.abs(Math.sin(s.th) * l[0] + Math.cos(s.th) * l[1]);
  let i = e.x - a.x;
  let o = e.z - a.z;
  let r = null;
  for (let s of t) {
    let l = i * s[0] + o * s[1];
    let c = n(a, s) + n(e, s) - Math.abs(l);
    if (c <= 0) {
      return null;
    }
    if (!r || c < r.pen) {
      r = {
        pen: c,
        nx: s[0] * Math.sign(l || 1),
        nz: s[1] * Math.sign(l || 1),
      };
    }
  }
  return r;
}
const _E = a => ({
  x: a.x - Math.cos(a.psi) * 0.075,
  z: a.z + Math.sin(a.psi) * 0.075,
  th: a.psi,
  hl: 3.15,
  hw: 1.15,
});
const SE = a => ({
  x: a.a.position.x,
  z: a.a.position.z,
  th: a.a.rotation.y,
  hl: a.largo / 2,
  hw: 0.93,
});
const VR = {
  cordon: NORMA.vehiculos,
  choque: NORMA.vehiculos,
  peaton: NORMA.vehiculos,
  celular: NORMA.vehiculos,
  exceso: NORMA.vehiculos,
  estacionar: NORMA.vehiculos,
  obstaculo: NORMA.vehiculos,
};
function crearConduccion({ mundo, ui, falta, acierto, SUELO }) {
  let { peaton } = mundo.personas;
  function r(d) {
    let p = Infinity;
    let u = 0;
    for (let m of mundo.ciudad.autos) {
      if (m.dir !== -1) {
        continue;
      }
      let v = m.a.position.x - d - m.largo / 2;
      if (v > -2 && v < p) {
        p = v;
        u = m.v;
      }
    }
    let f = u > 0.3 ? Math.max(0, p) / u : Infinity;
    return {
      distancia: p,
      v: u,
      tta: f,
      seguro: p > 45 || f > 6 || (u < 0.3 && p > 6),
    };
  }
  function s(d, p, u, f) {
    return new Promise(m => {
      let v = 0;
      let g = d.getLength();
      let h = alCuadro(_ => {
        if (_ <= 0) {
          return;
        }
        let M = Math.min(1, v + _ / p);
        let y = d.getPointAt(CURVAS.suave(M));
        let T = d.getTangentAt(Math.min(0.999, CURVAS.suave(M)));
        let E = Math.atan2(T.z, -T.x);
        let z = {
          x: y.x - Math.cos(E) * 0.075,
          z: y.z + Math.sin(E) * 0.075,
          th: E,
          hl: 3.75,
          hw: 1.3499999999999999,
        };
        if (mundo.ciudad.autos.some(x => tx(z, SE(x)))) {
          mundo.conduccion.vx = 0;
          return;
        }
        v = M;
        f(u(d, CURVAS.suave(v)));
        mundo.conduccion.vx = (-Math.cos(E) * g) / p;
        if (v >= 1) {
          mundo.conduccion.vx = 0;
          h();
          m();
        }
      });
    });
  }
  let l = () => {
    let d = mundo.ciudad.autoEvento;
    if (d?.activo) {
      return {
        a: d.a,
        dir: -1,
        v: d.vel,
        largo: d.a.userData.largo ?? 5,
        evento: true,
      };
    } else {
      return null;
    }
  };
  async function c({
    inicio = {
      x: 166,
      z: 6.3,
      psi: 0,
      v: 6,
    },
    limite = 40,
    xMax = 170,
    etiquetas,
    xAvance = [166, CAM_X],
    destino = {
      x: CAM_X,
      z: CAM_Z,
    },
    fin = null,
    carrilZ = 6.3,
    agarre = 1,
    vPiloto = 9.2,
    peatonEn = 108,
    llamadaEn = 125,
    llamadaDe = 'Número desconocido',
    eventos = [],
    obstaculos = [],
    refs = {},
  } = {}) {
    let A = {
      ...VR,
      ...refs,
    };
    let k = ui.hudManejo({
      limite,
      ...(etiquetas ?? {}),
    });
    let P = {
      st: null,
      destino,
      hud: k,
      fijarDestino: _e => {
        P.destino = _e;
        if (_e) {
          mundo.zonaParqueo.position.set(_e.x, 0, _e.z);
          mundo.zonaParqueo.visible = true;
        }
      },
    };
    P.fijarDestino(destino);
    mundo.controles.enabled = false;
    let B = (P.st = {
      psi: 0,
      v: 0,
      ...inicio,
      giro: 0,
    });
    let F = 0;
    let Z = 0;
    let J = 0;
    let W = 0;
    let ue = 0;
    let D = llamadaEn == null;
    let V = peatonEn == null;
    let re = false;
    let $ = false;
    let ne = [...eventos].sort((_e, Ne) => Ne.x - _e.x);
    let be = mundo.ciudad.autos;
    let I = ui.estado.auto;
    let H = mundo.camara.position;
    let w = mundo.controles.target;
    let C = {
      yaw: 0,
      pitch: 0,
      id: null,
      x: 0,
      y: 0,
      quieto: 9,
    };
    let q = mundo.renderer.domElement;
    let oe = _e => {
      if (C.id === null) {
        C.id = _e.pointerId;
        C.x = _e.clientX;
        C.y = _e.clientY;
      }
    };
    let ge = _e => {
      if (_e.pointerId === C.id) {
        C.yaw -= (_e.clientX - C.x) * 0.008;
        C.pitch = Math.max(-0.3, Math.min(0.8, C.pitch + (_e.clientY - C.y) * 0.005));
        C.x = _e.clientX;
        C.y = _e.clientY;
        C.quieto = 0;
      }
    };
    let pe = _e => {
      if (_e.pointerId === C.id) {
        C.id = null;
      }
    };
    q.addEventListener('pointerdown', oe);
    addEventListener('pointermove', ge);
    addEventListener('pointerup', pe);
    addEventListener('pointercancel', pe);
    if (!I) {
      ui.toast(
        ES_TACTIL
          ? 'Arrastra el dedo sobre la escena para mirar alrededor'
          : 'Arrastra con el mouse para mirar alrededor',
        'info',
        3500,
      );
    }
    let Me = () => {
      let _e = P.destino;
      let Ne = !_e || B.x > _e.x + 40 ? carrilZ : _e.z;
      let De = _e ? B.x - _e.x : Infinity;
      let Q = vPiloto;
      if (De < 45) {
        Q = Math.min(Q, 0.8 + Math.sqrt(Math.max(0, De) * 2.6));
      }
      let He = Infinity;
      let Ze = 0;
      let U = l();
      for (let j of U ? [...be, U] : be) {
        if (Math.abs(j.a.position.z - B.z) > 2.1) {
          continue;
        }
        let K = B.x - j.a.position.x - 3.2 - j.largo / 2;
        if (K > -1 && K < He) {
          He = K;
          Ze = B.v - j.v * (j.dir === -1 ? 1 : -1);
        }
      }
      if (peaton.raiz.visible && peaton.raiz.position.z > 2.2 && peaton.raiz.position.z < 12) {
        let j = B.x - peaton.raiz.position.x - 4.2;
        if (j > -1 && j < He) {
          He = j;
          Ze = B.v;
        }
      }
      for (let j of obstaculos) {
        if (Math.abs(j.z - B.z) > j.hw + 1.2) {
          continue;
        }
        let K = B.x - j.x - j.hl - 3.2;
        if (K > -1 && K < He) {
          He = K;
          Ze = B.v;
        }
      }
      let b =
        De < 0.25
          ? -3
          : aceleracionIDM(B.v, Q, He, Ze, {
              a: 1.6,
              b: Math.min(1, agarre + 0.2) * 3,
              s0: 3,
              T: 1.4,
            });
      let Y = Math.max(-0.2, Math.min(0.2, -Math.atan((B.z - Ne) * 0.3)));
      return {
        acel: b > 0 ? Math.min(1, b / 2.6) : 0,
        freno: b < 0 && B.v > 0.15 ? Math.min(1, -b / (agarre * 7)) : 0,
        giro: Math.max(-1, Math.min(1, (Y - B.psi) * -3.2)),
        estacionar: !!_e && Math.abs(De) < 0.9 && B.v < 0.3,
      };
    };
    await new Promise(_e => {
      let Ne = alCuadro(De => {
        if (De <= 0 || $) {
          return;
        }
        let Q = I ? Me() : k.entrada;
        let He = Q.acel * 2.6 - (Q.freno && B.v > 0.2 ? Q.freno * 7 * agarre : 0);
        if (Q.freno && B.v <= 0.2) {
          He = B.v > -2.5 ? -1.6 : 0;
        }
        if (!Q.acel && !Q.freno) {
          He = -Math.sign(B.v) * Math.min(Math.abs(B.v) / De, 0.45 + Math.abs(B.v) * 0.04);
        }
        B.v = Math.max(-2.5, Math.min(15, B.v + He * De));
        B.giro += (Q.giro - B.giro) * Math.min(1, De * 6);
        let Ze = B.giro * 0.5 * (1 - Math.min(0.5, Math.abs(B.v) / 30));
        B.psi += -(B.v / 4.1) * Math.tan(Ze) * De;
        B.x += -Math.cos(B.psi) * B.v * De;
        B.z += Math.sin(B.psi) * B.v * De;
        B.x = Math.min(xMax, B.x);
        mundo.poseCamion(B.x, B.z, B.psi);
        for (let me of mundo.camion.ruedas) {
          me.giro.rotation.z += (B.v * De) / 0.44;
          me.pivote.rotation.y = me.delantera ? -Ze : 0;
        }
        mundo.conduccion.vx = -Math.cos(B.psi) * B.v;
        Z -= De;
        J -= De;
        W -= De;
        ue -= De;
        for (let me of mundo.esquinasCamion()) {
          let we = Math.max(3.45 - me.z, me.z - 10.55);
          if (we > 0.35) {
            B.z += me.z < 7 ? we - 0.35 : -(we - 0.35);
            B.v *= 0.6;
            if (J < 0) {
              J = 5;
              sonidos.golpe();
              falta(3, 'Te subiste al cordón con el camión', A.cordon);
            }
          }
        }
        let U = l();
        for (let me of U ? [...be, U] : be) {
          if (Math.abs(me.a.position.x - B.x) > 9) {
            continue;
          }
          let we = tx(_E(B), SE(me));
          if (!we) {
            continue;
          }
          B.x -= we.nx * we.pen;
          B.z -= we.nz * we.pen;
          let Ce = (-Math.cos(B.psi) * B.v - me.dir * me.v) * we.nx + Math.sin(B.psi) * B.v * we.nz;
          if (Ce > 0) {
            B.v *= -0.15;
            if (me.evento) {
              mundo.ciudad.autoEvento.vel = 0;
            } else {
              me.v = 0;
            }
          }
          if (Ce > 1 && W < 0) {
            W = 4;
            sonidos.golpe();
            mundo.destello.style.opacity = 0.35;
            setTimeout(() => {
              mundo.destello.style.opacity = 0;
            }, 160);
            falta(
              12,
              agarre < 1
                ? 'Chocaste con otro vehículo: en piso mojado el camión tarda más en frenar; baja la velocidad y guarda más distancia'
                : 'Chocaste con otro vehículo: guarda la distancia y la velocidad',
              A.choque,
            );
          }
          mundo.poseCamion(B.x, B.z, B.psi);
        }
        for (let me of obstaculos) {
          let we = tx(_E(B), me);
          if (we) {
            B.x -= we.nx * we.pen;
            B.z -= we.nz * we.pen;
            if (B.v > 1 && ue < 0) {
              ue = 4;
              sonidos.golpe();
              falta(me.puntos ?? 10, me.texto ?? 'Chocaste con un obstáculo en la vía', me.ref ?? A.obstaculo);
            }
            B.v = 0;
            mundo.poseCamion(B.x, B.z, B.psi);
          }
        }
        if (!V && B.x < peatonEn) {
          V = true;
          peaton.raiz.visible = true;
          mundo.colocar(peaton, 70.4, -1.2, 0, SUELO);
          mundo
            .caminar(peaton, 70.4, 13.2, {
              vel: 1.05,
              tipo: 'caminar',
              directo: true,
            })
            .then(me => {
              if (me !== false) {
                peaton.raiz.visible = false;
              }
            });
        }
        if (peaton.raiz.visible && !re && Math.abs(B.v) > 0.6) {
          let me = peaton.raiz.position;
          if (mundo.esquinasCamion().some(we => Math.hypot(we.x - me.x, we.z - me.z) < 1.45)) {
            re = true;
            sonidos.golpe();
            B.v = 0;
            falta(30, 'Atropellaste a un peatón en el paso peatonal: el peatón siempre tiene la prioridad', A.peaton);
          }
        }
        for (
          !D &&
          B.x < llamadaEn &&
          ((D = true),
          ui
            .llamada({
              de: llamadaDe,
            })
            .then(me => {
              if (me === 'contestar') {
                falta(6, 'Contestaste el celular mientras conducías: está prohibido', A.celular);
              } else {
                acierto(2, 'Ignoraste el celular mientras conducías');
              }
            }));
          ne.length && B.x < ne[0].x;
        ) {
          let me = ne.shift();
          Promise.resolve(me.fn(P)).catch(we => console.error(we));
        }
        let b = Math.abs(B.v) * 3.6;
        F = b > limite + 4 ? F + De : 0;
        fijarBucle(b);
        if (F > 1.5 && Z < 0) {
          Z = 8;
          falta(4, `Exceso de velocidad: ${Math.round(b)} km/h en zona de ${limite}`, A.exceso);
        }
        let Y = Vh(-Math.cos(B.psi), 0, Math.sin(B.psi));
        C.quieto += De;
        if (C.id === null && C.quieto > 2.5) {
          let me = Math.exp(-De * 1.6);
          C.yaw *= me;
          C.pitch *= me;
        }
        let j = Math.cos(C.yaw);
        let K = Math.sin(C.yaw);
        let ae = Vh(Y.x * j + Y.z * K, 0, -Y.x * K + Y.z * j);
        let fe = Math.max(0, 1 - Math.abs(C.yaw));
        H.lerp(
          Vh(B.x - ae.x * 10.5 + fe * 1.2, 4.4 + C.pitch * 7, B.z - ae.z * 10.5 + fe * 2.2),
          Math.min(1, De * (C.id === null ? 3.5 : 8)),
        );
        w.lerp(Vh(B.x + ae.x * 6, 1.3, B.z + ae.z * 6), Math.min(1, De * (C.id === null ? 5 : 9)));
        mundo.camara.lookAt(w);
        let he = P.destino;
        let le = !!he && Math.abs(B.x - he.x) < 3.6 && Math.abs(B.z - he.z) < 1.4 && Math.abs(B.v) < 0.4;
        k.mostrar({
          kmh: b,
          avance: (xAvance[0] - B.x) / (xAvance[0] - xAvance[1]),
          puedeEstacionar: le,
          exceso: F > 0.3,
        });
        if ((le && Q.estacionar) || (!he && fin?.(B))) {
          $ = true;
          Ne();
          _e();
        }
        if (!I) {
          k.entrada.estacionar = false;
        }
      });
    });
    k.cerrar();
    fijarBucle(null);
    q.removeEventListener('pointerdown', oe);
    removeEventListener('pointermove', ge);
    removeEventListener('pointerup', pe);
    removeEventListener('pointercancel', pe);
    mundo.conduccion.vx = 0;
    let L = P.destino;
    if (!L) {
      mundo.controles.enabled = true;
      return B;
    }
    B.v = 0;
    sonidos.metal();
    mundo.conduccion.intermitentes = true;
    let N = Math.abs(B.x - L.x);
    let ve = (Math.abs(B.psi) * 180) / Math.PI;
    let Re = B.z + Math.abs(Math.cos(B.psi)) * 1.15 + Math.abs(Math.sin(B.psi)) * 3.2;
    let Te = [];
    if (Re > 5.15) {
      Te.push('invade el carril');
      falta(6, 'Estacionaste invadiendo el carril: los autos tienen que esquivar el camión', A.estacionar);
    }
    if (B.z < 3.45) {
      Te.push('montado en el cordón');
      falta(3, 'Estacionaste con las llantas sobre el cordón', A.estacionar);
    }
    if (N > 2.2) {
      Te.push('lejos de la zona');
      falta(2, 'Estacionaste lejos de la zona de trabajo', A.estacionar);
    }
    if (ve > 12) {
      Te.push('atravesado');
      falta(2, `El cami\xF3n qued\xF3 atravesado (${Math.round(ve)}\xB0)`, A.estacionar);
    }
    if (Te.length) {
      ui.toast(`Estacionamiento: ${Te.join(', ')}`, 'mal', 4000);
    } else {
      acierto(4, 'Camión estacionado junto al poste, sin bloquear el tránsito');
    }
    let Ve = {
      x: B.x,
      z: B.z,
      psi: B.psi,
    };
    await transicion(0.8, _e => {
      let Ne = CURVAS.suave(_e);
      mundo.poseCamion(Ve.x + (L.x - Ve.x) * Ne, Ve.z + (L.z - Ve.z) * Ne, Ve.psi * (1 - Ne));
    });
    Object.assign(B, {
      x: L.x,
      z: L.z,
      psi: 0,
    });
    mundo.zonaParqueo.visible = false;
    mundo.zonaParqueo.position.set(CAM_X, 0, CAM_Z);
    mundo.controles.enabled = true;
    return B;
  }
  return {
    conducir: c,
    leerTransito: r,
    recorrer: s,
  };
}
export { crearConduccion };
