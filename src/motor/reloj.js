const Zl = new Set();
const _g = new Set();
const reloj = {
  t: 0,
  dt: 0,
  velocidad: 1,
  pausa: false,
  real: 0,
};
const CURVAS = {
  lineal: a => a,
  suave: a => a * a * (3 - a * 2),
  salida: a => 1 - Math.pow(1 - a, 3),
  entrada: a => a * a,
  rebote: a => 1 + Math.pow(a - 1, 3) * 2.70158 + Math.pow(a - 1, 2) * 1.70158,
};
function animar(a, e, t = 1, n = CURVAS.suave, i = null) {
  return new Promise(o => {
    let r = {};
    for (let s in e) {
      r[s] = a[s];
    }
    Zl.add({
      obj: a,
      inicio: r,
      destino: e,
      dur: Math.max(0.001, t),
      t: 0,
      curva: n,
      alAvanzar: i,
      ok: o,
    });
  });
}
function transicion(a, e, t = CURVAS.lineal) {
  let n = {
    u: 0,
  };
  return animar(
    n,
    {
      u: 1,
    },
    a,
    t,
    () => e(n.u),
  );
}
function esperar(a) {
  return new Promise(e => {
    let t = {
      u: 0,
    };
    Zl.add({
      obj: t,
      inicio: {
        u: 0,
      },
      destino: {
        u: 1,
      },
      dur: Math.max(0.001, a),
      t: 0,
      curva: CURVAS.lineal,
      ok: e,
    });
  });
}
function temporizador(a, e) {
  let t = {
    obj: {
      u: 0,
    },
    inicio: {
      u: 0,
    },
    destino: {
      u: 1,
    },
    dur: Math.max(0.001, a),
    t: 0,
    curva: CURVAS.lineal,
    ok: e,
  };
  Zl.add(t);
  return () => Zl.delete(t);
}
function alCuadro(a) {
  _g.add(a);
  return () => _g.delete(a);
}
const Eg = new Set();
const Sg = new Set();
function pausarPor(a, e = true) {
  if (e) {
    Eg.add(a);
  } else {
    Eg.delete(a);
  }
  let t = Eg.size > 0;
  if (t !== reloj.pausa) {
    reloj.pausa = t;
    for (let n of Sg) {
      n(t);
    }
  }
}
function U1(a) {
  Sg.add(a);
  return () => Sg.delete(a);
}
function iniciarBucle(a) {
  let e = performance.now();
  function t(n) {
    let i = Math.min(0.05, (n - e) / 1000);
    e = n;
    let o = reloj.pausa ? 0 : i * reloj.velocidad;
    reloj.dt = o;
    reloj.t += o;
    reloj.real = i;
    for (let r of [...Zl]) {
      r.t += o;
      let s = Math.min(1, r.t / r.dur);
      let l = r.curva(s);
      for (let c in r.destino) {
        r.obj[c] = r.inicio[c] + (r.destino[c] - r.inicio[c]) * l;
      }
      if (r.alAvanzar) {
        r.alAvanzar(l);
      }
      if (s >= 1) {
        Zl.delete(r);
        r.ok();
      }
    }
    for (let r of _g) {
      r(o, reloj.t);
    }
    a();
    requestAnimationFrame(t);
  }
  requestAnimationFrame(t);
}
export { CURVAS, U1, alCuadro, animar, esperar, iniciarBucle, pausarPor, reloj, temporizador, transicion };
