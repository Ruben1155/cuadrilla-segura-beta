import { reloj } from '../motor/reloj.js';
import { sonidos } from '../audio/sonido.js';
import { LETRAS_MEDIA } from '../niveles/media-tension.js';
const f5 = typeof location !== 'undefined' && new URLSearchParams(location.search).has('prueba');
const OE = (a = 1) => (a * 1000) / reloj.velocidad;
const h5 = a => {
  let e = [...a];
  for (let t = e.length - 1; t > 0; t--) {
    let n = Math.floor(Math.random() * (t + 1));
    [e[t], e[n]] = [e[n], e[t]];
  }
  return e;
};
function elegirOpcion({
  raiz,
  auto = false,
  errarAuto = false,
  kicker,
  titulo,
  texto = '',
  opciones,
  explicacion = '',
  ref = '',
}) {
  return new Promise(c => {
    let d = document.createElement('div');
    d.className = 'velo';
    let p = document.createElement('div');
    p.className = 'modal poste-modal';
    p.innerHTML = `<div class="kicker">${kicker}</div><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}<div class="opciones"></div><div class="pie-modal"></div>`;
    d.appendChild(p);
    raiz.appendChild(d);
    let u = h5(opciones).map(y => ({
      ...y,
    }));
    let f = p.querySelector('.opciones');
    let m = null;
    let v = false;
    let g = y => {
      let T = LETRAS_MEDIA.indexOf(y.key.toUpperCase());
      if (T >= 0 && u[T] && !m) {
        M(u[T], u[T].boton);
      }
    };
    let h = y => {
      if (y.key === 'Enter') {
        _();
      }
    };
    function _() {
      if (!!m && !v) {
        v = true;
        removeEventListener('keydown', h);
        d.remove();
        c(m);
      }
    }
    function M(y, T) {
      if (m) {
        return;
      }
      m = y;
      removeEventListener('keydown', g);
      u.forEach(z => {
        if (z.ok) {
          z.boton.classList.add('correcta');
        }
      });
      if (!y.ok && T) {
        T.classList.add('incorrecta');
      }
      if (y.ok) {
        sonidos.ok();
      } else {
        sonidos.error();
      }
      let E = p.querySelector('.pie-modal');
      E.innerHTML = `<div class="retro"><b>${y.ok ? '¡Correcto!' : 'No es lo indicado.'}</b> ${explicacion}${ref ? `<small>${ref}</small>` : ''}</div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn amarillo">Continuar <span class="tecla" style="margin-left:6px">\u21B5</span></button></div>`;
      E.querySelector('button').onclick = () => {
        sonidos.clic();
        _();
      };
      setTimeout(() => {
        if (!v) {
          addEventListener('keydown', h);
        }
      }, 200);
      if (auto) {
        setTimeout(_, OE(1.4));
      }
    }
    u.forEach((y, T) => {
      let E = document.createElement('button');
      E.className = 'opcion';
      E.innerHTML = `<span class="letra">${LETRAS_MEDIA[T]}</span><span>${y.t}</span>`;
      E.onclick = () => M(y, E);
      if (f5) {
        E.dataset.correcta = y.ok ? '1' : '0';
      }
      f.appendChild(E);
      y.boton = E;
    });
    addEventListener('keydown', g);
    if (auto) {
      setTimeout(() => {
        let y = errarAuto ? u.find(T => !T.ok) : u.find(T => T.ok);
        M(y, y.boton);
      }, OE(1.2));
    }
  });
}
export { elegirOpcion };
