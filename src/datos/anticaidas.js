const ANCLAJE_POSTE = [
  {
    id: 'poste',
    texto: 'Cuerda de seguridad rodeando el poste, sobre la cabeza',
    ok: true,
    exp: 'Correcto: un anclaje por encima de la cabeza reduce la distancia de caída. La cuerda rodea el poste y baja por el frente de la escalera como línea de vida vertical.',
  },
  {
    id: 'telefono',
    texto: 'Cable telefónico existente',
    ok: false,
    exp: 'Un cable de la red no es un punto de anclaje: no está certificado para detener una caída.',
  },
  {
    id: 'cintura',
    texto: 'Peldaño a la altura de la cintura',
    ok: false,
    exp: 'Un anclaje bajo aumenta la caída libre antes de que el sistema actúe. La línea de vida va preferiblemente por encima de la cabeza.',
  },
  {
    id: 'retenida',
    texto: 'Retenida del poste',
    ok: false,
    exp: 'La retenida trabaja a tensión para sostener el poste: no es un anclaje para personas.',
  },
];
const ARGOLLA_LINEA_VIDA = [
  {
    id: 'frontal',
    texto: 'Argolla frontal (pecho)',
    ok: true,
    exp: 'Correcto: el carrito de la línea de vida vertical va a la argolla frontal, a la altura del pecho y el ombligo. Así sube y baja contigo y frena de frente si resbalas. Un compañero verifica la conexión.',
  },
  {
    id: 'dorsal',
    texto: 'Argolla dorsal',
    ok: false,
    exp: 'La argolla dorsal es para la línea de vida de 0,90 m con absorbedor. El carrito de la línea vertical va a la argolla frontal (pecho).',
  },
  {
    id: 'lateral',
    texto: 'Argolla D lateral',
    ok: false,
    exp: 'Las argollas D laterales son para la faja de posicionamiento, no para detener caídas.',
  },
  {
    id: 'porta',
    texto: 'Portaganchos plástico',
    ok: false,
    exp: 'El portaganchos solo sirve para guardar los ganchos: no es un anclaje y no resiste el peso de una persona.',
  },
];
const ARGOLLA_FRENO_CUERDA = [
  {
    id: 'frontal',
    texto: 'Argolla frontal (pecho)',
    ok: true,
    exp: 'Correcto: el freno para cuerda va a la argolla frontal. Sube contigo por la cuerda y, si resbalas, se bloquea de frente.',
  },
  {
    id: 'dorsal',
    texto: 'Argolla dorsal',
    ok: false,
    exp: 'La dorsal queda para la línea de vida de 0,90 m que anclarás sobre tu cabeza al llegar arriba. El freno va a la argolla frontal.',
  },
  {
    id: 'lateral',
    texto: 'Argolla D lateral',
    ok: false,
    exp: 'Las argollas D laterales son para la faja de posicionamiento, no para detener caídas.',
  },
  {
    id: 'porta',
    texto: 'Portaganchos plástico',
    ok: false,
    exp: 'El portaganchos solo guarda ganchos: no resiste el peso de una persona. Basado en un caso real del ICE (2026).',
  },
];
const ANCLAJE_RACK = [
  {
    id: 'ojal',
    texto: 'Ojal de anclaje certificado del rack',
    ok: true,
    exp: 'Correcto: es un punto de anclaje certificado y fijo, resistente a una persona conectada.',
  },
  {
    id: 'barandal',
    texto: 'Barandal del rack',
    ok: false,
    exp: 'El barandal no es un punto de anclaje certificado: está hecho para sujetar la carga, no a una persona.',
  },
  {
    id: 'escalera',
    texto: 'La escalera que vas a bajar',
    ok: false,
    exp: 'La escalera se va a mover con la maniobra: un anclaje debe ser fijo.',
  },
  {
    id: 'espejo',
    texto: 'Espejo retrovisor',
    ok: false,
    exp: 'Un espejo se arranca con muy poca fuerza: no es un anclaje.',
  },
];
const ARGOLLAS_ARNES = [
  {
    id: 'dIzq',
    texto: 'Argolla D lateral izquierda',
  },
  {
    id: 'dDer',
    texto: 'Argolla D lateral derecha',
  },
  {
    id: 'porta',
    texto: 'Portaganchos plástico',
  },
  {
    id: 'dorsal',
    texto: 'Argolla dorsal',
  },
  {
    id: 'frontal',
    texto: 'Argolla frontal (pecho)',
  },
];
export { ANCLAJE_POSTE, ANCLAJE_RACK, ARGOLLAS_ARNES, ARGOLLA_FRENO_CUERDA, ARGOLLA_LINEA_VIDA };
