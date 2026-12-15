import logo from '../recursos/logo.png';
import { escaparHtml } from '../util/html.js';
import { ES_INSTALADA, ES_IOS, ES_TACTIL, pantallaCompleta } from '../dispositivo.js';
import { alCuadro, pausarPor, reloj, temporizador } from '../motor/reloj.js';
import { ducking, sonidos } from '../audio/sonido.js';
import { ICONOS } from './iconos.js';
import { URL_PUBLICA } from '../config.js';
import { TEMAS } from '../datos/normativa.js';
import { COLORES_FIBRA, JORNADAS } from '../datos/jornadas.js';
import { TIPOS, montarPanelTareas } from '../jornadas/registro.js';
import { svgQr } from '../util/qr.js';
import {
  correoInstructorDeUrl,
  enlaceCorreoResultados,
  enlaceFormulario,
  guardarParticipante,
  leerParticipante,
  leerProgreso,
  nE,
  resumenResultados,
  textoResultados,
} from '../progreso.js';
import { emitirCertificado } from '../servidor/supabase.js';
import { compartirCertificado, descargarCertificado, dibujarCertificado, mostrarCertificado } from '../certificado.js';
import { LETRAS, MODO_PRUEBA, NOMBRES_TIPO, atraparFoco, barajar, crearElemento } from './dom.js';
let HR = 0;
function crearInterfaz(a, e = {}) {
  let t = {
    auto: !!e.auto,
    errar: !!e.errar,
    dificultad: 'aprendiz',
    pistaFn: null,
    errarPendiente: false,
    sePaso: false,
  };
  let n = (b = 1) => (b * 1000) / reloj.velocidad;
  let i = (b, Y = 1) => {
    if (t.auto) {
      setTimeout(b, n(Y));
    }
  };
  let o = crearElemento('div', 'hud-sup oculto');
  let r = crearElemento('div', 'chip jornada');
  let s = crearElemento(
    'div',
    'indicadores',
    `
    <div class="chip ind"><label>Seguridad</label><div class="v" id="v-seg">100</div><div class="barra-seg"><i id="b-seg"></i></div></div>
    <div class="chip ind"><label>Fibra tendida</label><div class="v" id="v-met">0 m</div></div>
    <div class="chip ind"><label>Tiempo</label><div class="v" id="v-t">0:00</div></div>`,
  );
  let l = crearElemento('button', 'chip btn-tareas', '📋 Tareas');
  o.append(r, l, s);
  let c = crearElemento('div', 'objetivo oculto');
  let d = crearElemento('div', 'tareas oculto');
  let p = crearElemento(
    'div',
    'acciones oculto',
    `
    <div class="fila-peq"><button class="btn-redondo" id="b-pausa" title="Pausa (Esc)" aria-label="Pausa (Esc)">\u23F8</button><button class="btn-redondo" id="b-sonido" title="Sonido" aria-label="Sonido: activar o silenciar">\u{1F50A}</button></div>
    <button class="btn-redondo" id="b-pista"><kbd>H</kbd> \u{1F4A1} Pista</button>
    <button class="btn-redondo" id="b-radar"><kbd>R</kbd> Radar de peligros</button>
    <button class="btn-stop" id="b-stop">STOP<small>DETENER LABOR \xB7 X</small></button>`,
  );
  let u = crearElemento('div', 'dialogo oculto');
  u.setAttribute('aria-live', 'polite');
  let f = crearElemento('div', 'dock');
  f.appendChild(u);
  function m(b) {
    let Y = () => {
      b.style.zoom = '';
      if (!!a.classList.contains('bajo') && !b.querySelector('.fila-reporte')) {
        for (let K = 24; K >= 20 && b.scrollHeight > b.clientHeight + 2; K--) {
          b.style.zoom = (K / 25).toFixed(2);
        }
      }
    };
    let j = () => requestAnimationFrame(Y);
    new ResizeObserver(j).observe(b);
    new MutationObserver(j).observe(b, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    j();
  }
  new MutationObserver(b =>
    b.forEach(Y =>
      Y.addedNodes.forEach(j => {
        if (j.classList?.contains('panel-flotante')) {
          m(j);
        }
      }),
    ),
  ).observe(f, {
    childList: true,
  });
  let v = crearElemento('div', 'toasts');
  v.setAttribute('role', 'status');
  v.setAttribute('aria-live', 'polite');
  a.append(o, c, d, p, f, v);
  a.tabIndex = -1;
  let g = b => a.querySelector(b);
  let h = montarPanelTareas(a, {
    sup: o,
    objetivoEl: c,
    tareas: d,
    acciones: p,
    dock: f,
  });
  l.onclick = () => {
    d.classList.toggle('abierta');
    l.setAttribute('aria-expanded', d.classList.contains('abierta'));
    sonidos.clic();
  };
  l.setAttribute('aria-expanded', 'false');
  l.setAttribute('aria-controls', 'lista-tareas');
  d.id = 'lista-tareas';
  d.addEventListener('click', () => d.classList.remove('abierta'));
  function _(b = true) {
    [o, d, p].forEach(Y => Y.classList.toggle('oculto', !b));
    if (!b) {
      c.classList.add('oculto');
    }
  }
  function M({ nivel, seguridad, metros, tiempo }) {
    if (nivel) {
      r.innerHTML = `<b>${nivel.nombre} de ${JORNADAS.length}${t.capacitacion ? ' · <i class="sello-cap">Capacitación</i>' : ''}</b><span>${nivel.lugar}</span><small>${nivel.hora} \xB7 ${y(nivel)} ${nivel.climaActual ?? nivel.clima} \xB7 viento ${nivel.vientoActual ?? nivel.viento} km/h</small>`;
    }
    if (seguridad != null) {
      g('#v-seg').textContent = Math.round(seguridad);
      let ae = g('#b-seg');
      ae.style.width = `${Math.max(0, seguridad)}%`;
      ae.style.background = seguridad >= 85 ? 'var(--verde)' : seguridad >= 65 ? 'var(--amarillo)' : 'var(--rojo)';
    }
    if (metros != null) {
      g('#v-met').textContent = `${Math.round(metros)} m`;
    }
    if (tiempo != null) {
      g('#v-t').textContent = `${Math.floor(tiempo / 60)}:${String(Math.floor(tiempo % 60)).padStart(2, '0')}`;
    }
  }
  let y = b =>
    ({
      Soleado: '☀️',
      Nublado: '☁️',
      Llovizna: '🌦️',
      Tormenta: '⛈️',
    })[b.climaActual ?? b.clima] ?? '';
  function T(b) {
    d.innerHTML =
      '<h4>Lista de tareas · GS-101</h4>' +
      b.map((Y, j) => `<div class="tarea" id="t${j}"><i>${j + 1}</i>${Y.nombre}</div>`).join('');
  }
  function E(b, Y) {
    let j = g(`#t${b}`);
    if (j) {
      j.className = `tarea ${Y}`;
      j.querySelector('i').textContent = Y === 'hecha' ? '✓' : Y === 'falla' ? '!' : b + 1;
      if (Y === 'activa') {
        l.innerHTML = `\u{1F4CB} Tarea <b>${b + 1}</b>/${d.querySelectorAll('.tarea').length}`;
      }
      if (Y === 'activa') {
        j.scrollIntoView({
          block: 'nearest',
        });
      }
    }
  }
  function z({ n: b, total, titulo, texto, dato }) {
    c.innerHTML = `<div class="obj-cab"><b>Tarea ${b}/${total}</b><span>${titulo}</span></div><div class="obj-txt">${texto}</div>${dato ? `<div class="obj-dato">\u{1F4A1} ${dato}</div>` : ''}`;
    c.classList.remove('oculto');
    c.style.animation = 'none';
    c.offsetWidth;
    c.style.animation = '';
  }
  let x = b => {
    t.pistaFn = b;
  };
  function S() {
    let b = t.pistaFn?.();
    if (b) {
      k('💡 ' + b, 'pista', 7500);
      sonidos.alerta();
    }
  }
  let A = new Map();
  function k(b, Y = 'info', j = 3200) {
    let K = performance.now();
    if (K - (A.get(b) ?? -1000000000) < 2000) {
      return;
    }
    A.set(b, K);
    let ae =
      f.children.length > 1 || !u.classList.contains('oculto')
        ? f.getBoundingClientRect().top - v.getBoundingClientRect().top
        : 999;
    let fe = a.classList.contains('con-modal') || a.classList.contains('bajo') || ae < 104 ? 1 : 2;
    while (v.children.length >= fe) {
      v.firstChild.remove();
    }
    let he = crearElemento('div', `toast ${Y}`, b);
    v.appendChild(he);
    he.style.animationDuration = '.3s, .4s';
    he.style.animationDelay = `0s, ${Math.max(0.5, j / 1000 - 0.4)}s`;
    setTimeout(() => he.remove(), j);
  }
  let P = {
    Andrey: ['A', ''],
    Marta: ['M', 'monitora'],
    Sistema: ['!', 'sistema'],
    Tú: ['Tú', ''],
  };
  function B(b, Y, { boton = 'Continuar', esperar = true, botones = null } = {}) {
    let [fe, he] = P[b] ?? [b[0], ''];
    u.innerHTML = `<div class="avatar ${he}">${fe}</div><div style="flex:1"><div class="quien">${b === 'Sistema' ? 'Instrucción' : b}</div><div class="texto">${Y}</div><div class="pie"></div></div>`;
    u.classList.remove('oculto');
    if (esperar) {
      ducking(true, 'dialogo');
      return new Promise(le => {
        let me = u.querySelector('.pie');
        let we = botones ?? [
          {
            t: boton,
            v: true,
          },
        ];
        we.forEach((We, ke) => {
          let ce = crearElemento(
            'button',
            `btn ${ke === we.length - 1 ? 'amarillo' : 'claro'}`,
            We.t + (ke === we.length - 1 ? ' <span class="tecla" style="margin-left:6px">↵</span>' : ''),
          );
          ce.onclick = () => {
            sonidos.clic();
            Oe();
            le(We.v);
          };
          me.appendChild(ce);
        });
        let Ce = We => {
          if (We.key === 'Enter') {
            Oe();
            sonidos.clic();
            le(we[we.length - 1].v);
          }
        };
        let Se = true;
        let Oe = () => {
          Se = false;
          removeEventListener('keydown', Ce);
          ducking(false, 'dialogo');
        };
        setTimeout(() => {
          if (Se) {
            addEventListener('keydown', Ce);
          }
        }, 150);
        i(() => {
          Oe();
          le((t.errar ? we[0] : (we.find(We => We.auto) ?? we[we.length - 1])).v);
        }, 1.6);
      });
    } else {
      return Promise.resolve();
    }
  }
  let F = b =>
    B('Sistema', b, {
      esperar: false,
    });
  let Z = () => u.classList.add('oculto');
  function J(b, { ancho = null } = {}) {
    let j = crearElemento('div', 'velo');
    let K = crearElemento('div', 'modal');
    let ae = document.activeElement;
    if (ancho) {
      K.style.width = `min(${ancho}px, 100%)`;
    }
    if (typeof b == 'string') {
      K.innerHTML = b;
    } else {
      K.appendChild(b);
    }
    K.setAttribute('role', 'dialog');
    K.setAttribute('aria-modal', 'true');
    let fe = K.querySelector('h2, h3');
    if (fe) {
      fe.id ||= `dlg-t${++HR}`;
      K.setAttribute('aria-labelledby', fe.id);
    }
    K.tabIndex = -1;
    j.appendChild(K);
    a.appendChild(j);
    m(K);
    j.addEventListener('keydown', le => {
      if (le.key === 'Tab') {
        atraparFoco(K, le);
      }
    });
    K.focus({
      preventScroll: true,
    });
    return {
      velo: j,
      m: K,
      cerrar: () => {
        j.remove();
        (ae && ae.isConnected && a.contains(ae) && !ae.closest('.acciones') ? ae : a).focus({
          preventScroll: true,
        });
      },
    };
  }
  function W({
    kicker = 'Decisión',
    titulo,
    texto = '',
    opciones,
    explicacion = '',
    ref = '',
    mezclarOpciones = true,
    limite = 0,
  }) {
    Z();
    ducking(true, 'pregunta');
    return new Promise(me => {
      let we =
        opciones[0]?.ok === undefined
          ? opciones.map((Ke, qe) => ({
              t: Ke.t ?? Ke,
              ok: qe === 0,
            }))
          : opciones;
      let Ce = mezclarOpciones ? barajar(we) : we;
      let { m: Se, cerrar } = J(
        `<div class="kicker">${kicker}</div><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}${limite ? '<div class="reloj-preg"><i></i></div>' : ''}<div class="opciones"></div><div class="pie-modal"></div>`,
      );
      let We = Se.querySelector('.opciones');
      let ke = false;
      let ce = null;
      let Xe = null;
      if (limite) {
        let Ke = Se.querySelector('.reloj-preg i');
        let qe = 0;
        Xe = alCuadro(je => {
          qe += je;
          Ke.style.transform = `scaleX(${Math.max(0, 1 - qe / limite)})`;
        });
        ce = temporizador(limite, () => {
          if (!ke) {
            let je = Ce.find(lt => !lt.ok);
            Ye(
              {
                ...je,
                tarde: true,
              },
              null,
            );
          }
        });
      }
      Ce.forEach((Ke, qe) => {
        let je = crearElemento('button', 'opcion', `<span class="letra">${LETRAS[qe]}</span><span>${Ke.t}</span>`);
        je.onclick = () => Ye(Ke, je);
        if (MODO_PRUEBA) {
          je.dataset.correcta = Ke.ok ? '1' : '0';
        }
        We.appendChild(je);
        Ke.boton = je;
      });
      let Ue = Ke => {
        let qe = LETRAS.indexOf(Ke.key.toUpperCase());
        if (qe >= 0 && Ce[qe] && !ke) {
          Ye(Ce[qe], Ce[qe].boton);
        }
      };
      addEventListener('keydown', Ue);
      function Ye(Ke, qe) {
        if (ke) {
          return;
        }
        ke = true;
        removeEventListener('keydown', Ue);
        ce?.();
        Xe?.();
        Se.querySelector('.reloj-preg')?.classList.add('parado');
        let je = Se.querySelector('.reloj-preg i');
        if (Ke.tarde && je) {
          je.style.transform = 'scaleX(0)';
        }
        Ce.forEach(En => {
          if (En.ok) {
            En.boton.classList.add('correcta');
            En.boton.insertAdjacentHTML('beforeend', '<span class="marca" aria-hidden="true">✓</span>');
          }
        });
        if (!Ke.ok && qe) {
          qe.classList.add('incorrecta');
          qe.insertAdjacentHTML('beforeend', '<span class="marca" aria-hidden="true">✗</span>');
        }
        if (Ke.ok) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        let lt = Se.querySelector('.pie-modal');
        let Dt = `<b>${Ke.ok ? '¡Correcto!' : Ke.tarde ? '⏱ Se acabó el tiempo.' : 'No es lo indicado.'}</b> ${explicacion}${ref ? `<small>${ref}</small>` : ''}`;
        lt.innerHTML = `<div class="retro">${Dt}</div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn amarillo">Continuar <span class="tecla" style="margin-left:6px">\u21B5</span></button></div>`;
        let St = false;
        let Ct = () => {
          if (!St) {
            St = true;
            removeEventListener('keydown', ea);
            ducking(false, 'pregunta');
            cerrar();
            me(Ke.ok);
          }
        };
        let ea = En => {
          if (En.key === 'Enter') {
            Ct();
          }
        };
        setTimeout(() => {
          if (!St) {
            addEventListener('keydown', ea);
          }
        }, 200);
        lt.querySelector('button').onclick = Ct;
        i(Ct, 1.4);
      }
      i(() => {
        let Ke = Ce.find(qe => qe.ok);
        Ye(Ke, Ke.boton);
      }, 1.2);
    });
  }
  function ue(b, Y, j, { titulo = 'Inspecciona y colócate el equipo' } = {}) {
    Z();
    return new Promise(ae => {
      let { m: fe, cerrar } = J(
        `<div class="kicker">Revisi\xF3n del EPP</div><h2>${titulo}</h2>
        <p>El GS-101 exige revisar el EPP <b>antes de cada uso</b>. Si algo tiene defecto, no se usa: se reporta y se sustituye.</p>
        <div class="epp-grid"></div><div class="epp-pie">
        <span id="epp-prog" style="font-weight:700;color:var(--gris)"></span><span style="flex:1"></span>
        <button class="btn claro" id="epp-insp">\u{1F50D} Inspeccionar todo</button><button class="btn claro" id="epp-todo" disabled>\u2713 Colocar todo lo que est\xE1 bien</button>
        <button class="btn amarillo" id="epp-listo" disabled>Equipo listo</button></div>`,
        {
          ancho: 980,
        },
      );
      let le = fe.querySelector('.epp-grid');
      let me = new Map();
      let we = () => {
        let Se = me.size;
        fe.querySelector('#epp-prog').textContent = `${Se} de ${b.length} revisados`;
        fe.querySelector('#epp-listo').disabled = Se < b.length;
        fe.querySelector('#epp-todo').disabled = !b.some(Oe => Oe._listoParaColocar?.());
        fe.querySelector('#epp-insp').disabled = !b.some(Oe => Oe._sinInspeccionar?.());
      };
      let Ce = Se =>
        (Y instanceof Map ? Y.get(Se.id) : null) ?? Se.defecto ?? Se.defectos?.[0] ?? 'Presenta un daño visible.';
      b.forEach(Se => {
        let Oe = Y.has(Se.id);
        let We = Ce(Se);
        let ke = crearElemento(
          'div',
          'epp',
          `${ICONOS[Se.icono] ?? ''}<div class="nom">${Se.nombre}</div><div class="estado">Sin revisar</div><div class="botones"></div>`,
        );
        let ce = ke.querySelector('.estado');
        let Xe = ke.querySelector('.botones');
        let Ue = false;
        let Ye = (je, lt, Dt) => {
          let St = crearElemento('button', `btn ${lt}`, je);
          St.onclick = Dt;
          return St;
        };
        let Ke = () => {
          Xe.innerHTML = '';
          if (!me.has(Se.id)) {
            if (!Ue) {
              Xe.appendChild(
                Ye('🔍<span class="txt-btn"> Inspeccionar</span>', 'claro', () => {
                  Ue = true;
                  sonidos.clic();
                  if (Se.alhaja) {
                    ce.textContent = 'Objeto personal metálico.';
                    ke.classList.add('defecto');
                  } else if (Oe) {
                    ce.textContent = '⚠ ' + We;
                    ke.classList.add('defecto');
                    sonidos.alerta();
                  } else {
                    ce.textContent = '✓ En buen estado';
                    ke.classList.add('bien');
                  }
                  Ke();
                  we();
                }),
              );
            }
            if (Se.alhaja) {
              Xe.appendChild(Ye('Guardar en el vehículo', '', () => qe('guardar')));
              Xe.appendChild(Ye('Dejármelo puesto', 'claro', () => qe('usar')));
            } else {
              Xe.appendChild(Ye('Colocar', '', () => qe('usar')));
              if (Ue) {
                Xe.appendChild(Ye('Reportar y sustituir', 'claro', () => qe('sustituir')));
              }
            }
          }
        };
        function qe(je) {
          if (Se.alhaja) {
            if (je === 'guardar') {
              j.acierto(3, 'Alhajas guardadas: en altura se prohíbe usar anillos, relojes o cadenas.');
              ce.textContent = 'Guardado en el vehículo';
              ke.className = 'epp cambiado';
              j.equipar(Se.id, false);
            } else {
              j.falta(
                8,
                'Trabajaste con reloj y anillo: en altura se prohíbe todo tipo de alhaja (riesgo de enganche y eléctrico).',
              );
              ce.textContent = 'Puesto (no permitido)';
              ke.className = 'epp defecto';
            }
          } else if (je === 'usar') {
            if (Oe) {
              j.falta(
                Ue ? 15 : 18,
                `Usaste \xAB${Se.nombre}\xBB con defecto: ${We.charAt(0).toLowerCase() + We.slice(1)} No se usa: se reporta y se sustituye.`,
              );
              ce.textContent = 'Colocado con defecto';
              ke.className = 'epp defecto';
            } else if (Ue) {
              ce.textContent = '✓ Colocado';
              ke.className = 'epp puesto';
              sonidos.ok();
            } else {
              j.falta(2, `Te colocaste \xAB${Se.nombre}\xBB sin inspeccionarlo antes.`);
              ce.textContent = 'Colocado sin revisar';
              ke.className = 'epp puesto';
            }
            j.equipar(Se.id, true);
          } else if (Oe) {
            j.acierto(5, `Detectaste el defecto en \xAB${Se.nombre}\xBB y pediste la sustituci\xF3n.`);
            ce.textContent = '✓ Sustituido por uno en buen estado';
            ke.className = 'epp cambiado';
            j.equipar(Se.id, true);
          } else {
            k('Estaba en buen estado: se cambió sin necesidad', 'info');
            ce.textContent = 'Sustituido (estaba bien)';
            ke.className = 'epp cambiado';
            j.equipar(Se.id, true);
          }
          me.set(Se.id, je);
          Ke();
          we();
        }
        Ke();
        le.appendChild(ke);
        Se._sinInspeccionar = () => !me.has(Se.id) && !Ue;
        Se._inspeccionar = () => {
          if (Se._sinInspeccionar()) {
            Xe.querySelector('button')?.click();
          }
        };
        Se._listoParaColocar = () => !me.has(Se.id) && Ue && !Oe && !Se.alhaja;
        Se._colocar = () => {
          if (Se._listoParaColocar()) {
            qe('usar');
          }
        };
        Se._auto = () => {
          if (!me.has(Se.id)) {
            Xe.querySelector('button')?.click();
            setTimeout(() => {
              let je = [...Xe.querySelectorAll('button')];
              (Se.alhaja
                ? je.find(Dt => Dt.textContent.includes('Guardar'))
                : Oe
                  ? je.find(Dt => Dt.textContent.includes('Reportar'))
                  : je.find(Dt => Dt.textContent === 'Colocar')
              )?.click();
            }, n(0.25));
          }
        };
      });
      we();
      fe.querySelector('#epp-insp').onclick = () => {
        b.forEach(Se => Se._inspeccionar());
        we();
      };
      fe.querySelector('#epp-todo').onclick = () => {
        b.forEach(Se => Se._colocar());
        sonidos.ok();
        we();
      };
      fe.querySelector('#epp-listo').onclick = () => {
        sonidos.ok();
        cerrar();
        ae(Object.fromEntries(me));
      };
      if (t.auto) {
        b.forEach((Se, Oe) => setTimeout(() => Se._auto(), n(0.4 + Oe * 0.45)));
      }
      if (t.auto) {
        setTimeout(() => fe.querySelector('#epp-listo').click(), n(0.9 + b.length * 0.45));
      }
    });
  }
  function D(b, { enAcera = 'A' } = {}) {
    Z();
    return new Promise(j => {
      let K = me => (me === enAcera ? 'En la acera (la que bajaste)' : 'En el rack del camión');
      let ae = [
        {
          id: 'A',
          nombre: `Escalera A \xB7 28 pies, fibra de vidrio<br><small>${K('A')}</small>`,
          defecto: b ? 'Peldaño 6 doblado y larguero con fisura.' : null,
        },
        {
          id: 'B',
          nombre: `Escalera B \xB7 28 pies, fibra de vidrio<br><small>${K('B')}</small>`,
          defecto: null,
        },
      ];
      let { m: fe, cerrar } = J(
        `<div class="kicker">Inspecci\xF3n de la escalera</div><h2>Elige la escalera para el trabajo</h2>
        <p>Se inspecciona cada vez que se usa: pelda\xF1os, largueros, uniones y que est\xE9 libre de desechos.</p>
        <div class="epp-grid" style="grid-template-columns:1fr 1fr"></div>`,
        {
          ancho: 700,
        },
      );
      let le = fe.querySelector('.epp-grid');
      ae.forEach(me => {
        let we = crearElemento(
          'div',
          'epp',
          `${ICONOS.escalera}<div class="nom">${me.nombre}</div><div class="estado">Sin revisar</div><div class="botones"></div>`,
        );
        let Ce = we.querySelector('.botones');
        let Se = we.querySelector('.estado');
        let Oe = false;
        let We = crearElemento('button', 'btn', 'Usar esta');
        let ke = crearElemento('button', 'btn claro', '🔍 Inspeccionar');
        ke.onclick = () => {
          Oe = true;
          sonidos.clic();
          ke.remove();
          if (me.defecto) {
            Se.textContent = '⚠ ' + me.defecto;
            we.classList.add('defecto');
            sonidos.alerta();
          } else {
            Se.textContent = '✓ En buen estado';
            we.classList.add('bien');
          }
        };
        We.onclick = () => {
          cerrar();
          j({
            id: me.id,
            defecto: !!me.defecto,
            inspeccionada: Oe,
            nombre: me.nombre,
          });
        };
        Ce.append(ke, We);
        le.appendChild(we);
        me.ver = ke;
        me.usar = We;
      });
      if (t.auto) {
        setTimeout(() => ae.forEach(me => me.ver.click()), n(0.6));
        setTimeout(() => ae.find(me => !me.defecto).usar.click(), n(1.6));
      }
    });
  }
  function V({
    kicker,
    titulo,
    texto,
    controles,
    evaluar,
    alCambiar,
    boton = 'Confirmar',
    autoValores = {},
    visual = null,
  }) {
    Z();
    return new Promise(we => {
      let Ce = crearElemento(
        'div',
        'panel-flotante',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3><p>${texto}</p><div class="visual-slot"></div>
        ${controles
          .map(
            je => `<div class="ctl" data-id="${je.id}"><div class="lectura"><span class="etq-ctl">${je.etiqueta ?? ''}</span><span class="grande"></span></div>
          <input type="range" class="deslizador" min="${je.min}" max="${je.max}" step="${je.paso}" value="${je.valor}">${je.banda ? `<div class="banda-ok" title="Zona v\xE1lida"><i style="left:${((je.banda[0] - je.min) / (je.max - je.min)) * 100}%;width:${((je.banda[1] - je.banda[0]) / (je.max - je.min)) * 100}%"></i></div>` : ''}</div>`,
          )
          .join('')}
        <div class="lectura"><span></span><span class="estado"></span></div>
        <p class="ayuda-ctl">${ES_TACTIL ? 'Arrastra el control deslizante' : 'Arrastra, usa la rueda del ratón o las flechas ← →'}</p>
        <div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn amarillo">${boton}</button></div>`,
      );
      f.appendChild(Ce);
      let Se = controles.map(je => {
        let lt = Ce.querySelector(`.ctl[data-id="${je.id}"]`);
        return {
          c: je,
          el: lt,
          r: lt.querySelector('input'),
          g: lt.querySelector('.grande'),
        };
      });
      let Oe = Ce.querySelector('.estado');
      let We = Ce.querySelector('.visual-slot');
      let ke = 0;
      let ce = () => Object.fromEntries(Se.map(je => [je.c.id, +je.r.value]));
      let Xe = () => {
        let je = ce();
        Se.forEach(St => {
          St.g.textContent = St.c.formato(je[St.c.id]);
        });
        let [lt, Dt] = evaluar(je);
        Oe.textContent = Dt;
        Oe.className = `estado ${lt ? 'ok' : 'no'}`;
        if (visual) {
          We.innerHTML = visual(je);
        }
        alCambiar?.(je);
      };
      Se.forEach((je, lt) => {
        je.r.oninput = Xe;
        je.r.onfocus = () => {
          ke = lt;
        };
        je.el.addEventListener('pointerdown', () => {
          ke = lt;
        });
      });
      let Ue = je => {
        let lt = Se[ke];
        lt.r.value = +lt.r.value + je * +lt.c.paso;
        Xe();
      };
      let Ye = je => {
        je.preventDefault();
        Ue(je.deltaY < 0 ? 1 : -1);
      };
      let Ke = je => {
        if (je.key === 'ArrowRight' || je.key === 'ArrowUp') {
          je.preventDefault();
          Ue(1);
        }
        if (je.key === 'ArrowLeft' || je.key === 'ArrowDown') {
          je.preventDefault();
          Ue(-1);
        }
        if (je.key === 'Tab') {
          je.preventDefault();
          ke = (ke + 1) % Se.length;
        }
        if (je.key === 'Enter') {
          qe();
        }
      };
      Ce.addEventListener('wheel', Ye, {
        passive: false,
      });
      addEventListener('keydown', Ke);
      let qe = () => {
        removeEventListener('keydown', Ke);
        let je = ce();
        Ce.remove();
        sonidos.clic();
        we(je);
      };
      Ce.querySelector('button').onclick = qe;
      Xe();
      if (t.auto) {
        let je = Object.fromEntries(Se.map(St => [St.c.id, +St.r.value]));
        let lt = 0;
        let Dt = setInterval(() => {
          lt++;
          Se.forEach(St => {
            let Ct = autoValores[St.c.id] ?? je[St.c.id];
            St.r.value = je[St.c.id] + (Ct - je[St.c.id]) * Math.min(1, lt / 12);
          });
          Xe();
          if (lt >= 12) {
            clearInterval(Dt);
            setTimeout(qe, n(0.4));
          }
        }, n(0.06));
      }
    });
  }
  function re({ kicker, titulo, texto, min, max, paso, valor, formato, evaluar, boton, alCambiar, autoValor }) {
    return V({
      kicker,
      titulo,
      texto,
      controles: [
        {
          id: 'v',
          min,
          max,
          paso,
          valor,
          formato,
        },
      ],
      boton,
      evaluar: Oe => evaluar(Oe.v),
      alCambiar: alCambiar ? Oe => alCambiar(Oe.v) : null,
      autoValores: {
        v: autoValor,
      },
    }).then(Oe => Oe.v);
  }
  function $({ kicker, titulo, texto, velocidad = 1, ancho = 0.18 }) {
    Z();
    return new Promise(fe => {
      let he = crearElemento(
        'div',
        'panel-flotante',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3><p>${texto}</p>
        <div class="barra-tiempo"><div class="zona"></div><div class="aguja"></div></div>
        <div class="fila-accion"><span class="ayuda-ctl">${ES_TACTIL ? 'Toca <b>¡Ahora!</b> cuando la aguja esté en verde' : 'Pulsa <span class="tecla">Espacio</span> o el botón cuando la aguja esté en verde'}</span><button class="btn amarillo btn-grande">\xA1Ahora!</button></div>`,
      );
      f.appendChild(he);
      let le = he.querySelector('.zona');
      let me = he.querySelector('.aguja');
      let we = 0.5;
      let Ce = t.dificultad === 'aprendiz' ? ancho * 1.35 : ancho;
      le.style.left = `${(we - Ce / 2) * 100}%`;
      le.style.width = `${Ce * 100}%`;
      let Se = 0;
      let Oe = 1;
      let We = true;
      let ke = performance.now();
      let ce = Ye => {
        if (!We) {
          return;
        }
        let Ke = reloj.pausa ? 0 : (Ye - ke) / 1000;
        ke = Ye;
        Se += Oe * Ke * 0.7 * velocidad * Math.max(1, reloj.velocidad * 0.6);
        if (Se > 1) {
          Se = 1;
          Oe = -1;
        }
        if (Se < 0) {
          Se = 0;
          Oe = 1;
        }
        me.style.left = `${Se * 100}%`;
        requestAnimationFrame(ce);
      };
      requestAnimationFrame(ce);
      let Xe = () => {
        if (!We) {
          return;
        }
        We = false;
        removeEventListener('keydown', Ue);
        let Ye = Math.abs(Se - we) <= Ce / 2;
        if (Ye) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        me.style.background = Ye ? 'var(--verde)' : 'var(--rojo)';
        setTimeout(() => {
          he.remove();
          fe(Ye);
        }, 450);
      };
      let Ue = Ye => {
        if (Ye.code === 'Space') {
          Ye.preventDefault();
          Xe();
        }
      };
      addEventListener('keydown', Ue);
      he.querySelector('button').onclick = Xe;
      if (t.auto) {
        let Ye = setInterval(() => {
          if (Math.abs(Se - we) < Ce / 4) {
            clearInterval(Ye);
            Xe();
          }
        }, 16);
      }
    });
  }
  let ne = [
    ['🤚', 'Mano izq.'],
    ['🦶', 'Pie der.'],
    ['🤚', 'Mano der.'],
    ['🦶', 'Pie izq.'],
  ];
  function be({
    total,
    inicio,
    zona = null,
    prohibido = null,
    bajar = false,
    titulo = null,
    textoFijar = 'Posicionarme',
    alMover,
    alProhibido,
  }) {
    Z();
    return new Promise(we => {
      let Ce = crearElemento(
        'div',
        'escalada',
        `<div class="medidor"></div>
        <div class="esc-centro"><div class="limbs">${ne.map(([aa, Za], hn) => `<div class="limb" data-i="${hn}"><div class="ico">${aa}</div>${Za}</div>`).join('')}</div>
          <div class="esc-estado">Tres puntos de apoyo \u2713</div></div>
        <div class="ctrl-esc"><button class="btn-esc subir" id="e-sube"><span>\u25B2</span>Subir<small>\u2191 / W</small></button>
          <button class="btn-esc bajar" id="e-baja"><span>\u25BC</span>Bajar<small>\u2193 / S</small></button></div>
        <div class="info"><b>${titulo ?? (bajar ? 'Descenso' : 'Ascenso') + ' con tres puntos de apoyo'}</b>Mant\xE9n \u25B2 o \u25BC (o las flechas del teclado). Se mueve un solo miembro a la vez.
          ${bajar ? ' Baja hasta el suelo.' : ' Detente en la <i class="zv">zona verde</i> y pulsa <span class="tecla">Espacio</span>. <u>Si te pasas, baja con ▼.</u>'}</div>
        ${bajar ? '' : `<button class="btn amarillo btn-grande" id="fijar">${textoFijar}${ES_TACTIL ? '' : ' <span class="tecla" style="margin-left:6px">Espacio</span>'}</button>`}`,
      );
      f.appendChild(Ce);
      let Se = Ce.querySelector('.medidor');
      let Oe = aa => `${((aa + 1) / (total + 1)) * 100}%`;
      if (zona) {
        Se.innerHTML += `<div class="z" style="bottom:${Oe(zona[0] - 0.5)};height:calc(${Oe(zona[1] + 0.5)} - ${Oe(zona[0] - 0.5)});background:var(--verde)"></div>`;
      }
      if (prohibido != null) {
        Se.innerHTML += `<div class="z prohibida" style="bottom:${Oe(prohibido - 0.5)};top:0"></div>`;
      }
      Se.innerHTML += '<div class="yo"></div>';
      let We = Se.querySelector('.yo');
      let ke = Ce.querySelector('.esc-estado');
      let ce = inicio;
      let Xe = 0;
      let Ue = true;
      let Ye = 0;
      let Ke = false;
      let qe = null;
      let je = 0;
      let lt = [...Ce.querySelectorAll('.limb')];
      let Dt = () => {
        lt.forEach((aa, Za) => {
          let hn = Za === Xe % 4;
          aa.classList.toggle('mueve', hn);
          aa.classList.toggle('apoyo', !hn);
        });
        We.style.bottom = `calc(${Oe(ce)} - 3px)`;
      };
      Dt();
      function St(aa, Za = false) {
        if (!Ue) {
          return;
        }
        let hn = performance.now();
        if (!Za && hn - Ye < 120) {
          return;
        }
        Ye = hn;
        let de = ce + aa * 0.5;
        de = Math.min(total - 1, Math.max(-1, de));
        if (aa > 0 && prohibido != null && de >= prohibido) {
          if (!Ke) {
            Ke = true;
            alProhibido?.();
          }
          ke.textContent = '⛔ Peldaños prohibidos: ¡baja!';
          ke.classList.add('mal');
          return;
        }
        if (prohibido != null && de < prohibido - 1.5) {
          Ke = false;
        }
        if (de !== ce) {
          ce = de;
          Xe++;
          ke.textContent = 'Tres puntos de apoyo ✓';
          ke.classList.remove('mal');
          sonidos.metal();
          alMover(ce);
          Dt();
          if (bajar && ce <= -1) {
            io();
          }
        }
      }
      function Ct() {
        if (!!Ue && !bajar) {
          if (ce < zona[0] - 0.01) {
            k('Aún no alcanzas la altura de trabajo: sigue subiendo ▲', 'info');
            return;
          }
          if (ce > zona[1] + 0.01) {
            k('Te pasaste de la zona de trabajo: baja un poco con ▼', 'info');
            return;
          }
          io();
        }
      }
      function ea() {
        je = 0;
        clearInterval(qe);
      }
      function En(aa) {
        if (je !== aa) {
          ea();
          je = aa;
          St(aa);
          qe = setInterval(() => St(aa), 150);
        }
      }
      function io() {
        Ue = false;
        ea();
        removeEventListener('keydown', Si);
        removeEventListener('keyup', zo);
        Ce.remove();
        we(ce);
      }
      let ji = ['ArrowUp', 'w', 'W'];
      let ni = ['ArrowDown', 's', 'S'];
      let Si = aa => {
        if (!aa.repeat) {
          if (ji.includes(aa.key)) {
            aa.preventDefault();
            En(1);
          } else if (ni.includes(aa.key)) {
            aa.preventDefault();
            En(-1);
          } else if (aa.code === 'Space') {
            aa.preventDefault();
            Ct();
          }
        }
      };
      let zo = aa => {
        if (ji.includes(aa.key) || ni.includes(aa.key)) {
          ea();
        }
      };
      addEventListener('keydown', Si);
      addEventListener('keyup', zo);
      for (let [aa, Za] of [
        ['#e-sube', 1],
        ['#e-baja', -1],
      ]) {
        let hn = Ce.querySelector(aa);
        hn.addEventListener('pointerdown', de => {
          de.preventDefault();
          En(Za);
        });
        for (let de of ['pointerup', 'pointerleave', 'pointercancel']) {
          hn.addEventListener(de, ea);
        }
      }
      Ce.querySelector('#fijar')?.addEventListener('click', Ct);
      if (t.auto) {
        let aa = zona ? Math.min(zona[0] + 0.5, zona[1], total - 1) : 0;
        let Za = t.errar && prohibido != null && !t.sePaso && !bajar ? prohibido - 0.5 : aa;
        let hn = setInterval(() => {
          if (!Ue) {
            return clearInterval(hn);
          }
          if (bajar) {
            return St(-1, true);
          }
          if (ce < Za - 0.01) {
            St(1, true);
          } else if (ce > Za + 0.01) {
            St(-1, true);
          } else if (Za !== aa) {
            St(1, true);
            t.sePaso = true;
            Za = aa;
          } else {
            clearInterval(hn);
            Ct();
          }
        }, n(0.13));
      }
    });
  }
  function I(b) {
    Z();
    return new Promise(Y => {
      let j = {
        frontal: [180, 162],
        dorsal: [258, 92],
        dIzq: [244, 232],
        dDer: [116, 232],
        porta: [150, 262],
      };
      let { m: K, cerrar } = J(
        `<div class="kicker">Faja de posicionamiento</div><h2>\xBFD\xF3nde conectas los dos ganchos de la faja?</h2>
        <p>La faja rodea el poste y te deja las manos libres. Elige <b>dos</b> puntos del arn\xE9s.</p>
        <svg class="arnes-svg" viewBox="0 0 360 330">
          <ellipse cx="180" cy="44" rx="30" ry="34" fill="#C8A27A"/>
          <path d="M120 84 Q180 70 240 84 L252 230 Q180 250 108 230 Z" fill="#F4C21B"/>
          <path d="M108 230 L100 320 L160 320 L178 250 L196 320 L260 320 L252 230 Q180 250 108 230Z" fill="#1F3B63"/>
          <path d="M140 84 L150 230 M220 84 L210 230 M140 120 L220 120" stroke="#9BD13A" stroke-width="12" fill="none" stroke-linecap="round"/>
          <path d="M106 232 Q180 252 254 232" stroke="#9BD13A" stroke-width="14" fill="none"/>
          <text x="262" y="90">(espalda)</text>
          ${b
            .map(le => {
              let [me, we] = j[le.id];
              let Ce = me < 180;
              return `<g class="pt" data-id="${le.id}"><circle cx="${me}" cy="${we}" r="13"/><text x="${Ce ? me - 18 : me + 18}" y="${we + 5}" text-anchor="${Ce ? 'end' : 'start'}">${le.texto}</text></g>`;
            })
            .join('')}
        </svg>
        <div style="display:flex;justify-content:space-between;align-items:center"><span id="sel-txt" style="font-weight:700;color:var(--gris)">0 de 2 elegidos</span><button class="btn amarillo" disabled>Conectar ganchos</button></div>`,
        {
          ancho: 640,
        },
      );
      let fe = [];
      let he = K.querySelector('button');
      K.querySelectorAll('.pt').forEach(le => {
        le.setAttribute('tabindex', '0');
        le.setAttribute('role', 'button');
        le.setAttribute('aria-pressed', 'false');
        le.setAttribute('aria-label', le.querySelector('text')?.textContent ?? 'Punto del arnés');
        le.addEventListener('keydown', me => {
          if (me.key === 'Enter' || me.key === ' ') {
            me.preventDefault();
            le.dispatchEvent(new MouseEvent('click'));
          }
        });
      });
      K.querySelectorAll('.pt').forEach(le =>
        le.addEventListener('click', () => {
          let me = le.dataset.id;
          sonidos.clic();
          if (fe.includes(me)) {
            fe.splice(fe.indexOf(me), 1);
            le.classList.remove('sel');
            le.setAttribute('aria-pressed', 'false');
          } else if (fe.length < 2) {
            fe.push(me);
            le.classList.add('sel');
            le.setAttribute('aria-pressed', 'true');
          }
          K.querySelector('#sel-txt').textContent = `${fe.length} de 2 elegidos`;
          he.disabled = fe.length !== 2;
        }),
      );
      he.onclick = () => {
        cerrar();
        Y([...fe]);
      };
      if (t.auto) {
        let le = t.errar && t.errarPendiente ? 'porta' : 'dDer';
        t.errarPendiente = false;
        setTimeout(() => K.querySelector('[data-id="dIzq"]').dispatchEvent(new Event('click')), n(0.5));
        setTimeout(() => K.querySelector(`[data-id="${le}"]`).dispatchEvent(new Event('click')), n(0.9));
        setTimeout(() => he.click(), n(1.4));
      }
    });
  }
  function H({ kicker, titulo, texto, n: K = 6 }) {
    Z();
    return new Promise(ae => {
      let fe = COLORES_FIBRA.slice(0, K);
      let he = barajar(fe);
      let le = t.dificultad === 'aprendiz';
      let { m: me, cerrar } = J(
        `<div class="kicker">${kicker}</div><h2>${titulo}</h2><p>${texto}</p>
        <div class="fibras-sup"><div class="turno">Empalma la fibra <b id="f-n">1</b></div>${le ? `<div class="chuleta">${fe.map(ce => `<span><i style="background:${ce.hex}"></i>${ce.n} ${ce.nombre}</span>`).join('')}</div>` : '<div class="chuleta">Sin ayuda: ¡recuerda el código! (tecla H para una pista)</div>'}</div>
        <div class="tubo">${he.map(ce => `<button class="fibra" data-n="${ce.n}" style="--c:${ce.hex}"><i></i></button>`).join('')}</div>
        <div class="fila-empalmes" id="f-fila"></div><div class="retro" id="f-msg" style="display:none"></div>`,
        {
          ancho: 760,
        },
      );
      let Ce = 1;
      let Se = 0;
      let Oe = me.querySelector('#f-fila');
      let We = me.querySelector('#f-msg');
      t.pistaFn = () => `Orden EIA/TIA-598: ${fe.map(ce => `${ce.n} ${ce.nombre}`).join(' · ')}`;
      function ke(ce) {
        let Xe = +ce.dataset.n;
        if (Xe !== Ce) {
          Se++;
          sonidos.error();
          ce.classList.remove('sacude');
          ce.offsetWidth;
          ce.classList.add('sacude');
          let Ue = fe[Ce - 1];
          We.style.display = '';
          We.innerHTML = `<b>Esa no es la fibra ${Ce}.</b> La fibra ${Ce} es <b>${Ue.nombre}</b>.`;
          return;
        }
        sonidos.clip();
        We.style.display = 'none';
        ce.disabled = true;
        ce.classList.add('hecha');
        Oe.insertAdjacentHTML('beforeend', `<span class="emp" style="--c:${fe[Xe - 1].hex}">${Xe}</span>`);
        Ce++;
        me.querySelector('#f-n').textContent = Math.min(Ce, K);
        if (Ce > K) {
          setTimeout(() => {
            cerrar();
            ae({
              errores: Se,
            });
          }, 700);
        }
      }
      me.querySelectorAll('.fibra').forEach(ce => ce.addEventListener('click', () => ke(ce)));
      if (t.auto) {
        let ce = [...fe];
        let Xe = 0;
        let Ue = setInterval(() => {
          let Ye = me.querySelector(`.fibra[data-n="${ce[Xe]?.n}"]`);
          if (!Ye) {
            return clearInterval(Ue);
          }
          if (t.errar && Xe === 1 && !t.fibraErr) {
            t.fibraErr = true;
            let Ke = me.querySelector(`.fibra[data-n="${ce[4].n}"]`);
            ke(Ke);
            return;
          }
          ke(Ye);
          Xe++;
        }, n(0.45));
      }
    });
  }
  function w({ kicker, titulo, texto, items, explicacion = '', ref = '', boton = 'Verificar' }) {
    Z();
    return new Promise(le => {
      let { m: me, cerrar } = J(
        `<div class="kicker">${kicker}</div><h2>${titulo}</h2><p>${texto}</p>
        <div class="opciones multiple">${items.map((We, ke) => `<button class="opcion check" data-i="${ke}"><span class="letra">\u2610</span><span>${We.t}</span></button>`).join('')}</div>
        <div class="pie-modal"></div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn amarillo" id="m-ok">${boton}</button></div>`,
        {
          ancho: 720,
        },
      );
      let Ce = [...me.querySelectorAll('.opcion')];
      let Se = new Set();
      Ce.forEach(
        We =>
          (We.onclick = () => {
            if (We.disabled) {
              return;
            }
            sonidos.clic();
            let ke = +We.dataset.i;
            if (Se.has(ke)) {
              Se.delete(ke);
            } else {
              Se.add(ke);
            }
            We.classList.toggle('sel', Se.has(ke));
            We.querySelector('.letra').textContent = Se.has(ke) ? '☑' : '☐';
          }),
      );
      let Oe = () => {
        let We = me.querySelector('#m-ok');
        We.disabled = true;
        let ke = 0;
        items.forEach((Xe, Ue) => {
          let Ye = Ce[Ue];
          let Ke = Se.has(Ue);
          Ye.disabled = true;
          if (Xe.mal && Ke) {
            Ye.classList.add('correcta');
          } else if ((Xe.mal && !Ke) || (!Xe.mal && Ke)) {
            Ye.classList.add('incorrecta');
            ke++;
          }
        });
        let ce = ke === 0;
        if (ce) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        me.querySelector('.pie-modal').innerHTML =
          `<div class="retro"><b>${ce ? '¡Muy bien!' : 'Revisa los resultados marcados.'}</b> ${explicacion}${ref ? `<small>${ref}</small>` : ''}</div>`;
        We.textContent = 'Continuar';
        We.disabled = false;
        We.onclick = () => {
          cerrar();
          le({
            ok: ce,
            errores: ke,
          });
        };
        i(() => We.click(), 1.6);
      };
      me.querySelector('#m-ok').onclick = Oe;
      if (t.auto) {
        setTimeout(() => {
          items.forEach((We, ke) => {
            if (We.mal) {
              Ce[ke].click();
            }
          });
          setTimeout(Oe, n(0.5));
        }, n(0.8));
      }
    });
  }
  function C({ kicker, titulo, texto, objetivo = 8, tolerancia = 0.6, max = 14 }) {
    Z();
    return new Promise(he => {
      let le = Ct => -90 + (Ct / max) * 180;
      let me = Array.from(
        {
          length: max / 2 + 1,
        },
        (Ct, ea) => ea * 2,
      )
        .map(Ct => {
          let ea = ((le(Ct) - 90) * Math.PI) / 180;
          return `<line x1="${150 + Math.cos(ea) * 104}" y1="${150 + Math.sin(ea) * 104}" x2="${150 + Math.cos(ea) * 120}" y2="${150 + Math.sin(ea) * 120}" stroke="#0A2342" stroke-width="4"/>
          <text x="${150 + Math.cos(ea) * 140}" y="${150 + Math.sin(ea) * 140 + 5}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="15" fill="#5B6B7F">${Ct}</text>`;
        })
        .join('');
      let we = (Ct, ea, En) => {
        let io = ((le(Ct) - 90) * Math.PI) / 180;
        let ji = ((le(ea) - 90) * Math.PI) / 180;
        return `<path d="M${150 + Math.cos(io) * 100} ${150 + Math.sin(io) * 100} A100 100 0 0 1 ${150 + Math.cos(ji) * 100} ${150 + Math.sin(ji) * 100}" stroke="${En}" stroke-width="14" fill="none"/>`;
      };
      let Ce = crearElemento(
        'div',
        'panel-flotante',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3><p>${texto}</p>
        <svg class="manometro" viewBox="0 0 300 175" style="width:100%;max-width:340px;display:block;margin:4px auto 0">
          ${we(0, max, '#E3E9F2')}${we(objetivo - tolerancia, objetivo + tolerancia, '#2BB673')}${me}
          <g id="aguja" style="transform-origin:150px 150px"><line x1="150" y1="150" x2="150" y2="64" stroke="#0A2342" stroke-width="6" stroke-linecap="round"/></g>
          <circle cx="150" cy="150" r="12" fill="#0A2342"/><text id="psi" x="150" y="123" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="30" fill="#004E96">0,0</text>
          <text x="150" y="172" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="14" fill="#5B6B7F">psi \xB7 meta 8 (560 g/cm\xB2)</text></svg>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:6px"><button class="btn btn-mantener btn-grande" id="inflar">Mant\xE9n para presurizar${ES_TACTIL ? '' : ' <span class="tecla" style="margin-left:6px">Espacio</span>'}</button><button class="btn amarillo btn-grande" id="conf">Confirmar</button></div>`,
      );
      f.appendChild(Ce);
      let Se = Ce.querySelector('#aguja');
      let Oe = Ce.querySelector('#psi');
      let We = 0;
      let ke = false;
      let ce = true;
      let Xe = performance.now();
      let Ue = Ct => {
        if (!ce) {
          return;
        }
        let ea = reloj.pausa ? 0 : (Ct - Xe) / 1000;
        Xe = Ct;
        We = Math.min(max + 0.5, Math.max(0, We + (ke ? 3 : -0.7) * ea * Math.max(1, reloj.velocidad * 0.6)));
        Se.style.transform = `rotate(${le(We)}deg)`;
        Oe.textContent = We.toFixed(1).replace('.', ',');
        requestAnimationFrame(Ue);
      };
      requestAnimationFrame(Ue);
      let Ye = Ce.querySelector('#inflar');
      let Ke = null;
      let qe = () => {
        ke = true;
        clearInterval(Ke);
        Ke = setInterval(() => sonidos.presion(), 220);
      };
      let je = () => {
        ke = false;
        clearInterval(Ke);
      };
      Ye.addEventListener('pointerdown', Ct => {
        Ct.preventDefault();
        qe();
      });
      for (let Ct of ['pointerup', 'pointerleave', 'pointercancel']) {
        Ye.addEventListener(Ct, je);
      }
      let lt = Ct => {
        if (Ct.code === 'Space' && !Ct.repeat) {
          Ct.preventDefault();
          qe();
        }
      };
      let Dt = Ct => {
        if (Ct.code === 'Space') {
          je();
        }
      };
      addEventListener('keydown', lt);
      addEventListener('keyup', Dt);
      let St = () => {
        if (!ce) {
          return;
        }
        ce = false;
        je();
        removeEventListener('keydown', lt);
        removeEventListener('keyup', Dt);
        let Ct = Math.abs(We - objetivo) <= tolerancia;
        if (Ct) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        setTimeout(() => {
          Ce.remove();
          he({
            ok: Ct,
            psi: We,
          });
        }, 450);
      };
      Ce.querySelector('#conf').onclick = St;
      if (t.auto) {
        let Ct = setInterval(() => {
          if (We < objetivo - 0.15) {
            qe();
          } else {
            je();
            clearInterval(Ct);
            setTimeout(St, n(0.4));
          }
        }, 30);
      }
    });
  }
  function q({ trabajadores, items, intento = 1 }) {
    Z();
    return new Promise(K => {
      let ae = Object.fromEntries(trabajadores.map(le => [le.id, new Set()]));
      let { m: fe, cerrar } = J(
        `<div class="kicker">Plantel \xB7 Casillero del EPP</div><h2>Equipa a los dos t\xE9cnicos antes de salir</h2>
        <p>El supervisor revisa en el port\xF3n: <b>sin el EPP completo, nadie sale</b>. Toca cada pieza para pon\xE9rsela a cada t\xE9cnico.</p>
        <div class="casillero">${trabajadores
          .map(
            le => `<div class="col-tec"><div class="tec-cab"><span class="avatar">${le.ini}</span><b>${le.nombre}</b><small id="cnt-${le.id}">0 piezas</small></div>
          <div class="piezas">${items.map(me => `<button class="pieza" data-t="${le.id}" data-i="${me.id}">${ICONOS[me.icono] ?? ''}<span>${me.nombre}</span></button>`).join('')}</div></div>`,
          )
          .join('')}</div>
        <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn amarillo" id="cas-ok">Ir al port\xF3n</button></div>`,
        {
          ancho: 1000,
        },
      );
      fe.querySelectorAll('.pieza').forEach(
        le =>
          (le.onclick = () => {
            let me = ae[le.dataset.t];
            let we = le.dataset.i;
            sonidos.clic();
            if (me.has(we)) {
              me.delete(we);
            } else {
              me.add(we);
            }
            le.classList.toggle('sel', me.has(we));
            fe.querySelector(`#cnt-${le.dataset.t}`).textContent = `${me.size} piezas`;
          }),
      );
      fe.querySelector('#cas-ok').onclick = () => {
        cerrar();
        K(ae);
      };
      if (t.auto) {
        let le = 0;
        let me = trabajadores.flatMap(Ce =>
          items
            .filter(
              Se => !Se.prohibido && (!t.errar || intento !== 1 || Ce.id !== 'asistente' || Se.id !== 'barbiquejo'),
            )
            .map(Se => fe.querySelector(`.pieza[data-t="${Ce.id}"][data-i="${Se.id}"]`)),
        );
        let we = setInterval(() => {
          if (le < me.length) {
            me[le++].click();
          } else {
            clearInterval(we);
            setTimeout(() => fe.querySelector('#cas-ok').click(), n(0.4));
          }
        }, n(0.12));
      }
    });
  }
  function oe({ kicker, titulo, fuga }) {
    Z();
    return new Promise(K => {
      let ae = crearElemento(
        'div',
        'panel-flotante',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3>
        <p>GS-101: los guantes diel\xE9ctricos se revisan a la vista y con la <b>prueba de aire</b> antes de usarlos. Enr\xF3llalo desde el pu\xF1o e \xEDnflalo: si pierde aire, no sirve.</p>
        <div class="guante-escena"><svg viewBox="0 0 200 170" class="guante"><g id="g-cuerpo" style="transform-origin:100px 150px">
          <path d="M62 150 L62 92 Q60 70 70 52 L74 28 Q80 18 86 28 L88 60 L92 20 Q98 10 104 20 L106 60 L110 24 Q116 14 122 24 L122 62 L126 36 Q132 28 137 38 L136 92 Q140 116 128 150 Z" fill="#E7C66A" stroke="#8a6d1f" stroke-width="3"/>
          <rect x="58" y="146" width="74" height="16" rx="5" fill="#C62828"/><text x="95" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">CLASE 0</text></g>
          <g id="burbujas" opacity="0"><circle cx="140" cy="60" r="5" fill="#9fd3ff"/><circle cx="150" cy="48" r="3.5" fill="#9fd3ff"/><circle cx="146" cy="36" r="2.5" fill="#9fd3ff"/></g></svg>
          <div class="guante-estado" id="g-est">Desinflado</div></div>
        <div class="fila-accion"><button class="btn btn-mantener btn-grande" id="g-inflar">Mant\xE9n para inflar${ES_TACTIL ? '' : ' <span class="tecla" style="margin-left:6px">Espacio</span>'}</button><span class="ayuda-ctl" id="g-ayuda">3 segundos</span></div>
        <div class="fila-accion" id="g-dec" style="display:none;margin-top:8px"><button class="btn claro" id="g-desc">Descartar y reemplazar</button><button class="btn amarillo" id="g-usar">Usar este guante</button></div>`,
      );
      f.appendChild(ae);
      let fe = ae.querySelector('#g-cuerpo');
      let he = ae.querySelector('#g-est');
      let le = 0;
      let me = false;
      let we = false;
      let Ce = true;
      let Se = performance.now();
      let Oe = Ye => {
        if (!Ce) {
          return;
        }
        let Ke = reloj.pausa ? 0 : (Ye - Se) / 1000;
        Se = Ye;
        if (we) {
          if (fuga) {
            le = Math.max(0.35, le - Ke * 0.18 * Math.max(1, reloj.velocidad * 0.6));
          }
        } else {
          le = Math.min(1, Math.max(0, le + (me ? 1 / 3 : -0.25) * Ke * Math.max(1, reloj.velocidad * 0.6)));
        }
        fe.style.transform = `scale(${0.86 + le * 0.24}, ${0.9 + le * 0.14})`;
        if (!we) {
          he.textContent = le >= 1 ? 'Inflado ✓' : `Inflando\u2026 ${Math.round(le * 100)} %`;
        }
        if (!we && le >= 1) {
          we = true;
          me = false;
          We();
        }
        requestAnimationFrame(Oe);
      };
      requestAnimationFrame(Oe);
      function We() {
        sonidos.ok();
        he.textContent = 'Observa el guante…';
        ae.querySelector('#g-inflar').disabled = true;
        setTimeout(() => {
          if (fuga) {
            he.textContent = '⚠ Pierde aire: se oye un siseo y salen burbujas';
            he.classList.add('mal');
            ae.querySelector('#burbujas').setAttribute('opacity', 1);
            sonidos.alerta();
          } else {
            he.textContent = '✓ Mantiene el aire: sin fugas';
            he.classList.add('bien');
          }
          ae.querySelector('#g-dec').style.display = '';
          i(() => ke(fuga ? 'descartar' : 'usar'), 0.9);
        }, n(1.4));
      }
      let ke = Ye => {
        if (Ce) {
          Ce = false;
          removeEventListener('keydown', Xe);
          removeEventListener('keyup', Ue);
          ae.remove();
          sonidos.clic();
          K(Ye);
        }
      };
      ae.querySelector('#g-desc').onclick = () => ke('descartar');
      ae.querySelector('#g-usar').onclick = () => ke('usar');
      let ce = ae.querySelector('#g-inflar');
      ce.addEventListener('pointerdown', Ye => {
        Ye.preventDefault();
        me = true;
      });
      for (let Ye of ['pointerup', 'pointerleave', 'pointercancel']) {
        ce.addEventListener(Ye, () => {
          me = false;
        });
      }
      let Xe = Ye => {
        if (Ye.code === 'Space' && !Ye.repeat) {
          Ye.preventDefault();
          me = true;
        }
      };
      let Ue = Ye => {
        if (Ye.code === 'Space') {
          me = false;
        }
      };
      addEventListener('keydown', Xe);
      addEventListener('keyup', Ue);
      if (t.auto) {
        me = true;
      }
    });
  }
  function ge({ items, alCargar }) {
    Z();
    return new Promise(j => {
      let K = new Set();
      let ae = crearElemento(
        'div',
        'panel-flotante panel-carga',
        `<div class="kicker">Plantel \xB7 Carga del cami\xF3n</div><h3>Carga lo que necesita la jornada</h3>
        <p>Revisa la orden de trabajo: \xBFqu\xE9 labores hay hoy? Lo que no subas al cami\xF3n, te va a faltar en el sitio.</p>
        <div class="lista-carga">${items.map(he => `<div class="item-carga" data-i="${he.id}"><span class="ico">${he.ico}</span><div><b>${he.nombre}</b><small>${he.detalle}</small></div><button class="btn">Cargar</button></div>`).join('')}</div>
        <div class="fila-accion" style="margin-top:8px"><span class="ayuda-ctl" id="c-cnt">0 cargados</span><button class="btn amarillo" id="c-salir">Cerrar el cami\xF3n y salir</button></div>`,
      );
      f.appendChild(ae);
      let fe = false;
      ae.querySelectorAll('.item-carga').forEach(he => {
        let le = he.querySelector('button');
        let me = items.find(we => we.id === he.dataset.i);
        le.onclick = async () => {
          if (fe || K.has(me.id)) {
            return;
          }
          fe = true;
          ae.classList.add('ocupado');
          let we = await alCargar(me);
          fe = false;
          ae.classList.remove('ocupado');
          if (we !== false) {
            K.add(me.id);
            he.classList.add('hecho');
            le.textContent = '✓ Cargado';
            le.disabled = true;
            ae.querySelector('#c-cnt').textContent = `${K.size} cargados`;
          }
        };
      });
      ae.querySelector('#c-salir').onclick = () => {
        if (!fe) {
          ae.remove();
          sonidos.clic();
          j(K);
        }
      };
      if (t.auto) {
        let he = items.filter(me => me.necesario);
        let le = () => {
          if (fe) {
            return setTimeout(le, n(0.3));
          }
          let me = he.find(we => !K.has(we.id));
          if (me) {
            ae.querySelector(`.item-carga[data-i="${me.id}"] button`).click();
            setTimeout(le, n(0.4));
          } else {
            setTimeout(() => ae.querySelector('#c-salir').click(), n(0.5));
          }
        };
        setTimeout(le, n(0.6));
      }
    });
  }
  function pe({ kicker, titulo, texto }) {
    Z();
    return new Promise(K => {
      let ae = crearElemento(
        'div',
        'panel-flotante',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3><p>${texto}</p>
        <div class="coop"><button class="btn-coop" data-q="t">\u{1F64B} T\xFA<small>${ES_TACTIL ? 'mantén' : 'tecla A'}</small></button><span class="coop-mid">+</span><button class="btn-coop" data-q="a">\u{1F64B}\u200D\u2642\uFE0F Andrey<small>${ES_TACTIL ? 'mantén' : 'tecla L'}</small></button></div>
        <div class="guante-estado" id="co-est">${ES_TACTIL ? 'Toca los dos botones a la vez (dos dedos)' : 'Pulsa A y L al mismo tiempo'}</div>`,
      );
      f.appendChild(ae);
      let fe = {};
      let he = ae.querySelector('#co-est');
      let le = 0;
      let me = true;
      let we = We => {
        if (!me) {
          return;
        }
        fe[We] = performance.now();
        ae.querySelector(`[data-q="${We}"]`).classList.add('on');
        let ke = We === 't' ? 'a' : 't';
        if (fe[ke] && Math.abs(fe[We] - fe[ke]) < 600) {
          me = false;
          he.textContent = '¡Arriba, entre los dos! ✓';
          he.classList.add('bien');
          sonidos.ok();
          Oe();
          setTimeout(() => {
            ae.remove();
            K(le + 1);
          }, 450);
          return;
        }
        setTimeout(() => {
          if (!!me && !!fe[We] && !(performance.now() - fe[We] < 590)) {
            le++;
            fe[We] = 0;
            ae.querySelector(`[data-q="${We}"]`).classList.remove('on');
            he.textContent = 'Una sola persona no puede: la escalera de 28 pies se levanta entre dos';
            he.classList.add('mal');
            sonidos.error();
          }
        }, 620);
      };
      let Ce = We => {
        ae.querySelector(`[data-q="${We}"]`)?.classList.remove('on');
      };
      ae.querySelectorAll('.btn-coop').forEach(We => {
        We.addEventListener('pointerdown', ke => {
          ke.preventDefault();
          we(We.dataset.q);
        });
        We.addEventListener('pointerup', () => Ce(We.dataset.q));
      });
      let Se = We => {
        if (!We.repeat) {
          if (We.key.toLowerCase() === 'a') {
            we('t');
          }
          if (We.key.toLowerCase() === 'l') {
            we('a');
          }
        }
      };
      addEventListener('keydown', Se);
      let Oe = () => removeEventListener('keydown', Se);
      if (t.auto) {
        setTimeout(() => {
          if (t.errar) {
            we('t');
          }
        }, n(0.4));
        setTimeout(
          () => {
            we('t');
            setTimeout(() => we('a'), 120);
          },
          n(t.errar ? 1.6 : 0.7),
        );
      }
    });
  }
  function Me({ limite = 40, origen = 'Plantel', destino = 'Sitio' }) {
    Z();
    let K = {
      acel: 0,
      freno: 0,
      giro: 0,
      estacionar: false,
    };
    let ae = crearElemento(
      'div',
      'hud-manejo',
      `
      <div class="vel"><div class="vel-num" id="m-v">0</div><small>km/h</small><div class="senal-lim"><b>${limite}</b></div></div>
      <div class="ruta"><span>${origen}</span><div class="ruta-barra"><i id="m-r"></i></div><span>${destino}</span></div>
      <div class="ctl-izq"><button class="btn-dir" data-g="-1" aria-label="Girar a la izquierda">\u25C0</button><button class="btn-dir" data-g="1" aria-label="Girar a la derecha">\u25B6</button></div>
      <div class="ctl-der"><button class="btn-pedal freno" data-p="freno">FRENO<small>${ES_TACTIL ? '' : 'tecla S'}</small></button><button class="btn-pedal acel" data-p="acel">ACELERAR<small>${ES_TACTIL ? '' : 'tecla W'}</small></button></div>
      <button class="btn amarillo btn-grande btn-estacionar" id="m-est" disabled>\u{1F17F} Estacionar${ES_TACTIL ? '' : ' <span class="tecla" style="margin-left:6px">P</span>'}</button>`,
    );
    a.appendChild(ae);
    a.classList.add('manejando');
    let fe = new Set();
    let he = () => {
      K.giro = [...fe].reduce((Ce, Se) => Ce + Se, 0);
    };
    ae.querySelectorAll('.btn-dir').forEach(Ce => {
      let Se = +Ce.dataset.g;
      Ce.addEventListener('pointerdown', Oe => {
        Oe.preventDefault();
        fe.add(Se);
        he();
      });
      for (let Oe of ['pointerup', 'pointerleave', 'pointercancel']) {
        Ce.addEventListener(Oe, () => {
          fe.delete(Se);
          he();
        });
      }
    });
    ae.querySelectorAll('.btn-pedal').forEach(Ce => {
      let Se = Ce.dataset.p;
      Ce.addEventListener('pointerdown', Oe => {
        Oe.preventDefault();
        K[Se] = 1;
      });
      for (let Oe of ['pointerup', 'pointerleave', 'pointercancel']) {
        Ce.addEventListener(Oe, () => {
          K[Se] = 0;
        });
      }
    });
    let le = {
      ArrowUp: ['acel', 1],
      w: ['acel', 1],
      W: ['acel', 1],
      ArrowDown: ['freno', 1],
      s: ['freno', 1],
      S: ['freno', 1],
      ' ': ['freno', 1],
    };
    let me = Ce => {
      if (le[Ce.key]) {
        Ce.preventDefault();
        K[le[Ce.key][0]] = 1;
      }
      if (['ArrowLeft', 'a', 'A'].includes(Ce.key)) {
        Ce.preventDefault();
        fe.add(-1);
        he();
      }
      if (['ArrowRight', 'd', 'D'].includes(Ce.key)) {
        Ce.preventDefault();
        fe.add(1);
        he();
      }
      if (Ce.key.toLowerCase() === 'p' && !ae.querySelector('#m-est').disabled) {
        K.estacionar = true;
      }
    };
    let we = Ce => {
      if (le[Ce.key]) {
        K[le[Ce.key][0]] = 0;
      }
      if (['ArrowLeft', 'a', 'A'].includes(Ce.key)) {
        fe.delete(-1);
        he();
      }
      if (['ArrowRight', 'd', 'D'].includes(Ce.key)) {
        fe.delete(1);
        he();
      }
    };
    addEventListener('keydown', me);
    addEventListener('keyup', we);
    ae.querySelector('#m-est').onclick = () => {
      K.estacionar = true;
    };
    return {
      entrada: K,
      mostrar({ kmh, avance, puedeEstacionar, exceso }) {
        ae.querySelector('#m-v').textContent = Math.round(kmh);
        ae.querySelector('.vel').classList.toggle('exceso', !!exceso);
        ae.querySelector('#m-r').style.width = `${Math.round(Math.max(0, Math.min(1, avance)) * 100)}%`;
        ae.querySelector('#m-est').disabled = !puedeEstacionar;
      },
      cerrar() {
        removeEventListener('keydown', me);
        removeEventListener('keyup', we);
        ae.remove();
        a.classList.remove('manejando');
      },
    };
  }
  function L({ de }) {
    return new Promise(Y => {
      let j = crearElemento(
        'div',
        'llamada',
        `<div class="ll-ico">\u{1F4F1}</div><div><b>Llamada entrante</b><small>${de}</small></div>
        <button class="btn claro" data-r="contestar">Contestar</button><button class="btn amarillo" data-r="ignorar">Ignorar y seguir</button>`,
      );
      a.appendChild(j);
      sonidos.alerta();
      let K = setInterval(() => sonidos.hover(), 400);
      let ae = he => {
        clearInterval(K);
        clearTimeout(fe);
        j.remove();
        Y(he);
      };
      j.querySelectorAll('button').forEach(he => (he.onclick = () => ae(he.dataset.r)));
      let fe = setTimeout(() => ae('ignorar'), 7000);
      i(() => ae('ignorar'), 1.5);
    });
  }
  function N({
    texto,
    leer,
    boton = 'Bajar ahora',
    titulo = 'Mira antes de bajar a la calzada',
    ayuda = 'Espera a que haya una brecha segura o a que los autos se detengan.',
  }) {
    Z();
    return new Promise(fe => {
      let he = crearElemento(
        'div',
        'panel-flotante panel-transito',
        `<div class="kicker">Atento al tr\xE1nsito</div><h3>${titulo}</h3><p>${texto}</p>
        <div class="transito"><div class="tr-flecha">\u27F5</div><div><b id="tr-txt">\u2014</b><small id="tr-det"></small></div><div class="tr-luz" id="tr-luz"></div></div>
        <div class="fila-accion"><span class="ayuda-ctl">${ayuda}</span><button class="btn amarillo btn-grande" id="tr-ok">${boton}</button></div>`,
      );
      f.appendChild(he);
      let le = true;
      let me = {
        seguro: true,
        tta: Infinity,
      };
      let we = () => {
        if (!le) {
          return;
        }
        let Se = leer();
        me = Se;
        he.querySelector('#tr-txt').textContent =
          Se.distancia === Infinity ? 'No viene ningún vehículo' : `Veh\xEDculo a ${Math.round(Se.distancia)} m`;
        he.querySelector('#tr-det').textContent =
          Se.distancia === Infinity
            ? ''
            : Se.v < 0.5
              ? 'detenido'
              : `llega en ${Se.tta.toFixed(1).replace('.', ',')} s \xB7${Math.round(Se.v * 3.6)} km/h`;
        let Oe = he.querySelector('#tr-luz');
        Oe.className = `tr-luz ${Se.seguro ? 'verde' : Se.tta < 3 ? 'roja' : 'ambar'}`;
        Oe.textContent = Se.seguro ? '✓' : Se.tta < 3 ? '✕' : '…';
        requestAnimationFrame(we);
      };
      we();
      let Ce = () => {
        if (!le) {
          return;
        }
        le = false;
        let Se = leer();
        he.remove();
        sonidos.clic();
        fe(Se);
      };
      he.querySelector('#tr-ok').onclick = Ce;
      if (t.auto) {
        let Se = setInterval(() => {
          if (!le) {
            return clearInterval(Se);
          }
          let Oe = leer();
          if (Oe.seguro && (Oe.distancia > 50 || Oe.tta > 6 || Oe.v < 0.3)) {
            clearInterval(Se);
            Ce();
          }
        }, 60);
      }
    });
  }
  function ve({
    kicker = 'Antes de salir · Nueve mínimos',
    titulo = 'Revisa el camión',
    texto = '',
    items,
    defectos,
    alVer,
  }) {
    Z();
    return new Promise(he => {
      let le = crearElemento(
        'div',
        'panel-flotante panel-carga panel-revision',
        `<div class="kicker">${kicker}</div><h3>${titulo}</h3>${texto ? `<p>${texto}</p>` : ''}
        <div class="lista-carga">${items.map(ke => `<div class="item-carga" data-i="${ke.id}"><span class="ico" aria-hidden="true">${ke.ico}</span><div><b>${ke.nombre}</b><small>Sin revisar</small></div><button class="btn">Revisar</button></div>`).join('')}</div>
        <div class="fila-accion" style="margin-top:8px"><span class="ayuda-ctl" id="rv-cnt">0 de ${items.length} revisados</span><button class="btn amarillo" id="rv-fin">Terminar revisi\xF3n</button></div>`,
      );
      f.appendChild(le);
      let me = new Set();
      let we = new Set();
      let Ce = false;
      let Se = true;
      let Oe = async ke => {
        if (Ce || me.has(ke.id) || !Se) {
          return;
        }
        Ce = true;
        le.classList.add('ocupado');
        sonidos.clic();
        await alVer?.(ke);
        let ce = le.querySelector(`.item-carga[data-i="${ke.id}"]`);
        let Xe = ce.querySelector('small');
        let Ue = ce.querySelector('button');
        if (defectos.has(ke.id)) {
          Xe.textContent = '⚠ ' + defectos.get(ke.id);
          ce.classList.add('defecto');
          we.add(ke.id);
          sonidos.alerta();
        } else {
          Xe.textContent = '✓ ' + ke.ok;
          ce.classList.add('hecho');
        }
        Ue.textContent = defectos.has(ke.id) ? '⚠ Con daño' : '✓ Bien';
        Ue.disabled = true;
        me.add(ke.id);
        le.querySelector('#rv-cnt').textContent = `${me.size} de ${items.length} revisados`;
        Ce = false;
        le.classList.remove('ocupado');
      };
      le.querySelectorAll('.item-carga').forEach(ke => {
        ke.querySelector('button').onclick = () => Oe(items.find(ce => ce.id === ke.dataset.i));
      });
      let We = () => {
        if (!Ce && !!Se) {
          Se = false;
          le.remove();
          sonidos.clic();
          he({
            revisados: me,
            vistos: we,
          });
        }
      };
      le.querySelector('#rv-fin').onclick = We;
      if (t.auto) {
        let ke = async () => {
          let ce = items.find(Xe => !me.has(Xe.id));
          if (ce) {
            await Oe(ce);
            setTimeout(ke, n(0.15));
          } else {
            setTimeout(We, n(0.5));
          }
        };
        setTimeout(ke, n(0.5));
      }
    });
  }
  function Re({ ico = '⚠️', titulo, texto = '', opciones, limite = 8, porDefecto = null, errar = false }) {
    return new Promise(le => {
      let me = crearElemento(
        'div',
        'llamada decision-rapida',
        `<div class="ll-ico" aria-hidden="true">${ico}</div><div class="dr-cuerpo"><b>${titulo}</b>${texto ? `<small>${texto}</small>` : ''}
        <div class="dr-ops">${opciones.map((Oe, We) => `<button class="btn claro" data-i="${We}"${MODO_PRUEBA ? ` data-correcta="${Oe.ok ? 1 : 0}"` : ''}>${Oe.t}</button>`).join('')}</div></div>`,
      );
      me.setAttribute('role', 'alertdialog');
      me.setAttribute('aria-label', titulo);
      a.appendChild(me);
      sonidos.alerta();
      let we = true;
      let Ce = (Oe, We = false) => {
        if (!we) {
          return;
        }
        we = false;
        Se?.();
        me.remove();
        let ke = opciones[Oe] ?? {
          ok: true,
        };
        if (ke.ok) {
          sonidos.ok();
        } else {
          sonidos.error();
        }
        le({
          ok: !!ke.ok,
          i: Oe,
          tarde: We,
        });
      };
      me.querySelectorAll('button').forEach(Oe => (Oe.onclick = () => Ce(+Oe.dataset.i)));
      let Se = limite ? temporizador(limite, () => Ce(porDefecto ?? opciones.findIndex(Oe => !Oe.ok), true)) : null;
      i(() => Ce(errar ? opciones.findIndex(Oe => !Oe.ok) : opciones.findIndex(Oe => Oe.ok)), 1.2);
    });
  }
  function Te({ obligatorio = false } = {}) {
    return new Promise(Y => {
      let j = leerParticipante() ?? {};
      let { m: K, cerrar } = J(
        `<div class="kicker">${t.capacitacion ? 'Modo capacitación · SST' : 'Tus datos'}</div><h2>\xBFQui\xE9n est\xE1 jugando?</h2>
        <p>Tus resultados se env\xEDan al encargado de la capacitaci\xF3n. Los datos se recuerdan solo en este dispositivo.</p>
        <div class="formulario">
          <label>Nombre completo<input id="pn" value="${escaparHtml(j.nombre)}" autocomplete="name" required></label>
          <label>Puesto<input id="pp" value="${escaparHtml(j.puesto)}" placeholder="Ej.: T\xE9cnico en telecomunicaciones"></label>
          <label>Sitio de trabajo<input id="ps" value="${escaparHtml(j.sitio)}" placeholder="Ej.: Plantel de Alajuela"></label>
          <label>Divisi\xF3n / dependencia<input id="pd" value="${escaparHtml(j.division)}" placeholder="Ej.: Divisi\xF3n de Infraestructura"></label>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px">${obligatorio ? '' : '<button class="btn claro" id="pc">Cancelar</button>'}<button class="btn amarillo" id="pok">Continuar</button></div>`,
        {
          ancho: 620,
        },
      );
      let fe = le => K.querySelector(le);
      let he = ['#pn', '#pp', '#ps', '#pd'].map(fe);
      he.forEach((le, me) => {
        le.setAttribute('enterkeyhint', me < he.length - 1 ? 'next' : 'done');
        le.addEventListener('keydown', we => {
          if (we.key === 'Enter') {
            we.preventDefault();
            if (me < he.length - 1) {
              he[me + 1].focus();
            } else {
              fe('#pok').click();
            }
          }
        });
        if (ES_TACTIL) {
          le.addEventListener('focus', () =>
            setTimeout(
              () =>
                le.scrollIntoView({
                  block: 'center',
                }),
              300,
            ),
          );
        }
      });
      fe('#pn').setAttribute('autocapitalize', 'words');
      if (!ES_TACTIL) {
        fe('#pn').focus({
          preventScroll: true,
        });
      }
      fe('#pok').onclick = () => {
        let le = {
          nombre: fe('#pn').value.trim(),
          puesto: fe('#pp').value.trim(),
          sitio: fe('#ps').value.trim(),
          division: fe('#pd').value.trim(),
        };
        if (!le.nombre) {
          let me = fe('#pn-err');
          if (!me) {
            me = crearElemento('small', 'err-campo', 'Escribe tu nombre completo para continuar.');
            me.id = 'pn-err';
            fe('#pn').parentElement.appendChild(me);
          }
          fe('#pn').focus();
          fe('#pn').classList.add('falta');
          fe('#pn').setAttribute('aria-invalid', 'true');
          fe('#pn').setAttribute('aria-describedby', 'pn-err');
          k('Escribe tu nombre completo', 'mal');
          return;
        }
        guardarParticipante(le);
        sonidos.clic();
        cerrar();
        Y(le);
      };
      fe('#pc')?.addEventListener('click', () => {
        cerrar();
        Y(null);
      });
      if (t.auto) {
        setTimeout(() => {
          fe('#pn').value ||= 'Participante de prueba';
          fe('#pok').click();
        }, n(0.8));
      }
    });
  }
  async function Ve(b) {
    if (t.sala) {
      k('Pidiendo el certificado al servidor…', 'info');
    }
    let { cert, motivo } = await emitirCertificado(t.sala);
    if (cert) {
      b = nE(b, cert);
    } else if (b._aprobado) {
      if (motivo) {
        k(`Certificado sin c\xF3digo verificable: ${motivo}`, 'info');
      }
    } else {
      k(motivo ?? 'El certificado se emite con 2 estrellas o más en cada jornada.', 'mal');
      return;
    }
    let K = await dibujarCertificado(b);
    let ae = !!navigator.canShare && ES_TACTIL;
    let { m: fe, cerrar } = J(
      `<div class="kicker">Certificado \xB7 ${escaparHtml(b.nombre)}</div><h2>\xA1Felicidades!</h2>
      <img class="cert-vista" alt="Certificado de participaci\xF3n" src="${K.toDataURL('image/png')}">
      <div class="botones-envio">
        <button class="btn amarillo" id="cd">\u2B07\uFE0F Descargar imagen</button>
        <button class="btn claro" id="ci">\u{1F5A8}\uFE0F Imprimir / Guardar PDF</button>
        ${ae ? '<button class="btn claro" id="cs">📲 Compartir</button>' : ''}
        <span style="flex:1"></span><button class="btn" id="cx">Cerrar</button>
      </div>`,
      {
        ancho: 860,
      },
    );
    let le = me => fe.querySelector(me);
    le('#cd').onclick = () => {
      descargarCertificado(b, K);
      k('Certificado descargado: búscalo en tus Descargas', 'bien');
    };
    le('#ci').onclick = () => mostrarCertificado(b, K);
    le('#cs')?.addEventListener('click', async () => {
      if (!(await compartirCertificado(b, K))) {
        k('Este navegador no permite compartir: usa «Descargar imagen»', 'info');
      }
    });
    le('#cx').onclick = () => {
      sonidos.clic();
      cerrar();
    };
  }
  async function _e(b, { automatico = false } = {}) {
    let j = leerParticipante() ?? (await Te());
    if (!j) {
      return;
    }
    let K = resumenResultados(j, b, {
      modo: `${t.capacitacion ? 'Capacitación' : 'Libre'} \xB7 ${t.dificultad === 'tecnico' ? 'Técnico' : 'Aprendiz'}${t.plantel ? ' · plantel' : ''}`,
    });
    let ae = enlaceFormulario(K);
    let { m: fe, cerrar } = J(
      `<div class="kicker">Resultados \xB7 ${escaparHtml(K.nombre)}</div><h2>Env\xEDa tus resultados</h2>
      <div class="stats"><div class="stat"><label>Puntaje</label><div>${K.puntaje}</div></div><div class="stat"><label>Estrellas</label><div>${K.estrellas.split(' (')[0]}</div></div><div class="stat"><label>Tiempo</label><div>${K.tiempo}</div></div></div>
      <p>${ae ? 'Se abrirá el formulario del instructor con todo ya escrito: <b>solo pulsa «Enviar»</b>.' : `Tus resultados van por correo a quien imparte la charla: <b>${escaparHtml(correoInstructorDeUrl())}</b>. Se abre tu app de correo con todo escrito: <b>solo pulsa \xABEnviar\xBB</b>. Si no tienes correo en el tel\xE9fono, usa \xABCompartir\xBB o \xABCopiar\xBB.`}</p>
      <div class="botones-envio">
        ${ae ? '<button class="btn amarillo" id="ef">📝 Abrir formulario y enviar</button>' : ''}
        <button class="btn ${ae ? 'claro' : 'amarillo'}" id="em">\u{1F4E7} Enviar por correo</button>
        ${navigator.share ? '<button class="btn claro" id="es">📤 Compartir (WhatsApp, Outlook…)</button>' : ''}
        <button class="btn claro" id="ec">\u{1F4CB} Copiar resultados</button>
        ${K._aprobado || t.sala ? '<button class="btn claro" id="ed">🏅 Ver certificado</button>' : '<span class="nota-cert">El certificado se emite con 2 estrellas o más en cada jornada.</span>'}
        <button class="btn claro" id="eo">Editar mis datos</button>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" id="ex">Cerrar</button></div>`,
      {
        ancho: 700,
      },
    );
    let le = me => fe.querySelector(me);
    le('#ef')?.addEventListener('click', () => {
      window.open(ae, '_blank', 'noopener');
      k('Formulario abierto: pulsa «Enviar» allí', 'bien');
    });
    le('#ec').onclick = async () => {
      try {
        await navigator.clipboard.writeText(textoResultados(K));
        k('Resultados copiados: pégalos en el mensaje al instructor', 'bien');
      } catch {
        k('No se pudo copiar automáticamente', 'mal');
      }
    };
    le('#em').onclick = () => {
      location.href = enlaceCorreoResultados(K);
    };
    le('#es')?.addEventListener('click', () =>
      navigator
        .share({
          title: `Resultados Cuadrilla Segura \xB7 ${K.nombre}`,
          text: `Para: ${correoInstructorDeUrl()}
${textoResultados(K)}`,
        })
        .catch(() => {}),
    );
    le('#ed')?.addEventListener('click', async me => {
      let we = me.currentTarget;
      we.disabled = true;
      try {
        await Ve(K);
      } finally {
        we.disabled = false;
      }
    });
    le('#eo').onclick = async () => {
      cerrar();
      await Te();
      _e(b);
    };
    le('#ex').onclick = () => {
      sonidos.clic();
      cerrar();
    };
    if (t.auto && automatico) {
      setTimeout(() => le('#ex').click(), n(1.5));
    }
  }
  let Ne = b =>
    Object.keys(b).length
      ? `<div class="temas-barras">${Object.entries(b)
          .map(
            ([Y, j]) =>
              `<div class="tema-barra"><span>${TEMAS[Y]?.corto ?? Y}</span><div class="barra"><i style="width:${Math.round(j)}%" class="${j >= 90 ? 'ok' : j >= 60 ? 'medio' : 'bajo'}"></i></div><b>${Math.round(j)}</b></div>`,
          )
          .join('')}</div>`
      : '';
  function De({
    nivel,
    estrellas,
    seguridad,
    metros,
    tiempo,
    aciertos,
    faltas,
    insignias = [],
    porTema = {},
    ultimo,
    sesion,
  }) {
    return new Promise(Se => {
      let { m: Oe, cerrar } = J(
        `<div class="kicker">${nivel.nombre} \xB7 ${nivel.lugar}</div>${nivel.fuente === 'demo' ? '<div class="insignia-demo">DEMO · contenido supuesto, no normativo: no cuenta para el certificado ni el ranking</div>' : ''}
        <h2>${estrellas >= 2 ? '¡Jornada segura completada!' : estrellas === 1 ? 'Jornada completada, con mejoras pendientes' : 'Jornada no aprobada'}</h2>
        <div class="estrellas">${[0, 1, 2].map(ke => (ke < estrellas ? '<b>★</b>' : '★')).join('')}</div>
        <div class="stats"><div class="stat"><label>Seguridad</label><div>${Math.round(seguridad)}/100</div></div>
          <div class="stat"><label>Fibra tendida</label><div>${metros} m</div></div>
          <div class="stat"><label>Tiempo</label><div>${Math.floor(tiempo / 60)}:${String(Math.floor(tiempo % 60)).padStart(2, '0')}</div></div></div>
        ${Ne(porTema)}
        ${insignias.length ? `<div class="insignias">${insignias.map(ke => `<span class="insignia-ch" title="${ke.d}"><b>${ke.i}</b>${ke.t}</span>`).join('')}</div>` : ''}
        ${
          faltas.length
            ? `<div class="costo"><b>\u{1F3AF} Lo que m\xE1s te cost\xF3</b>${[...faltas]
                .sort((ke, ce) => ce.puntos - ke.puntos)
                .slice(0, 2)
                .map(
                  ke =>
                    `<div>\u2212${ke.puntos} \xB7 ${ke.texto.split(':')[0]}${ke.ref ? ` <small>${ke.ref}</small>` : ''}</div>`,
                )
                .join('')}</div>`
            : ''
        }
        ${aciertos.length ? `<div class="kicker">Lo que hiciste bien</div><ul class="lista bien">${aciertos.map(ke => `<li>${ke}</li>`).join('')}</ul>` : ''}
        ${faltas.length ? `<div class="kicker" style="margin-top:14px">Para mejorar</div><ul class="lista mal">${faltas.map(ke => `<li>${ke.texto}${ke.ref ? `<br><small>${ke.ref}</small>` : ''}</li>`).join('')}</ul>` : ''}
        ${ultimo ? '' : `<label class="opcion-plantel rep-plantel"><input type="checkbox" id="rep-plantel" ${t.plantel ? 'checked' : ''}><span><b>\u{1F3ED} La siguiente jornada sale desde el plantel</b><small>Charla, EPP, carga del cami\xF3n y manejo antes de llegar al sitio. Qu\xEDtalo para empezar directo en el sitio.</small></span></label>`}
        <div class="fila-reporte"><button class="btn claro" id="enviar">\u{1F4E4} Enviar resultados</button><span style="flex:1"></span><button class="btn claro" id="rep">Repetir jornada</button><button class="btn amarillo" id="sig">${ultimo ? 'Ver resultado final' : 'Siguiente jornada'}</button></div>`,
        {
          ancho: 760,
        },
      );
      Oe.querySelector('#enviar').onclick = () =>
        _e(
          sesion ?? [
            {
              nivel,
              estrellas,
              seguridad,
              metros,
              tiempo,
              aciertos,
              faltas,
            },
          ],
        );
      Oe.querySelector('#rep-plantel')?.addEventListener('change', ke => {
        t.plantel = ke.target.checked;
        sonidos.clic();
      });
      Oe.querySelector('#rep').onclick = () => {
        cerrar();
        Se('repetir');
      };
      Oe.querySelector('#sig').onclick = () => {
        cerrar();
        Se('siguiente');
      };
      if (estrellas >= 2) {
        sonidos.logro();
      }
      insignias.forEach((ke, ce) => setTimeout(() => sonidos.insignia(), 400 + ce * 220));
      i(() => Oe.querySelector('#sig').click(), 3);
    });
  }
  function Q({ resultados }) {
    let Y = resultados.filter(me => me.nivel.certificacion);
    let j = Y.length ? Y : resultados;
    let K = j.reduce((me, we) => me + we.estrellas, 0);
    let ae = resultados.reduce((me, we) => me + we.metros, 0);
    let fe = resultados.reduce((me, we) => me + we.seguridad, 0) / resultados.length;
    let he = j.length * 3;
    if (t.capacitacion) {
      setTimeout(
        () =>
          _e(resultados, {
            automatico: true,
          }),
        600,
      );
    }
    let le =
      K >= he * 0.88
        ? 'Cuadrilla Segura · Nivel Experto'
        : K >= he * 0.66
          ? 'Cuadrilla Segura'
          : 'Cuadrilla en formación';
    return new Promise(me => {
      let { m: we } = J(
        `<div style="text-align:center"><div class="kicker" style="justify-content:center">Resultado final</div>
        <h2 style="font-size:36px">${le}</h2><div class="estrellas">${K} <b>\u2605</b> de ${he}</div>
        <div class="stats"><div class="stat"><label>Seguridad promedio</label><div>${Math.round(fe)}</div></div><div class="stat"><label>Fibra tendida</label><div>${ae} m</div></div><div class="stat"><label>Jornadas</label><div>${resultados.length}/${JORNADAS.length}</div></div></div>
        <p style="font-size:20px;font-weight:800;color:var(--tinta);border-left:6px solid var(--amarillo);padding-left:16px;text-align:left;margin:18px auto;max-width:560px">En altura, el anclaje correcto no es opcional.</p>
        <p>Cada decisi\xF3n del juego cita su fuente (${[
          ...new Set(
            Object.values(TEMAS)
              .filter(Ce => !Ce.proximamente)
              .map(Ce => Ce.fuentes),
          ),
        ].join(' · ')}). Lo que aqu\xED cuesta puntos, en campo puede costar una vida.</p>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:18px"><button class="btn amarillo" id="otra">Jugar de nuevo</button></div>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:12px;flex-wrap:wrap"><button class="btn" id="enviarF">\u{1F4E4} Enviar resultados al instructor</button></div>
        ${ES_TACTIL ? '' : `<div class="qr-final">${svgQr(URL_PUBLICA)}<span><b>Comp\xE1rtelo:</b> escanea para jugar en el m\xF3vil</span></div>`}
        <img src="${logo}" style="height:42px;margin-top:20px;background:var(--azul);padding:7px 14px;border-radius:12px"></div>`,
        {
          ancho: 720,
        },
      );
      we.querySelector('#otra').onclick = () => location.reload();
      we.querySelector('#enviarF').onclick = () => _e(resultados);
      sonidos.logro();
      me();
    });
  }
  function He({ sonido, calidad = 'auto', volumen = 1, musica = true }) {
    pausarPor('menu');
    return new Promise(ae => {
      let { m: fe, cerrar } = J(
        `<div class="kicker">Juego en pausa</div><h2>Cuadrilla Segura</h2>
        <div class="opciones">
          <button class="opcion" data-a="seguir"><span class="letra">\u25B6</span><span>Seguir jugando</span></button>
          <button class="opcion" data-a="pista"><span class="letra">\u{1F4A1}</span><span>Ver la pista de esta tarea</span></button>
          <button class="opcion" data-a="sonido"><span class="letra">${sonido ? '🔇' : '🔊'}</span><span>${sonido ? 'Activar' : 'Silenciar'} el sonido</span></button>
          <div class="ajuste"><span>\u{1F3A8} Calidad gr\xE1fica</span><div class="seg">${['auto', 'alta', 'media', 'baja'].map(we => `<button data-c="${we}" class="${we === calidad ? 'sel' : ''}">${we[0].toUpperCase() + we.slice(1)}</button>`).join('')}</div></div>
          <button class="opcion" data-a="musica"><span class="letra">\u{1F3B5}</span><span>${musica ? 'Quitar la música de fondo' : 'Poner la música de fondo'}</span></button>
          <div class="ajuste"><span>\u{1F508} Volumen</span><input type="range" id="vol" min="0" max="1" step=".05" value="${volumen}"></div>
          <button class="opcion" data-a="reiniciar"><span class="letra">\u21BA</span><span>Reiniciar esta jornada</span></button>
          <button class="opcion" data-a="inicio"><span class="letra">\u2302</span><span>Volver al inicio</span></button>
        </div><p style="font-size:13px;color:var(--gris)">Controles: \u25B2\u25BC escalar \xB7 <b>X</b> STOP \xB7 <b>R</b> radar \xB7 <b>H</b> pista \xB7 <b>Esc</b> pausa \xB7 arrastra para girar la c\xE1mara.</p>`,
        {
          ancho: 560,
        },
      );
      let le = we => {
        removeEventListener('keydown', me, true);
        pausarPor('menu', false);
        cerrar();
        ae(we);
      };
      let me = we => {
        we.stopImmediatePropagation();
        if (we.key === 'Tab') {
          atraparFoco(fe, we);
          return;
        }
        if (we.key === 'Escape' && !we.repeat) {
          we.preventDefault();
          le('seguir');
        }
      };
      addEventListener('keydown', me, true);
      fe.querySelectorAll('.opcion').forEach(we => (we.onclick = () => le(we.dataset.a)));
      fe.querySelectorAll('.seg button').forEach(we => {
        we.setAttribute('aria-pressed', we.classList.contains('sel'));
        we.onclick = () => {
          fe.querySelectorAll('.seg button').forEach(Ce => {
            Ce.classList.toggle('sel', Ce === we);
            Ce.setAttribute('aria-pressed', Ce === we);
          });
          sonidos.clic();
          e.alCalidad?.(we.dataset.c);
        };
      });
      fe.querySelector('#vol').oninput = we => e.alVolumen?.(+we.target.value);
    });
  }
  function Ze(b) {
    let Y = TIPOS[b.tipo].tareas;
    let { m: j, cerrar } = J(
      `<div class="kicker">Ficha t\xE9cnica \xB7 Jornada ${b.id} \xB7 ${b.lugar}</div>
      <h2>${b.especialidad ?? NOMBRES_TIPO[b.tipo] ?? (b.labores.includes('cruce') ? 'Cruce de avenida' : 'Tendido aéreo')}</h2>
      ${b.fuente === 'demo' ? '<div class="insignia-demo">DEMO · contenido supuesto, no normativo: sin certificado ni ranking oficial</div>' : ''}
      <div class="ficha-temas">${b.temas.map(ae => `<span class="chip-tema sel">${TEMAS[ae].corto} <small>${TEMAS[ae].fuentes ?? 'contenido supuesto'}</small></span>`).join('')}${b.certificacion ? '<span class="chip-tema">Cuenta para el certificado</span>' : ''}</div>
      ${b.intro ? `<p>${b.intro}</p>` : ''}
      <ol class="ficha-pasos">${b.pasos
        .map(ae => Y[ae])
        .filter(Boolean)
        .map(
          ae =>
            `<li><b>${ae.nombre}</b><span>${ae.objetivo}</span>${ae.dato ? `<small>\u{1F4D8} ${ae.dato}</small>` : ''}</li>`,
        )
        .join('')}</ol>
      <p class="ficha-nota">Las reglas siguen la lectura m\xE1s conservadora de la fuente y est\xE1n en revisi\xF3n por Salud Ocupacional.${b.inicioPropio ? '' : ' Con «Salir desde el plantel», la charla y el EPP se hacen en el plantel.'}</p>
      <div class="fila-reporte"><span style="flex:1"></span><button class="btn amarillo" id="cerrarFicha">Cerrar</button></div>`,
      {
        ancho: 760,
      },
    );
    j.querySelector('#cerrarFicha').onclick = cerrar;
  }
  function U() {
    let b = leerProgreso();
    return new Promise(Y => {
      let j = crearElemento(
        'div',
        'inicio',
        `<div class="arco"></div><div class="contenido">
        <div class="kicker">Simulador de seguridad laboral \xB7 ICE</div>
        <h1>Cuadrilla <span>Segura</span></h1>
        <p>Lidera una cuadrilla en ${JORNADAS.length} jornadas de tendido de fibra \xF3ptica: tendido a\xE9reo, cruce de avenida, ducto subterr\xE1neo, ATS del d\xEDa, escalera a medio vano, inspecci\xF3n de poster\xEDa, cala y reparaci\xF3n de ducto, y emergencia en altura. Cada paso sigue el <b>GS-101</b>, el <b>GS-98 de trabajos en altura</b> y el <b>Manual de instalaci\xF3n de cables de fibra \xF3ptica</b>: EPP, cami\xF3n, escalera, anclaje, distancias el\xE9ctricas, tensi\xF3n del cable y la valent\xEDa de decir <b>STOP</b> a tiempo.</p>
        <div class="dif"><span>Dificultad</span><button class="chip-dif sel" data-d="aprendiz">\u{1F393} Aprendiz <small>con ayudas y m\xE1s margen</small></button><button class="chip-dif" data-d="tecnico">\u{1F9BA} T\xE9cnico <small>sin ayudas, penalizaciones completas</small></button></div>
        <div class="dif temas-filtro"><span>Tema</span><button class="chip-dif chip-tema sel" data-t="">Todos</button>${Object.entries(
          TEMAS,
        )
          .filter(([ae]) => JORNADAS.some(fe => fe.temas.includes(ae)))
          .map(([ae, fe]) => `<button class="chip-dif chip-tema" data-t="${ae}">${fe.corto}</button>`)
          .join('')}</div>
        <div class="dif jornadas"><span>Jornada</span>${JORNADAS.map((ae, fe) => `<button class="chip-dif chip-jor${fe === 0 ? ' sel' : ''}" data-j="${fe}" data-temas="${ae.temas.join(' ')}"><b>${ae.id}</b> ${ae.lugar.split(',')[0]}${b[ae.id] ? ` <i class="hecho">${'★'.repeat(b[ae.id])}</i>` : ''}<small>${ae.fuente === 'demo' ? 'DEMO · ' : ''}${NOMBRES_TIPO[ae.tipo] ?? (ae.labores.includes('cruce') ? 'Cruce de avenida' : `Tendido a\xE9reo \xB7 ${ae.clima.toLowerCase()}`)}</small></button>`).join('')}</div>
        <div class="plantel-fila">
        <label class="opcion-plantel cap"><input type="checkbox" id="capac"${t.capacitacion ? ' checked' : ''}><span><b>\u{1F393} Modo capacitaci\xF3n SST</b><small>Dificultad T\xE9cnico, sin demostraci\xF3n, y al final env\xEDas tus resultados al instructor</small></span></label>
        <label class="opcion-plantel"><input type="checkbox" id="plantel"><span><b>\u{1F69A} Salir desde el plantel</b><small>EPP en el casillero, prueba de guantes, carga del cami\xF3n, manejo hasta el sitio y conos</small></span></label>
        </div>
        <div class="botones"><button class="btn amarillo" id="jugar">Comenzar jornada</button><button class="btn claro" id="demo">Ver demostraci\xF3n</button><button class="btn claro" id="ficha">\u{1F4CB} Ficha t\xE9cnica</button><button class="btn claro" id="marcador">\u{1F3C6} Marcador</button></div>
        ${
          ES_TACTIL
            ? `<div class="controles"><span>\u{1F446} Toca para interactuar \xB7 desliza para girar la c\xE1mara</span><span>\u{1F90F} Pellizca para acercar</span><span>\u{1F6D1} STOP siempre a mano</span></div>
             ${ES_IOS && !ES_INSTALADA ? '<div class="consejo-ios">Para pantalla completa en iPhone: toca <b>Compartir → Agregar a inicio</b></div>' : ''}`
            : '<div class="controles"><span>🖱️ Clic: interactuar · arrastrar: girar cámara</span><span><span class="tecla">▲</span><span class="tecla">▼</span> Escalar</span><span><span class="tecla">X</span> STOP</span><span><span class="tecla">R</span> Radar</span><span><span class="tecla">H</span> Pista</span><span><span class="tecla">Esc</span> Pausa</span></div>'
        }
        </div>
        ${ES_TACTIL ? '' : `<div class="qr-movil">${svgQr(URL_PUBLICA)}<div><b>\u{1F4F1} Escan\xE9alo para jugar en tu m\xF3vil</b><span>\xC1brelo en el navegador y gira el tel\xE9fono a horizontal</span><small>${URL_PUBLICA.replace('https://', '')}</small></div></div>`}
        <img class="logo" src="${logo}" alt="Grupo ICE">`,
      );
      a.appendChild(j);
      j.querySelectorAll('.chip-dif[data-d]').forEach(
        ae =>
          (ae.onclick = () => {
            if (!t.capacitacion) {
              t.dificultad = ae.dataset.d;
              j.querySelectorAll('.chip-dif[data-d]').forEach(fe => {
                fe.classList.toggle('sel', fe === ae);
                fe.setAttribute('aria-pressed', fe === ae);
              });
              sonidos.clic();
            }
          }),
      );
      j.querySelector('#plantel').onchange = ae => {
        t.plantel = ae.target.checked;
        sonidos.clic();
      };
      let K = () => {
        j.classList.toggle('modo-cap', !!t.capacitacion);
        if (t.capacitacion) {
          t.dificultad = 'tecnico';
          j.querySelectorAll('.chip-dif[data-d]').forEach(ae => ae.classList.toggle('sel', ae.dataset.d === 'tecnico'));
        }
      };
      j.querySelector('#capac').onchange = ae => {
        t.capacitacion = ae.target.checked;
        K();
        sonidos.clic();
      };
      K();
      j.querySelectorAll('.chip-dif, .chip-jor').forEach(ae =>
        ae.setAttribute('aria-pressed', ae.classList.contains('sel')),
      );
      t.jornada = 0;
      j.querySelectorAll('.chip-jor').forEach(
        ae =>
          (ae.onclick = () => {
            t.jornada = +ae.dataset.j;
            j.querySelectorAll('.chip-jor').forEach(fe => {
              fe.classList.toggle('sel', fe === ae);
              fe.setAttribute('aria-pressed', fe === ae);
            });
            j.querySelector('#jugar').textContent = t.jornada
              ? `Comenzar en la jornada ${t.jornada + 1}`
              : 'Comenzar jornada';
            sonidos.clic();
          }),
      );
      j.querySelectorAll('.chip-tema').forEach(
        ae =>
          (ae.onclick = () => {
            j.querySelectorAll('.chip-tema').forEach(fe => {
              fe.classList.toggle('sel', fe === ae);
              fe.setAttribute('aria-pressed', fe === ae);
            });
            j.querySelectorAll('.chip-jor').forEach(fe => {
              fe.hidden = !!ae.dataset.t && !fe.dataset.temas.split(' ').includes(ae.dataset.t);
            });
            sonidos.clic();
          }),
      );
      j.querySelector('#ficha').onclick = () => {
        sonidos.clic();
        Ze(JORNADAS[t.jornada]);
      };
      j.querySelector('#marcador').onclick = () => {
        sonidos.clic();
        e.alMarcador?.();
      };
      j.querySelector('#jugar').onclick = () => {
        pantallaCompleta();
        j.remove();
        Y('jugar');
      };
      j.querySelector('#demo').onclick = () => {
        pantallaCompleta();
        j.remove();
        Y('demo');
      };
      if (e.autoInicio) {
        setTimeout(() => {
          j.remove();
          Y('demo');
        }, 300);
      }
    });
  }
  return {
    estado: t,
    layout: h,
    dock: f,
    datosParticipante: Te,
    enviarResultados: _e,
    mostrarHUD: _,
    hud: M,
    checklist: T,
    marcarTarea: E,
    objetivo: z,
    fijarPista: x,
    pedirPista: S,
    toast: k,
    decir: B,
    instruccion: F,
    callarDialogo: Z,
    preguntar: W,
    modal: J,
    panelEPP: ue,
    elegirEscalera: D,
    deslizador: re,
    deslizadores: V,
    barraPrecision: $,
    escalada: be,
    elegirPuntosArnes: I,
    ordenFibras: H,
    seleccionMultiple: w,
    medidorPresion: C,
    reporte: De,
    final: Q,
    inicio: U,
    menuPausa: He,
    casillero: q,
    inflarGuante: oe,
    cargaMateriales: ge,
    cooperativo: pe,
    hudManejo: Me,
    llamada: L,
    mirarTransito: N,
    revisionVehiculo: ve,
    decisionRapida: Re,
    botones: {
      stop: g('#b-stop'),
      radar: g('#b-radar'),
      sonido: g('#b-sonido'),
      pista: g('#b-pista'),
      pausa: g('#b-pausa'),
    },
  };
}
export { crearInterfaz };
