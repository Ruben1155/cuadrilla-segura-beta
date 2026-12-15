import { ES_TACTIL } from '../../dispositivo.js';
import { escaparHtml } from '../../util/html.js';
import { sonidos } from '../../audio/sonido.js';
import { ROLES, TRABAJOS, pasosActuales, trabajoActual } from '../sesion/trabajos.js';
import { estrellasSesion, jugadorConRol, ordenOpciones, puntajePorRol, puntajeSeguridad } from '../sesion/sesion.js';
const CONTROLES = {
  'teclado y ratón': {
    accion: 'E',
    mundo: 'WASD moverse · ratón mirar · E acción · V vista · R radio · M mapa · P pausa · Mayús correr',
    panel: 'Clic o 1–3 para elegir · ↑ ↓ mover · Enter aceptar · Esc volver',
    todo: 'Teclado y ratón: WASD moverse, ratón mirar (clic en el juego para capturarlo), E acción, V cambiar vista, R radio, M mapa, P o Esc pausa, Mayús correr, H bocina al volante.',
  },
  táctil: {
    accion: 'Toca',
    mundo: 'Izquierda: caminar · derecha: mirar · toca para la acción · toca el minimapa para el mapa',
    panel: 'Toca una opción para elegirla',
    todo: 'Pantalla táctil: arrastra a la izquierda para caminar (al fondo, corres) y a la derecha para mirar. Para la acción, toca la pantalla o el aviso de abajo. Toca el minimapa para abrir el mapa. Botones: 👁 vista, 📻 radio, ⏸ pausa.',
  },
  control: {
    accion: 'Ⓐ',
    mundo: 'Ⓛ moverse · Ⓡ mirar · Ⓐ acción · Ⓨ vista · Ⓧ radio · ⧉ mapa · ☰ pausa · LT correr',
    panel: 'Ⓐ elegir · ✚ o Ⓛ mover · Ⓑ volver',
    todo: 'Control: palanca izquierda moverse, derecha mirar, Ⓐ acción, Ⓨ vista, Ⓧ radio, ⧉ (Vista) mapa, ☰ (Menú) pausa, LT correr, LB bocina al volante. En los menús: cruceta o palanca para mover, Ⓐ elegir, Ⓑ volver.',
  },
};
const mT = `
.mu-capa{--azul:#004E96;--marino:#00305A;--tinta:#0A2342;--amarillo:#FFD627;--verde:#2BB673;--verde-txt:#17844f;--rojo:#E5484D;--rojo-txt:#C62F34;--panel:#F1F4F9;--gris:#5B6B7F;--chip:rgba(0,38,74,.88);font-family:'Montserrat','Segoe UI',system-ui,sans-serif}
.mu-capa button{font:inherit;color:inherit;cursor:pointer}
.mu-hud{position:absolute;left:max(12px,env(safe-area-inset-left));top:max(12px,env(safe-area-inset-top));max-width:min(56vw,400px);background:var(--chip);color:#fff;border-radius:16px;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.2);backdrop-filter:blur(6px);pointer-events:none}
.mu-hud b{display:block;color:var(--amarillo);font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.mu-tarea{margin-top:2px;font-weight:800;font-size:16px;line-height:1.25}
.mu-lugar{margin-top:3px;opacity:.85;font-size:12px;font-weight:500}
.mu-ind{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));min-width:118px;background:var(--chip);color:#fff;border-radius:16px;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.2);backdrop-filter:blur(6px);pointer-events:none}
.mu-ind label{display:block;font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--amarillo);text-transform:uppercase}
.mu-ind .v{font-weight:900;font-size:22px;font-variant-numeric:tabular-nums}
.mu-gas{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:14px}.mu-gas .mu-barra{width:110px;margin:0}.mu-gas .mu-barra i{transition:none}
.mu-barra{height:8px;border-radius:4px;background:rgba(255,255,255,.18);margin-top:6px;overflow:hidden}.mu-barra i{display:block;height:100%;background:var(--verde);transition:width .5s,background .5s}
.mu-lista{position:absolute;right:max(12px,env(safe-area-inset-right));top:calc(max(12px,env(safe-area-inset-top)) + 92px);width:250px;margin:0;padding:12px 12px 8px;list-style:none;background:rgba(255,255,255,.93);color:var(--tinta);border-radius:18px;box-shadow:0 10px 30px rgba(0,30,70,.2);pointer-events:none;max-height:calc(100vh - 200px);overflow:hidden}
.mu-lista h4{margin:0 0 6px;font-size:11px;letter-spacing:.14em;color:var(--azul);text-transform:uppercase}
.mu-lista li{display:flex;gap:8px;align-items:center;padding:3px 0;font-size:12px;font-weight:600;color:var(--gris);line-height:1.2}
.mu-lista li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #c7d0dc;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;box-sizing:border-box}
.mu-lista li small{color:var(--gris);font-weight:500;opacity:.8}
.mu-lista li.mio{color:var(--tinta)}.mu-lista li.mio small{color:var(--azul);font-weight:700;opacity:1}
.mu-lista li.ahora{color:var(--tinta)}.mu-lista li.ahora i{border-color:var(--amarillo);background:var(--amarillo);color:var(--tinta);animation:mu-latido 1.2s infinite}
.mu-lista li.hecho{color:var(--tinta)}.mu-lista li.hecho i{border-color:var(--verde);background:var(--verde);color:#fff}
@keyframes mu-latido{50%{transform:scale(1.18)}}
.mu-aviso{position:absolute;left:50%;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 34px);transform:translateX(-50%);display:flex;align-items:center;gap:10px;background:#fff;color:var(--tinta);border:3px solid var(--amarillo);border-radius:999px;padding:8px 20px 8px 10px;font-weight:800;font-size:15px;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis;box-shadow:0 10px 30px rgba(0,0,0,.25);pointer-events:none}
.mu-aviso[hidden]{display:none}.mu-aviso.tac{pointer-events:auto}
.mu-aviso.gris{border-color:#c7d0dc;color:var(--gris);font-weight:600;padding-left:20px}
.mu-tecla{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 7px;border-radius:8px;background:var(--amarillo);color:var(--tinta);font-weight:900;font-size:14px;box-sizing:border-box}
.mu-avisos{position:absolute;left:50%;top:calc(max(12px,env(safe-area-inset-top)) + 84px);transform:translateX(-50%);display:flex;flex-direction:column;gap:8px;align-items:center;width:min(70vw,560px);pointer-events:none}
.mu-avisos div{background:var(--verde-txt);color:#fff;border-radius:18px;padding:8px 18px;font-weight:700;font-size:14px;line-height:1.3;box-shadow:0 10px 30px rgba(0,0,0,.25);text-align:center;animation:mu-entra .3s ease-out}
.mu-avisos div.falta{background:var(--rojo-txt)}.mu-avisos div.radio{background:var(--marino);border:2px solid var(--amarillo)}
.mu-avisos small{display:block;font-weight:500;font-size:12px;opacity:.88;margin-top:2px}
@keyframes mu-entra{from{transform:translateY(-10px);opacity:0}}
.mu-fondo{position:absolute;inset:0;background:rgba(0,30,60,.42);display:flex;align-items:center;justify-content:center;padding:12px}
.mu-fondo[hidden]{display:none}
.mu-panel{background:#fff;color:var(--tinta);border-radius:24px;padding:22px 26px;width:min(640px,100%);max-height:calc(100dvh - 24px);overflow:auto;font-size:15px;line-height:1.4;box-shadow:0 30px 80px rgba(0,0,0,.35);animation:mu-aparece .35s cubic-bezier(.2,1.3,.4,1);box-sizing:border-box}
@keyframes mu-aparece{from{transform:scale(.92);opacity:0}}
.mu-panel h1{margin:6px 0 4px;font-size:22px;font-weight:900;line-height:1.15}
.mu-panel h2{display:flex;align-items:center;gap:12px;margin:14px 0 6px;font-size:12px;font-weight:800;letter-spacing:.14em;color:var(--azul);text-transform:uppercase}
.mu-panel h2::before{content:'';flex:none;width:30px;height:6px;border-radius:3px;background:var(--amarillo)}
.mu-panel>h2:first-child{margin-top:0}
.mu-panel p{margin:4px 0 10px;color:#3d4b5c}.mu-panel small{color:var(--gris)}
.mu-panel input{font:inherit;color:var(--tinta);background:var(--panel);border:2px solid #dfe5ee;border-radius:12px;padding:8px 12px;min-height:42px;box-sizing:border-box;width:100%}
.mu-fila{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.mu-fila>*{flex:1 1 140px}
.mu-op{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;color:var(--tinta);border:2px solid #dfe5ee;border-radius:16px;padding:10px 14px;margin:8px 0;min-height:48px;font-weight:700;box-sizing:border-box;transition:border-color .15s,background .15s,transform .1s}
.mu-op>span:last-child{flex:1}
.mu-op:hover:not([disabled]){border-color:var(--azul);background:#f5f9ff}
.mu-op:focus-visible,.mu-op.foco,.mu-panel input:focus-visible,.mu-panel input.foco{outline:3px solid var(--amarillo);outline-offset:2px;border-color:var(--azul)}
.mu-op small{display:block;font-weight:500;color:var(--gris);margin-top:2px}
.mu-op b{font-weight:800}
.mu-letra{flex:none;width:30px;height:30px;border-radius:50%;background:var(--panel);display:flex;align-items:center;justify-content:center;font-weight:900;color:var(--azul)}
.mu-op[disabled]{opacity:.5;cursor:default}
.mu-ots{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px}.mu-ots .mu-op{margin:0;padding:6px 10px}
.mu-op.elegido{border-color:var(--azul);background:#eef4fb}
.mu-op.mal{border-color:var(--rojo);background:#fdecec;opacity:.85}.mu-op.mal .mu-letra{background:var(--rojo);color:#fff}.mu-op.mal>span:last-child{text-decoration:line-through}
.mu-pri{justify-content:center;background:var(--amarillo);border-color:var(--amarillo);color:var(--tinta);font-weight:800;border-radius:999px}
.mu-pri:hover:not([disabled]){background:#ffe066;border-color:#ffe066}
.mu-pie{margin-top:12px;padding-top:10px;border-top:1px solid #eef1f5;font-size:12px;color:var(--gris);text-align:center}
.mu-nota{background:#fdecec;border-left:5px solid var(--rojo);border-radius:14px;padding:10px 14px;margin:10px 0;line-height:1.45}
.mu-nota small{display:block;color:var(--azul);font-weight:700;margin-top:4px}
.mu-pista{background:var(--panel);border-left:5px solid var(--amarillo);border-radius:14px;padding:10px 14px;margin:10px 0}
.mu-pista small{color:var(--azul);font-weight:700}
.mu-tabla{width:100%;border-collapse:collapse;font-size:14px}.mu-tabla td{padding:8px 6px;border-top:1px solid #eef1f5;vertical-align:top}.mu-tabla td small{color:var(--azul)}
.mu-fila3{display:grid;grid-template-columns:1fr auto auto auto;gap:6px;align-items:center;margin:4px 0}.mu-fila3 .mu-op{margin:0;min-height:38px;padding:6px 12px;justify-content:center}
.mu-ayudas{position:absolute;left:50%;bottom:max(8px,env(safe-area-inset-bottom));transform:translateX(-50%);background:var(--chip);color:#fff;border-radius:999px;padding:5px 14px;font-size:12px;font-weight:600;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.mu-chip{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));background:var(--chip);color:#fff;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:600;pointer-events:none}
.mu-etq{position:absolute;transform:translate(-50%,-100%);background:var(--chip);color:#fff;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:700;white-space:nowrap;pointer-events:none}
.mu-mini{position:absolute;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));width:170px;height:170px;border-radius:50%;border:3px solid #fff;background:var(--marino);box-shadow:0 6px 20px rgba(0,0,0,.3);pointer-events:none}
.mu-mini[hidden]{display:none}
/* t\xE1ctil: peque\xF1o y semitransparente; tocarlo abre el mapa (no hay bot\xF3n \u{1F5FA}) */
.mu-mini.tac{left:auto;bottom:auto;right:max(12px,env(safe-area-inset-right));top:calc(max(12px,env(safe-area-inset-top)) + 60px);width:96px;height:96px;border-width:2px;opacity:.78;pointer-events:auto}
.mu-capa:has(.mu-diag:not([hidden])) .mu-mini:not(.tac){bottom:calc(max(12px,env(safe-area-inset-bottom)) + 200px)}
.mu-fila{display:flex;gap:8px}.mu-fila .mu-op{flex:1;justify-content:center;text-align:center;margin:6px 0;min-height:44px}.mu-nav{margin:8px 2px 0;font-weight:700;color:var(--tinta);font-size:14px}
.mu-pausa{top:calc(max(12px,env(safe-area-inset-top)) + 168px)}
.mu-radio{top:calc(max(12px,env(safe-area-inset-top)) + 220px)}
.mu-panel canvas{display:block;width:100%;max-height:68dvh;object-fit:contain;border-radius:14px;background:#1F4F6E}
@media (max-width:760px),(max-height:480px){.mu-mini{width:120px;height:120px}.mu-lista{display:none}.mu-hud{padding:8px 12px}.mu-tarea{font-size:14px}.mu-ind{padding:8px 12px;min-width:96px}.mu-ind .v{font-size:18px}.mu-panel{padding:16px 18px;border-radius:20px}.mu-panel h1{font-size:18px}.mu-op{margin:6px 0;min-height:44px}.mu-avisos{top:calc(max(8px,env(safe-area-inset-top)) + 64px)}}
`;
const F1 = ['1', '2', '3', '4', '5', '6'];
function crearInterfazMundo(a, e) {
  let t = document.createElement('style');
  t.textContent = mT;
  document.head.append(t);
  let n = (J, xe = 'div') => {
    let Ce = document.createElement(xe);
    Ce.className = J;
    a.append(Ce);
    return Ce;
  };
  let i = n('mu-hud');
  let o = n('mu-ind');
  let r = n('mu-lista', 'ol');
  let s = n('mu-aviso' + (ES_TACTIL ? ' tac' : ''));
  let l = n('mu-avisos');
  let c = n('mu-fondo');
  let u = document.createElement('div');
  u.className = 'mu-panel';
  u.setAttribute('role', 'dialog');
  u.setAttribute('aria-modal', 'true');
  c.append(u);
  c.hidden = true;
  i.hidden = o.hidden = r.hidden = s.hidden = true;
  let d = n('mu-mini' + (ES_TACTIL ? ' tac' : ''), 'canvas');
  d.width = d.height = 340;
  d.hidden = true;
  let f = null;
  let p = null;
  let x = null;
  let y = null;
  let m = false;
  let h = null;
  let _ = false;
  let b = null;
  let g = null;
  let S = [];
  let A = '';
  let T = 0;
  let v = 'teclado y ratón';
  let E = n('mu-ayudas');
  try {
    A = localStorage['mundo:nombre'] ?? '';
  } catch {}
  let M = () => [...u.querySelectorAll('button:not([disabled]), input')];
  function I(J, xe, { cancela = false } = {}) {
    let ye = h === J ? T : -1;
    let Pe = h !== J;
    if (document.pointerLockElement) {
      y = document.pointerLockElement;
      m = true;
    } else if (J === 'pausa') {
      m = !!y;
    }
    h = J;
    _ = cancela;
    u.innerHTML = xe + '<div class="mu-pie"></div>';
    c.hidden = false;
    document.exitPointerLock?.();
    let He = M();
    let te = He[ye] ? ye : He.findIndex(ge => ge.classList.contains('elegido'));
    G(te >= 0 ? te : He.findIndex(ge => ge.tagName === 'BUTTON'));
    L();
    if (Pe) {
      sonidos.clic();
    }
  }
  function P() {
    h = null;
    b = null;
    c.hidden = true;
    u.innerHTML = '';
    if (m && y && v === 'teclado y ratón' && !document.pointerLockElement) {
      y.requestPointerLock?.()?.catch?.(() => {});
    }
    m = false;
  }
  function G(J) {
    let xe = M();
    if (xe.length) {
      T = (J + xe.length) % xe.length;
      xe.forEach((Ce, ye) => Ce.classList.toggle('foco', ye === T));
      xe[T].focus({
        preventScroll: true,
      });
      xe[T].scrollIntoView?.({
        block: 'nearest',
      });
      if (xe[T].tagName === 'INPUT') {
        xe[T].setSelectionRange(xe[T].value.length, xe[T].value.length);
      }
    }
  }
  function N(J) {
    let xe = M().indexOf(document.activeElement);
    G((xe >= 0 ? xe : T) + J);
    sonidos.hover();
  }
  let L = () => {
    let J = u.querySelector('.mu-pie');
    if (J) {
      J.textContent = CONTROLES[v].panel;
    }
  };
  u.addEventListener('click', J => {
    let xe = J.target.closest('button');
    if (!xe || xe.disabled) {
      return;
    }
    let { a: Ce, v: ye } = xe.dataset;
    if (Ce === 'rol') {
      V();
      e.rol(ye);
    } else if (Ce === 'modo') {
      e.modo(ye);
    } else if (Ce === 'trabajo') {
      e.trabajo(ye);
    } else if (Ce === 'empezar') {
      V();
      e.empezar();
    } else if (Ce === 'unirse') {
      let Pe = u.querySelector('[name=codigo]').value.trim();
      if (Pe) {
        e.unirse(Pe);
      }
    } else if (Ce === 'copiar') {
      navigator.clipboard?.writeText(ye).then(
        () => {
          xe.textContent = 'Enlace copiado ✓';
        },
        () => {
          xe.textContent = ye;
        },
      );
    } else if (Ce === 'opcion') {
      g = Number(ye);
      e.intento(b.id, g);
    } else if (Ce === 'frase') {
      e.radio(Number(ye));
      P();
    } else if (Ce === 'reiniciar') {
      e.reiniciar();
    } else if (Ce === 'cerrar') {
      P();
    } else if (Ce === 'zoom') {
      f.zoom(Number(ye));
      x();
    } else if (Ce === 'quitar') {
      f.quitar();
      x();
    } else if (Ce === 'ajuste') {
      let [Pe, He] = ye.split(':');
      e.ajuste(Pe, Number(He));
    } else if (Ce === 'dev') {
      e.dev(ye, xe);
    } else if (Ce === 'ir') {
      e.ir(ye);
      P();
    } else if (Ce === 'reporte') {
      e.reporte();
    }
  });
  function V() {
    let J = u.querySelector('[name=nombre]');
    if (J) {
      A = J.value.trim().slice(0, 16);
      try {
        localStorage['mundo:nombre'] = A;
      } catch {}
      e.nombre(A);
    }
  }
  addEventListener('keydown', J => {
    if (h) {
      if ((J.code === 'Escape' || (J.code === 'KeyP' && h === 'pausa')) && _) {
        P();
      } else if (J.code === 'ArrowDown') {
        J.preventDefault();
        N(1);
      } else if (J.code === 'ArrowUp') {
        J.preventDefault();
        N(-1);
      } else if (J.target.tagName !== 'INPUT' && /^(Digit|Numpad)[1-6]$/.test(J.code)) {
        u.querySelectorAll('[data-a=opcion],[data-a=frase]')[Number(J.code.slice(-1)) - 1]?.click();
      }
    }
  });
  function Y(J, xe, { codigo, enlace, conectado, pares, donde = () => ['Sabana Norte', 0] }) {
    let ge = J.jugadores[xe]?.rol;
    let Te = J.fase === 'trabajo';
    let pe = trabajoActual(J);
    let re = u.querySelector('[name=nombre]')?.value ?? A;
    let Ee = Object.entries(ROLES)
      .map(([O, De]) => {
        let $e = jugadorConRol(J, O);
        let z = $e && $e !== xe;
        return `<button class="mu-op${$e === xe ? ' elegido' : ''}" data-a="rol" data-v="${O}"${z || !conectado ? ' disabled' : ''}>${De.icono} <b>${escaparHtml(De.nombre)}</b> \xB7 ${$e === xe ? 'Tú' : z ? escaparHtml(J.jugadores[$e].nombre) : 'compañero automático'}<small>${escaparHtml(pe.roles[O])}</small></button>`;
      })
      .join('');
    I(
      'sala',
      `
      <h1>Cuadrilla Segura \xB7 Mundo</h1>
      <p><small>Orden de trabajo: ${escaparHtml(pe.nombre)} \xB7 ${escaparHtml(pe.lugar)}. Contenido en revisi\xF3n por Salud Ocupacional.</small></p>
      <div class="mu-fila"><label>Tu nombre<input name="nombre" maxlength="16" autocomplete="off" value="${escaparHtml(re)}" placeholder="Como te ver\xE1n los dem\xE1s"></label>
        <div>Sala <b>${escaparHtml(codigo)}</b> \xB7 ${conectado ? `${pares + 1} en l\xEDnea` : 'conectando…'}<br><button class="mu-op" data-a="copiar" data-v="${escaparHtml(enlace)}" style="margin:4px 0 0;min-height:36px;padding:6px 10px">Copiar enlace para invitar</button></div></div>
      <h2>${Te ? 'Trabajo en curso: elige un rol libre' : 'Elige tu rol'}</h2>${Ee}
      ${
        Te || Object.keys(TRABAJOS).length < 2
          ? ''
          : `<h2>Orden de trabajo</h2><div class="mu-ots">${Object.entries(TRABAJOS)
              .map(([O, De]) => [O, De, ...donde(De)])
              .sort((O, De) => O[3] - De[3])
              .map(
                ([O, De, $e, z]) =>
                  `<button class="mu-op${J.trabajo === O ? ' elegido' : ''}" data-a="trabajo" data-v="${O}"${ge ? '' : ' disabled'}><span><b>${escaparHtml(De.nombre)}</b><small>${escaparHtml($e)} \xB7 ${z ? (z / 1000).toFixed(1).replace('.', ',') + ' km' : 'aquí'}</small></span></button>`,
              )
              .join('')}</div><p><small>${escaparHtml(pe.resumen)}</small></p>`
      }
      ${
        Te
          ? ''
          : `<h2>Dificultad</h2><div class="mu-fila">
        <button class="mu-op${J.modo === 'aprendiz' ? ' elegido' : ''}" data-a="modo" data-v="aprendiz"${ge ? '' : ' disabled'}><b>Aprendiz</b><small>Con pistas; el juego no deja saltarse el orden.</small></button>
        <button class="mu-op${J.modo === 'tecnico' ? ' elegido' : ''}" data-a="modo" data-v="tecnico"${ge ? '' : ' disabled'}><b>T\xE9cnico</b><small>Sin pistas; saltarse un paso es una falta.</small></button></div>
      <button class="mu-op mu-pri" data-a="empezar"${ge ? '' : ' disabled'}>${ge ? 'Empezar el trabajo' : 'Elige un rol para empezar'}</button>`
      }
      <h2>Unirse a otra sala</h2><div class="mu-fila"><input name="codigo" maxlength="12" autocomplete="off" placeholder="C\xF3digo de sala"><button class="mu-op" data-a="unirse" style="margin:0">Unirse</button></div>`,
    );
  }
  function U(J, xe, Ce = []) {
    if (b?.id !== J.id) {
      g = null;
    }
    b = J;
    S = Ce;
    let ye = ordenOpciones(J)
      .map(
        (Pe, He) =>
          `<button class="mu-op${Ce.includes(Pe) ? ' mal' : ''}" data-a="opcion" data-v="${Pe}"${Ce.includes(Pe) ? ' disabled' : ''}><span class="mu-letra">${F1[He]}</span><span>${escaparHtml(J.opciones[Pe])}</span></button>`,
      )
      .join('');
    I(
      'decision',
      `<h2>${escaparHtml(ROLES[J.rol].nombre)} \xB7 ${escaparHtml(J.nombre)}</h2><h1>${escaparHtml(J.pregunta)}</h1>${ye}
      ${Ce.length ? `<div class="mu-nota"><b>No es as\xED.</b> ${escaparHtml(J.porque)}<br><small>${escaparHtml(J.ref)}</small></div>` : xe.modo === 'aprendiz' ? `<div class="mu-pista"><small>Pista: ${escaparHtml(J.ref)}</small></div>` : ''}
      <button class="mu-op" data-a="cerrar" style="text-align:center">Volver</button>`,
      {
        cancela: true,
      },
    );
  }
  function W(J, xe) {
    if (h === 'decision' && b?.id === J.paso) {
      if (g !== null && !S.includes(g)) {
        S.push(g);
      }
      U(b, xe, S);
    }
  }
  function C(J) {
    I(
      'radio',
      `<h2>Radio</h2>${trabajoActual(J)
        .frases.map(
          (xe, Ce) =>
            `<button class="mu-op" data-a="frase" data-v="${Ce}"><span class="mu-letra">${F1[Ce]}</span><span>${escaparHtml(xe)}</span></button>`,
        )
        .join('')}
      <button class="mu-op" data-a="cerrar" style="text-align:center">Cerrar</button>`,
      {
        cancela: true,
      },
    );
  }
  function $(J) {
    f = J;
    p = null;
    I(
      'mapa',
      `<h2>Costa Rica \xB7 escala 1:60 \xB7 \u25B2 t\xFA \xB7 \u25CB pick-up y cuadrilla \xB7 \u25CF destino</h2><canvas></canvas><div class="mu-nav"></div>
      <div class="mu-fila"><button class="mu-op" data-a="zoom" data-v="1.6" aria-label="Acercar">\uFF0B</button><button class="mu-op" data-a="zoom" data-v="0.625" aria-label="Alejar">\u2212</button><button class="mu-op" data-a="quitar">Quitar destino</button><button class="mu-op" data-a="cerrar">Cerrar</button></div>`,
      {
        cancela: true,
      },
    );
    let xe = u.querySelector('canvas');
    let Ce = u.querySelector('.mu-nav');
    let ye = new Map();
    xe.style.touchAction = 'none';
    let Pe = te => {
      let ge = xe.getBoundingClientRect();
      let Te = Math.min(ge.width / xe.width, ge.height / xe.height);
      return [
        (te.clientX - ge.left - (ge.width - xe.width * Te) / 2) / Te,
        (te.clientY - ge.top - (ge.height - xe.height * Te) / 2) / Te,
        Te,
      ];
    };
    x = () => {
      f.pintar(xe);
      Ce.textContent = f.texto();
      if (p) {
        let te = xe.getContext('2d');
        te.strokeStyle = '#fff';
        te.lineWidth = 3;
        te.beginPath();
        te.arc(p[0], p[1], 12, 0, 7);
        te.moveTo(p[0] - 20, p[1]);
        te.lineTo(p[0] + 20, p[1]);
        te.moveTo(p[0], p[1] - 20);
        te.lineTo(p[0], p[1] + 20);
        te.stroke();
      }
    };
    x();
    xe.addEventListener(
      'wheel',
      te => {
        te.preventDefault();
        let [ge, Te] = Pe(te);
        f.zoom(te.deltaY < 0 ? 1.25 : 0.8, ge, Te);
        x();
      },
      {
        passive: false,
      },
    );
    xe.addEventListener('pointerdown', te => {
      xe.setPointerCapture?.(te.pointerId);
      ye.set(te.pointerId, {
        x: te.clientX,
        y: te.clientY,
        ox: te.clientX,
        oy: te.clientY,
        mov: false,
      });
    });
    xe.addEventListener('pointermove', te => {
      let ge = ye.get(te.pointerId);
      if (!ge) {
        return;
      }
      let Te = Pe(te)[2];
      let pe = [...ye.entries()].filter(([re]) => re !== te.pointerId).map(([, re]) => re);
      if (pe.length) {
        let re = pe[0];
        let Ee = Math.hypot(ge.x - re.x, ge.y - re.y);
        let O = Math.hypot(te.clientX - re.x, te.clientY - re.y);
        if (Ee > 8 && O > 8) {
          let [De, $e] = Pe({
            clientX: (te.clientX + re.x) / 2,
            clientY: (te.clientY + re.y) / 2,
          });
          f.zoom(O / Ee, De, $e);
        }
        ge.mov = re.mov = true;
      } else {
        if (Math.hypot(te.clientX - ge.ox, te.clientY - ge.oy) > 6) {
          ge.mov = true;
        }
        if (ge.mov) {
          f.pan((te.clientX - ge.x) / Te, (te.clientY - ge.y) / Te);
        }
      }
      ge.x = te.clientX;
      ge.y = te.clientY;
      x();
    });
    let He = te => {
      let ge = ye.get(te.pointerId);
      ye.delete(te.pointerId);
      if (ge && !ge.mov && !ye.size && te.type === 'pointerup') {
        let [Te, pe] = Pe(te);
        f.clic(Te, pe);
        x();
      }
    };
    xe.addEventListener('pointerup', He);
    xe.addEventListener('pointercancel', He);
  }
  function le(J, xe) {
    if (h !== 'mapa' || !f || J.origen !== 'control') {
      return;
    }
    let Ce = u.querySelector('canvas');
    p ??= [Ce.width / 2, Ce.height / 2];
    let ye = null;
    try {
      ye = Array.from(navigator.getGamepads?.() ?? []).find(te => te?.connected && te.mapping === 'standard');
    } catch {}
    let Pe = ye
      ? (ye.buttons[7]?.value ?? 0) -
        (ye.buttons[6]?.value ?? 0) +
        (ye.buttons[12]?.pressed ? 1 : 0) -
        (ye.buttons[13]?.pressed ? 1 : 0)
      : 0;
    let He = Ce.width * 0.55 * xe;
    p[0] = Math.max(0, Math.min(Ce.width, p[0] + J.mx * He));
    p[1] = Math.max(0, Math.min(Ce.height, p[1] - J.mz * He));
    if (Pe) {
      f.zoom(Math.pow(2.5, Pe * xe), p[0], p[1]);
    }
    if (J.gx || J.gy) {
      f.pan(-J.gx * 180, J.gy * 180);
    }
    if (J.accion) {
      f.clic(p[0], p[1]);
    }
    if (J.vista) {
      f.quitar();
    }
    x();
  }
  function be(J) {
    let xe = puntajeSeguridad(J);
    let Ce = puntajePorRol(J);
    let ye = Object.entries(ROLES)
      .map(([Pe, He]) => {
        let te = jugadorConRol(J, Pe);
        let ge = J.eventos.filter(Te => Te.tipo === 'falta' && Te.rol === Pe);
        return `<tr><td>${He.icono} <b>${escaparHtml(He.corto)}</b><br><small>${te ? escaparHtml(J.jugadores[te].nombre) : 'automático'}</small></td><td><b>${Ce[Pe]}</b></td>
        <td>${ge.length ? ge.map(Te => `${escaparHtml(Te.texto)}<br><small>${escaparHtml(Te.ref)}</small>`).join('<br>') : '<small>Sin faltas</small>'}</td></tr>`;
      })
      .join('');
    I(
      'fin',
      `<h1>Trabajo terminado ${'★'.repeat(estrellasSesion(J))}${'☆'.repeat(3 - estrellasSesion(J))}</h1>
      <p>Seguridad de la cuadrilla: <b>${xe} de 100</b> \xB7 modo ${J.modo === 'tecnico' ? 'Técnico' : 'Aprendiz'}. ${escaparHtml(trabajoActual(J).fin)}</p>
      <table class="mu-tabla">${ye}</table>
      <p><small>Contenido en revisi\xF3n por Salud Ocupacional. ${escaparHtml(trabajoActual(J).nota)}</small></p>
      <button class="mu-op mu-pri" data-a="reiniciar">${trabajoActual(J).sitio ? 'Volver a Sabana y a la sala' : 'Volver a la sala'}</button>
      <button class="mu-op" data-a="cerrar" style="text-align:center">Seguir en el mundo</button>`,
      {
        cancela: true,
      },
    );
  }
  function Oe(J, xe, Ce, ye, Pe, He = '', te = null) {
    i.hidden = o.hidden = r.hidden = false;
    i.innerHTML = `<b>${xe ? `${ROLES[xe].icono} ${escaparHtml(ROLES[xe].nombre)}` : '👀 Observando'}</b><div class="mu-tarea">${escaparHtml(Ce)}</div>${te === null ? '' : `<div class="mu-gas">\u26FD<div class="mu-barra"><i style="width:${Math.round(te * 100)}%;background:${te < 0.15 ? 'var(--rojo)' : te < 0.35 ? 'var(--amarillo)' : 'var(--verde)'}"></i></div></div>`}${He ? `<div class="mu-lugar">\u{1F4CD} ${escaparHtml(He)}</div>` : ''}`;
    let ge = puntajeSeguridad(J);
    o.innerHTML = `<label>Seguridad</label><div class="v">${ge}</div><div class="mu-barra"><i style="width:${ge}%;background:${ge >= 80 ? 'var(--verde)' : ge >= 50 ? 'var(--amarillo)' : 'var(--rojo)'}"></i></div>`;
    let Te = pasosActuales(J);
    let pe = Te.find(
      Ee => !J.hechos[Ee.id] && Ee.fisico.every(O => J.hechos[O]) && Ee.antes.every(O => J.hechos[O]),
    )?.id;
    r.innerHTML = `<h4>${escaparHtml(trabajoActual(J).nombre)} \xB7 ${Object.keys(J.hechos).length}/${Te.length}</h4>${Te.map((Ee, O) => `<li class="${J.hechos[Ee.id] ? 'hecho' : Ee.id === pe ? 'ahora' : ''}${Ee.rol === xe ? ' mio' : ''}"><i>${J.hechos[Ee.id] ? '✓' : O + 1}</i><span>${escaparHtml(Ee.nombre)} <small>${escaparHtml(ROLES[Ee.rol].corto)}</small></span></li>`).join('')}`;
    let re = /^(\S{1,4}) · (.+)$/.exec(ye ?? '');
    s.hidden = !ye;
    s.classList.toggle('gris', !!Pe);
    if (re && !Pe) {
      s.innerHTML = `<span class="mu-tecla">${escaparHtml(re[1])}</span><span>${escaparHtml(re[2])}</span>`;
    } else {
      s.textContent = ye ?? '';
    }
  }
  function Re() {
    i.hidden = o.hidden = r.hidden = s.hidden = true;
  }
  function Le(J, xe = '', Ce = 4.5) {
    let ye = document.createElement('div');
    ye.className = xe;
    ye.innerHTML = J;
    l.append(ye);
    while (l.children.length > 4) {
      l.firstChild.remove();
    }
    setTimeout(() => ye.remove(), Ce * 1000);
  }
  let oe = [];
  function me(J) {
    J.forEach((xe, Ce) => {
      let ye = (oe[Ce] ??= n('mu-etq'));
      ye.hidden = !xe.visible;
      if (xe.visible) {
        if (ye.textContent !== xe.texto) {
          ye.textContent = xe.texto;
        }
        ye.style.left = xe.x + 'px';
        ye.style.top = xe.y + 'px';
      }
    });
    for (let xe = J.length; xe < oe.length; xe++) {
      oe[xe].hidden = true;
    }
  }
  function Ie(J) {
    if (J.origen !== v) {
      v = J.origen;
      L();
    }
    E.hidden = !!h;
    if (!h) {
      let xe = CONTROLES[v].mundo;
      if (E.textContent !== xe) {
        E.textContent = xe;
      }
      return;
    }
    if (h !== 'mapa') {
      if (J.abajo) {
        N(1);
      }
      if (J.arriba) {
        N(-1);
      }
      if (J.accion && J.origen === 'control') {
        let xe = M()[T];
        if (xe?.tagName === 'BUTTON') {
          xe.click();
        }
      }
      if (J.atras && _) {
        P();
      }
    }
  }
  function Ge(J, xe, Ce) {
    let ye = (te, ge, Te) =>
      `<div class="mu-fila3"><span>${ge}</span><button class="mu-op" data-a="ajuste" data-v="${te}:-1" aria-label="Bajar ${ge}">\u2212</button><b style="min-width:3.2em;text-align:center">${Te}</b><button class="mu-op" data-a="ajuste" data-v="${te}:1" aria-label="Subir ${ge}">+</button></div>`;
    let Pe = (te, ge, Te) =>
      `<button class="mu-op${Te ? ' elegido' : ''}" data-a="ajuste" data-v="${te}:0">${Te ? '☑' : '☐'} ${ge}</button>`;
    let He = (te, ge, Te) => `<button class="mu-op" data-a="${te}" data-v="${ge}">${Te}</button>`;
    I(
      'pausa',
      `<h1>Pausa</h1><p><small>El juego sigue corriendo para tu cuadrilla.</small></p>
      ${He('cerrar', '', '▶ Continuar')}${Ce?.fase === 'fin' ? He('reporte', '', '🏁 Ver el reporte del trabajo') : ''}
      <h2>Sonido</h2>${ye('musica', 'Música', Math.round(J.musica * 10))}${ye('efectos', 'Efectos', Math.round(J.efectos * 10))}
      <h2>Controles</h2>${ye('sensibilidad', 'Sensibilidad de la cámara', J.sensibilidad.toFixed(1))}${Pe('invertir', 'Invertir el eje vertical', J.invertir)}
      <p><small>${escaparHtml(CONTROLES[v].todo)}</small></p>
      <h2>Imagen</h2>${ye('resolucion', 'Resolución', '×' + J.resolucion.toFixed(2))}${Pe('diag', 'Panel de medidas', J.diag)}
      <h2>Desarrollo</h2>${Pe('dev', 'Opciones de desarrollador', J.dev)}
      ${
        J.dev
          ? `<p><small>Cambian el trabajo de toda la sala (las propone el anfitri\xF3n). \xDAsalas para probar y para reportar fallos.</small></p>
        ${He('dev', 'reporte', '📋 Copiar reporte del estado (para enviar a Claude)')}
        ${He('dev', 'paso', '⏭ Completar el paso que toca')}${He('dev', 'todo', '⏩ Terminar el trabajo')}${He('dev', 'reiniciar', '↺ Reiniciar el trabajo')}
        ${ye('tiempo', 'Velocidad del tiempo', '×' + J.tiempo)}${Pe('volar', 'Volar (sin colisiones, más rápido)', J.volar)}${Pe('colisiones', 'Mostrar colisiones', J.colisiones)}<button class="mu-op" data-a="ajuste" data-v="lluvia:0">\u{1F327} Lluvia: ${J.lluvia}</button>
        <h2>Ir a</h2><div class="mu-fila">${xe.map(([te, ge]) => He('ir', te, escaparHtml(ge))).join('')}</div>`
          : ''
      }`,
      {
        cancela: true,
      },
    );
  }
  return {
    pausa: Ge,
    get origen() {
      return v;
    },
    get abierto() {
      return h;
    },
    get paso() {
      return b;
    },
    get nombre() {
      return A;
    },
    aviso: s,
    sala: Y,
    decision: U,
    fallo: W,
    radio: C,
    mapa: $,
    mando: le,
    mini: d,
    fin: be,
    cerrar: P,
    tablero: Oe,
    ocultarTablero: Re,
    avisar: Le,
    etiquetas: me,
    navegar: Ie,
  };
}
export { CONTROLES, crearInterfazMundo };
