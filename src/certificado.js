import logo from './recursos/logo.png';
import { TEMAS } from './datos/normativa.js';
import { matrizQr } from './util/qr.js';
import { formatearCodigo, urlVerificacion } from './servidor/supabase.js';
function jR(a) {
  let e = 2166136261;
  for (let t of `${a.nombre}|${a.fecha}|${a._puntaje}|${a.jornadas}`) {
    e ^= t.charCodeAt(0);
    e = Math.imul(e, 16777619) >>> 0;
  }
  return e.toString(36).toUpperCase().padStart(7, '0').slice(0, 8);
}
function cargarImagen(a) {
  return new Promise(e => {
    let t = new Image();
    t.onload = () => e(t);
    t.onerror = () => e(null);
    t.src = a;
  });
}
function GR(a, e, t) {
  let n = matrizQr(urlVerificacion(e));
  let i = 4;
  let o = (n.length + 4) * i;
  let r = t - 60 - o;
  let s = 290;
  a.fillStyle = '#FFFFFF';
  a.fillRect(r, s, o, o);
  a.fillStyle = '#0A2342';
  n.forEach((l, c) =>
    l.forEach((d, p) => {
      if (d) {
        a.fillRect(r + (p + 2) * i, s + (c + 2) * i, i, i);
      }
    }),
  );
  a.fillStyle = '#5B6B7F';
  a.font = '700 18px Montserrat, sans-serif';
  a.textAlign = 'center';
  a.fillText('VERIFICAR', r + o / 2, s + o + 28);
}
async function dibujarCertificado(a) {
  let n = document.createElement('canvas');
  n.width = 1600;
  n.height = 1130;
  let i = n.getContext('2d');
  await document.fonts?.ready;
  i.fillStyle = '#FFFFFF';
  i.fillRect(0, 0, 1600, 1130);
  i.fillStyle = '#004E96';
  i.fillRect(0, 0, 1600, 190);
  i.fillStyle = '#FFD627';
  i.fillRect(0, 190, 1600, 12);
  i.strokeStyle = '#004E96';
  i.lineWidth = 6;
  i.strokeRect(40, 240, 1520, 840);
  i.strokeStyle = '#FFD627';
  i.lineWidth = 40;
  i.beginPath();
  i.arc(1640, -60, 300, Math.PI * 0.5, Math.PI * 1.05);
  i.stroke();
  let o = await cargarImagen(logo);
  if (o) {
    i.drawImage(o, 70, 50, (o.width * 90) / o.height, 90);
  }
  i.fillStyle = '#FFFFFF';
  i.font = '800 30px Montserrat, sans-serif';
  i.textAlign = 'right';
  i.fillText('Salud y Seguridad en el Trabajo', 1270, 105);
  i.textAlign = 'center';
  i.fillStyle = '#004E96';
  i.font = '800 28px Montserrat, sans-serif';
  i.fillText('CERTIFICADO DE PARTICIPACIÓN', 800, 330);
  i.fillStyle = '#0A2342';
  i.font = '900 64px Montserrat, sans-serif';
  i.fillText('Cuadrilla Segura', 800, 410);
  i.fillStyle = '#5B6B7F';
  i.font = '500 30px Montserrat, sans-serif';
  i.fillText('Se otorga a', 800, 500);
  i.fillStyle = '#0A2342';
  i.font = '900 72px Montserrat, sans-serif';
  i.fillText(a.nombre || 'Participante', 800, 590);
  i.fillStyle = '#004E96';
  i.font = '700 30px Montserrat, sans-serif';
  i.fillText([a.puesto, a.division, a.sitio].filter(Boolean).join(' · '), 800, 645);
  i.fillStyle = '#3D4B5C';
  i.font = '500 30px Montserrat, sans-serif';
  let r = (a._temas?.length ? a._temas : ['sst', 'fibra']).map(d => TEMAS[d]);
  i.fillText(`por completar la simulaci\xF3n de trabajo seguro en ${r.map(d => d.corto).join(', ')},`, 800, 720);
  i.fillText(`basada en: ${[...new Set(r.map(d => d.fuentes))].join(' · ')}.`, 800, 762);
  let s = a._especialidades ?? [];
  if (s.length) {
    let d = s.length;
    let p = '';
    do {
      p = `Especialidades: ${s.slice(0, d).join(', ')}${d < s.length ? ` y ${s.length - d} m\xE1s` : ''}`;
      i.font = '600 24px Montserrat, sans-serif';
    } while (i.measureText(p).width > 1240 && --d > 1);
    i.fillStyle = '#004E96';
    i.fillText(p, 800, 800);
  }
  [
    ['Jornadas', a.jornadas.split(', ').length + ''],
    ['Puntaje de seguridad', a.puntaje],
    ['Estrellas', a.estrellas.split(' (')[0]],
    ['Tiempo', a.tiempo],
  ].forEach(([d, p], u) => {
    let f = 160 + u * 330;
    let m = 820;
    i.fillStyle = '#F1F4F9';
    i.beginPath();
    i.roundRect(f, m, 290, 130, 20);
    i.fill();
    i.fillStyle = '#5B6B7F';
    i.font = '700 20px Montserrat, sans-serif';
    i.fillText(d.toUpperCase(), f + 145, m + 42);
    i.fillStyle = '#004E96';
    i.font = '900 44px Montserrat, sans-serif';
    i.fillText(p, f + 145, m + 100);
  });
  let c = 22;
  i.fillStyle = '#5B6B7F';
  do {
    i.font = `600 ${c}px Montserrat, sans-serif`;
  } while (i.measureText(a.jornadas).width > 1440 && --c > 15);
  i.fillText(a.jornadas, 800, 1000);
  i.font = '600 22px Montserrat, sans-serif';
  i.fillText(
    a._codigo
      ? `${a.fecha}  \xB7  C\xF3digo de verificaci\xF3n: ${formatearCodigo(a._codigo)}`
      : `${a.fecha}  \xB7  C\xF3digo local (no verificable): ${jR(a)}`,
    800,
    1032,
  );
  i.fillStyle = '#0A2342';
  i.font = '800 26px Montserrat, sans-serif';
  i.fillText('«En altura, el anclaje correcto no es opcional.»', 800, 1066);
  if (a._codigo) {
    GR(i, a._codigo, 1600);
  }
  return n;
}
const nombreArchivoCertificado = a =>
  `Certificado_CuadrillaSegura_${(a.nombre || 'participante').replace(/\s+/g, '_')}.png`;
