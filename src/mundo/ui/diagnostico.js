const qM = `
.mu-capa{position:fixed;inset:0;pointer-events:none;font:12px/1.35 ui-monospace,Consolas,monospace;color:#fff;user-select:none;-webkit-user-select:none}
.mu-capa>*{pointer-events:auto}
.mu-diag{position:absolute;left:max(8px,env(safe-area-inset-left));bottom:max(8px,env(safe-area-inset-bottom));background:rgba(0,24,48,.72);border-radius:8px;padding:8px 10px;white-space:pre;max-width:92vw;overflow:hidden}
.mu-diag button{display:block;margin-top:6px;font:inherit;color:#fff;background:#0B4A8F;border:0;border-radius:6px;padding:6px 10px;min-height:32px}
.mu-diag button:focus-visible,.mu-boton:focus-visible{outline:2px solid #FFD627;outline-offset:2px}
.mu-ayuda{position:absolute;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);background:rgba(0,24,48,.6);border-radius:8px;padding:6px 12px;font:13px system-ui,sans-serif;text-align:center;pointer-events:none}
.mu-base{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.45);pointer-events:none}
.mu-perilla{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:rgba(255,255,255,.75)}
.mu-boton{position:absolute;right:max(14px,env(safe-area-inset-right));width:44px;height:44px;padding:0;border-radius:50%;border:2px solid rgba(255,255,255,.5);background:rgba(0,38,74,.36);color:#fff;font-size:19px;line-height:1;touch-action:none;backdrop-filter:blur(3px)}
.mu-boton:active{transform:scale(.94);background:#FFD627}
.mu-diag{font-family:ui-monospace,Consolas,monospace}
.mu-vista{top:calc(max(12px,env(safe-area-inset-top)) + 272px)}
`;
function crearCapaUi() {
  let a = document.createElement('style');
  a.textContent = qM;
  document.head.append(a);
  let e = document.createElement('div');
  e.className = 'mu-capa';
  document.body.append(e);
  return e;
}
function crearDiagnostico(a, e) {
  let t = document.createElement('div');
  t.className = 'mu-diag';
  t.hidden = !e;
  let n = document.createElement('div');
  let i = document.createElement('button');
  i.textContent = 'Copiar diagnóstico';
  i.addEventListener('click', async () => {
    let o = `${n.textContent}
${navigator.userAgent}
${innerWidth}\xD7${innerHeight} \xB7 dpr ${devicePixelRatio}`;
    try {
      await navigator.clipboard.writeText(o);
      i.textContent = 'Copiado ✓';
    } catch {
      i.textContent = 'No se pudo copiar';
    }
    setTimeout(() => {
      i.textContent = 'Copiar diagnóstico';
    }, 2000);
  });
  t.append(n, i);
  a.append(t);
  addEventListener('keydown', o => {
    if (o.code === 'F3') {
      o.preventDefault();
      t.hidden = !t.hidden;
    }
  });
  return {
    escribir: o => {
      n.textContent = o;
    },
    mostrar: o => {
      t.hidden = !o;
    },
  };
}
export { crearCapaUi, crearDiagnostico };
