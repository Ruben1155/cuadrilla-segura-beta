import { SUPABASE } from '../config.js';
const iceServers = [
  {
    urls: 'stun:stun.l.google.com:19302',
  },
];
const eT = 11;
function conectarSala({ sala, id, alMensaje, alPar }) {
  let i = `realtime:mundo-${sala}`;
  let o = {
    ws: 'conectando',
    rtt: null,
    pares: new Map(),
    presencia: false,
  };
  let r;
  let s = 0;
  let l = false;
  let c = false;
  let u = 0;
  let d = [];
  let f = (v, E, M = i) => {
    if (r?.readyState === 1) {
      r.send(
        JSON.stringify({
          topic: M,
          event: v,
          payload: E,
          ref: String(++s),
        }),
      );
    }
  };
  let p = (v, E) =>
    f('broadcast', {
      type: 'broadcast',
      event: v,
      payload: E,
    });
  function x() {
    o.ws = 'conectando';
    l = false;
    r = new WebSocket(
      `${SUPABASE.url.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${SUPABASE.llave}&vsn=1.0.0`,
    );
    r.onopen = () =>
      f('phx_join', {
        config: {
          broadcast: {
            self: true,
          },
          presence: {
            key: id,
          },
          private: false,
        },
      });
    r.onerror = () => {
      o.ws = 'error';
    };
    r.onclose = () => {
      if (o.ws !== 'error') {
        o.ws = 'cerrado';
      }
      if (!c) {
        setTimeout(x, 3000);
      }
    };
    r.onmessage = v => {
      let E = JSON.parse(v.data);
      if (E.topic === i) {
        if (E.event === 'phx_reply' && !l) {
          if (E.payload?.status !== 'ok') {
            o.ws = 'rechazado';
            return;
          }
          l = true;
          o.ws = 'unido';
          f('presence', {
            type: 'presence',
            event: 'track',
            payload: {
              id,
            },
          });
          p('eco', {
            id,
            t: performance.now(),
          });
        } else if (E.event === 'presence_state') {
          for (let M of Object.keys(E.payload)) {
            y(M);
          }
          o.presencia = true;
        } else if (E.event === 'presence_diff') {
          for (let M of Object.keys(E.payload.joins ?? {})) {
            y(M);
          }
          for (let M of Object.keys(E.payload.leaves ?? {})) {
            if (!(M in (E.payload.joins ?? {}))) {
              m(M);
            }
          }
        } else if (E.event === 'broadcast') {
          let M = E.payload.payload;
          if (E.payload.event === 'eco') {
            if (M.id === id) {
              o.rtt = performance.now() - M.t;
            }
          } else if (M.de !== id) {
            if (o.pares.has(M.de)) {
              if (E.payload.event === 'rtc') {
                if (M.a === id && M.sdp) {
                  g(M).catch(() => {});
                }
              } else if ((E.payload.event === 'm' && !o.pares.get(M.de).directo) || E.payload.event === 'f') {
                alMensaje(M.m, M.de);
              }
            }
          }
        }
      }
    };
  }
  function y(v) {
    if (v === id || o.pares.has(v) || o.pares.size >= eT) {
      return;
    }
    let E = {
      id: v,
      pc: null,
      canal: null,
      directo: false,
      rtt: null,
    };
    o.pares.set(v, E);
    alPar?.(v, true);
    if (typeof RTCPeerConnection !== 'undefined' && id < v) {
      b(E).catch(() => {});
    }
  }
  function m(v) {
    let E = o.pares.get(v);
    if (E) {
      E.pc?.close();
      o.pares.delete(v);
      alPar?.(v, false);
    }
  }
  function h(v, E) {
    v.canal = E;
    E.onopen = () => {
      v.directo = true;
    };
    E.onclose = () => {
      v.directo = false;
    };
    E.onmessage = M => {
      let I = JSON.parse(M.data);
      if (I.t === 'ping') {
        E.send(
          JSON.stringify({
            t: 'pong',
            v: I.v,
          }),
        );
      } else if (I.t === 'pong') {
        v.rtt = performance.now() - I.v;
      } else {
        alMensaje(I, v.id);
      }
    };
  }
  let _ = v =>
    new Promise(E => {
      if (v.iceGatheringState === 'complete') {
        return E();
      }
      let M = setTimeout(E, 2000);
      v.addEventListener('icegatheringstatechange', () => {
        if (v.iceGatheringState === 'complete') {
          clearTimeout(M);
          E();
        }
      });
    });
  async function b(v) {
    v.pc?.close();
    v.tOferta = performance.now();
    v.intentos = (v.intentos ?? 0) + 1;
    let E = (v.pc = new RTCPeerConnection({
      iceServers,
    }));
    h(
      v,
      E.createDataChannel('m', {
        ordered: false,
        maxRetransmits: 0,
      }),
    );
    await E.setLocalDescription(await E.createOffer());
    await _(E);
    p('rtc', {
      de: id,
      a: v.id,
      sdp: E.localDescription,
    });
  }
  async function g({ de, sdp }) {
    let M = o.pares.get(de);
    if (sdp.type === 'offer') {
      M.pc?.close();
      let I = (M.pc = new RTCPeerConnection({
        iceServers,
      }));
      I.ondatachannel = P => h(M, P.channel);
      await I.setRemoteDescription(sdp);
      await I.setLocalDescription(await I.createAnswer());
      await _(I);
      p('rtc', {
        de: id,
        a: de,
        sdp: I.localDescription,
      });
    } else {
      await M.pc?.setRemoteDescription(sdp);
    }
  }
  function S(v) {
    let E = JSON.stringify(v);
    let M = false;
    for (let P of o.pares.values()) {
      if (P.directo && P.canal.readyState === 'open') {
        P.canal.send(E);
      } else {
        M = true;
      }
    }
    let I = performance.now();
    if (M && l && I - u > 500) {
      u = I;
      p('m', {
        de: id,
        m: v,
      });
    }
  }
  let A = v =>
    p('f', {
      de: id,
      m: v,
    });
  d.push(setInterval(() => f('heartbeat', {}, 'phoenix'), 25000));
  d.push(
    setInterval(() => {
      if (l) {
        p('eco', {
          id,
          t: performance.now(),
        });
      }
      for (let v of o.pares.values()) {
        if (v.directo && v.canal.readyState === 'open') {
          v.canal.send(
            JSON.stringify({
              t: 'ping',
              v: performance.now(),
            }),
          );
        } else if (
          l &&
          id < v.id &&
          typeof RTCPeerConnection !== 'undefined' &&
          v.intentos < 5 &&
          performance.now() - v.tOferta > 7000
        ) {
          b(v).catch(() => {});
        }
      }
    }, 4000),
  );
  x();
  function T() {
    c = true;
    d.forEach(clearInterval);
    for (let v of [...o.pares.keys()]) {
      m(v);
    }
    r?.close();
  }
  return {
    estado: o,
    enviar: S,
    fiable: A,
    cerrar: T,
  };
}
export { conectarSala };
