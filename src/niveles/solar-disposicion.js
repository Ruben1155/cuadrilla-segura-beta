const DISPOSICION_SOLAR = {
  get ACCESO() {
    return ACCESO;
  },
  get ALTURA_EJE() {
    return ALTURA_EJE;
  },
  get ALTURA_RIEL() {
    return ALTURA_RIEL;
  },
  get ARBOLES() {
    return ARBOLES;
  },
  get ARBUSTOS() {
    return ARBUSTOS;
  },
  get BANDA() {
    return BANDA;
  },
  get CABLE() {
    return CABLE;
  },
  get CAMINOS_Z() {
    return CAMINOS_Z;
  },
  get CAMINO_ANCHO() {
    return CAMINO_ANCHO;
  },
  get CASETA() {
    return CASETA;
  },
  get CERCA() {
    return CERCA;
  },
  get CERROS() {
    return CERROS;
  },
  get CINTAS() {
    return CINTAS;
  },
  get CONOS() {
    return CONOS;
  },
  get DANADO() {
    return DANADO;
  },
  get FILAS_Z() {
    return FILAS_Z;
  },
  get HALLAZGOS() {
    return HALLAZGOS;
  },
  get INCLINACION() {
    return INCLINACION;
  },
  get INVERSORES() {
    return INVERSORES;
  },
  get LARGO_PLANTA() {
    return LARGO_PLANTA;
  },
  get LIMPIEZA() {
    return LIMPIEZA;
  },
  get MODULO() {
    return MODULO;
  },
  get N_MODULOS() {
    return N_MODULOS;
  },
  get ORIGEN() {
    return ORIGEN;
  },
  get PUERTA() {
    return PUERTA;
  },
  get SUBIR() {
    return SUBIR;
  },
  get enCamino() {
    return enCamino;
  },
  get enFila() {
    return enFila;
  },
  get xModulo() {
    return xModulo;
  },
  get zonaDePie() {
    return zonaDePie;
  },
};
const ORIGEN = {
  x: 900,
  z: 40,
};
const MODULO = {
  ancho: 1.1,
  largo: 1.8,
  grosor: 0.05,
};
const INCLINACION = 0.44;
const ALTURA_EJE = 1.6;
const ALTURA_RIEL = 1.4;
const N_MODULOS = 22;
const FILAS_Z = [-12, -6, 0, 6, 12];
const CAMINOS_Z = [-9, -3, 3, 9];
const CAMINO_ANCHO = 2.4;
const LARGO_PLANTA = 33;
const ACCESO = {
  x: 0,
  z0: 14,
  z1: 26,
  ancho: 2.4,
};
const BANDA = (MODULO.largo / 2) * Math.cos(INCLINACION) + 0.1;
const Z5 = (N_MODULOS / 2) * MODULO.ancho;
const xModulo = a => (a - (N_MODULOS - 1) / 2) * MODULO.ancho;
const INVERSORES = [
  {
    x: -16.5,
    z: -6,
  },
  {
    x: -16.5,
    z: 0,
    puerta: true,
  },
  {
    x: -16.5,
    z: 6,
  },
];
const DANADO = {
  fila: 2,
  i: 7,
};
const CABLE = [
  [-16.3, 0.8],
  [-15.6, 2.2],
  [-14.6, 3.1],
  [-13.3, 3.4],
  [-12.6, 3],
];
const PUERTA = {
  x: 0,
  z: 26,
  media: 3.2,
};
const CERCA = {
  x0: -34,
  x1: 34,
  z0: -22,
  z1: 26,
};
const CASETA = {
  x: 27,
  z: 21,
  ancho: 5,
  prof: 4,
  alto: 3,
};
const ARBOLES = [
  [-30, -16],
  [-30, -5],
  [-30, 6],
  [-30, 17],
  [22, 23.5],
  [31, 2],
];
const CONOS = [
  [-4, 22],
  [4, 22],
  [-4, 18],
  [4, 18],
];
const CINTAS = [
  [CONOS[0], CONOS[2]],
  [CONOS[1], CONOS[3]],
];
const CERROS = Array.from(
  {
    length: 14,
  },
  (a, e) => {
    let t = (e / 14) * Math.PI * 2 + 0.2;
    let n = 108 + ((e * 37) % 5) * 6;
    return [
      Math.cos(t) * n,
      Math.sin(t) * n,
      46 + ((e * 29) % 4) * 9,
      13 + ((e * 41) % 5) * 3.5,
      34 + ((e * 13) % 3) * 8,
    ];
  },
);
const LIMPIEZA = [
  {
    fila: 1,
    puesto: [-2, -3],
  },
  {
    fila: 2,
    puesto: [-2, 3],
  },
  {
    fila: 3,
    puesto: [-2, 9],
  },
];
const HALLAZGOS = {
  vidrio: {
    pos: [xModulo(DANADO.i), ALTURA_EJE, FILAS_Z[DANADO.fila]],
    texto: 'Vidrio roto en un panel',
  },
  cable: {
    pos: [-13.4, 0.12, 3.3],
    texto: 'Cable pelado en el camino',
    lado: 'der',
  },
  puerta: {
    pos: [-17.1, 1.7, 0.9],
    texto: 'Puerta del inversor abierta',
    lado: 'der',
  },
};
const SUBIR = {
  pos: [-0.5, 1.9, 0],
  texto: 'Subirme a la estructura',
};
function enFila(a, e) {
  return Math.abs(a) <= Z5 + 0.1 && FILAS_Z.some(t => Math.abs(e - t) <= BANDA);
}
function enCamino(a, e) {
  return (
    (Math.abs(a - ACCESO.x) <= ACCESO.ancho / 2 && e >= ACCESO.z0 && e <= ACCESO.z1) ||
    (Math.abs(a) <= LARGO_PLANTA && CAMINOS_Z.some(n => Math.abs(e - n) <= CAMINO_ANCHO / 2))
  );
}
const zonaDePie = (a, e) => (enFila(a, e) ? 'fila' : enCamino(a, e) ? 'camino' : 'fuera');
const ARBUSTOS = (() => {
  let a = [];
  for (let e = 0; a.length < 26 && e < 400; e++) {
    let t = ((e * 37) % 63) - 31;
    let n = ((e * 53) % 43) - 19;
    if (
      !(n < -20) &&
      !(n > 23) &&
      !enFila(t, n) &&
      !enCamino(t, n) &&
      !INVERSORES.some(i => Math.abs(i.x - t) < 2.2 && Math.abs(i.z - n) < 2) &&
      (!(Math.abs(t - CASETA.x) < 4) || !(Math.abs(n - CASETA.z) < 4)) &&
      !ARBOLES.some(([i, o]) => Math.hypot(i - t, o - n) < 2)
    ) {
      a.push([t, n]);
    }
  }
  return a;
})();
export {
  ACCESO,
  ALTURA_EJE,
  ALTURA_RIEL,
  ARBOLES,
  ARBUSTOS,
  CABLE,
  CAMINOS_Z,
  CAMINO_ANCHO,
  CASETA,
  CERCA,
  CERROS,
  CINTAS,
  CONOS,
  DANADO,
  DISPOSICION_SOLAR,
  FILAS_Z,
  HALLAZGOS,
  INCLINACION,
  INVERSORES,
  LARGO_PLANTA,
  LIMPIEZA,
  N_MODULOS,
  ORIGEN,
  PUERTA,
  SUBIR,
  xModulo,
};
