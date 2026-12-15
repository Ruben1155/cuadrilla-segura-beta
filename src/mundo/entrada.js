import { ES_TACTIL } from '../dispositivo.js';
const wh = 0.16;
const hu = 56;
const mu = a => (Math.abs(a) < wh ? 0 : (a - Math.sign(a) * wh) / (1 - wh));
function crearEntrada(a, e) {
  let t = new Set();
  let n = new Set();
  let i = {
    mx: 0,
    mz: 0,
    gx: 0,
    gy: 0,
    correr: false,
    accion: false,
    vista: false,
    origen: ES_TACTIL ? 'táctil' : 'teclado y ratón',
  };
  let o = 0;
  let r = 0;
  let s = {
    sensibilidad: 1,
    invertir: false,
  };
  addEventListener('keydown', b => {
    if (!b.repeat) {
      t.add(b.code);
      i.origen = 'teclado y ratón';
      if (b.target?.tagName !== 'INPUT') {
        if (b.code === 'KeyE') {
          n.add('accion');
        }
        if (b.code === 'KeyV') {
          n.add('vista');
        }
        if (b.code === 'KeyR') {
          n.add('radio');
        }
        if (b.code === 'KeyM') {
          n.add('mapa');
        }
        if (b.code === 'KeyP') {
          n.add('pausa');
        }
        if (b.code === 'KeyH') {
          n.add('bocina');
        }
      }
    }
  });
  addEventListener('keyup', b => t.delete(b.code));
  addEventListener('blur', () => t.clear());
  let l = (...b) => (b.some(g => t.has(g)) ? 1 : 0);
  a.addEventListener('click', () => {
    if (!ES_TACTIL && document.pointerLockElement !== a) {
      a.requestPointerLock?.()?.catch?.(() => {});
    }
  });
  addEventListener('mousemove', b => {
    if (document.pointerLockElement === a) {
      o += b.movementX * 0.0024;
      r -= b.movementY * 0.0024;
    }
  });
  let c = {
    id: null,
    x0: 0,
    y0: 0,
    x: 0,
    y: 0,
  };
  let u = {
    id: null,
    x: 0,
    y: 0,
  };
  let d = new Map();
  let f = document.createElement('div');
  let p = document.createElement('div');
  f.className = 'mu-base';
  p.className = 'mu-perilla';
  f.append(p);
  f.hidden = true;
  e.append(f);
  a.style.touchAction = 'none';
  a.addEventListener('pointerdown', b => {
    if (b.pointerType === 'touch') {
      i.origen = 'táctil';
      d.set(b.pointerId, {
        t: performance.now(),
        x: b.clientX,
        y: b.clientY,
        lejos: false,
      });
      if (b.clientX < innerWidth * 0.45 && c.id === null) {
        Object.assign(c, {
          id: b.pointerId,
          x0: b.clientX,
          y0: b.clientY,
          x: 0,
          y: 0,
        });
        f.style.left = b.clientX + 'px';
        f.style.top = b.clientY + 'px';
        p.style.transform = '';
        f.hidden = false;
      } else if (u.id === null) {
        Object.assign(u, {
          id: b.pointerId,
          x: b.clientX,
          y: b.clientY,
        });
      }
    }
  });
  a.addEventListener('pointermove', b => {
    let g = d.get(b.pointerId);
    if (g && Math.hypot(b.clientX - g.x, b.clientY - g.y) > 12) {
      g.lejos = true;
    }
    if (b.pointerId === c.id) {
      let S = (b.clientX - c.x0) / hu;
      let A = (b.clientY - c.y0) / hu;
      let T = Math.hypot(S, A);
      if (T > 1) {
        S /= T;
        A /= T;
      }
      c.x = S;
      c.y = A;
      p.style.transform = `translate(${S * hu}px, ${A * hu}px)`;
    } else if (b.pointerId === u.id) {
      o += (b.clientX - u.x) * 0.0052;
      r -= (b.clientY - u.y) * 0.0052;
      u.x = b.clientX;
      u.y = b.clientY;
    }
  });
  let x = b => {
    let g = d.get(b.pointerId);
    d.delete(b.pointerId);
    if (g && b.type === 'pointerup' && !g.lejos && performance.now() - g.t < 350) {
      n.add('accion');
    }
    if (b.pointerId === c.id) {
      c.id = null;
      c.x = c.y = 0;
      f.hidden = true;
    }
    if (b.pointerId === u.id) {
      u.id = null;
    }
  };
  a.addEventListener('pointerup', x);
  a.addEventListener('pointercancel', x);
  if (ES_TACTIL) {
    for (let [b, g, S] of [
      ['pausa', '⏸', 'Pausa'],
      ['radio', '📻', 'Radio'],
      ['vista', '👁', 'Cambiar de vista'],
    ]) {
      let A = document.createElement('button');
      A.className = 'mu-boton mu-' + b;
      A.textContent = g;
      A.setAttribute('aria-label', S);
      A.addEventListener('pointerdown', T => {
        T.preventDefault();
        n.add(b);
      });
      e.append(A);
    }
  }
  let y = {};
  let m = {
    0: 'accion',
    1: 'atras',
    2: 'radio',
    3: 'vista',
    4: 'bocina',
    8: 'mapa',
    9: 'pausa',
    12: 'arriba',
    13: 'abajo',
  };
  function h(b) {
    let g = null;
    try {
      g = Array.from(navigator.getGamepads?.() ?? []).find(P => P?.connected && P.mapping === 'standard');
    } catch {}
    if (!g) {
      return null;
    }
    let S = mu(g.axes[2]);
    let A = mu(g.axes[3]);
    if (S || A) {
      o += S * 2.6 * b;
      r -= A * 1.9 * b;
    }
    let T = false;
    for (let P in m) {
      let G = !!g.buttons[P]?.pressed;
      if (G && !y[P]) {
        n.add(m[P]);
        T = true;
      }
      y[P] = G;
    }
    let v = mu(g.axes[0]);
    let E = -mu(g.axes[1]);
    let M = !!g.buttons[6]?.pressed || !!g.buttons[10]?.pressed;
    let I = E > 0.6 ? 'arriba' : E < -0.6 ? 'abajo' : null;
    if (I && y.pal !== I) {
      n.add(I);
    }
    y.pal = I;
    if (v || E || S || A || T) {
      i.origen = 'control';
    }
    return {
      mx: v,
      mz: E,
      correr: M,
    };
  }
  function _(b) {
    let g = l('KeyD', 'ArrowRight') - l('KeyA', 'ArrowLeft');
    let S = l('KeyW', 'ArrowUp') - l('KeyS', 'ArrowDown');
    let A = !!l('ShiftLeft', 'ShiftRight');
    if (c.id !== null) {
      g = c.x;
      S = -c.y;
      A = Math.hypot(g, S) > 0.92;
    }
    let T = h(b);
    if (T && (T.mx || T.mz)) {
      g = T.mx;
      S = T.mz;
      A = T.correr;
    }
    let v = Math.hypot(g, S);
    if (v > 1) {
      g /= v;
      S /= v;
    }
    i.mx = g;
    i.mz = S;
    i.correr = A;
    i.gx = o * s.sensibilidad;
    i.gy = r * s.sensibilidad * (s.invertir ? -1 : 1);
    o = r = 0;
    for (let E of ['accion', 'vista', 'radio', 'mapa', 'pausa', 'bocina', 'atras', 'arriba', 'abajo']) {
      i[E] = n.has(E);
    }
    n.clear();
    return i;
  }
  return {
    leer: _,
    pulsar: b => n.add(b),
    mirada: s,
  };
}
export { crearEntrada };
