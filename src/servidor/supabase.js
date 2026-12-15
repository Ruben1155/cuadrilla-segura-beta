import { PREFIJO, SUPABASE, URL_PUBLICA } from '../config.js';
const CLAVE_SESION = PREFIJO + 'sesion';
const CLAVE_COLA = PREFIJO + 'cola';
const leerLocal = (a, e) => {
  try {
    return JSON.parse(localStorage.getItem(a)) ?? e;
  } catch {
    return e;
  }
};
const guardarLocal = (a, e) => {
  try {
    localStorage.setItem(a, JSON.stringify(e));
  } catch {}
};
const ErrorServidor = class extends Error {};
async function peticion(a, e, t) {
  let n = await fetch(`${SUPABASE.url}/${a}`, {
    method: 'POST',
    body: JSON.stringify(e),
    headers: {
      apikey: SUPABASE.llave,
      'Content-Type': 'application/json',
      ...(t
        ? {
            Authorization: `Bearer ${t}`,
          }
        : {}),
    },
  });
  let i = await n.json().catch(() => null);
  if (!n.ok) {
    throw new ErrorServidor(i?.message || i?.msg || i?.error_description || `Error ${n.status}`);
  }
  return i;
}
async function auth(a, e) {
  let t = await peticion(`auth/v1/${a}`, e);
  let n = {
    token: t.access_token,
    renovar: t.refresh_token,
    vence: Date.now() + (t.expires_in - 60) * 1000,
    id: t.user?.id,
    anonimo: !!t.user?.is_anonymous,
  };
  guardarLocal(CLAVE_SESION, n);
  return n;
}
async function sesionValida() {
  let a = leerLocal(CLAVE_SESION, null);
  if (a?.token && a.vence > Date.now()) {
    return a;
  }
  if (a?.renovar) {
    try {
      return await auth('token?grant_type=refresh_token', {
        refresh_token: a.renovar,
      });
    } catch (e) {
      if (!(e instanceof ErrorServidor)) {
        throw e;
      }
    }
  }
  return auth('signup', {});
}
const sesionGuardada = () => leerLocal(CLAVE_SESION, null);
const iniciarSesion = (a, e) =>
  auth('token?grant_type=password', {
    email: a,
    password: e,
  });
async function rpc(a, e = {}) {
  let t = await sesionValida();
  return peticion(`rest/v1/rpc/${a}`, e, t.token);
}
const normalizarCodigo = a =>
  String(a ?? '')
    .toUpperCase()
    .replace(/[^A-Z2-9]/g, '');
const formatearCodigo = a => String(a ?? '').replace(/(.{4})(?=.)/g, '$1-');
const urlVerificacion = a => `${URL_PUBLICA}?verificar=${a}`;
async function emitirCertificado(a) {
  if (!a) {
    return {
      cert: null,
      motivo: null,
    };
  }
  try {
    if (pendientes()) {
      await enviarPendientes();
    }
    if (pendientes()) {
      return {
        cert: null,
        motivo: 'hay jornadas sin enviar (sin señal)',
      };
    } else {
      return {
        cert: await rpc('emitir_certificado'),
        motivo: null,
      };
    }
  } catch (e) {
    return {
      cert: null,
      motivo: e instanceof ErrorServidor ? e.message : 'sin conexión con el servidor',
    };
  }
}
const verificarCertificado = a =>
  peticion('rest/v1/rpc/verificar_certificado', {
    p_codigo: a,
  });
const pendientes = () => leerLocal(CLAVE_COLA, []).length;
function encolarPartida(a, e) {
  let t = leerLocal(CLAVE_COLA, []);
  t.push({
    p_codigo: a,
    p_clave: e.clave,
    p_version: e.version,
    p_dificultad: e.dificultad,
    p_eventos: e.eventos,
    p_tiempo: Math.round(e.tiempo),
  });
  guardarLocal(CLAVE_COLA, t);
  return enviarPendientes();
}
let qh = null;
function enviarPendientes({ espera = 11000 } = {}) {
  qh ??= (async () => {
    let e = null;
    try {
      for (let t = leerLocal(CLAVE_COLA, []); t.length; t = leerLocal(CLAVE_COLA, [])) {
        try {
          e = await rpc('registrar_partida', t[0]);
        } catch (n) {
          if (!(n instanceof ErrorServidor)) {
            return e;
          }
          if (/demasiado rápido/.test(n.message)) {
            await new Promise(i => setTimeout(i, espera));
            continue;
          }
          e = {
            error: n.message,
          };
        }
        guardarLocal(CLAVE_COLA, leerLocal(CLAVE_COLA, []).slice(1));
      }
      return e;
    } finally {
      qh = null;
    }
  })();
  return qh;
}
export {
  emitirCertificado,
  encolarPartida,
  enviarPendientes,
  formatearCodigo,
  iniciarSesion,
  normalizarCodigo,
  pendientes,
  rpc,
  sesionGuardada,
  urlVerificacion,
  verificarCertificado,
};
