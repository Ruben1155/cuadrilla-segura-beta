import { PREGUNTAS } from '../datos/preguntas.js';
const TAREAS_AEREO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'Lee con calma: la respuesta correcta suele ser la que te protege a ti y a tu cuadrilla.',
    dato: 'GS-101: toda actividad empieza evaluando los riesgos y con una comunicación asertiva.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo: 'Inspecciona cada pieza antes de usarla. Si tiene defecto, reporta y sustituye.',
    pista:
      'Pulsa «Inspeccionar» en cada pieza. Si el texto en rojo muestra un daño, elige «Reportar y sustituir». Guarda el reloj y el anillo.',
    dato: 'GS-101: el EPP se revisa visualmente antes de cada uso. En altura se prohíben las alhajas.',
  },
  senalizacion: {
    nombre: 'Señalización del área',
    objetivo: 'Coloca al menos 4 conos rodeando la escalera, a 2 m o más de su base.',
    pista:
      'Haz clic sobre el suelo, fuera del círculo rojo (2 m), repartiendo los conos por todos los lados de la escalera.',
    dato: 'GS-101: el perímetro mínimo es de 2 m, con cinta y conos reflectivos.',
  },
  entorno: {
    nombre: 'Evaluación del entorno',
    objetivo:
      'Define la altura del herraje: 5 m o más del suelo y 40 cm o más por debajo del secundario. Luego evalúa el clima.',
    pista:
      'Mueve el deslizador hasta que ambas condiciones estén en verde: 40 cm o más por debajo del secundario (medidos en vertical, así la distancia es de 40 cm o más en cualquier dirección) y 5 m o más de altura.',
    dato: 'Manual §6.2.8.8: la gaza va a 5 m mínimo del suelo y a 40 cm de las líneas secundarias.',
  },
  camion: {
    nombre: 'Bajar la escalera del camión',
    objetivo: 'Sube al techo con arnés y carrito, ancla la faja y baja la escalera con Andrey.',
    pista:
      'Orden: 1) conecta el carrito a tu argolla frontal (pecho), 2) sube con ▲, 3) ancla la faja al ojal amarillo del rack, 4) baja la escalera con la cuerda, 5) desciende con ▼.',
    dato: 'GS-101: todo trabajo a más de 1,80 m es trabajo en altura. El techo del camión está a 2,4 m.',
  },
  escalera: {
    nombre: 'Escalera: inspección, ángulo y amarre',
    objetivo: 'Inspecciona la escalera, apóyala a 75° y amárrala al poste en dos puntos.',
    pista: 'Usa el deslizador hasta ver «Prueba de brazos superada» (75°). Luego haz clic en los dos puntos de amarre.',
    dato: 'GS-101: la escalera se maneja entre dos, a 75°, amarrada al poste. Se prohíben los tres peldaños superiores.',
  },
  anticaidas: {
    nombre: 'Sistema anticaídas',
    objetivo: 'Ancla la cuerda sobre la cabeza, conecta el freno a tu argolla frontal y pide verificar tu conexión.',
    pista:
      'El anclaje correcto es la cuerda alrededor del poste, arriba de tu cabeza. El freno para cuerda va a la argolla frontal (pecho); la línea de vida de 0,90 m, a la dorsal. Pide a un compañero que revise tu conexión.',
    dato: 'GS-101: la línea de vida va preferiblemente sobre la cabeza y un compañero comprueba la conexión (conexión falsa).',
  },
  ascenso: {
    nombre: 'Ascenso con tres puntos de apoyo',
    objetivo: 'Sube hasta la zona verde. Si te pasas, baja con ▼.',
    pista:
      'Mantén ▲ para subir y ▼ para bajar. Detente en la zona verde y pulsa Espacio. Los peldaños rojos están prohibidos.',
    dato: 'GS-101: se sube de frente, con las manos libres y tres puntos de apoyo permanentes.',
  },
  faja: {
    nombre: 'Faja de posicionamiento',
    objetivo: 'Conecta los dos ganchos de la faja a las argollas D laterales del arnés.',
    pista: 'Elige las dos argollas D laterales (izquierda y derecha). El portaganchos plástico nunca es un anclaje.',
    dato: 'GS-101: no se conecta más de un gancho en el anillo D. El portaganchos solo guarda ganchos.',
  },
  tendido: {
    nombre: 'Tendido de la fibra',
    objetivo: 'Completa las labores del tendido siguiendo el manual y reacciona a los peligros con STOP.',
    pista: 'Cada labor cita una regla del manual. Si dudas, usa el radar (R) para ver los peligros del sitio.',
    dato: 'Manual MNO-DS-GE-001: flecha ≈ 1,5 % del vano, tensión máxima 250 kgf y radio de curvatura ≥ 20 veces el diámetro.',
  },
  cierre: {
    nombre: 'Descenso y orden del sitio',
    objetivo: 'Baja con tres puntos de apoyo, recoge la señalización y deja el sitio ordenado.',
    pista: 'Baja con ▼ hasta el suelo. Después, retiramos todo.',
    dato: 'GS-101: cada trabajador mantiene su sitio de trabajo limpio y ordenado.',
  },
};
const llegada = {
  nombre: 'Llegada: 3 conos grandes',
  objetivo:
    'Mira el tránsito y coloca 3 conos grandes del lado del camión que da a la calle, en orden: 1 atrás, 2 al medio y 3 adelante.',
  pista:
    'Espera una brecha segura antes de bajar a la calzada. El primer cono va atrás del camión, de cara al tránsito; luego al medio y adelante, dentro de las zonas naranjas.',
  dato: 'GS-101: al llegar al sitio, el vehículo se señaliza antes de cualquier labor, con intermitentes y conos del lado del tránsito.',
};
const TAREAS_PLANTEL = {
  'pl.charla': {
    nombre: 'Charla en el plantel',
    objetivo: 'Responde las preguntas de la charla antes de salir.',
    pista: 'La respuesta correcta suele ser la que protege a la cuadrilla.',
    dato: 'GS-101: toda actividad empieza planificando el trabajo y evaluando los riesgos.',
  },
  'pl.casillero': {
    nombre: 'Revisión del EPP y salida',
    objetivo:
      'Revisa el EPP pieza por pieza (lo dañado se cambia, el reloj se guarda) y equipa a los dos técnicos. El supervisor revisa en el portón.',
    pista:
      'Casco tipo II, barbiquejo de 4 puntos, anteojos, guantes dieléctricos + cuero, arnés, calzado y uniforme. Nada de reloj, anillos ni gorra.',
    dato: 'GS-101: casco ala ancha tipo II con barbiquejo de cuatro puntos y anteojos de seguridad.',
  },
  'pl.guantes': {
    nombre: 'Prueba de aire de los guantes',
    objetivo: 'Infla cada guante dieléctrico y descarta el que pierda aire.',
    pista: 'Mantén pulsado 3 segundos y observa: si pierde aire o salen burbujas, se descarta y se reemplaza.',
    dato: 'GS-101: los guantes aislantes se revisan a la vista y con prueba de aire antes de usarlos.',
  },
  'pl.carga': {
    nombre: 'Carga de materiales',
    objetivo: 'Carga en el camión todo lo que pide la orden de trabajo.',
    pista:
      'Bobina ADSS, escalera de fibra de vidrio de 28 pies (entre dos), conos y caja de herrajes. La escalera de aluminio no se usa con riesgo eléctrico.',
    dato: 'GS-101: límite de carga manual 25 kg (20 kg para trabajadoras). La escalera de 28 pies se traslada entre dos.',
  },
  'pl.manejo': {
    nombre: 'Conducción al sitio',
    objetivo: 'Maneja hasta el poste a 40 km/h o menos, sin celular, y estaciona sin bloquear el tránsito.',
    pista: 'Respeta el paso peatonal, mantén tu carril y estaciona dentro de la zona amarilla, pegado al cordón.',
    dato: 'GS-101: se conduce respetando la Ley de Tránsito; prohibido el celular al conducir.',
  },
  'pl.conos': {
    nombre: 'Estacionar y 3 conos grandes',
    objetivo:
      'Mira el tránsito y coloca 3 conos grandes del lado de la calle, en orden: 1 atrás, 2 al medio y 3 adelante.',
    pista:
      'Espera una brecha segura para bajar a la calzada. Conos en orden: 1 atrás (de cara al tránsito que viene), 2 al medio y 3 adelante del camión.',
    dato: 'GS-101: al estacionar en carreteras o caminos, hacerlo en un lugar seguro y señalizar.',
  },
};
const EPP_PLANTEL = [
  {
    id: 'casco',
    nombre: 'Casco ala ancha tipo II',
    icono: 'casco',
  },
  {
    id: 'barbiquejo',
    nombre: 'Barbiquejo de 4 puntos',
    icono: 'barbiquejo',
  },
  {
    id: 'lentes',
    nombre: 'Anteojos de seguridad',
    icono: 'lentes',
  },
  {
    id: 'guantes',
    nombre: 'Guantes dieléctricos + cuero',
    icono: 'guantes',
  },
  {
    id: 'arnes',
    nombre: 'Arnés de cuerpo completo',
    icono: 'arnes',
  },
  {
    id: 'botas',
    nombre: 'Calzado de seguridad',
    icono: 'botas',
  },
  {
    id: 'uniforme',
    nombre: 'Uniforme institucional',
    icono: 'uniforme',
  },
  {
    id: 'gorra',
    nombre: 'Gorra de tela',
    icono: 'gorra',
    prohibido: true,
  },
  {
    id: 'reloj',
    nombre: 'Reloj y anillo',
    icono: 'reloj',
    prohibido: true,
  },
];
const COMENTARIOS_EPP = {
  barbiquejo: [
    '¿Y el barbiquejo? Con este viento, ese casco va a llegar al sitio antes que ustedes.',
    'Sin barbiquejo, el casco sale volando en la primera agachada. Cuatro puntos, compañero.',
  ],
  lentes: [
    'Sin anteojos no salen. Ya sé que se ven guapos sin ellos, pero los ojos no tienen repuesto.',
    'Los anteojos no son para el sol: son para la viruta, el polvo y el latigazo de un cable.',
  ],
  gorra: ['Esa gorra está muy bonita para el fútbol del domingo. Aquí se usa casco tipo II.'],
  reloj: [
    '¿Reloj en altura? ¿Quieren saber la hora exacta del accidente? Al casillero.',
    'Anillo en la mano y cable en el poste… mala combinación. Guárdenlo.',
  ],
  falta: ['Les falta: {x}. El portón no se abre hasta que estén completos.'],
  ok: [
    '¡Así sí! Completos y revisados. ¡Buen viaje y despacio!',
    'Todo en orden. Recuerden: 40 km/h y el celular guardado.',
  ],
};
const items = [
  {
    id: 'bobina',
    ico: '🧵',
    nombre: 'Bobina de cable ADSS (UIT-T G.657.A2)',
    detalle: 'Unos 45 kg: se carga entre dos',
    necesario: true,
  },
  {
    id: 'escalera',
    ico: '🪜',
    nombre: '2 escaleras de fibra de vidrio de 28 pies',
    detalle: 'Se trasladan entre dos personas (una de repuesto)',
    necesario: true,
  },
  {
    id: 'conos',
    ico: '🦺',
    nombre: 'Conos reflectivos',
    detalle: '3 grandes para el camión + perímetro',
    necesario: true,
  },
  {
    id: 'herrajes',
    ico: '🧰',
    nombre: 'Caja de herrajes',
    detalle: 'Gazas, preformados de colores y tecle (pull-lift)',
    necesario: true,
  },
  {
    id: 'aluminio',
    ico: '🔩',
    nombre: 'Escalera de aluminio',
    detalle: 'Más liviana…',
    necesario: false,
  },
];
const PREGUNTA_TRANSITO = {
  titulo: 'Para pasar la fibra al otro lado de la avenida, ¿cómo se controla el tránsito?',
  opciones: [
    {
      t: 'Conos de transición en ambos sentidos y un banderero con paleta ALTO/SIGA por cada sentido',
      ok: true,
    },
    {
      t: 'Pasamos corriendo con la guía cuando no venga nadie',
      ok: false,
    },
    {
      t: 'Un solo compañero hace señas con la mano desde la acera',
      ok: false,
    },
    {
      t: 'Dejamos las luces del camión encendidas: con eso basta',
      ok: false,
    },
  ],
  explicacion:
    'En zonas de tráfico denso la cuadrilla se conforma con el personal necesario, se señaliza el área y una persona regula el tránsito de vehículos en cada sentido. El cable debe quedar a 5 m o más sobre la calzada.',
};
const TAREAS_DUCTO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'La respuesta correcta suele ser la que protege a la cuadrilla.',
    dato: 'GS-101: planificar el trabajo y evaluar los riesgos del entorno.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo: 'Inspecciona cada pieza antes de usarla. Si tiene defecto, reporta y sustituye.',
    pista: 'Inspecciona todo; lo dañado se reporta y se sustituye. Guarda el reloj y el anillo.',
    dato: 'GS-101: el EPP se revisa visualmente antes de cada uso.',
  },
  senalizacion: {
    nombre: 'Señalización del registro',
    objetivo: 'Rodea el registro con conos a 2 m o más: señalización vial y peatonal.',
    pista: 'Haz clic en el suelo alrededor del registro, repartiendo los conos por todos los lados.',
    dato: 'Manual §6.2.1.1: todo personal que intervenga en registros asegura el perímetro con señalización vial y peatonal.',
  },
  abrir: {
    nombre: 'Abrir y ventilar el registro',
    objetivo: 'Abre la tapa de forma segura y espera la ventilación antes de entrar.',
    pista: 'La tapa se levanta con la herramienta, entre dos. Un espacio confinado puede tener gases o poco oxígeno.',
    dato: 'GS-101: un espacio confinado puede acumular contaminantes tóxicos o tener poco oxígeno.',
  },
  limpieza: {
    nombre: 'Limpieza del registro',
    objetivo: 'Usa el EPP para aguas residuales y extrae el agua y el sedimento.',
    pista: 'Aguas negras: traje tipo Tyvek, guantes y botas de hule, y mascarilla para gases.',
    dato: 'Manual §6.2.1.1: se extrae el agua, sedimento y escombro sin dañar los cables existentes.',
  },
  ingreso: {
    nombre: 'Ingreso al registro',
    objetivo: 'Baja con la escalera metálica y tres puntos de apoyo; Andrey queda afuera.',
    pista: 'Mantén ▼ para bajar. Siempre un compañero afuera, atento.',
    dato: 'Manual §6.2.1.1: el ingreso se hace con escalera metálica (se recomienda de 30 cm × 3 m).',
  },
  ducto: {
    nombre: 'Selección del ducto',
    objetivo: 'Elige un ducto libre, probado por soplado y sin cables de cobre.',
    pista: 'Descarta el ducto con cobre, el obstruido y el que ya tiene fibra con riesgo de cruces.',
    dato: 'Manual §6.2.1.3: no se recomienda cobre y fibra en el mismo ducto; se verifica la continuidad mediante soplado.',
  },
  halado: {
    nombre: 'Halado del cable',
    objetivo: 'Hala el cable por el ducto con su guía, sin tirones y sin curvas cerradas.',
    pista: 'Radio mínimo: 20 veces el diámetro. Deja también una guía para el futuro.',
    dato: 'Manual §6.2.1.2: con el cable se coloca adicionalmente una guía para el halado de cables en el futuro.',
  },
  reserva: {
    nombre: 'Reserva y calcomanías',
    objetivo: 'Deja el rollo de reserva de 28 a 35 m y coloca las 3 calcomanías reflectivas.',
    pista: 'Reserva entre 28 y 35 m. Calcomanías: a la entrada, en la parte recta del rollo y a la salida.',
    dato: 'Manual §6.2.7: en los registros, la reserva mínima es de 28 m y la máxima de 35 m, con 3 calcomanías.',
  },
  salida: {
    nombre: 'Salida y cierre de la tapa',
    objetivo: 'Sube con tres puntos de apoyo y cierra la tapa asegurada.',
    pista: 'Mantén ▲ hasta arriba. La tapa se coloca con sus dispositivos de seguridad.',
    dato: 'Manual §6.2.5: se reinstalan los dispositivos de seguridad de la tapa; si faltan o están dañados, se reporta.',
  },
  orden: {
    nombre: 'Orden del sitio',
    objetivo: 'Retira la señalización y deja el sitio limpio.',
    pista: 'Recoge los conos cuando la tapa ya esté asegurada.',
    dato: 'GS-101: cada trabajador mantiene su sitio de trabajo limpio y ordenado.',
  },
};
const TAREAS_TECHO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'La respuesta correcta suele ser la que protege a la cuadrilla.',
    dato: 'GS-101 §5.6.7 (pág. 32): mantener comunicación constante entre los trabajadores.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo:
      'Revisa cada pieza. En techos: arnés de cuerpo completo de al menos cuatro puntos, línea de vida de 0,90 m y casco con barbiquejo.',
    pista: 'Inspecciona todo; lo dañado se reporta y se sustituye.',
    dato: 'GS-101 §5.6.7 (pág. 30): el equipo de protección para techos, incluidos el casco de ala ancha con barbiquejo y los anteojos.',
  },
  evaluar: {
    nombre: 'Evaluar el techo desde el piso',
    objetivo: 'Decide si se puede subir con el clima de hoy y marca lo que hay que identificar desde el piso.',
    pista: 'Láminas plásticas, de policarbonato y tragaluces se identifican desde el piso, antes de subir.',
    dato: 'GS-101 §5.6.7 i (pág. 32): identificar desde el piso las láminas plásticas, de policarbonato celular o tragaluces antes de subir.',
  },
  escalera: {
    nombre: 'Escalera: lugar, sostén y sobrepaso',
    objetivo:
      'Apoya la escalera en el lugar más seguro, cerca de la acometida. Sin amarre seguro, un compañero la sostiene. Sobrepasa la estructura 1 m o más.',
    pista: 'Mientras alguien esté sobre la escalera, nadie la mueve ni la extiende; solo sube un trabajador.',
    dato: 'GS-101 §5.6.7 a–c (pág. 30): lugar más seguro cerca de la acometida, y sobrepaso de 1 metro o tres peldaños si no hay amarre seguro.',
  },
  senalizacion: {
    nombre: 'Señalización del área',
    objetivo: 'Rodea la base de la escalera con al menos 4 conos a 2 m o más, por todos los lados.',
    pista: 'Haz clic en el suelo fuera del círculo rojo. La cinta se pone cuando el área quede cerrada.',
    dato: 'GS-101 §5.6.4 g (págs. 22–23): perímetro mínimo de 2 m alrededor de la escalera, con cintas y conos.',
  },
  anclaje: {
    nombre: 'Sin anclaje en el techo',
    objetivo:
      'En el techo no hay dónde asegurarse: amarra la escalera con la cuerda de 12 m para usarla como línea de vida.',
    pista: 'Cuerda de 12 m: nudo alondra al último peldaño de la parte fija y nudo 8 al primer peldaño con tensión.',
    dato: 'GS-101 §5.6.7 f (págs. 30–31): si no hay posibilidad de asegurarse en el techo, la escalera se amarra con la cuerda de 12 m y se usa como línea de vida.',
  },
  ascenso: {
    nombre: 'Subida con tres puntos de apoyo',
    objetivo: 'Sube con tres puntos de apoyo, con la cuerda de la escalera como línea de vida.',
    pista: 'Mantén ▲ para subir. Mueve un miembro a la vez y detente en la zona verde.',
    dato: 'GS-101 §5.6.7 f (pág. 31): la cuerda amarrada a la escalera sirve como línea de vida para ascender y descender.',
  },
  ruta: {
    nombre: 'Recorrido por el techo',
    objetivo:
      'Marca la ruta hasta el punto de trabajo por los clavadores y los lugares céntricos, sin pisar láminas translúcidas.',
    pista: 'Las láminas plásticas, de policarbonato y los tragaluces se ven desde el piso: no se pisan.',
    dato: 'GS-101 §5.6.7 h–i (pág. 32): caminar por los clavadores y los lugares más céntricos; no pararse en láminas plásticas visibles.',
  },
  trabajo: {
    nombre: 'Trabajo en el techo',
    objetivo:
      'Al llegar al techo, aléjate al menos 1 m del borde antes de quitarte el equipo de altura. Luego coloca la acometida.',
    pista: 'Antes de retirar la línea de vida, aléjate del borde.',
    dato: 'GS-101 §5.6.7 g (pág. 31): se retira como mínimo a 1 metro del borde; solo entonces puede retirar su equipo de altura.',
  },
  descenso: {
    nombre: 'Descenso anclado',
    objetivo: 'Vuelve a colocarte el equipo y baja anclado a la línea vertical de la escalera.',
    pista: 'Mantén ▼ para bajar. Un miembro a la vez.',
    dato: 'GS-101 §5.6.7 g (pág. 31): al terminar, se coloca todo igual y se desciende anclado a la línea vertical de la escalera.',
  },
  orden: {
    nombre: 'Orden del sitio',
    objetivo: 'Guarda la escalera entre dos, retira los conos y deja el sitio limpio.',
    pista: 'Los conos se recogen al final, con la escalera ya guardada.',
    dato: 'GS-101 · Lineamientos en seguridad general: sitio de trabajo limpio y ordenado.',
  },
};
const DISTANCIAS_MINIMAS = {
  primaria: 0.8,
  secundario: 0.4,
  neutro: 0.8,
  tabla4: 0.8,
  tolerancia: 0.05,
};
const DISTANCIAS_SITIO = {
  primaria: 0.62,
  secundario: 1.2,
  neutro: 1.3,
  sobreSecundario: false,
  contacto: false,
};
const TAREAS_MEDIA = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre líneas energizadas.',
    pista: 'Ante la duda con una línea eléctrica, la respuesta correcta es la que pide a personal calificado.',
    dato: 'GS-101 §5.6.9 a) y c): capacitación especializada en riesgos eléctricos y consulta ante cualquier duda.',
  },
  epp: {
    nombre: 'EPP para trabajo cerca de líneas energizadas',
    objetivo: 'Elige el equipo completo que exige el GS-101 para trabajar cerca de líneas energizadas.',
    pista:
      'La lista es del GS-101 §5.6.9: arnés, línea de vida, faja, freno, guantes dieléctricos, casco, anteojos, ropa y calzado.',
    dato: 'GS-101 §5.6.9 h): la lista de EPP de proximidad incluye guantes dieléctricos. §5.3.4 e): las clases 00 (500 V) y 0 (1000 V) son para baja tensión.',
  },
  identificar: {
    nombre: 'Identificar la red del poste',
    objetivo: 'Reconoce qué línea es la de media tensión antes de actuar.',
    pista: 'La fase elevada siempre va a un banco de transformadores.',
    dato: 'GS-101 §5.6.9 c) y observación 2: la fase elevada siempre está conectada a un banco de transformadores.',
  },
  senalizar: {
    nombre: 'Señalizar la zona a nivel de suelo',
    objetivo: 'Marca el límite de la zona restringida a nivel de suelo.',
    pista: 'Conos, cinta preventiva o banderines.',
    dato: 'GS-101 §5.6.9 g): la zona se señaliza para precisar el límite de la zona restringida.',
  },
  medir_primaria: {
    nombre: 'Medir: cable de telecomunicaciones a la línea primaria',
    objetivo: 'Estira la cinta métrica desde el cable de telecomunicaciones hasta la línea primaria de media tensión.',
    pista: 'Lleva la punta de la cinta hasta la línea primaria, sin tocarla.',
    dato: 'GS-101 §5.6.9 f): menos de 80 cm de la primaria MT no se trabaja.',
  },
  medir_secundaria: {
    nombre: 'Medir: secundario y neutro',
    objetivo: 'Mide la distancia del cable de telecomunicaciones al secundario y al neutro.',
    pista: 'Secundario: 40 cm como mínimo. Neutro: 80 cm como mínimo.',
    dato: 'GS-101 §5.6.9 b): 40 cm al secundario y 80 cm al neutro.',
  },
  decision: {
    nombre: 'Decidir con las medidas',
    objetivo: 'Con las medidas, decide si se continúa, se pide criterio o se suspende.',
    pista: 'Compara cada medida con su mínimo. Una sola distancia insuficiente cambia la decisión.',
    dato: 'GS-101 §5.6.9 b) y f): sin cumplir las distancias se pide criterio; con la primaria a menos de 80 cm se suspende.',
  },
  coordinar: {
    nombre: 'Coordinar con la distribuidora',
    objetivo: 'Actúa según la decisión: coordina la desconexión o pide el criterio que corresponda.',
    pista: 'La desconexión la coordina la empresa de distribución eléctrica, no la cuadrilla.',
    dato: 'GS-101 §5.6.9 f): la desconexión del circuito se coordina con la empresa de distribución durante el trabajo.',
  },
  escalera: {
    nombre: 'Escalera no conductora',
    objetivo: 'Elige la escalera para trabajar cerca de la línea.',
    pista: 'La escalera de aluminio no sirve donde hay riesgo eléctrico.',
    dato: 'GS-101 §5.1 d) (p. 9): escalera dieléctrica, sin sujetarse de estructuras metálicas. §5.6.4 q) (p. 23): las escaleras de abrir son de fibra de vidrio.',
  },
  evento: {
    nombre: 'Un compañero se acerca',
    objetivo: 'Andrey se acerca a la zona de la línea. Decide qué haces.',
    pista: 'Quien no está calificado no cruza el límite sin una persona calificada que lo acompañe.',
    dato: 'GS-101 §5.2 w): las personas no calificadas no cruzan el límite a menos que estén acompañadas.',
  },
  trabajo: {
    nombre: 'Trabajar a distancia segura',
    objetivo: 'Indica la distancia mínima que se mantiene de la línea primaria durante el tendido.',
    pista: 'Mira la tabla de distancias por nivel de tensión (Tabla N° 4).',
    dato: 'GS-101 §5.6.9 e), Tabla N° 4: más de 1 kV hasta 33 kV, 0,80 m.',
  },
  cierre: {
    nombre: 'Cierre del sitio',
    objetivo: 'Revisa el sitio y deja la cuadrilla lista para salir.',
    pista: 'Revisa que la zona señalizada y el equipo estén en orden.',
    dato: 'GS-101 §5.6.9 g): la señalización de la zona se mantiene durante el trabajo.',
  },
};
const PREGUNTAS_N5 = PREGUNTAS.filter(a => a.n === 5);
const TAREAS_POSTE = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'La respuesta correcta suele ser la que protege a la cuadrilla.',
    dato: 'GS-101 §5.6.3: el encargado verifica el ascenso antes de iniciar.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo: 'Revisa cada pieza antes de usarla. Si tiene defecto, reporta y sustituye.',
    pista: 'Inspecciona todo; lo dañado se reporta y se sustituye.',
    dato: 'GS-101 §5.6.1: equipo para trabajo en postes (casco de ala ancha tipo II con barbiquejo, anteojos, guantes…).',
  },
  demarcacion: {
    nombre: 'Demarcación de la zona',
    objetivo: 'Responde cómo delimitas la zona antes de inspeccionar el poste.',
    pista: 'Cinta amarilla, conos reflectivos y/o rotulación.',
    dato: 'GS-101 §5.6.2: cinta amarilla de precaución, conos reflectivos y/o rotulación.',
  },
  anterior: {
    nombre: 'Inspección: poste anterior',
    objetivo: 'Revisa el poste anterior. Toca cada falla visible, clasifícala y da tu veredicto.',
    pista: 'Mira el fuste, la base y la parte alta. Toca la zona dañada para clasificarla.',
    dato: 'GS-101 §5.6.3: la inspección incluye el poste anterior, el posterior, el local y el tendido entre postes.',
  },
  local: {
    nombre: 'Inspección: poste local',
    objetivo: 'Revisa el poste donde se va a subir. Andrey quiere subir ya.',
    pista: 'Ningún elemento se da por bueno sin inspeccionarlo: sube solo si todos están aptos.',
    dato: 'GS-101 §5.6.3: el encargado verifica y asegura el ascenso antes de iniciar la actividad.',
  },
  posterior: {
    nombre: 'Inspección: poste posterior',
    objetivo: 'Revisa el poste posterior. Toca cada falla visible, clasifícala y da tu veredicto.',
    pista: 'Revisa la inclinación y el fuste de madera, sobre todo cerca de la base.',
    dato: 'GS-101 §5.6.3 (c y g): poste inclinado; madera fisurada, quemada o podrida.',
  },
  tendido: {
    nombre: 'Inspección: tendido entre postes',
    objetivo: 'Revisa el tendido entre postes y da tu veredicto.',
    pista: 'Si no ves una falla en el tendido, el veredicto es apto.',
    dato: 'GS-101 §5.6.3: la inspección incluye el tendido entre postes.',
  },
  dictamen: {
    nombre: 'Decisión: subir o reportar',
    objetivo: 'Con lo que revisaste, decide si se sube o si se reporta sin trabajar.',
    pista: 'Basta una falla evidenciada para no realizar el trabajo.',
    dato: 'GS-101 §5.6.3: si se evidencia alguna falla, no se realiza el trabajo.',
  },
  accion: {
    nombre: 'Reporte a la jefatura',
    objetivo: 'Elige cómo se hace el reporte.',
    pista: 'El reporte es inmediato, no al final de la jornada.',
    dato: 'GS-101 §5.6.3: el reporte a la jefatura se realiza de manera inmediata.',
  },
  cierre: {
    nombre: 'Cierre del sitio',
    objetivo: 'Retira la señalización y deja el sitio en orden.',
    pista: 'Recoge la cinta y los conos al final.',
    dato: 'GS-101 §5.6.2: la demarcación delimita la zona de trabajo.',
  },
};
const TAREAS_PODA = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'La respuesta correcta suele ser la que protege a la cuadrilla.',
    dato: 'GS-101 §5.4 e) (p. 18): en poda de árboles la cuadrilla no puede ser menor de dos personas.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP de poda',
    objetivo: 'Revisa cada una de las ocho piezas que pide la norma. Lo que tenga defecto no se usa.',
    pista: 'Las mangas sueltas pueden enredarse en la motosierra o en la rama.',
    dato: 'GS-101 §5.6.10 e) (pp. 38–39): careta, lentes, protección auditiva, cuerdas, casco con barbiquejo, guantes mecánicos, ropa y calzado institucionales.',
  },
  planificar: {
    nombre: 'Planificación y factores de riesgo',
    objetivo:
      'Valora con el grupo el árbol, el terreno, el clima, la gente, los insectos, el tránsito y la red. Luego busca el factor de riesgo en la copa.',
    pista: 'Un avispero se ve en la copa: nadie se pone debajo.',
    dato: 'GS-101 §5.6.10 h) (p. 39): planificación previa, con insectos como abejas, avispas y hormigas bala. No se sube al árbol (f).',
  },
  lineas: {
    nombre: 'Redes y ramas: cuál se corta',
    objetivo:
      'Identifica las redes energizadas y la rama sobre la línea. Esa rama no se corta: se coordina. Elige la rama que sí se corta con procedimiento.',
    pista: 'Todas las líneas eléctricas se consideran activas.',
    dato: 'GS-101 §5.6.10 b) y m) (pp. 38 y 40): las ramas sobre la línea no se cortan; se informa al Ejecutor del Proceso.',
  },
  senalizar: {
    nombre: 'Señalización del pie del árbol',
    objetivo:
      'Coloca al menos 4 conos en el pasto alrededor del pie del árbol y cierra con cinta. Regula el paso de la acera.',
    pista: 'Los conos van en el pasto, no en la acera.',
    dato: 'GS-101 §5.6.10 n) (p. 40): señalizar el área de trabajo y advertir a terceros.',
  },
  revisar: {
    nombre: 'Persona y equipo',
    objetivo: 'Decide quién opera la motosierra según su estado y revisa el equipo de poda.',
    pista: 'Cansancio o medicamentos que alteran la conciencia: no se opera maquinaria.',
    dato: 'GS-101 §5.6.10 g) y p) (pp. 39–40): no operar maquinaria cansado y revisar el equipo antes de iniciar.',
  },
  trayectoria: {
    nombre: 'Línea de fuego',
    objetivo: 'Elige la dirección de caída hacia el pasto libre y dónde se para cada persona: fuera de la zona roja.',
    pista: 'La zona roja es la trayectoria de la rama. Nadie se para ahí.',
    dato: 'GS-101 §5.6.10 o) y q) (p. 40): valorar la trayectoria de caída, el viento y la vegetación.',
  },
  cuerdas: {
    nombre: 'Cuerda de control',
    objetivo: 'Ata la cuerda de control a la rama y sujétala desde el suelo, del lado contrario a la caída.',
    pista: 'La cuerda evita que la rama cambie de dirección al caer.',
    dato: 'GS-101 §5.6.10 r) (p. 40): cuerdas de trabajo para evitar que la rama cambie de dirección.',
  },
  escape: {
    nombre: 'Ruta de escape',
    objetivo: 'Marca con dos clics en el pasto la ruta de escape, fuera de la zona de caída.',
    pista: 'Quien corta identifica la ruta antes de cortar.',
    dato: 'GS-101 §5.6.10 s) (p. 40): ruta de escape identificada por quien realiza el corte.',
  },
  corte: {
    nombre: 'Corte de la rama',
    objetivo:
      'Revisa la distancia, el viento y la vegetación. Corta con la cuerda de control y deja a todos fuera de la zona roja.',
    pista: 'Si alguien queda en la zona roja al cortar, es falta.',
    dato: 'GS-101 §5.6.10 k) y t) (pp. 39–40): las distancias valen también para las ramas, y las mangas sueltas se enredan en la motosierra.',
  },
  evento: {
    nombre: 'Peatón en la zona de caída',
    objetivo: 'Si una persona entra en la zona de caída, detén la labor con STOP.',
    pista: 'STOP con la tecla X o con el botón de la pantalla.',
    dato: 'GS-101 §5.6.10 n) y o) (p. 40): advertir a terceros y regular el paso de personas.',
  },
  residuos: {
    nombre: 'Residuos y lección del caso',
    objetivo: 'Recoge la rama caída. Luego revisa la lección del caso real.',
    pista: 'Los residuos no quedan en la acera ni en la calle.',
    dato: 'GS-101 §5.6.10 u) (p. 40): recolección de los residuos para no generar riesgo al personal ni a terceros.',
  },
};
const TAREAS_GALERIA = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora.',
    pista: 'Una galería es un espacio confinado: la respuesta correcta protege a quien entra.',
    dato: 'GS-101 · Términos: espacio confinado; §5.3.1 c) barbiquejo en espacios confinados.',
  },
  epp: {
    nombre: 'Inspección del EPP',
    objetivo: 'Revisa cada pieza de la lista propuesta. Lo que tenga defecto no se usa.',
    pista: 'Un respirador con filtros saturados no protege.',
    dato: 'GS-101 §5.3 (uso de EPP); §5.3.3 f) (respiradores con filtros en lugares de escasa ventilación).',
  },
  autorizar: {
    nombre: 'Aviso y autorización',
    objetivo:
      'Antes de tocar los cables existentes, avisa al Centro de Operaciones y gestiona la autorización en SASET.',
    pista: 'Si hay fibras en operación, la autorización es obligatoria.',
    dato: 'Manual MNO-DS-GE-001 · §4.1.6 y §4.1.7.',
  },
  acceso: {
    nombre: 'Acceso y compañero',
    objetivo: 'Delimita la tapa con señalización y ubica al compañero afuera, junto a la tapa.',
    pista: 'Nadie baja sin un compañero afuera atento.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.1.1 a) (perímetro señalizado); GS-101 §5.4 c) (cuadrillas de mínimo dos personas).',
  },
  ingreso: {
    nombre: 'Detector y bajada',
    objetivo:
      'Revisa el detector antes de bajar: si suena, no se entra. Luego baja por la escalera metálica, de frente y con tres puntos de apoyo.',
    pista: 'El detector manda: con alarma no se avanza.',
    dato: 'GS-101 · Términos: espacio confinado (la fuente no describe el procedimiento de atmósfera: duda). Manual MNO-DS-GE-001 · §6.2.1.1 c).',
  },
  ruta: {
    nombre: 'Ruta sin dañar cables',
    objetivo:
      'Revisa la galería: no dañes los cables existentes y reubica (no quites) las fijaciones si hay cobre en servicio.',
    pista: 'Hay cobre en servicio: es el cable que no se puede tocar.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.1.1 a), §6.2.2 (radio de curvatura) y §6.2.7.2.',
  },
  pletinas: {
    nombre: 'Pletinas de 20 cm',
    objetivo: 'Fija el cable con pletinas pequeñas de 20 cm, empezando por el centro del tramo.',
    pista: 'Del centro hacia afuera: el cable no queda suelto.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.7.1 b), d) y e).',
  },
  rollo: {
    nombre: 'Rollo de reserva',
    objetivo:
      'Elige la pared opuesta al MDF, a la mayor altura posible, junto al rollo existente, y deja entre 20 y 25 m.',
    pista: 'En la pared del MDF hay que dejar 50 cm libres desde los ductos.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.7 b), c), d), g) y h).',
  },
  placas: {
    nombre: 'Placas de identificación',
    objetivo: 'Rotula el cable: origen y destino, fabricante y fibras, y dos placas en el rollo de reserva.',
    pista: 'Primero la central de origen, después la de destino.',
    dato: 'Manual MNO-DS-GE-001 · §6.4.2.3 a) y e).',
  },
  sellado: {
    nombre: 'Sellado de ductos',
    objetivo: 'Sella los ductos que salen del MDF con el material indicado.',
    pista: 'La espuma debe ser reentrable y no dañar la cubierta de los cables.',
    dato: 'Manual MNO-DS-GE-001 · Anexo 1 (material para sellado de ductos y subductos).',
  },
  salida: {
    nombre: 'Salida y orden',
    objetivo: 'Sube por la escalera, asegura la tapa con sus dispositivos y retira la señalización al final.',
    pista: 'La señalización se retira solo después de asegurar la tapa.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.5 (dispositivos de seguridad de las tapas); GS-101 §5.2 u) (carga manual: 25 kg, 20 kg para una trabajadora).',
  },
};
const TAREAS_ERI = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las tres preguntas del GS-101 sobre emergencias en altura.',
    pista: 'Las respuestas salen del GS-101 §5.7.',
    dato: 'Las preguntas de esta jornada están en revisión por Salud Ocupacional.',
  },
  planificar: {
    nombre: 'Planificación: equipo ERI',
    objetivo: 'Confirma el equipo ERI, el botiquín y el rescate vertical antes de subir.',
    pista: 'Lo que el GS-101 pide antes de cualquier trabajo en altura.',
    dato: 'Trabajos de más de 12 m: muy críticos, con sistema de rescate en el sitio y persona competente (GS-101 §5.7 d).',
  },
  epp: {
    nombre: 'Equipo de altura',
    objetivo: 'Revisa el casco, los lentes y el arnés. Si una pieza tiene daño, no se usa.',
    pista: 'Cada pieza se revisa a la vista antes de colocarla.',
    dato: 'El equipo se revisa antes de cada uso (GS-101).',
  },
  kit: {
    nombre: 'Kit de rescate y botiquín',
    objetivo: 'Confirma qué lleva el kit: botiquín básico y equipo de rescate vertical.',
    pista: 'Cuerdas de seguridad, mosquetones y pull-lift.',
    dato: 'El contenido exacto del botiquín está en revisión (PENDIENTES_SST.md).',
  },
  sistema: {
    nombre: 'Sistema contra caídas',
    objetivo: 'Encuentra el componente dañado del sistema contra caídas y repórtalo antes de subir.',
    pista: 'Revisa la línea de vida de la escalera.',
    dato: 'El deterioro de los sistemas contra caídas se reporta (GS-101 §5.7 c).',
  },
  observar: {
    nombre: 'Trabajo con compañero',
    objetivo: 'Elige qué hace el compañero mientras tú trabajas en la escalera.',
    pista: 'Sin amarre seguro, un compañero sostiene la escalera.',
    dato: 'Sin amarre seguro, un compañero sostiene la escalera (GS-101 §5.6.7 c).',
  },
  caida: {
    nombre: 'Compañero caído',
    objetivo: 'Tu compañero cayó de la escalera. Decide qué haces primero.',
    pista: 'Suspende la labor y mira el área antes de moverte.',
    dato: 'Las actividades se suspenden de inmediato (GS-101 §5.7 c).',
  },
  despejar: {
    nombre: 'Despejar el área',
    objetivo: 'Saca de la zona roja a las personas que estén dentro.',
    pista: 'Haz clic en la persona que está dentro de la zona roja.',
    dato: 'Se despeja completamente el área del accidente (GS-101 §5.7 a).',
  },
  distancia: {
    nombre: 'Distancia segura',
    objetivo: 'Decide cómo te acercas al compañero caído.',
    pista: 'Antes de acercarte, revisa el área y tu protección.',
    dato: 'Distancia prudente y segura; comprobar el área antes de acercarse (GS-101 §5.7 b y g).',
  },
  llamar: {
    nombre: 'Llamada al 9-1-1',
    objetivo: 'Marca lo que le dices a quien atiende el 9-1-1.',
    pista: 'Dónde estás, qué pasó y cómo está la persona.',
    dato: 'La ayuda se pide al 9-1-1 (GS-101 §5.7 e).',
  },
  victima: {
    nombre: 'La persona caída',
    objetivo: 'Decide qué haces con la persona que está en el suelo.',
    pista: 'No se mueve a la víctima salvo por razón de seguridad.',
    dato: 'No mover a la víctima salvo razón de seguridad (GS-101 §5.7 d).',
  },
  terceros: {
    nombre: 'Personas externas',
    objetivo: 'Responde a la persona que llama por teléfono.',
    pista: 'Solo la dirección o el personal autorizado da información.',
    dato: 'Ningún trabajador informa a personas externas (GS-101 §5.7 h).',
  },
  reportar: {
    nombre: 'Reporte del accidente',
    objetivo: 'Reporta el accidente y decide qué pasa con el equipo de la caída.',
    pista: 'Formulario F07-GS-52, antes de terminar la jornada.',
    dato: 'El equipo que sufrió una caída libre queda fuera de servicio (GS-101 §5.5 n).',
  },
  cierre: {
    nombre: 'Lección del caso',
    objetivo: 'Escucha la lección del caso real del ICE y cómo llegó la ayuda.',
    pista: 'Compara lo que pasó con lo que hiciste en esta jornada.',
    dato: 'Basado en un caso real del ICE (2026).',
  },
};
const TAREAS_VIAL = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las tres preguntas de la monitora sobre manejo defensivo y conducción.',
    pista: 'Manejar a la defensiva es evitar accidentes a pesar de lo que hagan los demás.',
    dato: 'El 90 % de los accidentes viales tiene origen en el factor humano (capacitación Seguridad Vial 2026, diap. 13).',
  },
  aptitud: {
    nombre: '¿Quién maneja hoy?',
    objetivo: 'Decide quién conduce el camión: permiso del ICE y en condiciones de manejar.',
    pista: 'Un medicamento que da sueño no es compatible con conducir.',
    dato: 'GS-101 §5.8 a) y r): solo con permiso del ICE; nada de alcohol, drogas ni medicamentos que causen somnolencia.',
  },
  revision: {
    nombre: 'Revisión del camión',
    objetivo: 'Da la vuelta al camión y revisa cada parte de la lista antes de salir.',
    pista: 'Revisa todo, aunque vayan tarde: el daño que no ves es el que te saca de la carretera.',
    dato: 'Los nueve mínimos de seguridad vehicular se revisan todos los días antes de salir (capacitación, diap. 51–52).',
  },
  reportar: {
    nombre: 'Reportar el daño',
    objetivo: 'El supervisor pide salir ya. Decide qué haces con el daño que encontraste.',
    pista: 'Un daño que se oculta puede producir un accidente.',
    dato: 'GS-101 §5.8 q): reportar los daños que se observen; no ocultarlos.',
  },
  cabina: {
    nombre: 'La cabina',
    objetivo: 'Marca lo que hay que corregir en la cabina antes de arrancar.',
    pista: 'Lo que va suelto en un frenazo se vuelve proyectil.',
    dato: 'GS-101 §5.8 g) y h): asegurar la carga y nada suelto en el tablero.',
  },
  manejo: {
    nombre: 'Manejo hasta el sitio',
    objetivo: 'Conduce hasta el sitio sin prisa: respeta el límite, no uses el celular y estaciona junto al poste.',
    pista: 'Llegar tarde se arregla; un accidente, no.',
    dato: 'La prisa produce errores: no revisar el vehículo y exceso de velocidad (capacitación, diap. 17).',
  },
  conos: {
    nombre: 'Conos y línea de fuego',
    objetivo: 'Mira el tránsito y coloca los 3 conos grandes del lado de la calle.',
    pista: 'No bajes a la calzada hasta que haya una brecha segura.',
    dato: 'Entrar en la línea de fuego es uno de los errores que producen los estados (capacitación, diap. 30).',
  },
  cierre: {
    nombre: 'Lección del caso',
    objetivo: 'Escucha la lección del caso real y relaciona el estado con los errores.',
    pista: 'La prisa fue el estado; los errores vinieron después.',
    dato: 'Basado en un caso real del ICE (2026).',
  },
  antes: {
    nombre: 'Antes de arrancar con lluvia',
    objetivo: 'Revisa lo que más pesa con lluvia: escobillas, luces y llantas.',
    pista: 'Con lluvia, ver y agarrarse al piso es todo.',
    dato: 'Parabrisas, escobilla, llantas y luces están entre los nueve mínimos (capacitación, diap. 51–52).',
  },
  tramo1: {
    nombre: 'Carretera con lluvia',
    objetivo: 'Conduce con el piso mojado: baja la velocidad y deja distancia.',
    pista: 'Con el piso mojado el camión tarda más en frenar.',
    dato: 'GS-101 §5.8 p): en caminos mojados, bajar la velocidad y manejar con cuidado.',
  },
  triangulos: {
    nombre: 'Poca visibilidad',
    objetivo: 'La lluvia se cierra: decide qué haces y, si te detienes, coloca los triángulos.',
    pista: 'Si la falta de visibilidad es excesiva, se detiene el vehículo a un costado.',
    dato: 'Capacitación, diap. 40; GS-101 §5.8 e): estacionar en lugar seguro y señalizar.',
  },
  tramo2: {
    nombre: 'Derrumbe en la vía',
    objetivo: 'Sigue la ruta con calma y decide qué haces ante el derrumbe.',
    pista: 'No rebases a ciegas ni te metas al carril contrario.',
    dato: 'Los derrumbes son una sub-causa de la lluvia (capacitación, diap. 38).',
  },
  fatiga: {
    nombre: 'Cansancio al volante',
    objetivo: 'Después de un día largo sientes sueño: decide qué haces.',
    pista: 'Detenerte, bajarte y caminar; y ceder el volante si vas acompañado.',
    dato: 'GS-101 §5.8 m).',
  },
  reporte: {
    nombre: 'Reporte del daño',
    objetivo: 'El camión golpeó un hueco. Decide si reportas el daño.',
    pista: 'Los daños se reportan, no se ocultan.',
    dato: 'GS-101 §5.8 q).',
  },
  leccion: {
    nombre: 'Lección del día',
    objetivo: 'Cierra con el resumen del estado «cansancio» y sus errores.',
    pista: 'El cansancio produce errores: ojos y mente fuera de la tarea.',
    dato: 'Capacitación Seguridad Vial 2026, diap. 22–26.',
  },
};
const TAREAS_ATS = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre el ATS y la planificación de SST.',
    pista: 'El ATS se hace antes de empezar y con todos.',
    dato: 'GS-31 §5.2.4 (p. 10): el ATS se hace antes de la ejecución diaria, con todos los trabajadores.',
  },
  pizarra: {
    nombre: 'ATS: la pizarra',
    objetivo: 'Decide cuándo y con quién se hace el ATS y qué se anota en la pizarra.',
    pista: 'Obra, fecha, personal, actividades numeradas y herramientas.',
    dato: 'Liderazgo en seguridad, diap. 45–47: la pizarra del ATS se completa en el lugar de trabajo y con todos.',
  },
  muerte: {
    nombre: 'Factores de muerte',
    objetivo: 'Marca los factores de muerte del trabajo de hoy y decide qué sigue.',
    pista: 'Tránsito, altura, objetos que caen, electricidad y un camión en retroceso.',
    dato: 'Liderazgo en seguridad, diap. 48: con uno o más factores de muerte, las acciones se revisan en conjunto.',
  },
  riesgos: {
    nombre: 'Riesgos de cada actividad',
    objetivo: 'Anota el riesgo de cada actividad de la pizarra.',
    pista: 'Cada riesgo va con el número de su actividad.',
    dato: 'Liderazgo en seguridad, diap. 49: riesgos específicos por tarea, con la misma numeración.',
  },
  cambio: {
    nombre: 'Cambio de condiciones',
    objetivo: 'Llegan un compañero y una escalera nuevos: decide qué hacer con el ATS.',
    pista: 'Si cambian el personal o el equipo, el ATS se vuelve a aplicar.',
    dato: 'GS-31 §5.2.5 (p. 10): con cambios en obra, proceso, equipos o personal, se aplica de nuevo el ATS.',
  },
  critica: {
    nombre: 'Tarea crítica (GC)',
    objetivo: 'Asigna gravedad, repetitividad y probabilidad, calcula GC = G + R + P y define controles y formulario.',
    pista: '0–4 baja, más de 4 y menos de 8 moderada, 8 o más alta.',
    dato: 'GS-31 §5.1.11 (pp. 5–8): escalas G, R y P, GC de 0 a 10, controles mínimos y el F02-GS-31.',
  },
};
const TAREAS_RECORRIDO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre los reportes y los comportamientos.',
    pista: 'Un riesgo inminente se detiene; una conducta se conversa y se registra.',
    dato: 'GS-31 §5.5.1 (p. 11): las inspecciones planeadas, las visitas técnicas y los recorridos de rutina identifican comportamientos riesgosos.',
  },
  escalera: {
    nombre: 'Recorrido: escalera y perímetro',
    objetivo:
      'Toca cada punto donde veas un riesgo en la escalera y su perímetro. Luego decide qué haces con cada uno.',
    pista: 'Mira los peldaños, quién sube, el perímetro de 2 m y el casco.',
    dato: 'GS-101 §5.6.4 (pp. 22–23): tres peldaños superiores prohibidos, perímetro de 2 m y un solo trabajador sobre la escalera. GS-101 §5.3.1 b) (p. 13): casco en labores técnicas y de supervisión.',
  },
  calle: {
    nombre: 'Recorrido: carga y acopio',
    objetivo: 'Revisa la bobina y a los compañeros del acopio. Toca lo que sea un riesgo y decide la acción.',
    pista: 'Lo que una persona no puede manejar con seguridad se levanta con ayuda o con equipo.',
    dato: 'GS-101 §5.2 u) (p. 11) y límite de carga manual (p. 12): 25 kg para un trabajador y 20 kg para una trabajadora.',
  },
  cuasi: {
    nombre: 'Casi accidente: el formulario',
    objetivo: 'Nadie se lastimó, pero casi pasa. Elige el formulario y a quién se reporta.',
    pista: 'Un casi incidente va en el F06-GS-52 y la anomalía al coordinador o a SST.',
    dato: 'GS-101 §5.6, segunda sección, c) (p. 41): casi incidente con F01-GS-52 o F06-GS-52. GS-101 §3.5 b) (p. 4): cualquier anomalía al coordinador de cuadrilla y/o SST.',
  },
  cierre: {
    nombre: 'Cierre del recorrido',
    objetivo: 'Revisa lo que encontraste y lo que queda para el procedimiento de SST.',
    pista: 'El encargado SST procede según el GS-35, que no está en este juego.',
    dato: 'GS-31 §5.5.2 (p. 11): el encargado SST procede según el GS-35. Este juego no describe ese procedimiento.',
  },
};
const TAREAS_SOLAR = {
  charla: {
    nombre: 'Charla de seguridad (DEMO)',
    objetivo: 'Responde las preguntas de la monitora sobre la planta solar.',
    pista: 'Los paneles generan electricidad mientras les da la luz.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía). La pregunta de tormenta cita GS-101 §5.1 e), p. 9; la de repaso es del ATS (GS-31 y la capacitación Liderazgo en seguridad), con su cita.',
  },
  ingreso: {
    nombre: 'Ingreso a la planta',
    objetivo: 'Llegan al portón. Decide cómo se entra a la planta.',
    pista: 'Nadie entra sin avisar al encargado.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía): el ingreso se coordina con el encargado de la planta, con autorización.',
  },
  epp: {
    nombre: 'Revisión del EPP',
    objetivo: 'Revisa cada pieza del equipo. Lo que tenga defecto no se usa.',
    pista: 'Lo que tenga defecto no se usa: se reporta y se sustituye.',
    dato: 'GS-101 §5.3.8 a) (p. 17): todo EPP se revisa de forma visual antes de su uso. Qué EPP pide la planta es DEMO (sin manual oficial todavía).',
  },
  senalizacion: {
    nombre: 'Marcar el área',
    objetivo: 'Elige cómo se marca el área antes de entrar a la fila.',
    pista: 'Conos y cinta, a la vista de quien pase.',
    dato: 'GS-101 §5.2 l) (p. 10): todo trabajador delimita el área de trabajo con la señalización necesaria; §5.6.2 (p. 21): cinta amarilla y conos. La forma en esta planta es DEMO.',
  },
  recorrido: {
    nombre: 'Recorrido de la fila',
    objetivo: 'Marca los daños y peligros que veas. No te subas a la estructura.',
    pista: 'Un vidrio roto, un cable suelto y una puerta abierta.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía): los paneles no se pisan ni se apoyan; los cables se tratan como energizados.',
  },
  limpieza: {
    nombre: 'Limpieza sin pisar paneles',
    objetivo: 'Limpia cada fila desde el camino. No entres entre los paneles.',
    pista: 'Desde el camino, a la altura del panel.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía): la limpieza se hace desde el camino, sin pisar ni apoyarse en los paneles.',
  },
  calor: {
    nombre: 'Sol y calor',
    objetivo: 'Hace mucho sol. Decide cómo te cuidas.',
    pista: 'Agua y sombra, con frecuencia.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía): hidratarse y descansar a la sombra; no quitarse el casco.',
  },
  tormenta: {
    nombre: 'Se acerca una tormenta',
    objetivo: 'Se acerca una tormenta eléctrica. Decide en pocos segundos.',
    pista: 'Al aire libre, la actividad se suspende.',
    dato: 'GS-101 §5.1 e) (p. 9): suspensión de la actividad por condiciones climáticas desfavorables, como tormentas eléctricas.',
  },
  reporte: {
    nombre: 'Reporte del daño',
    objetivo: 'Decide a quién le reportas el daño que encontraste.',
    pista: 'El daño se reporta, no se oculta.',
    dato: 'DEMO · contenido supuesto (sin manual oficial todavía): el daño se reporta al encargado de la planta, sin tocar el equipo.',
  },
  cierre: {
    nombre: 'Lección de la jornada',
    objetivo: 'Escucha el cierre de la demostración.',
    pista: 'Esta jornada es de demostración.',
    dato: 'DEMO · contenido supuesto, pendiente del manual oficial de la planta. Contenido en revisión por Salud Ocupacional.',
  },
};
const TAREAS_MEDIOVANO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre el medio vano.',
    pista: 'Sin poste: el camión es el apoyo y la cuerda va sujeta a la escalera.',
    dato: 'GS-101 §5.6.6 (p. 28): trabajo a medio vano, con el vehículo como apoyo de la escalera.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo: 'Revisa cada pieza. Para subir a medio vano van el arnés y la cuerda de seguridad.',
    pista: 'Lo dañado no se usa: se reporta y se sustituye.',
    dato: 'GS-101 §5.3 (p. 13): uso del EPP; la cuerda de seguridad se sujeta a la escalera (§5.6.6, p. 28).',
  },
  escalera: {
    nombre: 'Escalera: inspección y altura',
    objetivo:
      'Revisa peldaños, uniones, largueros y patas. Con la Tabla N° 2, comprueba que la escalera sirve hasta la altura del cable.',
    pista: 'La altura máxima de uso no es la del cable si la escalera es más corta.',
    dato: 'GS-101 §5.6.4 c), l), t) y u) (pp. 22–24) y Tabla N° 2 (p. 22): inspección y altura máxima de uso.',
  },
  camion: {
    nombre: 'Camión bajo el vano',
    objetivo: 'Estaciona el camión bajo el vano, del lado de la calle, en un lugar seguro.',
    pista: 'A medio vano no hay poste: el camión es el apoyo.',
    dato: 'GS-101 §5.6.6 (p. 28): el vehículo sirve de soporte a la escalera. §5.8 e) (p. 43): estacionar en un lugar seguro y señalizar.',
  },
  senalizar: {
    nombre: 'Conos alrededor',
    objetivo:
      'Pon al menos 4 conos a 2 m o más de la base de la escalera, por todos los lados. El camión cierra un lado.',
    pista: 'Haz clic en el suelo fuera del camión. Un cono a menos de 2 m no cuenta.',
    dato: 'GS-101 §5.6.4 g) (pp. 22–23): perímetro mínimo de 2 m con cintas y conos; §5.6.6 (p. 28): zona de trabajo señalizada con conos alrededor.',
  },
  amarre: {
    nombre: 'Amarre en dos puntos',
    objetivo:
      'Amarra la escalera al pantógrafo y al eje de una llanta. Nudo ocho aplicado para tensar y pata de chancho para terminar.',
    pista: 'Alondra, gaza y 8 en línea son del amarre a poste.',
    dato: 'GS-101 §5.6.6 (p. 28): amarre al pantógrafo y al eje, con nudo ocho aplicado y pata de chancho. Figuras de nudos en pp. 26–28.',
  },
  ascenso: {
    nombre: 'Subida con la cuerda de seguridad',
    objetivo:
      'Sube de frente, con tres puntos de apoyo y la cuerda sujetada a la escalera. Para a la altura del cable.',
    pista: 'Los tres peldaños superiores no se usan.',
    dato: 'GS-101 §5.6.6 (p. 28): subir con la cuerda de seguridad sujetada a la escalera; §5.6.4 j) (p. 23): de frente y con tres puntos de apoyo.',
  },
  trabajo: {
    nombre: 'Trabajo en el cable',
    objetivo:
      'Trabaja desde un peldaño que llegue al cable, sin llegar a los tres superiores. Las herramientas suben con bolso, mecate o cuerda.',
    pista: 'Ni a los tres de arriba, ni con las manos llenas.',
    dato: 'GS-101 §5.6.4 k) (p. 23): herramientas con bolso, mecate o cuerda; Tabla N° 2, nota (p. 22): tres peldaños superiores prohibidos.',
  },
  descenso: {
    nombre: 'Descenso de frente',
    objetivo: 'Baja de frente, con tres puntos de apoyo y la cuerda sujetada a la escalera.',
    pista: 'Un miembro a la vez.',
    dato: 'GS-101 §5.6.4 j) (p. 23) y §5.6.6 (p. 28): bajar de frente, con tres puntos de apoyo y la cuerda de seguridad.',
  },
  orden: {
    nombre: 'Orden del sitio',
    objetivo: 'Nadie mueve la escalera con personas encima. Se guarda entre dos, sin tirarla, y se recogen los conos.',
    pista: 'Primero baja toda la cuadrilla; después se mueve la escalera.',
    dato: 'GS-101 §5.6.4 a), d) y h) (pp. 22–23): manipular entre dos y depositar, limpiar los peldaños y no mover la escalera con personal sobre ella.',
  },
};
const TAREAS_CALA = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre la cala y la reparación del ducto.',
    pista: 'Las cifras salen del Manual: no se improvisan.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.6 Calas (pp. 17–18): contenido en revisión por Salud Ocupacional.',
  },
  epp: {
    nombre: 'Inspección y colocación del EPP',
    objetivo: 'Inspecciona cada pieza antes de usarla. Si tiene defecto, reporta y sustituye.',
    pista: 'Lo dañado no se usa: se reporta y se pide el reemplazo.',
    dato: 'GS-101 · §5.3 d) y c) Uso de EPP (p. 13): el trabajador revisa su equipo y, si se deteriora, pide el reemplazo.',
  },
  senalizar: {
    nombre: 'Demarcación de la cala',
    objetivo: 'Pon conos en las cuatro esquinas, por fuera de la cala, y la cinta amarilla.',
    pista: 'Los conos van fuera del área de excavación, nunca dentro.',
    dato: 'GS-101 · §5.6.2 Demarcación: cinta amarilla de precaución, conos reflectivos y/o rotulación (p. 21).',
  },
  abrir: {
    nombre: 'Abrir la cala',
    objetivo: 'Marca la medida de la cala: 1,5 m de largo por 1 m de ancho como mínimo.',
    pista: 'Son mínimos: la cala puede ser más grande, nunca más chica.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.6.2 Dimensión: 1,5 m × 1 m como mínimo (p. 18).',
  },
  medir: {
    nombre: 'Medir y cortar la pieza',
    objetivo: 'Mide la abertura entre los extremos del ducto y corta la pieza de reparación.',
    pista: 'La pieza mide la abertura más 50 cm.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.6.3 Tubo de reparación 50 cm más largo que la abertura (p. 18).',
  },
  reparar: {
    nombre: 'Reparar el ducto',
    objetivo: 'Coloca la pieza con la abertura arriba, ciérrala con pegamento y pon tres amarras.',
    pista: 'Abertura arriba. Amarras en cada extremo y en el centro.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.6.3 Abertura arriba, dos medias secciones de PVC con pegamento y tres amarras (p. 18).',
  },
  rellenar: {
    nombre: 'Relleno por capas',
    objetivo: 'Repón las capas de abajo hacia arriba, en el orden de la figura 2a.',
    pista: 'Primero la arena sobre el ducto; el asfalto va al final.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.6.4 y Figura 2a: capas, espesor y orden de cierre (p. 18).',
  },
  empalme: {
    nombre: 'Cierre de empalme aéreo',
    objetivo: 'Ubica el cierre de empalme a la distancia correcta del poste.',
    pista: 'El preformado de este tramo mide 60 cm: el cierre va a 75 cm del poste.',
    dato: 'Manual MNO-DS-GE-001 · §6.4.3.2 Distancia del cierre de empalme al poste: 75 cm (p. 52).',
  },
  anclas: {
    nombre: 'Planificar las anclas',
    objetivo: 'Decide dónde van las anclas de seguridad del tramo nuevo y a qué distancia del poste.',
    pista: 'Cada 500 m en tramos rectos de 1 km o más, y en cruces con vano mayor de 80 m en terreno plano.',
    dato: 'Manual MNO-DS-GE-001 · §6.2.8.15 Anclas de seguridad (p. 36).',
  },
  orden: {
    nombre: 'Orden del sitio',
    objetivo: 'Retira la señalización al terminar el trabajo y deja el sitio limpio.',
    pista: 'La demarcación delimita la zona de trabajo: se retira al terminar, no antes.',
    dato: 'GS-101 · §5.6.2 Demarcación de la zona de trabajo (p. 21).',
  },
};
const TAREAS_CIELORRASO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Escucha a Marta y responde las preguntas de la charla.',
    pista: 'Las preguntas son del GS-101 de cielorrasos y de escaleras.',
    dato: 'GS-101 §5.6.8 (págs. 33–34) y §5.6.4 (págs. 22–23). Contenido en revisión por Salud Ocupacional.',
  },
  epp: {
    nombre: 'EPP del cielorraso',
    objetivo:
      'Revisa y colócate el equipo: anteojos, casco con barbiquejo y linterna, ropa, calzado, guantes dieléctricos, rodilleras y arnés.',
    pista: 'Si una pieza tiene defecto, se reporta y se sustituye.',
    dato: 'GS-101 §5.6.8 e) (p. 34); §5.5 a) (p. 19): equipo para trabajo en altura; §5.3.1 c) (p. 13): barbiquejo en trabajos en altura.',
  },
  evaluar: {
    nombre: 'Evaluar desde abajo',
    objetivo:
      'Pregunta a la encargada, abre la tapa y revisa las vigas: sin corrosión avanzada ni madera descompuesta.',
    pista: 'Antes de subir, mira la superficie y pregunta.',
    dato: 'GS-101 §5.6.8 a), b) y c) (p. 33): observar antes de empezar, preguntar al cliente y revisar la estructura.',
  },
  decidir: {
    nombre: '¿Subir o extensión de fibra?',
    objetivo: 'Valora si una extensión de fibra llega a la roseta sin pasar por el cielorraso.',
    pista: 'Si la fibra no tiene ruta sin pasar por el cielorraso, hay que subir.',
    dato: 'GS-101 §5.6.8 f) (p. 34): valorar si es posible el uso de extensión de fibra para evitar subir al cielorraso.',
  },
  nido: {
    nombre: 'Avispas desde el suelo',
    objetivo: 'Revisa desde el suelo que no haya colmenas de avispas antes de subir.',
    pista: 'Se revisa antes de entrar, desde abajo.',
    dato: 'GS-101 §5.6.8 g) (p. 34): al ingresar, verificar desde el suelo la ausencia de colmenas de avispas o similares.',
  },
  cableado: {
    nombre: 'Cable eléctrico expuesto',
    objetivo: 'Encuentra el cable con el cobre al aire y pide que desconecten la electricidad.',
    pista: 'No se toca el cable: se pide el corte.',
    dato: 'GS-101 §5.6.8 d) (p. 33): revisión detallada; el cliente desconecta la electricidad. Con guantes dieléctricos solo si no es posible.',
  },
  escalera: {
    nombre: 'Escalera de fibra y perímetro',
    objetivo: 'Elige la escalera de abrir de fibra de vidrio y señaliza 2 m alrededor de su base.',
    pista: 'Si hay cable expuesto, el aluminio no va.',
    dato: 'GS-101 §5.6.4 q) y nota (p. 23): escaleras de abrir de fibra de vidrio; §5.6.4 g) (págs. 22–23): perímetro mínimo de 2 m.',
  },
  ascenso: {
    nombre: 'Subir con tres puntos de apoyo',
    objetivo: 'Sube con tres puntos de apoyo hasta la altura de trabajo, sin pasar a los tres peldaños superiores.',
    pista: 'Una sola persona en la escalera y tres puntos de apoyo.',
    dato: 'GS-101 §5.6.4 i) y j) (p. 23): un solo trabajador y tres puntos de apoyo. Nota (p. 22): tres peldaños superiores prohibidos.',
  },
  avanzar: {
    nombre: 'Avanzar sobre la viga',
    objetivo: 'Pasa a la viga firme y camina por la estructura hasta el punto de trabajo.',
    pista: 'El cielorraso no es para caminar: camina sobre la viga.',
    dato: 'GS-101 §5.6.8 c) (p. 33) y §5.6.7 h) (p. 32), por analogía: caminar por la estructura. Duda en PENDIENTES_SST.md, J19.',
  },
  trabajo: {
    nombre: 'Tender la fibra',
    objetivo: 'Tiende la fibra por la viga firme hasta el punto de trabajo.',
    pista: 'Desde la tapa hasta el punto de trabajo, por la viga.',
    dato: 'GS-101 §5.6.8 (págs. 33–34): trabajo seguro en cielorrasos, con el equipo y las condiciones de los pasos anteriores.',
  },
  orden: {
    nombre: 'Bajar y dejar el sitio ordenado',
    objetivo: 'Baja con tres puntos de apoyo, deposita la escalera y retira los conos.',
    pista: 'La escalera se deposita, no se tira.',
    dato: 'GS-101 §5.6.4 a) (p. 22): la escalera se deposita, no se tira; §5.6.4 j) (p. 23): subir y bajar con tres puntos de apoyo.',
  },
};
const TAREAS_ELECTRICO = {
  charla: {
    nombre: 'Charla de seguridad',
    objetivo: 'Responde las preguntas de la monitora sobre la instalación eléctrica de la obra.',
    pista: 'Tableros tapados, identificados y cerrados; medidores con base estable y protegidos del agua.',
    dato: 'Capacitación Seguridad eléctrica para prevencionistas (DISA), diap. 22 y 27: Reglamento de Seguridad en Construcciones, arts. 111–115 y 117.',
  },
  dielectrico: {
    nombre: 'EPP dieléctrico',
    objetivo: 'Marca el equipo con el que te acercas al tablero energizado.',
    pista: 'Cerca de energía eléctrica, protección dieléctrica; el guante de cuero solo no sirve.',
    dato: 'Capacitación, diap. 27 (art. 117: protección dieléctrica) y diap. 51. GS-101 §5.3.1 a) p. 13, §5.3.2 a) p. 14, §5.3.4 b) y e)–g) pp. 15–16, §5.3.5 a) y §5.3.6 d) p. 16.',
  },
  tablero: {
    nombre: 'Caza: tablero y medidor',
    objetivo: 'Toca cada riesgo que veas en el tablero provisional y su entorno. Luego decide qué haces con cada uno.',
    pista: 'Tablero tapado, identificado y cerrado; medidor con base estable; nadie interviene sin autorización.',
    dato: 'Capacitación, diap. 22–26 (arts. 111–114: tableros y medidores en obra), diap. 31 (Anexo B: combustibles donde puede haber arco) y diap. 51 (actos inseguros).',
  },
  cables: {
    nombre: 'Caza: extensiones y cables',
    objetivo: 'Revisa extensiones, cables y tomacorrientes. Toca los riesgos y decide la acción.',
    pista: 'Enchufes deteriorados, cables sin protección en los pasos y manos o pies mojados.',
    dato: 'Capacitación, diap. 27 (art. 115: conductores protegidos de daños mecánicos), diap. 46–48 (condiciones inseguras) y diap. 13 y 51 (actos inseguros).',
  },
  lista: {
    nombre: 'Lista del Anexo C',
    objetivo: 'Decide con quién se aplica la lista de verificación del Código Eléctrico.',
    pista: 'Se aplica en conjunto con el técnico eléctrico.',
    dato: 'Capacitación, diap. 32–40: Código Eléctrico de Costa Rica, Anexo C (lista de verificación de instalaciones eléctricas).',
  },
  inminente: {
    nombre: 'Peligro inminente (Anexo B)',
    objetivo: 'Se acerca una tormenta con rayos. Clasifica la condición y decide qué haces.',
    pista: 'Partes energizadas expuestas, agua y tormenta: el accidente puede ocurrir ya.',
    dato: 'Capacitación, diap. 30–31 (Anexo B). GS-101 §5.2 q) (p. 11): se suspende la labor ante un peligro no controlado; §3.5 b) (p. 4): se informa al coordinador de cuadrilla y/o SST.',
  },
  cierre: {
    nombre: 'Cierre',
    objetivo: 'Revisa lo que encontraste y lo que queda pendiente.',
    pista: 'Lo corrige el técnico eléctrico; se reanuda cuando el peligro esté controlado.',
    dato: 'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA). Contenido en revisión por Salud Ocupacional.',
  },
};
export {
  COMENTARIOS_EPP,
  DISTANCIAS_MINIMAS,
  DISTANCIAS_SITIO,
  EPP_PLANTEL,
  PREGUNTAS_N5,
  PREGUNTA_TRANSITO,
  TAREAS_AEREO,
  TAREAS_ATS,
  TAREAS_CALA,
  TAREAS_CIELORRASO,
  TAREAS_DUCTO,
  TAREAS_ELECTRICO,
  TAREAS_ERI,
  TAREAS_GALERIA,
  TAREAS_MEDIA,
  TAREAS_MEDIOVANO,
  TAREAS_PLANTEL,
  TAREAS_PODA,
  TAREAS_POSTE,
  TAREAS_RECORRIDO,
  TAREAS_SOLAR,
  TAREAS_TECHO,
  TAREAS_VIAL,
  items,
  llegada,
};
