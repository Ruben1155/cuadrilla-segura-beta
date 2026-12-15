import { escaparHtml } from './util/html.js';
import { PREFIJO, PROVINCIAS, URL_PUBLICA } from './config.js';
import { TEMAS } from './datos/normativa.js';
import { JORNADAS } from './datos/jornadas.js';
import { svgQr } from './util/qr.js';
import { iniciarSesion, rpc, sesionGuardada } from './servidor/supabase.js';
const QR =
  'Tu nombre, tu provincia y tus resultados se guardan en el servidor del juego para el ranking de la capacitación. Los ven la persona instructora y quienes ya fueron validados en alguna sala. Nunca se pide la cédula. Para borrar tus datos, pídeselo a la persona instructora.';
const KR = a => a instanceof TypeError;
const su = a => (KR(a) ? 'Sin conexión con el servidor: revisa la señal.' : a.message);
const ix = PREFIJO + 'sala-instructor';
const Wh = a => Math.round(Number(a));
function pedirSala(a, e) {
  return new Promise(t => {
    let { m: n, cerrar } = a.modal(
      `<div class="kicker">Sala de capacitaci\xF3n \xB7 ${escaparHtml(e)}</div><h2>Entra a la sala</h2>
      <p>Tus jornadas en dificultad T\xE9cnico suman al ranking de la capacitaci\xF3n cuando la persona instructora valida tu nombre.</p>
      <div class="formulario">
        <label>Nombre y apellido<input id="sn" autocomplete="name" autocapitalize="words" maxlength="60" enterkeyhint="done"></label>
        <label>Provincia donde trabajas<select id="sp">${PROVINCIAS.map(r => `<option>${r}</option>`).join('')}</select></label>
        <label class="aviso-datos"><input type="checkbox" id="sc"><span>${QR}</span></label>
      </div>
      <p class="err-sala" id="se" role="alert"></p>
      <div class="fila-reporte"><button class="btn claro" id="sx">Jugar sin sala</button><span style="flex:1"></span><button class="btn amarillo" id="sok">Entrar a la sala</button></div>`,
      {
        ancho: 640,
      },
    );
    let o = r => n.querySelector(r);
    o('#sx').onclick = () => {
      cerrar();
      t(null);
    };
    o('#sc').onchange = () => {
      o('#se').textContent = '';
    };
    o('#sok').onclick = async () => {
      if (o('#sn').value.trim().length < 2) {
        o('#se').textContent = 'Escribe tu nombre y apellido.';
        o('#sn').focus();
        return;
      }
      if (!o('#sc').checked) {
        o('#se').textContent = 'Para entrar a la sala, acepta el aviso de datos.';
        return;
      }
      o('#sok').disabled = true;
      o('#se').textContent = 'Entrando…';
      try {
        let r = await rpc('unirse_sala', {
          p_codigo: e,
          p_nombre: o('#sn').value,
          p_region: o('#sp').value,
        });
        cerrar();
        t(r);
      } catch (r) {
        o('#se').textContent = su(r);
        o('#sok').disabled = false;
      }
    };
  });
}
function e5(a) {
  return new Promise(e => {
    a.innerHTML = `<div class="sala-entrar"><div class="kicker">Sala de capacitaci\xF3n \xB7 instructor</div><h1>Cuadrilla <span>Segura</span></h1>
      <div class="formulario"><label>Correo<input id="ic" type="email" autocomplete="username"></label><label>Contrase\xF1a<input id="ik" type="password" autocomplete="current-password"></label></div>
      <p class="err-sala" id="ie" role="alert"></p><button class="btn amarillo" id="iok">Entrar</button></div>`;
    let t = n => a.querySelector(n);
    t('#ik').onkeydown = n => {
      if (n.key === 'Enter') {
        t('#iok').click();
      }
    };
    t('#iok').onclick = async () => {
      t('#ie').textContent = 'Entrando…';
      try {
        await iniciarSesion(t('#ic').value.trim(), t('#ik').value);
        if (await rpc('es_instructor')) {
          e();
        } else {
          t('#ie').textContent = 'Esta cuenta no está registrada como instructor.';
        }
      } catch (n) {
        t('#ie').textContent = /invalid/i.test(n.message) ? 'Correo o contraseña incorrectos.' : su(n);
      }
    };
  });
}
const CE = (
  a,
  e,
  t,
) => `<li class="${a.estado}${e < 3 && Wh(a.puntos) > 0 ? ' podio' + e : ''}"><b class="puesto">${e + 1}</b><span class="nom">${escaparHtml(a.nombre)}<small>${escaparHtml(a.region)}</small></span>
  <span class="jor">${a.jornadas} jornada${a.jornadas == 1 ? '' : 's'}</span><span class="pts">${Wh(a.puntos)}</span>
  ${a.estado === 'pendiente' ? (t ? `<span class="acc"><button class="btn claro" data-v="${a.usuario}" aria-label="Validar a ${escaparHtml(a.nombre)}">\u2713</button><button class="btn claro" data-x="${a.usuario}" aria-label="Rechazar a ${escaparHtml(a.nombre)}">\u2715</button></span>` : '<span class="acc">pendiente</span>') : ''}</li>`;
