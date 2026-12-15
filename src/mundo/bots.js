import { ROLES, oo, trabajoActual } from './sesion/trabajos.js';
import { jugadorConRol, pendientes, siguientePaso } from './sesion/sesion.js';
const pT = 1.7;
const fT = 1.25;
const hT = 1.6;
const P1 = (a, e) => a + Math.atan2(Math.sin(e - a), Math.cos(e - a));
function crearBots({ sesion, obra, resolver, altura, pickup }) {
  let o = new Map();
  function r(s, l, c) {
    for (let p of Object.keys(ROLES)) {
      let x = !jugadorConRol(l, p);
      if (x && !o.has(p)) {
        let y = obra.puesto(p, 'pickup');
        o.set(p, {
          rol: p,
          x: y.x,
          z: y.z,
          y: 0.15,
          rumbo: 0,
          pose: 'i',
          fase: 0,
          espera: 0,
        });
      } else if (!x) {
        o.delete(p);
      }
    }
    if (!sesion.anfitrion()) {
      return;
    }
    let u = trabajoActual(l);
    let d = l.fase === 'trabajo' && !!u.viaje && siguientePaso(l)?.id === u.viaje;
    let f = 0;
    for (let p of o.values()) {
      let x = null;
      let y = null;
      let m = pT;
      p.pose = 'i';
      if (p.aBordo && !d) {
        p.aBordo = false;
        let _ = pickup.local(f % 2 ? -1.9 : 1.9, 0, 1.4 - f * 0.7);
        f++;
        p.x = _.x;
        p.z = _.z;
        p.y = altura(p.x, p.z);
        p.rumbo = pickup.st.rumbo;
      }
      if (d && (!p.aBordo && Math.hypot(pickup.st.x - p.x, pickup.st.z - p.z) < 3.2 && (p.aBordo = true), p.aBordo)) {
        p.x = pickup.st.x;
        p.z = pickup.st.z;
        p.y = pickup.st.y;
        p.rumbo = pickup.st.rumbo;
        p.pose = 'o';
        continue;
      }
      if (p.y > altura(p.x, p.z) + 0.5 && (l.fase !== 'trabajo' || !oo(l))) {
        let _ = obra.zonas.poste;
        p.x = _.x;
        p.z = _.z;
        p.y = altura(_.x, _.z);
      }
      if (d) {
        x = pickup.local(-2, 0, 0.6);
      } else if (l.fase !== 'trabajo') {
        x = l.fase === 'sala' ? obra.puesto(p.rol, 'pickup') : null;
      } else if (p.rol === 'liniero' && oo(l)) {
        let _ = obra.puestoLiniero();
        Object.assign(p, {
          x: _.x,
          z: _.z,
          y: _.y,
          rumbo: obra.rumbo,
          pose: _.pose,
          fase: _.fase,
        });
        y = obra.subida >= 1 ? pendientes(l, p.rol).find(b => !b.bloqueo)?.paso : null;
      } else if (obra.cargando(l) && /^auxiliar/.test(p.rol)) {
        p.pose = 'c';
        if (p.rol === 'auxiliar1') {
          x = obra.metaEscalera;
          m = fT;
        } else {
          let _ = c('auxiliar1');
          if (_) {
            let b = p.x - _.x;
            let g = p.z - _.z;
            let S = Math.hypot(b, g) || 1;
            let A = p.x;
            let T = p.z;
            p.x = _.x + (b / S) * obra.L_CARGA;
            p.z = _.z + (g / S) * obra.L_CARGA;
            p.rumbo = P1(p.rumbo, Math.atan2(_.x - p.x, _.z - p.z));
            p.fase += Math.hypot(p.x - A, p.z - T) * 4.19;
          }
        }
      } else {
        y = pendientes(l, p.rol).find(_ => !_.bloqueo)?.paso ?? null;
        x = obra.puesto(p.rol, y ? y.lugar : trabajoActual(l).reposo(l, p.rol));
      }
      let h = !x;
      if (x && Math.hypot(x.x - p.x, x.z - p.z) > 150) {
        p.x = x.x;
        p.z = x.z;
      }
      if (x) {
        let _ = x.x - p.x;
        let b = x.z - p.z;
        let g = Math.hypot(_, b);
        if (g > 0.25) {
          let S = Math.min(g, m * s);
          p.x += (_ / g) * S;
          p.z += (b / g) * S;
          resolver(p, 0.3);
          p.rumbo = P1(p.rumbo, Math.atan2(_, b)) * 0.25 + p.rumbo * 0.75;
          p.fase += S * 4.19;
          if (p.rol === 'auxiliar1' && obra.cargando(l)) {
            let A = c('auxiliar2');
            if (A && Math.hypot(A.x - p.x, A.z - p.z) > obra.L_CARGA + 0.6) {
              p.x -= (_ / g) * S;
              p.z -= (b / g) * S;
            }
          }
        } else {
          h = true;
        }
        p.y = altura(p.x, p.z);
      }
      if (y && h) {
        p.espera += s;
        if (p.espera > hT) {
          p.espera = 0;
          sesion.proponer({
            t: 'intento',
            paso: y.id,
            opcion: 0,
            bot: true,
            rol: p.rol,
          });
        }
      } else {
        p.espera = 0;
      }
    }
  }
  return {
    B: o,
    cada: r,
  };
}
export { crearBots };
