const AJUSTES_INICIALES = {
  musica: 0.5,
  efectos: 0.8,
  sensibilidad: 1,
  invertir: false,
  resolucion: 0,
  diag: false,
  dev: false,
  tiempo: 1,
  volar: false,
  colisiones: false,
  lluvia: 'auto',
};
const ajustes = (() => {
  try {
    return {
      ...AJUSTES_INICIALES,
      ...JSON.parse(localStorage['mundo:ajustes'] ?? '{}'),
      tiempo: 1,
      volar: false,
      colisiones: false,
      lluvia: 'auto',
    };
  } catch {
    return {
      ...AJUSTES_INICIALES,
    };
  }
})();
const guardarAjustes = () => {
  try {
    localStorage['mundo:ajustes'] = JSON.stringify(ajustes);
  } catch {}
};
export { ajustes, guardarAjustes };
