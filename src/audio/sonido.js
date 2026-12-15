import { crearMusica } from './musica.js';
let ctx = null;
let maestro = null;
let compresor = null;
let efectos = null;
let interfaz = null;
let ambiente = null;
let Xr = null;
let ec = null;
let Yr = true;
let Mh = null;
const Tg = 0.42;
let sala = null;
let Mg = null;
let Eh = null;
let lluvia = null;
let viento = null;
let transito = null;
let Xd = null;
let Qd = null;
let zumbido = null;
let $1 = 0;
let wh = {};
let Ql = false;
let eu = 1;
const Yd = new Set();
const Ag = 0.55;
const hR = -8;
const q1 = a => 10 ** (a / 20);
function reanudarAudio() {
  try {
    ctx?.resume?.()?.catch?.(() => {});
  } catch {}
}
function iniciarAudio() {
  if (ctx) {
    reanudarAudio();
    return;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    compresor = ctx.createDynamicsCompressor();
    compresor.threshold.value = -6;
    compresor.knee.value = 8;
    compresor.ratio.value = 6;
    compresor.attack.value = 0.003;
    compresor.release.value = 0.25;
    compresor.connect(ctx.destination);
    maestro = ctx.createGain();
    maestro.gain.value = Ql ? 0 : Ag * eu;
    maestro.connect(compresor);
    efectos = ctx.createGain();
    efectos.connect(maestro);
    interfaz = ctx.createGain();
    interfaz.connect(maestro);
    ambiente = ctx.createGain();
    ambiente.connect(maestro);
    Xr = ctx.createGain();
    Xr.gain.value = Yr ? Tg : 0;
    Xr.connect(maestro);
    ec = crearMusica(ctx, Xr);
    if (Yr && Mh) {
      ec.tocar(Mh);
    }
    sala = ctx.createGain();
    sala.gain.value = 0;
    let a = ctx.createConvolver();
    let e = Math.floor(ctx.sampleRate * 0.6);
    let t = ctx.createBuffer(1, e, ctx.sampleRate);
    let n = t.getChannelData(0);
    for (let i = 0; i < e; i++) {
      n[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.12));
    }
    a.buffer = t;
    Mg = ctx.createGain();
    Mg.gain.value = 1;
    efectos.connect(sala).connect(a).connect(Mg).connect(maestro);
    ER();
    Lg(nivelesAmbiente(wh));
    X1();
  } catch {
    ctx = null;
  }
}
function fijarVolumen(a) {
  eu = Math.max(0, Math.min(1, a));
  if (maestro && !Ql) {
    maestro.gain.value = Ag * eu;
  }
  return eu;
}
function alternarSilencio() {
  Ql = !Ql;
  if (maestro) {
    maestro.gain.value = Ql ? 0 : Ag * eu;
  }
  return Ql;
}
function ducking(a, e = 'general') {
  if (a) {
    Yd.add(e);
  } else {
    Yd.delete(e);
  }
  if (ambiente) {
    ambiente.gain.setTargetAtTime(Yd.size ? q1(hR) : 1, ctx.currentTime, 0.15);
  }
  if (Xr && Yr) {
    Xr.gain.setTargetAtTime(Tg * (Yd.size ? q1(-7) : 1), ctx.currentTime, 0.25);
  }
  return Yd.size > 0;
}
function tono(
  a,
  e,
  { tipo = 'sine', vol = 0.3, ataque = 0.005, caida = null, glide = null, retardo = 0, ui = false } = {},
) {
  if (!ctx) {
    return;
  }
  let c = ctx.currentTime + retardo;
  let d = ctx.createOscillator();
  let p = ctx.createGain();
  d.type = tipo;
  d.frequency.setValueAtTime(a, c);
  if (glide) {
    d.frequency.exponentialRampToValueAtTime(glide, c + e);
  }
  p.gain.setValueAtTime(0, c);
  p.gain.linearRampToValueAtTime(vol, c + ataque);
  p.gain.exponentialRampToValueAtTime(0.0001, c + (caida ?? e));
  d.connect(p).connect(ui ? interfaz : efectos);
  d.start(c);
  d.stop(c + e + 0.05);
}
const wg = new Map();
function bufferRuido(a) {
  if (!wg.has(a)) {
    let e = ctx.createBuffer(1, a * 2, ctx.sampleRate);
    let t = e.getChannelData(0);
    for (let n = 0; n < a * 2; n++) {
      t[n] = Math.random() * 2 - 1;
    }
    wg.set(a, e);
  }
  return wg.get(a);
}
function ruido(a, { vol = 0.3, filtro = 'lowpass', f: n = 1200, q: i = 1, retardo = 0, ataque = 0.005 } = {}) {
  if (!ctx) {
    return;
  }
  let s = ctx.currentTime + retardo;
  let l = Math.floor(ctx.sampleRate * a);
  let c = ctx.createBufferSource();
  c.buffer = bufferRuido(l);
  let d = ctx.createBiquadFilter();
  d.type = filtro;
  d.frequency.value = n;
  d.Q.value = i;
  let p = ctx.createGain();
  p.gain.setValueAtTime(0, s);
  p.gain.linearRampToValueAtTime(vol, s + ataque);
  p.gain.exponentialRampToValueAtTime(0.0001, s + a);
  c.connect(d).connect(p).connect(efectos);
  c.start(s, (Math.random() * l) / ctx.sampleRate);
  c.stop(s + a + 0.05);
}
const sonidos = {
  clic: () =>
    tono(880, 0.06, {
      tipo: 'triangle',
      vol: 0.12,
      ui: true,
    }),
  hover: () =>
    tono(1320, 0.03, {
      tipo: 'sine',
      vol: 0.04,
      ui: true,
    }),
  ok: () => {
    tono(660, 0.12, {
      vol: 0.2,
      ui: true,
    });
    tono(990, 0.18, {
      vol: 0.2,
      retardo: 0.09,
      ui: true,
    });
  },
  logro: () =>
    [523, 659, 784, 1047].forEach((a, e) =>
      tono(a, 0.25, {
        tipo: 'triangle',
        vol: 0.18,
        retardo: e * 0.09,
        ui: true,
      }),
    ),
  error: () => {
    tono(220, 0.22, {
      tipo: 'sawtooth',
      vol: 0.14,
      glide: 140,
    });
  },
  alerta: () => {
    tono(1046, 0.09, {
      tipo: 'square',
      vol: 0.07,
    });
    tono(1046, 0.09, {
      tipo: 'square',
      vol: 0.07,
      retardo: 0.16,
    });
  },
  stop: () => {
    tono(392, 0.12, {
      tipo: 'square',
      vol: 0.12,
    });
    tono(294, 0.25, {
      tipo: 'square',
      vol: 0.12,
      retardo: 0.12,
    });
  },
  cono: () => {
    ruido(0.12, {
      vol: 0.25,
      f: 500,
    });
    tono(160, 0.12, {
      vol: 0.2,
      glide: 90,
    });
  },
  metal: () => {
    tono(1800 + Math.random() * 300, 0.25, {
      tipo: 'triangle',
      vol: 0.06,
    });
    tono(2600, 0.15, {
      vol: 0.03,
    });
  },
  paso: () =>
    ruido(0.08, {
      vol: 0.12,
      f: 700 + Math.random() * 300,
    }),
  cuerda: () =>
    ruido(0.35, {
      vol: 0.12,
      filtro: 'bandpass',
      f: 2200,
      q: 2,
      ataque: 0.1,
    }),
  chasquido: () => {
    ruido(0.09, {
      vol: 0.6,
      filtro: 'highpass',
      f: 2500,
    });
    tono(3200, 0.05, {
      tipo: 'square',
      vol: 0.15,
    });
  },
  golpe: () => {
    ruido(0.4, {
      vol: 0.6,
      f: 260,
    });
    tono(70, 0.4, {
      vol: 0.5,
      glide: 40,
    });
  },
  tirón: () => {
    tono(140, 0.3, {
      tipo: 'sawtooth',
      vol: 0.2,
      glide: 90,
    });
    ruido(0.25, {
      vol: 0.25,
      f: 900,
    });
  },
  trueno: () => {
    ruido(2.6, {
      vol: 0.7,
      f: 160,
      ataque: 0.05,
    });
    ruido(1.2, {
      vol: 0.4,
      f: 600,
      retardo: 0.05,
    });
  },
  tension: () =>
    tono(180, 0.5, {
      tipo: 'sawtooth',
      vol: 0.07,
      glide: 420,
    }),
  bocina: () => mR(),
  clip: () => {
    tono(1500, 0.05, {
      tipo: 'square',
      vol: 0.08,
    });
    ruido(0.05, {
      vol: 0.15,
      filtro: 'highpass',
      f: 3000,
      retardo: 0.02,
    });
  },
  presion: () =>
    ruido(0.18, {
      vol: 0.1,
      filtro: 'bandpass',
      f: 1400,
      q: 1.2,
    }),
  insignia: () => {
    [784, 988, 1319].forEach((a, e) =>
      tono(a, 0.22, {
        tipo: 'sine',
        vol: 0.16,
        retardo: e * 0.07,
        ui: true,
      }),
    );
  },
  motosierra: () => {
    ruido(0.9, {
      vol: 0.16,
      f: 240,
    });
    tono(96, 0.9, {
      tipo: 'sawtooth',
      vol: 0.07,
      glide: 120,
    });
  },
};
function mR() {
  if (!ctx) {
    return;
  }
  reanudarAudio();
  let a = ctx.currentTime;
  let e = ctx.createGain();
  let t = ctx.createBiquadFilter();
  t.type = 'bandpass';
  t.frequency.value = 900;
  t.Q.value = 0.8;
  e.gain.setValueAtTime(0, a);
  e.gain.linearRampToValueAtTime(0.09, a + 0.02);
  e.gain.setValueAtTime(0.09, a + 0.38);
  e.gain.exponentialRampToValueAtTime(0.0001, a + 0.5);
  for (let n of [418, 512]) {
    let i = ctx.createOscillator();
    i.type = 'sawtooth';
    i.frequency.value = n;
    i.detune.value = Math.random() * 12 - 6;
    i.connect(t);
    i.start(a);
    i.stop(a + 0.55);
  }
  t.connect(e).connect(efectos);
}
let $o = null;
function fijarBucle(a) {
  if (!ctx) {
    return;
  }
  let e = ctx.currentTime;
  if (a === null) {
    if ($o) {
      $o.g.gain.setTargetAtTime(0, e, 0.25);
      let i = $o;
      $o = null;
      setTimeout(
        () =>
          i.fuentes.forEach(o => {
            try {
              o.stop();
            } catch {}
          }),
        900,
      );
    }
    return;
  }
  if (!$o) {
    let i = ctx.createGain();
    i.gain.value = 0;
    let o = ctx.createBiquadFilter();
    o.type = 'lowpass';
    o.frequency.value = 380;
    o.Q.value = 2;
    let r = ctx.createOscillator();
    r.type = 'sawtooth';
    let s = ctx.createOscillator();
    s.type = 'square';
    let l = ctx.createBufferSource();
    l.buffer = bufferRuido(ctx.sampleRate);
    l.loop = true;
    let c = ctx.createBiquadFilter();
    c.type = 'bandpass';
    c.frequency.value = 160;
    c.Q.value = 1.2;
    let d = ctx.createGain();
    d.gain.value = 0.5;
    let p = ctx.createGain();
    p.gain.value = 0.45;
    r.connect(o);
    s.connect(p).connect(o);
    l.connect(c).connect(d).connect(o);
    o.connect(i).connect(efectos);
    [r, s, l].forEach(u => u.start());
    $o = {
      g: i,
      f: o,
      o1: r,
      o2: s,
      fuentes: [r, s, l],
    };
  }
  let t = Math.min(1, Math.abs(a) / 45);
  let n = 34 + t * 46;
  $o.o1.frequency.setTargetAtTime(n, e, 0.12);
  $o.o2.frequency.setTargetAtTime(n / 2, e, 0.12);
  $o.f.frequency.setTargetAtTime(300 + t * 700, e, 0.15);
  $o.g.gain.setTargetAtTime(0.055 + t * 0.05, e, 0.2);
}
let _h = null;
function gR() {
  if (!ctx || !ambiente) {
    return;
  }
  let a = ctx.currentTime;
  let e = 2 + Math.floor(Math.random() * 4);
  let t = 2600 + Math.random() * 2200;
  for (let n = 0; n < e; n++) {
    let i = ctx.createOscillator();
    let o = ctx.createGain();
    let r = a + n * (0.09 + Math.random() * 0.05);
    i.frequency.setValueAtTime(t, r);
    i.frequency.exponentialRampToValueAtTime(t * (0.7 + Math.random() * 0.6), r + 0.07);
    o.gain.setValueAtTime(0, r);
    o.gain.linearRampToValueAtTime(0.012, r + 0.01);
    o.gain.exponentialRampToValueAtTime(0.0001, r + 0.08);
    i.connect(o).connect(ambiente);
    i.start(r);
    i.stop(r + 0.1);
  }
}
function X1() {
  let a = wh;
  let e = +(/^(\d{1,2})/.exec(a.hora ?? '')?.[1] ?? 12);
  xR(!!ctx && nivelesAmbiente(a).perfil === 'calle' && e >= 6 && e < 18 && !(a.lluvia > 0));
}
function xR(a) {
  clearTimeout(_h);
  _h = null;
  if (!a) {
    return;
  }
  let e = () => {
    _h = setTimeout(
      () => {
        gR();
        e();
      },
      2500 + Math.random() * 5500,
    );
    _h?.unref?.();
  };
  e();
}
function fijarCancion(a) {
  Mh = a;
  if (ec && Yr) {
    ec.tocar(a);
  }
}
function activarMusica(a) {
  Yr = !!a;
  if (Xr) {
    Xr.gain.setTargetAtTime(Yr ? Tg : 0, ctx.currentTime, 0.3);
  }
  if (ec) {
    ec.tocar(Yr ? Mh : null);
  }
  return Yr;
}
const V1 = {
  calle: {
    transito: 1,
    viento: 1,
    lluvia: 1,
    reverb: 0,
    zumbido: 1,
  },
  ducto: {
    transito: 0,
    viento: 0,
    lluvia: 0,
    reverb: 0.3,
    zumbido: 0,
  },
  neutro: {
    transito: 0,
    viento: 1,
    lluvia: 1,
    reverb: 0,
    zumbido: 0,
  },
};
const bR = {
  aereo: 'calle',
  techo: 'calle',
  media: 'calle',
  poste: 'calle',
  poda: 'calle',
  ducto: 'ducto',
  mediovano: 'calle',
  cala: 'calle',
  eri: 'calle',
  ats: 'calle',
};
const vR = {
  aereo: 0.6,
  techo: 0.5,
  media: 0.5,
  poste: 0.5,
  poda: 0.3,
  mediovano: 0.5,
  cala: 0.5,
  eri: 0.4,
  ats: 0.4,
};
function yR(a) {
  let e = /^(\d{1,2})/.exec(a ?? '');
  if (!e) {
    return 0.6;
  }
  let t = +e[1];
  if ((t >= 7 && t < 9) || (t >= 16 && t < 19)) {
    return 1;
  } else if (t >= 9 && t < 16) {
    return 0.7;
  } else if (t >= 19 && t < 22) {
    return 0.4;
  } else {
    return 0.15;
  }
}
function nivelesAmbiente(a = {}) {
  let e = a.tipo ?? 'aereo';
  let t = V1[a.ambiente] ? a.ambiente : (bR[e] ?? 'neutro');
  let n = V1[t];
  let i = /avenida/i.test(a.lugar ?? '') ? 1.3 : 1;
  let o = (vR[e] ?? 0.5) * yR(a.hora) * i;
  let r = Number.isFinite(a.viento) ? a.viento : 0;
  let s = Math.max(0, Math.min(1, (r - 8) / 34));
  return {
    perfil: t,
    transito: Math.min(1, o) * n.transito * 0.09,
    viento: s * n.viento * 0.2,
    lluvia: n.lluvia,
    reverb: n.reverb * 0.6,
    zumbido: n.zumbido * 0.012,
  };
}
let Y1 = null;
function ER() {
  if (Eh || !ctx) {
    return;
  }
  let a = 3;
  let e = Math.floor(ctx.sampleRate * a);
  let t = bufferRuido(e);
  let n = () => {
    let p = ctx.createBufferSource();
    p.buffer = t;
    p.loop = true;
    p.start(0, Math.random() * a);
    return p;
  };
  Eh = n();
  let i = ctx.createBiquadFilter();
  i.type = 'bandpass';
  i.frequency.value = 3000;
  i.Q.value = 0.4;
  lluvia = ctx.createGain();
  lluvia.gain.value = 0;
  Eh.connect(i).connect(lluvia).connect(ambiente);
  let o = n();
  let r = ctx.createBiquadFilter();
  r.type = 'lowpass';
  r.frequency.value = 400;
  viento = ctx.createGain();
  viento.gain.value = 0;
  o.connect(r).connect(viento).connect(ambiente);
  let s = n();
  let l = ctx.createBiquadFilter();
  l.type = 'bandpass';
  l.frequency.value = 500;
  l.Q.value = 0.6;
  transito = ctx.createGain();
  transito.gain.value = 0;
  Xd = ctx.createOscillator();
  Xd.frequency.value = 0.2;
  Qd = ctx.createGain();
  Qd.gain.value = 0;
  Xd.connect(Qd).connect(transito.gain);
  s.connect(l).connect(transito).connect(ambiente);
  Xd.start();
  let c = ctx.createOscillator();
  c.type = 'triangle';
  c.frequency.value = 55;
  let d = ctx.createBiquadFilter();
  d.type = 'lowpass';
  d.frequency.value = 160;
  zumbido = ctx.createGain();
  zumbido.gain.value = 0;
  c.connect(d).connect(zumbido).connect(ambiente);
  c.start();
  Y1 = {
    lfo: Xd,
    fuentes: [Eh, o, s, c],
  };
}
function Lg(a) {
  if (!ctx || !lluvia) {
    return;
  }
  let e = ctx.currentTime;
  lluvia.gain.setTargetAtTime($1 * 0.35 * a.lluvia, e, 0.6);
  viento.gain.setTargetAtTime(a.viento, e, 0.8);
  transito.gain.setTargetAtTime(a.transito, e, 1.2);
  Qd.gain.setTargetAtTime(a.transito * 0.5, e, 1.2);
  zumbido.gain.setTargetAtTime(a.zumbido, e, 1.2);
  sala.gain.setTargetAtTime(a.reverb, e, 0.3);
}
function fijarLluvia(a) {
  $1 = Math.max(0, Math.min(1, a));
  if (ctx) {
    Lg(nivelesAmbiente(wh));
  }
}
function fijarAmbiente(a = {}) {
  wh = a;
  if (ctx) {
    Lg(nivelesAmbiente(a));
  }
  X1();
  return nivelesAmbiente(a);
}
function grafo() {
  if (ctx) {
    return {
      ctx,
      compresor,
      maestro,
      efectos,
      interfaz,
      ambiente,
      sala,
      ambiente_: {
        lluvia,
        viento,
        transito,
        zumbido,
        lfo: Qd,
        lfoFuente: Y1?.lfo,
      },
    };
  } else {
    return null;
  }
}
if (typeof window !== 'undefined') {
  window.__audio = {
    grafo,
    ducking,
    nivelesAmbiente,
  };
}
export {
  activarMusica,
  alternarSilencio,
  ducking,
  fijarAmbiente,
  fijarBucle,
  fijarCancion,
  fijarLluvia,
  fijarVolumen,
  iniciarAudio,
  sonidos,
};