async function descargarCertificado(a, e = null) {
  let t = e ?? (await dibujarCertificado(a));
  let n = document.createElement('a');
  n.download = nombreArchivoCertificado(a);
  n.href = t.toDataURL('image/png');
  document.body.appendChild(n);
  n.click();
  n.remove();
}
async function mostrarCertificado(a, e = null) {
  let t = e ?? (await dibujarCertificado(a));
  let n = t.toDataURL('image/png');
  let i = document.createElement('iframe');
  i.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(i);
  let o = i.contentWindow.document;
  o.open();
  o.write(
    `<!doctype html><title>Certificado</title><style>@page{size:landscape;margin:0}html,body{margin:0}img{width:100%;display:block}</style><img src="${n}">`,
  );
  o.close();
  await new Promise(r => {
    let s = o.querySelector('img');
    if (s.complete) {
      r();
    } else {
      s.onload = r;
    }
  });
  i.contentWindow.focus();
  i.contentWindow.print();
  setTimeout(() => i.remove(), 60000);
  return true;
}
async function compartirCertificado(a, e = null) {
  let t = e ?? (await dibujarCertificado(a));
  let n = await new Promise(o => t.toBlob(o, 'image/png'));
  let i = new File([n], nombreArchivoCertificado(a), {
    type: 'image/png',
  });
  if (
    !navigator.canShare?.({
      files: [i],
    })
  ) {
    return false;
  }
  try {
    await navigator.share({
      files: [i],
      title: 'Certificado · Cuadrilla Segura',
    });
  } catch {}
  return true;
}
export { compartirCertificado, descargarCertificado, dibujarCertificado, mostrarCertificado };
