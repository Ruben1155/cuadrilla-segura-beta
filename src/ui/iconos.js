const svgIcono = a =>
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`;
const Xo = '#004E96';
const Ps = '#FFD627';
const pn = '#0A2342';
const kg = '#9BD13A';
const vi = '#9AA3AE';
const AR = '#F26B21';
const ICONOS = {
  casco: svgIcono(`<path d="M12 40c0-12 9-22 20-22s20 10 20 22" fill="${Ps}" stroke="${pn}" stroke-width="2.5"/>
    <path d="M6 41h52" stroke="${pn}" stroke-width="5"/><path d="M6 41h52" stroke="${Ps}" stroke-width="2.5"/>
    <path d="M32 18v12M24 21l3 9M40 21l-3 9" stroke="${pn}" stroke-width="2"/><path d="M18 44c4 10 24 10 28 0" stroke="${pn}" stroke-width="2"/>`),
  lentes:
    svgIcono(`<path d="M6 28h52" stroke="${pn}" stroke-width="3"/><rect x="8" y="26" width="20" height="14" rx="6" fill="#BFE0F5" stroke="${pn}" stroke-width="3"/>
    <rect x="36" y="26" width="20" height="14" rx="6" fill="#BFE0F5" stroke="${pn}" stroke-width="3"/><path d="M28 31q4-3 8 0" stroke="${pn}" stroke-width="3"/>`),
  guantes:
    svgIcono(`<path d="M20 56V30l-4-12a3 3 0 0 1 6-2l4 10V12a3 3 0 0 1 6 0v12V9a3 3 0 0 1 6 0v15V12a3 3 0 0 1 6 0v18c0 14-6 26-14 26z" fill="#C9A15A" stroke="${pn}" stroke-width="2.5"/>
    <path d="M20 48h22" stroke="${Xo}" stroke-width="5"/>`),
  botas: svgIcono(`<path d="M14 10h18v26l18 6c4 1 6 4 6 8v4H10V12z" fill="#3B2A20" stroke="${pn}" stroke-width="2.5"/>
    <path d="M10 50h46" stroke="${Ps}" stroke-width="4"/><path d="M18 18h10M18 24h10" stroke="${vi}" stroke-width="2"/>`),
  arnes: svgIcono(`<path d="M22 6l4 24M42 6l-4 24M20 18h24" stroke="${kg}" stroke-width="5"/>
    <path d="M14 34q18 8 36 0" stroke="${kg}" stroke-width="6"/><path d="M22 38l-4 20M42 38l4 20" stroke="${kg}" stroke-width="5"/>
    <circle cx="13" cy="34" r="4" stroke="${vi}" stroke-width="3"/><circle cx="51" cy="34" r="4" stroke="${vi}" stroke-width="3"/><circle cx="32" cy="18" r="3.5" stroke="${vi}" stroke-width="3"/>`),
  linea: svgIcono(`<path d="M14 10c0 18 36 8 36 28s-30 10-30 18" stroke="${Xo}" stroke-width="5"/>
    <path d="M10 6a5 5 0 1 0 8 0" stroke="${vi}" stroke-width="3.5"/><rect x="16" y="52" width="10" height="8" rx="2" fill="${vi}" stroke="${pn}" stroke-width="2"/>`),
  faja: svgIcono(`<path d="M8 32c0-10 10-16 24-16s24 6 24 16-10 16-24 16" stroke="${pn}" stroke-width="5"/>
    <path d="M8 32v6" stroke="${pn}" stroke-width="5"/><circle cx="8" cy="42" r="4" stroke="${vi}" stroke-width="3"/><circle cx="32" cy="48" r="4" stroke="${vi}" stroke-width="3"/>
    <rect x="28" y="12" width="8" height="8" rx="2" fill="${Ps}" stroke="${pn}" stroke-width="2"/>`),
  mosqueton:
    svgIcono(`<path d="M24 10h14a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10V18" stroke="${vi}" stroke-width="6"/>
    <path d="M16 18l8-8" stroke="${pn}" stroke-width="4"/><path d="M40 28v12" stroke="${Ps}" stroke-width="4"/>`),
  freno:
    svgIcono(`<path d="M32 4v56" stroke="${Xo}" stroke-width="4"/><rect x="22" y="20" width="20" height="22" rx="5" fill="${pn}" stroke="${vi}" stroke-width="2"/>
    <path d="M42 30h10l4 6" stroke="${vi}" stroke-width="3"/><circle cx="32" cy="31" r="4" fill="${Ps}"/>`),
  cuerda:
    svgIcono(`<circle cx="32" cy="32" r="20" stroke="#E8E8E8" stroke-width="7"/><circle cx="32" cy="32" r="20" stroke="${Xo}" stroke-width="2" stroke-dasharray="3 5"/>
    <circle cx="32" cy="32" r="10" stroke="#E8E8E8" stroke-width="6"/><path d="M50 40l8 12" stroke="#E8E8E8" stroke-width="5"/>`),
  reloj:
    svgIcono(`<rect x="22" y="4" width="20" height="14" rx="3" fill="${vi}"/><rect x="22" y="46" width="20" height="14" rx="3" fill="${vi}"/>
    <circle cx="32" cy="32" r="15" fill="#fff" stroke="#D4AF37" stroke-width="5"/><path d="M32 24v8l6 4" stroke="${pn}" stroke-width="3"/>
    <circle cx="54" cy="50" r="6" stroke="#D4AF37" stroke-width="3.5"/>`),
  escalera: svgIcono(`<path d="M22 6l-8 54M42 6l8 54" stroke="${AR}" stroke-width="5"/>
    <path d="M20 16h24M18 28h28M16 40h32M14 52h36" stroke="${vi}" stroke-width="3.5"/>`),
  barbiquejo:
    svgIcono(`<path d="M14 34c0-10 8-18 18-18s18 8 18 18" fill="${Ps}" stroke="${pn}" stroke-width="2.5"/><path d="M10 35h44" stroke="${pn}" stroke-width="4"/>
    <path d="M18 36l4 16h20l4-16M22 52l10 4 10-4" stroke="${Xo}" stroke-width="3"/><circle cx="18" cy="37" r="2.5" fill="${Xo}"/><circle cx="46" cy="37" r="2.5" fill="${Xo}"/><circle cx="24" cy="46" r="2" fill="${Xo}"/><circle cx="40" cy="46" r="2" fill="${Xo}"/>`),
  uniforme:
    svgIcono(`<path d="M22 10l-12 8 5 12 6-3v27h22V27l6 3 5-12-12-8c-2 5-6 7-10 7s-8-2-10-7z" fill="${Xo}" stroke="${pn}" stroke-width="2.5"/>
    <path d="M21 38h22M21 44h22" stroke="#D8FF4F" stroke-width="3"/>`),
  gorra: svgIcono(
    `<path d="M14 36c0-11 8-18 18-18s18 7 18 18z" fill="#C62828" stroke="${pn}" stroke-width="2.5"/><path d="M40 36h16c0 3-3 5-6 5H38" fill="#C62828" stroke="${pn}" stroke-width="2.5"/>`,
  ),
};
export { ICONOS };