async function panelSala({ raiz }) {
  let e = document.createElement('div');
  e.className = 'panel-sala';
  raiz.appendChild(e);
  if (!sesionGuardada() || !(await rpc('es_instructor').catch(() => false))) {
    await e5(e);
  }
  let n = null;
  try {
    n = localStorage.getItem(ix);
  } catch {}
  while (true) {
    if (!n) {
      e.innerHTML = '<div class="sala-entrar"><h2>Abriendo la sala…</h2></div>';
      try {
        n = await rpc('crear_sala');
        localStorage.setItem(ix, n);
      } catch (i) {
        e.innerHTML = `<div class="sala-entrar"><h2>No se pudo abrir la sala</h2><p>${escaparHtml(su(i))}</p><button class="btn amarillo" onclick="location.reload()">Reintentar</button></div>`;
        return;
      }
    }
    await t5(e, n);
    n = null;
  }
}
function t5(a, e) {
  return new Promise(t => {
    let n = `${URL_PUBLICA}?sala=${e}`;
    a.innerHTML = `<div class="sala-cab"><div><div class="kicker">Sala de capacitaci\xF3n \xB7 Cuadrilla Segura</div><h1>C\xF3digo <b>${e}</b></h1>
        <p>Escanea el c\xF3digo QR con el tel\xE9fono, o abre <b>${escaparHtml(n.replace('https://', ''))}</b></p></div>${svgQr(
          n,
          {
            clase: 'sala-qr',
          },
        )}</div>
      <div class="sala-cuerpo"><h2>Ranking en vivo <small id="cuenta"></small></h2><ol class="sala-lista" id="lista"><li class="vacio">Esperando participantes\u2026</li></ol></div>
      <div class="sala-pie"><button class="btn claro" id="todos">\u2713 Validar a todos los pendientes</button><span style="flex:1"></span><button class="btn amarillo" id="fin">Terminar y ver el podio</button></div>`;
    let i = c => a.querySelector(c);
    let o = [];
    let r = true;
    async function s() {
      try {
        o = await rpc('estado_sala', {
          p_codigo: e,
        });
        let c = o.filter(d => d.estado === 'pendiente').length;
        i('#cuenta').textContent =
          `${o.length} participante${o.length === 1 ? '' : 's'}${c ? ` \xB7 ${c} por validar` : ''}`;
        i('#lista').innerHTML = o.length
          ? o.map((d, p) => CE(d, p, true)).join('')
          : '<li class="vacio">Esperando participantes…</li>';
      } catch (c) {
        i('#cuenta').textContent = su(c);
      }
    }
    let l = async (c, d) => {
      await rpc('validar_participante', {
        p_codigo: e,
        p_usuario: c,
        p_estado: d,
      }).catch(() => {});
      s();
    };
    i('#lista').onclick = c => {
      let d = c.target.closest('button');
      if (d) {
        l(d.dataset.v ?? d.dataset.x, d.dataset.v ? 'validado' : 'rechazado');
      }
    };
    i('#todos').onclick = async () => {
      for (let c of o.filter(d => d.estado === 'pendiente')) {
        await l(c.usuario, 'validado');
      }
    };
    i('#fin').onclick = async () => {
      r = false;
      await s();
      await rpc('cerrar_sala', {
        p_codigo: e,
      }).catch(() => {});
      try {
        localStorage.removeItem(ix);
      } catch {}
      let c = o.filter(p => p.estado === 'validado');
      let d = c.slice(0, 3);
      a.innerHTML = `<div class="sala-podio"><div class="kicker">Sala ${e} \xB7 resultado final</div><h1>\u{1F3C6} Podio</h1>
        <div class="podio">${[1, 0, 2].map(p => (d[p] ? `<div class="escalon e${p}"><b>${['🥇', '🥈', '🥉'][p]}</b><span>${escaparHtml(d[p].nombre)}</span><small>${Wh(d[p].puntos)} puntos \xB7 ${d[p].jornadas} jornada${d[p].jornadas == 1 ? '' : 's'}</small></div>` : '')).join('')}</div>
        <ol class="sala-lista">${c.map((p, u) => CE(p, u, false)).join('')}</ol>
        <div class="sala-pie"><span style="flex:1"></span><button class="btn amarillo" id="otra">Abrir otra sala</button></div></div>`;
      a.querySelector('#otra').onclick = () => t();
    };
    (async () => {
      while (r) {
        await s();
        await new Promise(c => setTimeout(c, 5000));
      }
    })();
  });
}
function elegirTema(a) {
  let e = Object.entries(TEMAS).filter(([, d]) => !d.proximamente);
  let { m: t, cerrar } = a.modal(
    `<div class="kicker">Ranking de las capacitaciones \xB7 dificultad T\xE9cnico</div><h2>\u{1F3C6} Marcador</h2>
    <div class="dif marcador-pestanas"><button class="chip-dif sel" data-tipo="global">Global</button>${e.map(([d, p]) => `<button class="chip-dif" data-tipo="tema" data-valor="${d}">${p.corto}</button>`).join('')}
      <select id="mj" aria-label="Ranking de una jornada"><option value="">Por jornada\u2026</option>${JORNADAS.map(d => `<option value="${d.clave}">J${d.id} \xB7 ${escaparHtml(d.lugar.split(',')[0])}</option>`).join('')}</select>
      <select id="mp" aria-label="Provincia"><option value="">Todas las provincias</option>${PROVINCIAS.map(d => `<option>${d}</option>`).join('')}</select></div>
    <p class="marcador-nota" id="mn"></p><ol class="sala-lista" id="ml"><li class="vacio">Cargando\u2026</li></ol>
    <div class="fila-reporte"><span style="flex:1"></span><button class="btn amarillo" id="mc">Cerrar</button></div>`,
    {
      ancho: 760,
    },
  );
  let i = d => t.querySelector(d);
  let o = 'global';
  let r = null;
  let s = {
    global: 'Suma de tu mejor puntaje en cada jornada.',
    tema: 'Suma de tu mejor puntaje del tema en cada jornada que lo evalúa.',
    jornada: 'Mejor puntaje en esta jornada.',
  };
  async function l() {
    i('#mn').textContent = s[o] + ' Desempate: menos faltas y luego menos tiempo.';
    i('#ml').innerHTML = '<li class="vacio">Cargando…</li>';
    try {
      let d = await rpc('marcador', {
        p_tipo: o,
        p_valor: r,
        p_region: i('#mp').value || null,
      });
      i('#ml').innerHTML = d.length
        ? d
            .map(
              p =>
                `<li class="validado${p.es_yo ? ' yo' : ''}${p.puesto <= 3 ? ' podio' + (p.puesto - 1) : ''}"><b class="puesto">${p.puesto}</b><span class="nom">${escaparHtml(p.nombre)}${p.es_yo ? ' (tú)' : ''}<small>${escaparHtml(p.region)}</small></span><span class="jor">${p.jornadas} jornada${p.jornadas == 1 ? '' : 's'} \xB7 ${p.faltas} falta${p.faltas == 1 ? '' : 's'}</span><span class="pts">${Wh(p.puntos)}</span></li>`,
            )
            .join('')
        : '<li class="vacio">Todavía no hay resultados validados.</li>';
    } catch (d) {
      i('#ml').innerHTML = `<li class="vacio">${escaparHtml(su(d))}</li>`;
    }
  }
  let c = d => {
    t.querySelectorAll('.marcador-pestanas .chip-dif').forEach(p => {
      p.classList.toggle('sel', p === d);
      p.setAttribute('aria-pressed', p === d);
    });
  };
  t.querySelectorAll('.marcador-pestanas .chip-dif').forEach(
    d =>
      (d.onclick = () => {
        c(d);
        i('#mj').value = '';
        o = d.dataset.tipo;
        r = d.dataset.valor ?? null;
        l();
      }),
  );
  i('#mj').onchange = () => {
    if (i('#mj').value) {
      c(null);
      o = 'jornada';
      r = i('#mj').value;
      l();
    }
  };
  i('#mp').onchange = l;
  i('#mc').onclick = cerrar;
  l();
}
const fechaLarga = a =>
  new Date(a).toLocaleDateString('es-CR', {
    dateStyle: 'long',
  });
const indiceJornada = a => JORNADAS.findIndex(e => e.clave === a.clave);
export { elegirTema, fechaLarga, indiceJornada, panelSala, pedirSala };
