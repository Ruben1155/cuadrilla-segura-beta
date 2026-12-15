const ESCALAS = {
  mayor: [0, 2, 4, 5, 7, 9, 11],
  menor: [0, 2, 3, 5, 7, 8, 10],
  dorico: [0, 2, 3, 5, 7, 9, 10],
  mixolidio: [0, 2, 4, 5, 7, 9, 10],
};
const CANCIONES = {
  menu: {
    bpm: 84,
    raiz: 55,
    modo: 'mayor',
    grados: [0, 4, 5, 3],
    pad: 'triangle',
    lead: 'sine',
    perc: 0.25,
    arpegio: 1,
    aire: 0.35,
  },
  'aereo-calle-tigre': {
    bpm: 100,
    raiz: 55,
    modo: 'mayor',
    grados: [0, 4, 5, 3],
    pad: 'sawtooth',
    lead: 'triangle',
    perc: 0.6,
    arpegio: 2,
    aire: 0.2,
  },
  'aereo-san-jose': {
    bpm: 92,
    raiz: 50,
    modo: 'mayor',
    grados: [0, 5, 3, 4],
    pad: 'triangle',
    lead: 'triangle',
    perc: 0.45,
    arpegio: 2,
    aire: 0.25,
  },
  'aereo-desamparados': {
    bpm: 84,
    raiz: 57,
    modo: 'menor',
    grados: [0, 5, 2, 6],
    pad: 'sawtooth',
    lead: 'sine',
    perc: 0.4,
    arpegio: 1,
    aire: 0.4,
  },
  'aereo-avenida-central': {
    bpm: 112,
    raiz: 52,
    modo: 'menor',
    grados: [0, 6, 5, 6],
    pad: 'sawtooth',
    lead: 'square',
    perc: 0.75,
    arpegio: 2,
    aire: 0.15,
  },
  'ducto-san-rafael': {
    bpm: 76,
    raiz: 50,
    modo: 'dorico',
    grados: [0, 3, 0, 6],
    pad: 'triangle',
    lead: 'sine',
    perc: 0.2,
    arpegio: 1,
    aire: 0.6,
  },
  'ats-del-dia': {
    bpm: 88,
    raiz: 60,
    modo: 'mayor',
    grados: [0, 3, 4, 0],
    pad: 'triangle',
    lead: 'triangle',
    perc: 0.35,
    arpegio: 2,
    aire: 0.25,
  },
  'medio-vano': {
    bpm: 96,
    raiz: 53,
    modo: 'mayor',
    grados: [0, 2, 3, 4],
    pad: 'sawtooth',
    lead: 'triangle',
    perc: 0.55,
    arpegio: 2,
    aire: 0.2,
  },
  'inspeccion-posteria': {
    bpm: 90,
    raiz: 59,
    modo: 'menor',
    grados: [0, 3, 6, 4],
    pad: 'triangle',
    lead: 'sine',
    perc: 0.4,
    arpegio: 1,
    aire: 0.3,
  },
  'cala-ducto': {
    bpm: 104,
    raiz: 55,
    modo: 'mixolidio',
    grados: [0, 6, 3, 0],
    pad: 'triangle',
    lead: 'square',
    perc: 0.6,
    arpegio: 2,
    aire: 0.15,
  },
  'emergencia-altura': {
    bpm: 118,
    raiz: 48,
    modo: 'menor',
    grados: [0, 5, 6, 4],
    pad: 'sawtooth',
    lead: 'square',
    perc: 0.8,
    arpegio: 2,
    aire: 0.2,
  },
};
const midiAHz = a => 2 ** ((a - 69) / 12) * 440;
const hashTexto = a => {
  let e = 2166136261;
  for (let t of a) {
    e = Math.imul(e ^ t.charCodeAt(0), 16777619);
  }
  return e >>> 0;
};
const mulberry32 = a => () => {
  a = (a + 1831565813) >>> 0;
  let e = a;
  e = Math.imul(e ^ (e >>> 15), e | 1);
  e ^= e + Math.imul(e ^ (e >>> 7), e | 61);
  return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
};
function partitura(a) {
  let e = CANCIONES[a] ?? CANCIONES.menu;
  let t = ESCALAS[e.modo];
  let n = mulberry32(hashTexto(a));
  let i = (r, s = 0) => {
    let l = ((r % 7) + 7) % 7;
    let c = Math.floor(r / 7);
    return e.raiz + t[l] + (c + s) * 12;
  };
  let o = Array.from(
    {
      length: 8,
    },
    () => (n() < 0.3 ? null : Math.floor(n() * 5)),
  );
  return Array.from(
    {
      length: 8,
    },
    (r, s) => {
      let l = e.grados[s % e.grados.length];
      let c = [i(l), i(l + 2), i(l + 4)];
      let d =
        s < 4 && s % 2 === 0
          ? Array(8).fill(null)
          : o.map((p, u) => (p === null || (s === 7 && u > 5) ? null : i(l + p + (n() < 0.15 ? 1 : 0), 1)));
      return {
        acorde: c,
        bajo: i(l, -1),
        melodia: d,
      };
    },
  );
}
function crearMusica(a, e) {
  let t = null;
  let n = 0;
  let i = 0;
  let o = null;
  let r = null;
  let s = a.createDelay(1);
  let l = a.createGain();
  let c = a.createGain();
  s.connect(l).connect(s);
  s.connect(c).connect(e);
  l.gain.value = 0.32;
  let d = (() => {
    let g = a.sampleRate * 0.3;
    let h = a.createBuffer(1, g, a.sampleRate);
    let _ = h.getChannelData(0);
    for (let M = 0; M < g; M++) {
      _[M] = Math.random() * 2 - 1;
    }
    return h;
  })();
  function p(g, h, _, { tipo = 'triangle', vol = 0.1, ataque = 0.01, corte = 2400, eco = 0 } = {}) {
    let x = a.createOscillator();
    let S = a.createGain();
    let A = a.createBiquadFilter();
    x.type = tipo;
    x.frequency.value = g;
    A.type = 'lowpass';
    A.frequency.value = corte;
    S.gain.setValueAtTime(0, h);
    S.gain.linearRampToValueAtTime(vol, h + ataque);
    S.gain.exponentialRampToValueAtTime(0.0001, h + _);
    x.connect(A).connect(S).connect(e);
    if (eco) {
      let k = a.createGain();
      k.gain.value = eco;
      S.connect(k).connect(s);
    }
    x.start(h);
    x.stop(h + _ + 0.05);
  }
  function u(g, { f0 = 120, f1 = 45, vol = 0.25 } = {}) {
    let y = a.createOscillator();
    let T = a.createGain();
    y.frequency.setValueAtTime(f0, g);
    y.frequency.exponentialRampToValueAtTime(f1, g + 0.12);
    T.gain.setValueAtTime(vol, g);
    T.gain.exponentialRampToValueAtTime(0.0001, g + 0.25);
    y.connect(T).connect(e);
    y.start(g);
    y.stop(g + 0.3);
  }
  function f(g, h = 0.05, _ = 0.05) {
    let M = a.createBufferSource();
    let y = a.createBiquadFilter();
    let T = a.createGain();
    M.buffer = d;
    y.type = 'highpass';
    y.frequency.value = 7000;
    T.gain.setValueAtTime(h, g);
    T.gain.exponentialRampToValueAtTime(0.0001, g + _);
    M.connect(y).connect(T).connect(e);
    M.start(g, Math.random() * 0.2);
    M.stop(g + _ + 0.02);
  }
  function m(g) {
    let h = CANCIONES[t] ?? CANCIONES.menu;
    let _ = r[n % r.length];
    let M = 60 / h.bpm;
    let y = M * 4;
    s.delayTime.setValueAtTime(M * 0.75, g);
    c.gain.setValueAtTime(h.aire * 0.5, g);
    for (let T of _.acorde) {
      p(midiAHz(T), g, y * 0.98, {
        tipo: h.pad,
        vol: 0.022,
        ataque: 0.35,
        corte: 900,
      });
    }
    for (let [T, E, z] of [
      [0, 1.6, _.bajo],
      [2, 1.2, _.bajo],
      [3.5, 0.45, _.bajo + 7],
    ]) {
      p(midiAHz(z), g + T * M, E * M, {
        tipo: 'triangle',
        vol: 0.09,
        corte: 500,
      });
    }
    if (h.arpegio) {
      let T = h.arpegio * 4;
      let E = [..._.acorde, _.acorde[1] + 12];
      for (let z = 0; z < T; z++) {
        p(midiAHz(E[z % E.length] + 12), g + (z * y) / T, (y / T) * 0.9, {
          tipo: 'triangle',
          vol: 0.022,
          ataque: 0.005,
          corte: 3000,
          eco: 0.5,
        });
      }
    }
    _.melodia.forEach((T, E) => {
      if (T !== null) {
        p(midiAHz(T), g + (E * M) / 2, M * 0.48, {
          tipo: h.lead,
          vol: h.lead === 'square' ? 0.018 : 0.035,
          ataque: 0.01,
          corte: 2600,
          eco: 0.6,
        });
      }
    });
    if (h.perc) {
      for (let T of [0, 2]) {
        u(g + T * M, {
          vol: h.perc * 0.2,
        });
      }
      if (h.perc > 0.5) {
        u(g + M * 2.5, {
          vol: h.perc * 0.12,
        });
      }
      for (let T = 0; T < 8; T++) {
        f(g + ((T + 0.5) * M) / 2 - M / 4, (T % 2 ? 0.035 : 0.02) * h.perc);
      }
    }
    n++;
    return y;
  }
  function v() {
    while (t && i < a.currentTime + 0.25) {
      i += m(i);
    }
  }
  return {
    tocar(g) {
      if (g !== t) {
        t = g;
        n = 0;
        if (!g) {
          clearInterval(o);
          o = null;
          return;
        }
        r = partitura(g);
        i = a.currentTime + 0.1;
        if (!o) {
          o = setInterval(v, 50);
          o?.unref?.();
        }
        v();
      }
    },
    get clave() {
      return t;
    },
  };
}
export { crearMusica };
