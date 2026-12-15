import { FORMULARIO_RESULTADOS, PREFIJO, version } from './config.js';
import { CORREO_INSTRUCTOR, TEMAS } from './datos/normativa.js';
import { JORNADAS } from './datos/jornadas.js';
import { certificacionAprobada } from './jornadas/registro.js';
const Qy = PREFIJO + 'participante';
const Ky = PREFIJO + 'progreso';
const Zy = PREFIJO + 'correo-instructor';
const Jy = /^[a-z0-9._%+-]+@ice\.go\.cr$/;
function correoInstructorDeUrl(a = globalThis.location?.search ?? '') {
  let e = new URLSearchParams(a).get('correo')?.trim().toLowerCase();
  if (e && Jy.test(e)) {
    try {
      localStorage.setItem(Zy, e);
    } catch {}
    return e;
  }
  let t = null;
  try {
    t = localStorage.getItem(Zy);
  } catch {}
  if (t && Jy.test(t)) {
    return t;
  } else {
    return CORREO_INSTRUCTOR;
  }
}
const Uh = [
  'nombre',
  'puesto',
  'sitio',
  'division',
  'jornadas',
  'modo',
  'puntaje',
  'estrellas',
  'tiempo',
  'aciertos',
  'faltas',
  'fecha',
  'version',
];
function leerParticipante() {
  try {
    return JSON.parse(localStorage.getItem(Qy) || 'null');
  } catch {
    return null;
  }
}
function guardarParticipante(a) {
  try {
    localStorage.setItem(Qy, JSON.stringify(a));
  } catch {}
}
function leerProgreso() {
  try {
    return JSON.parse(localStorage.getItem(Ky) || '{}');
  } catch {
    return {};
  }
}
function guardarEstrellas(a, e) {
  let t = leerProgreso();
  t[a] = Math.max(t[a] ?? 0, e);
  try {
    localStorage.setItem(Ky, JSON.stringify(t));
  } catch {}
}
const cc = a =>
  String(a ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const kR = a => `${Math.floor(a / 60)}:${String(Math.floor(a % 60)).padStart(2, '0')}`;
const FR = a =>
  cc(a)
    .replace('Manual MNO-DS-GE-001', 'Manual')
    .replace(/ · /g, ' ')
    .replace(/Trabajo seguro en |Lineamientos en |Uso de equipo de /gi, '')
    .slice(0, 42);
function resumenResultados(a, e, { modo }) {
  let n = e.length || 1;
  let i = Math.round(e.reduce((s, l) => s + l.seguridad, 0) / n);
  let o = e.flatMap(s =>
    s.faltas.map(l => ({
      ...l,
      jornada: s.nivel.id,
    })),
  );
  let r = e.reduce((s, l) => s + l.aciertos.length, 0);
  return {
    nombre: cc(a?.nombre),
    puesto: cc(a?.puesto),
    sitio: cc(a?.sitio),
    division: cc(a?.division),
    jornadas: e.map(s => `J${s.nivel.id} ${s.nivel.lugar.split(',')[0]}`).join(', '),
    modo,
    puntaje: `${i}/100`,
    estrellas: `${e.reduce((s, l) => s + l.estrellas, 0)} de ${e.length * 3} (${e.map(s => s.estrellas).join('-')})`,
    tiempo: kR(e.reduce((s, l) => s + l.tiempo, 0)),
    aciertos: `${r} aciertos`,
    faltas: o.length
      ? o
          .slice(0, 12)
          .map(
            s =>
              `J${s.jornada} \u2212${s.puntos} ${cc(s.texto).split(':')[0].slice(0, 60)}${s.ref ? ` (${FR(s.ref)})` : ''}`,
          )
          .join('; ') + (o.length > 12 ? `; y ${o.length - 12} m\xE1s` : '')
      : 'Ninguna',
    fecha: new Date().toLocaleString('es-CR', {
      dateStyle: 'short',
      timeStyle: 'short',
    }),
    version,
    _aprobado: certificacionAprobada(e),
    _puntaje: i,
    _faltas: o,
    _temas: [...new Set(e.filter(s => s.nivel.fuente !== 'demo').flatMap(s => s.nivel.temas ?? []))].filter(
      s => TEMAS[s],
    ),
    _especialidades: [
      ...new Map(
        e
          .filter(s => !s.nivel.certificacion && s.nivel.fuente !== 'demo' && s.estrellas >= 2)
          .map(s => [s.nivel.id, s.nivel.especialidad ?? s.nivel.nombre]),
      ).values(),
    ],
  };
}
function nE(a, e) {
  let t = i => JORNADAS.findIndex(o => o.clave === i.clave);
  let n = e.jornadas.reduce((i, o) => i + o.estrellas, 0);
  return {
    ...a,
    nombre: e.nombre,
    _codigo: e.codigo,
    _puntaje: e.puntaje,
    _temas: e.temas.filter(i => TEMAS[i]),
    jornadas: [...e.jornadas]
      .sort((i, o) => t(i) - t(o))
      .map(i => {
        let o = JORNADAS[t(i)];
        if (o) {
          return `J${o.id} ${o.lugar.split(',')[0]}`;
        } else {
          return i.clave;
        }
      })
      .join(', '),
    puntaje: `${e.puntaje}/100`,
    estrellas: `${n} de ${e.jornadas.length * 3}`,
    fecha: new Date(e.emitido).toLocaleString('es-CR', {
      dateStyle: 'short',
      timeStyle: 'short',
    }),
  };
}
function BR() {
  if (!FORMULARIO_RESULTADOS.enlace) {
    return null;
  }
  try {
    let a = new URL(FORMULARIO_RESULTADOS.enlace);
    let e = {};
    for (let [t, n] of a.searchParams) {
      let i = parseInt(n, 10);
      if (/^r/.test(t) && i >= 1 && i <= Uh.length) {
        e[Uh[i - 1]] = t;
      }
    }
    if (Object.keys(e).length) {
      return {
        u: a,
        mapa: e,
      };
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
function enlaceFormulario(a) {
  let e = BR();
  if (!e) {
    return null;
  }
  let t = new URL(e.u.origin + e.u.pathname);
  for (let [i, o] of e.u.searchParams) {
    if (!/^r/.test(i)) {
      t.searchParams.set(i, o);
    }
  }
  for (let i of Uh) {
    if (e.mapa[i]) {
      t.searchParams.set(e.mapa[i], a[i] ?? '');
    }
  }
  let n = t.toString();
  if (n.length > 1900 && e.mapa.faltas) {
    t.searchParams.set(e.mapa.faltas, a.faltas.slice(0, 600) + '…');
    n = t.toString();
  }
  return n;
}
const NR = {
  nombre: 'Nombre',
  puesto: 'Puesto',
  sitio: 'Sitio de trabajo',
  division: 'División',
  jornadas: 'Jornadas',
  modo: 'Modo',
  puntaje: 'Puntaje de seguridad',
  estrellas: 'Estrellas',
  tiempo: 'Tiempo',
  aciertos: 'Aciertos',
  faltas: 'Faltas',
  fecha: 'Fecha',
  version: 'Versión',
};
function textoResultados(a) {
  return `Cuadrilla Segura \xB7 resultados
${Uh.map(e => `${NR[e]}: ${a[e]}`).join(`
`)}`;
}
function enlaceCorreoResultados(a) {
  let e = `Resultados Cuadrilla Segura \xB7 ${a.nombre || 'participante'}`;
  return `mailto:${encodeURIComponent(correoInstructorDeUrl())}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(textoResultados(a))}`;
}
export {
  correoInstructorDeUrl,
  enlaceCorreoResultados,
  enlaceFormulario,
  guardarEstrellas,
  guardarParticipante,
  leerParticipante,
  leerProgreso,
  nE,
  resumenResultados,
  textoResultados,
};
