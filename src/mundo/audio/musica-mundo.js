import { fijarVolumen, iniciarAudio } from '../../audio/sonido.js';
const Au = 60 / 116 / 2;
const gT = 0.25;
const Hh = a => 2 ** ((a - 69) / 12) * 440;
const xT = [
  [48, 52, 55],
  [45, 48, 52],
  [41, 45, 48],
  [43, 47, 50],
];
const N1 = [
  [
    72, 0, 76, 79, 0, 76, 74, 72, 69, 0, 72, 76, 0, 74, 72, 69, 65, 0, 69, 72, 0, 74, 72, 69, 67, 71, 74, 0, 79, 77, 74,
    71,
  ],
  [
    79, 0, 79, 77, 76, 0, 74, 76, 72, 0, 0, 76, 74, 72, 69, 0, 77, 0, 76, 74, 72, 0, 69, 72, 74, 0, 71, 72, 74, 76, 77,
    79,
  ],
  [
    76, 76, 0, 79, 0, 76, 72, 0, 81, 0, 79, 76, 72, 0, 76, 0, 77, 0, 81, 0, 79, 77, 76, 72, 74, 0, 79, 0, 77, 76, 74,
    71,
  ],
];
function crearMusicaMundo() {
  let a = null;
  let e = null;
  let t = 1;
  let n = 0.5;
  let i = 0;
  let o = 0;
  let r = null;
  let s = null;
  function l() {
    iniciarAudio();
    if (!a) {
      try {
        a = new (window.AudioContext || window.webkitAudioContext)();
        e = a.createGain();
        e.gain.value = n * 0.22;
        e.connect(a.destination);
        r = a.createOscillator();
        r.type = 'sawtooth';
        r.frequency.value = 40;
        let h = a.createBiquadFilter();
        h.type = 'lowpass';
        h.frequency.value = 420;
        s = a.createGain();
        s.gain.value = 0;
        r.connect(h).connect(s).connect(a.destination);
        r.start();
      } catch {
        a = null;
        return;
      }
    }
    if (a.state !== 'running') {
      a.resume?.().catch?.(() => {});
    }
  }
  for (let h of ['pointerdown', 'keydown', 'touchend']) {
    addEventListener(h, l, {
      passive: true,
    });
  }
  let c = new Map();
  function u(h) {
    if (!c.has(h)) {
      let b = new Float32Array(16);
      let g = new Float32Array(16);
      for (let S = 1; S < 16; S++) {
        b[S] = (2 / (S * Math.PI)) * Math.sin(S * Math.PI * h);
      }
      c.set(h, a.createPeriodicWave(b, g));
    }
    return c.get(h);
  }
  function d(h, _, b, g, S, A) {
    let T = a.createOscillator();
    let v = a.createGain();
    if (h === 'pulso') {
      T.setPeriodicWave(u(A));
    } else {
      T.type = h;
    }
    T.frequency.value = _;
    v.gain.setValueAtTime(S, b);
    v.gain.exponentialRampToValueAtTime(0.0005, b + g);
    T.connect(v).connect(e);
    T.start(b);
    T.stop(b + g + 0.02);
  }
  function f(h) {
    let _ = a.createOscillator();
    let b = a.createGain();
    _.frequency.setValueAtTime(140, h);
    _.frequency.exponentialRampToValueAtTime(45, h + 0.12);
    b.gain.setValueAtTime(0.9, h);
    b.gain.exponentialRampToValueAtTime(0.001, h + 0.14);
    _.connect(b).connect(e);
    _.start(h);
    _.stop(h + 0.16);
  }
  let p = null;
  function x(h, _) {
    p ??= (() => {
      let A = a.createBuffer(1, a.sampleRate * 0.06, a.sampleRate);
      let T = A.getChannelData(0);
      for (let v = 0; v < T.length; v++) {
        T[v] = Math.random() * 2 - 1;
      }
      return A;
    })();
    let b = a.createBufferSource();
    let g = a.createBiquadFilter();
    let S = a.createGain();
    b.buffer = p;
    g.type = 'highpass';
    g.frequency.value = 6000;
    S.gain.setValueAtTime(_, h);
    S.gain.exponentialRampToValueAtTime(0.001, h + 0.05);
    b.connect(g).connect(S).connect(e);
    b.start(h);
  }
  function y(h, _) {
    let b = Math.floor(h / 32) % N1.length;
    let g = h % 32;
    let S = xT[Math.floor(g / 8)];
    let A = N1[b][g];
    if (A) {
      d('pulso', Hh(A), _, Au * 1.6, 0.22, 0.25);
    }
    if (g % 2 === 0) {
      d('triangle', Hh(S[0] - 12), _, Au * 1.8, 0.5);
    }
    d('pulso', Hh(S[g % 3] + 12), _, Au * 0.5, 0.05, 0.125);
    if (g % 4 === 0) {
      f(_);
    }
    x(_, g % 2 ? 0.05 : 0.1);
  }
  function m(h = null) {
    if (!a || a.state !== 'running') {
      return;
    }
    if (i < a.currentTime) {
      i = a.currentTime + 0.05;
    }
    if (n > 0) {
      while (i < a.currentTime + gT) {
        y(o++, i);
        i += Au;
      }
    } else {
      i = a.currentTime;
    }
    let _ = Math.abs(h ?? 0);
    let b = a.currentTime;
    r.frequency.setTargetAtTime(38 + _ * 3.2, b, 0.15);
    s.gain.setTargetAtTime(h === null ? 0 : (0.05 + Math.min(0.08, _ * 0.004)) * t, b, 0.2);
  }
  return {
    desbloquear: l,
    cada: m,
    get activo() {
      return a?.state === 'running';
    },
    volumen(h, _) {
      n = h;
      t = _;
      fijarVolumen(_);
      if (e) {
        e.gain.setTargetAtTime(h * 0.22, a.currentTime, 0.1);
      }
    },
    atenuar(h) {
      if (e) {
        e.gain.setTargetAtTime(n * (h ? 0.08 : 0.22), a.currentTime, 0.3);
      }
    },
  };
}
export { crearMusicaMundo };
