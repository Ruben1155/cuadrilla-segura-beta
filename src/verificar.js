import { escaparHtml } from './util/html.js';
import { TEMAS } from './datos/normativa.js';
import { JORNADAS } from './datos/jornadas.js';
import { formatearCodigo, normalizarCodigo, verificarCertificado } from './servidor/supabase.js';
import { fechaLarga, indiceJornada } from './sala.js';
function rx({ codigo = '', cert = null, error = null }) {
  if (error) {
    return `<div class="cert-verif-tarjeta cert-verif-error"><h1>No se pudo verificar</h1><p>${escaparHtml(error)}</p><p>Revisa la conexi\xF3n y vuelve a escanear el QR.</p></div>`;
  }
  if (!cert) {
    return `<div class="cert-verif-tarjeta cert-verif-no"><h1>Certificado no v\xE1lido</h1><p>No hay ning\xFAn certificado con el c\xF3digo <b>${escaparHtml(formatearCodigo(codigo)) || '(vacío)'}</b>. Revisa que est\xE9 completo.</p></div>`;
  }
  let n = [...cert.jornadas]
    .sort((o, r) => indiceJornada(o) - indiceJornada(r))
    .map(o => {
      let r = JORNADAS[indiceJornada(o)];
      return `<li><span>${r ? `J${r.id} \xB7 ${escaparHtml(r.lugar.split(',')[0])}` : escaparHtml(o.clave)}</span><b>${'★'.repeat(o.estrellas)} <small>${Math.round(o.seguridad)}/100</small></b></li>`;
    })
    .join('');
  let i = cert.temas
    .filter(o => TEMAS[o])
    .map(o => TEMAS[o].nombre)
    .join(' · ');
  return `<div class="cert-verif-tarjeta cert-verif-si">
    <span class="cert-verif-sello">\u2713 Certificado v\xE1lido</span>
    <h1>${escaparHtml(cert.nombre)}</h1>
    <p class="cert-verif-region">${escaparHtml(cert.region)} \xB7 emitido el ${escaparHtml(fechaLarga(cert.emitido))}</p>
    <h2>Jornadas de certificaci\xF3n</h2><ul class="cert-verif-lista">${n}</ul>
    <div class="cert-verif-datos"><div><label>Puntaje de seguridad</label><b>${Math.round(Number(cert.puntaje))}/100</b></div><div><label>Temas</label><span>${escaparHtml(i)}</span></div></div>
    <p class="cert-verif-codigo">C\xF3digo ${escaparHtml(formatearCodigo(cert.codigo))}</p>
  </div>`;
}
async function paginaVerificacion(a) {
  let e = normalizarCodigo(a);
  let t = document.createElement('main');
  t.className = 'cert-verif';
  t.innerHTML = '<div class="cert-verif-caja"></div>';
  document.body.appendChild(t);
  document.title = 'Verificar certificado · Cuadrilla Segura';
  let n = i => {
    t.firstElementChild.innerHTML = `<div class="kicker">Cuadrilla Segura \xB7 verificaci\xF3n de certificado</div>${i}`;
  };
  if (e.length !== 12) {
    return n(
      rx({
        codigo: e,
      }),
    );
  }
  n('<p class="cert-verif-cargando">Verificando…</p>');
  try {
    n(
      rx({
        codigo: e,
        cert: await verificarCertificado(e),
      }),
    );
  } catch (i) {
    n(
      rx({
        codigo: e,
        error: i instanceof TypeError ? 'Sin conexión con el servidor.' : i.message,
      }),
    );
  }
}
export { paginaVerificacion };
