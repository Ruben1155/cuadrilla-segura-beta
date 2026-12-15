const penalizacion = (a, e) => Math.max(1, Math.round(a * (e === 'aprendiz' ? 0.65 : 1)));
const restarSeguridad = (a, e) => Math.max(0, a - e);
const sumarSeguridad = (a, e) => Math.min(100, a + e * 0.25);
const estrellas = a => (a >= 90 ? 3 : a >= 75 ? 2 : a >= 60 ? 1 : 0);
function m2(a, e = []) {
  let t = Object.fromEntries(e.map(n => [n, 100]));
  for (let n of a) {
    if (n.tipo === 'falta' && n.tema) {
      t[n.tema] = restarSeguridad(t[n.tema] ?? 100, n.puntos);
    }
  }
  return t;
}
function consejos({ faltas, stats, dificultad }) {
  let n = [];
  if (!faltas.length) {
    n.push({
      i: '🛡️',
      t: 'Cero faltas',
      d: 'Completaste la jornada sin una sola falta.',
    });
  }
  if (stats.stops > 0 && !stats.stopsTarde) {
    n.push({
      i: '✋',
      t: 'STOP a tiempo',
      d: 'Detuviste la labor cada vez que había un peligro.',
    });
  }
  if (stats.radar > 0) {
    n.push({
      i: '📡',
      t: 'Ojo de águila',
      d: 'Usaste el radar de peligros.',
    });
  }
  if (!stats.manualMal) {
    n.push({
      i: '📘',
      t: 'Manual al día',
      d: 'Aplicaste bien todas las reglas del manual de instalación.',
    });
  }
  if (!stats.prohibidos) {
    n.push({
      i: '🪜',
      t: 'Tres puntos',
      d: 'Nunca pisaste los peldaños prohibidos.',
    });
  }
  if (!stats.pistas && dificultad === 'tecnico') {
    n.push({
      i: '🦺',
      t: 'Técnico autónomo',
      d: 'Sin ayudas ni pistas en dificultad Técnico.',
    });
  }
  return n;
}
function x2(a) {
  let e = a >>> 0;
  return () => {
    e = (e + 1831565813) >>> 0;
    let t = e;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export { consejos, estrellas, m2, penalizacion, restarSeguridad, sumarSeguridad, x2 };
