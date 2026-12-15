import { REF_POSTE } from './inspeccion-poste.js';
const CORREO_INSTRUCTOR = 'msolanog@ice.go.cr';
const NORMA = {
  altura: 'GS-101 · Trabajo seguro en alturas',
  escaleras: 'GS-101 · Trabajo seguro en escaleras portátiles',
  amarre: 'GS-101 · Paso a paso para el aseguramiento de la escalera a un poste',
  epp: 'GS-101 · Uso de equipo de protección personal',
  general: 'GS-101 · Lineamientos en seguridad general',
  electrico: 'GS-101 · Trabajo seguro en proximidad de líneas energizadas',
  demarcacion: 'GS-101 · Demarcación y señalización del área',
  emergencias: 'GS-101 · Emergencias en trabajos en alturas',
  suspender: 'GS-101 · Suspensión de labores ante peligro no controlado',
  vehiculos: 'GS-101 · Seguridad en la conducción de vehículos',
  carga: 'GS-101 · Lineamientos generales: manipulación de cargas',
  cuadrillas: 'GS-101 · Cuadrillas de trabajo',
  reportes: 'GS-101 · Reporte de incidentes y accidentes laborales',
  freno:
    'GS-101 · Equipo para trabajo en postes (freno para cuerda) · práctica de la cuadrilla: el freno va a la argolla frontal',
  m_altura: 'Manual MNO-DS-GE-001 · §6.2.8.4 Altura del cable',
  m_prep: 'Manual MNO-DS-GE-001 · §6.2.8.1 Preparación antes de instalar',
  m_gaza: 'Manual MNO-DS-GE-001 · §6.2.8.8 Gazas, herrajes y accesorios',
  m_tension: 'Manual MNO-DS-GE-001 · §6.2.8.9 Tensión de instalación',
  m_radio: 'Manual MNO-DS-GE-001 · §6.2.2 Radio mínimo de curvatura',
  m_reserva: 'Manual MNO-DS-GE-001 · §6.2.8.24 Rollos de reserva en redes aéreas',
  m_rollo_poste: 'Manual MNO-DS-GE-001 · §6.2.8.1 d) Rollo de red en el poste (diámetro del rollo de 40 a 50 cm)',
  m_calco: 'Manual MNO-DS-GE-001 · §6.2.8.22 Calcomanías reflectivas',
  m_preform: 'Manual MNO-DS-GE-001 · Anexo 3: uso de preformados según diámetro del cable',
  m_colores: 'Manual MNO-DS-GE-001 · Anexo 4: código de colores EIA/TIA-598',
  m_cierre: 'Manual MNO-DS-GE-001 · §6.4.1.1 Cierres de empalme',
  m_pruebas: 'Manual MNO-DS-GE-001 · §6.7 Pruebas de aceptación',
  m_balona: 'Manual MNO-DS-GE-001 · §6.2.8.6 Balona',
  m_postes: 'Manual MNO-DS-GE-001 · §6.2.8.3.2 Distancia entre postes',
  m_ferrea: 'Manual MNO-DS-GE-001 · §6.2.8.5 Cruce de línea férrea',
  m_registro: 'Manual MNO-DS-GE-001 · §6.2.1.1 Preparación y limpieza de registros',
  m_subterranea: 'Manual MNO-DS-GE-001 · §6.2.1.2 y §6.2.1.3 Instalación subterránea y selección de ductos',
  m_reserva_sub: 'Manual MNO-DS-GE-001 · §6.2.7 Rollos de reserva en registros',
  m_tapas: 'Manual MNO-DS-GE-001 · §6.2.5 Dispositivos de seguridad de las tapas',
  poda_transito:
    'GS-101 · §5.6.10 n) Poda de árboles: en vías de alto tránsito se pide colaboración a entidades como tránsito · p. 40',
  confinado: 'GS-101 · Términos: espacio confinado',
  t_techo: 'GS-101 · §5.6.7 Trabajo seguro en techos · pág. 30',
  t_techo_epp: 'GS-101 · §5.6.7 Equipo de protección personal en techos · pág. 30',
  t_techo_escalera: 'GS-101 · §5.6.7 a–c Escalera para acceder al techo · pág. 30',
  t_techo_anclaje: 'GS-101 · §5.6.7 d–f Anclaje y línea de vida provisional · pág. 30–31',
  t_techo_traslado: 'GS-101 · §5.6.7 g Traslado al techo y descenso anclado · pág. 31',
  t_techo_caminar: 'GS-101 · §5.6.7 h–j Caminar en el techo y láminas · pág. 32',
  t_techo_clima: 'GS-101 · §5.6.7 n Condiciones climáticas adversas · pág. 33',
  t_techo_peligro: 'GS-101 · §5.6.7 p Zonas inseguras del techo · pág. 33',
  t_escalera_base: 'GS-101 · §5.6.4 g Escaleras portátiles: perímetro de 2 m · pág. 22–23',
  t_escalera_tres: 'GS-101 · §5.6.4 Nota: tres peldaños superiores prohibidos · pág. 22',
  t_escalera_sola: 'GS-101 · §5.6.4 i Un solo trabajador sobre la escalera · pág. 23',
  mt_epp: 'GS-101 · 5.6.9 EPP para trabajo en proximidad de líneas energizadas · p. 34',
  mt_identificar: 'GS-101 · 5.6.9 c) y observaciones 1 y 2 · p. 35',
  mt_distancias: 'GS-101 · 5.6.9 b) Distancias de instalación con el secundario (40 cm) y el neutro (80 cm) · p. 35',
  mt_tabla4: 'GS-101 · 5.6.9 e) Tabla N° 4, distancias mínimas de seguridad · p. 37',
  mt_suspender:
    'GS-101 · 5.6.9 f) Telecomunicaciones a menos de 80 cm de la primaria MT, en contacto con el secundario o al nivel de este · p. 37',
  mt_senal: 'GS-101 · 5.6.9 g) Señalización del área de trabajo a nivel de suelo · p. 37',
  mt_activa: 'GS-101 · 5.6.9 h) Todas las líneas eléctricas se consideran activas · p. 38',
  mt_frontera: 'GS-101 · 5.2 w) Fronteras de aproximación: solo personas calificadas cruzan el límite · p. 12',
  mt_escalera: 'GS-101 · 5.6.4 q) Escaleras de abrir de fibra de vidrio; nota sobre escaleras de aluminio · p. 23',
  mt_guante_cuero: 'GS-101 · 5.3.4 b) Los guantes de cuero no son para trabajos en presencia de tensión · p. 15',
  mt_rigidez: 'GS-101 · 5.1 d) Buena rigidez dieléctrica: no sujetarse de estructuras metálicas cercanas · p. 9',
  poda_epp:
    'GS-101 · §5.6.10 d) y e) Equipo de protección para poda: careta, lentes, protección auditiva, cuerdas, casco de cuatro puntos con barbiquejo, guantes mecánicos, ropa y calzado institucionales · pp. 38–39',
  poda_mangas:
    'GS-101 · §5.6.10 t) Mangas, cuerdas o prendas sueltas pueden enredarse en la motosierra o en la rama · p. 40',
  poda_planificar:
    'GS-101 · §5.6.10 h) Planificación previa: árbol, terreno, clima, bienes, personas, animales, insectos, tránsito y distancia a líneas · p. 39',
  poda_subir: 'GS-101 · §5.6.10 f) El trabajador no se debe subir a un árbol · p. 39',
  poda_linea:
    'GS-101 · §5.6.10 b) y m) Ramas en aproximación o sobre la línea energizada: informar y coordinar; no se cortan ramas sobre la línea · pp. 38 y 40',
  poda_distancias:
    'GS-101 · §5.6.10 j) y k) Distancias mínimas: se trabaja fuera de ellas durante el corte y la caída, también para las ramas · p. 39',
  poda_cansancio:
    'GS-101 · §5.6.10 g) No operar maquinaria cansado ni con medicamentos que alteren la conciencia · p. 39',
  poda_senal:
    'GS-101 · §5.6.10 n) Señalizar el área y advertir a terceros; en vías de alto tránsito, pedir apoyo · p. 40',
  poda_trayectoria:
    'GS-101 · §5.6.10 o) Valorar la trayectoria de caída y asegurar la zona con señalización y personal que regule el paso · p. 40',
  poda_equipo:
    'GS-101 · §5.6.10 p) Revisar el equipo de poda antes de iniciar (cuchillos, mecates, otros dispositivos) · p. 40',
  poda_viento:
    'GS-101 · §5.6.10 q) Antes de cada corte: distancia a lo energizado, viento y vegetación que interfiera · p. 40',
  poda_cuerdas: 'GS-101 · §5.6.10 r) Cuerdas de trabajo para evitar que la rama cambie de dirección al caer · p. 40',
  poda_cuadrilla: 'GS-101 · §5.4 e) Las cuadrillas de poda de árboles no pueden ser menores de dos miembros · p. 18',
  gal_autorizacion:
    'Manual MNO-DS-GE-001 · §4.1.6 y §4.1.7 Aviso al Centro de Operaciones y autorización en SASET antes de intervenir fibras en operación',
  gal_senal:
    'Manual MNO-DS-GE-001 · §6.2.1.1 a) Perímetro del área de trabajo asegurado con señalización vial y peatonal',
  gal_vigia:
    'GS-101 · §5.4 c) Cuadrillas de mínimo dos personas. La fuente no describe cómo se vigila la tapa ni la comunicación (duda, ver PENDIENTES_SST.md, J10)',
  gal_atmosfera:
    'GS-101 · Términos: espacio confinado (aberturas limitadas, ventilación desfavorable). La fuente no describe el procedimiento de atmósfera (duda, ver PENDIENTES_SST.md, J10)',
  gal_ingreso:
    'Manual MNO-DS-GE-001 · §6.2.1.1 c) Ingreso por escalera metálica cuando la profundidad lo amerita (aplicado a la galería: duda, ver PENDIENTES_SST.md, J10)',
  gal_epp:
    'GS-101 · §5.3 Uso de EPP: lista propuesta para la galería, a validar por Salud Ocupacional (ver PENDIENTES_SST.md, J10)',
  gal_respirador:
    'GS-101 · §5.3.3 f) Respiradores con filtros en lugares de escasa ventilación; los filtros se reemplazan cuando se saturan',
  gal_cables:
    'Manual MNO-DS-GE-001 · §6.2.1.1 a) No dañar los cables existentes; §6.2.2 radio de curvatura; §6.2.7.2 fijaciones con cobre en servicio',
  gal_pletinas:
    'Manual MNO-DS-GE-001 · §6.2.7.1 b) Pletinas pequeñas de 20 cm; d) el cable se sujeta del centro hacia los extremos',
  gal_reserva:
    'Manual MNO-DS-GE-001 · §6.2.7 b) y c) Rollo de reserva de 20 a 25 m en la galería, en la pared opuesta al MDF, a la mayor altura posible',
  gal_50cm:
    'Manual MNO-DS-GE-001 · §6.2.7 d) En la pared del MDF, 50 cm libres desde la salida de los ductos hacia el fondo',
  gal_placas:
    'Manual MNO-DS-GE-001 · §6.4.2.3 a) y e) Placas acrílicas con origen y destino; dos placas en cada rollo de reserva',
  gal_sellado:
    'Manual MNO-DS-GE-001 · Anexo 1: sellado de los ductos en la galería (espuma expandible reentrable; subductos con tapones de hule)',
  eri_antes:
    'GS-101 · §5.7 Antes a) y b): personal capacitado como equipo ERI y en rescate vertical; botiquín básico y equipos para rescate vertical (cuerdas de seguridad, mosquetones, pull-lift) · p. 42',
  eri_criticas:
    'GS-101 · §5.7 Antes d): los trabajos mayores de 12 m son muy críticos; sistema de rescate en el sitio y persona competente en rescate · p. 42',
  eri_sistema:
    'GS-101 · §5.7 Antes c): reportar el deterioro o daño de los sistemas de prevención y protección contra caídas · p. 42',
  eri_despejar: 'GS-101 · §5.7 Durante a): despejar completamente el área donde se presentó el accidente · p. 42',
  eri_distancia:
    'GS-101 · §5.7 Durante b) y g): distancia prudente y segura; antes de un rescate, comprobar que el área es segura y que uno está protegido · pp. 42–43',
  eri_911:
    'GS-101 · §5.7 Durante e) y f): pedir ayuda al 9-1-1; no hacer maniobras de rescate de las que no se tenga conocimiento previo · p. 43',
  eri_no_mover:
    'GS-101 · §5.7 Durante d) y Después b): no mover a la víctima salvo razón de seguridad; brindar tranquilidad a la víctima · p. 43',
  eri_terceros:
    'GS-101 · §5.7 Durante h): ningún trabajador informa a personas u organizaciones externas; solo la dirección o personal autorizado · p. 43',
  eri_fuera:
    'GS-101 · §5.5 n): los equipos para trabajo en altura que hayan sido usados en pruebas o por una caída libre quedan fuera de servicio · p. 21',
  sv_permiso:
    'GS-101 · §5.8 a) Solo conduce vehículos institucionales el funcionario con los permisos de conducir del ICE · p. 42',
  sv_revision:
    'GS-101 · §5.8 b) Antes de usar el vehículo se revisan los niveles de aceite, combustible y agua, luces, repuesto, documentos, señalización, herramientas y llantas · p. 43',
  sv_ley:
    'GS-101 · §5.8 c) y l) Conducir responsablemente, respetando la Ley de Tránsito, sin abusar de la destreza al conducir · p. 43',
  sv_celular: 'GS-101 · §5.8 d) Queda prohibido el uso del celular durante la conducción del vehículo · p. 43',
  sv_estacionar:
    'GS-101 · §5.8 e) Al estacionar en carreteras o caminos, hacerlo en un lugar seguro y señalizar · p. 43',
  sv_carga:
    'GS-101 · §5.8 g) Asegurar objetos, materiales, herramientas y equipos: son un riesgo en un frenado rápido, vuelco o colisión · p. 43',
  sv_tablero:
    'GS-101 · §5.8 h) e i) Nada suelto en el tablero; no recoger objetos del piso ni lejos del alcance mientras se conduce · p. 43',
  sv_fatiga:
    'GS-101 · §5.8 m) Con cansancio o fatiga: detener el vehículo en un sitio seguro, bajarse, caminar y respirar; si va acompañado, ceder la conducción · p. 43',
  sv_calma:
    'GS-101 · §5.8 o) Manejar con calma, sin perder el control con otros conductores y evitando confrontaciones · p. 43',
  sv_mojado:
    'GS-101 · §5.8 p) En caminos con grava, arenosos o mojados, bajar la velocidad y manejar con cuidado · p. 44',
  sv_danos:
    'GS-101 · §5.8 q) Reportar los daños que se observen o causen al vehículo; no ocultarlos, pueden producir un accidente · p. 44',
  sv_alcohol:
    'GS-101 · §5.8 r) No conducir bajo los efectos del alcohol, drogas o medicamentos que causen somnolencia · p. 44',
  sv_defensivo:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Manejo defensivo y sus cinco elementos: conocimiento, estar alerta, previsión, juicio y habilidad · diap. 4–11',
  sv_humano:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · El 90 % de los accidentes viales tiene origen en el factor humano · diap. 13',
  sv_estados:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Estados (prisa, frustración, cansancio, complacencia) y los errores que producen · diap. 17–25',
  sv_linea_fuego:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Errores: ojos no en la tarea y entrar en la línea de fuego · diap. 26 y 30',
  sv_lluvia:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Factor lluvia: calle mojada («especie de jabón»), carreteras, poca visibilidad y neblina · diap. 36–41',
  sv_visibilidad:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Poca visibilidad: reducir la velocidad; si es excesiva, detener el vehículo a un costado y esperar · diap. 40',
  sv_derrumbe:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Derrumbes originados por la lluvia · diap. 38 (qué hacer ante uno: decisión conservadora, ver PENDIENTES_SST.md, J12–J13)',
  sv_sustancias:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Alcohol, drogas y fármacos: efectos según la dosis; los fármacos como factor accidentogénico · diap. 44–49',
  sv_minimos:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Nueve mínimos de seguridad vehicular, a revisar todos los días antes de salir · diap. 51–52',
  sv_cinturon:
    'Capacitación Seguridad Vial 2026 (Gerencia Electricidad/DISA) · Mínimo 1: cinturón de seguridad retráctil de 2 o 3 puntos · diap. 51',
  ev_registro: 'Manual MNO-DS-GE-001 · §6.2.1.1 · GS-101 · Delimitación del área',
  ev_impaciente: 'GS-101 · Cuadrillas en zonas de tráfico denso · Delimitación del área de trabajo',
  gs31_ats:
    'GS-31 · §5.2.4 Antes de la ejecución diaria se realiza el ATS, con todos los trabajadores y liderado por el encargado o técnico de la cuadrilla (A01-GS-31) · p. 10',
  gs31_cambios:
    'GS-31 · §5.2.5 Si cambia la planificación inicial (obra, proceso, equipos, personal) se aplica de nuevo el ATS · p. 10',
  gs31_f02:
    'GS-31 · §5.1.11 Las tareas con riesgos de situación crítica se evalúan con el F02-GS-31 Análisis de Tarea Crítica · p. 5',
  gs31_gravedad: 'GS-31 · §5.1.11 d) y f) Gravedad: la pérdida más probable, en la escala 0, 2, 4 y 6 · p. 6',
  gs31_repetitividad:
    'GS-31 · §5.1.11 g) Repetitividad: número de colaboradores y cuánto de la jornada hace cada uno la tarea · p. 7',
  gs31_probabilidad: 'GS-31 · §5.1.11 h) Probabilidad de esa pérdida, de −1 a +1 respecto al promedio · p. 7',
  gs31_criticidad:
    'GS-31 · §5.1.11 i) y k) GC = G + R + P (0 a 10): de 0 a 4 baja, más de 4 y menos de 8 moderada, 8 o más alta · pp. 7–8',
  gs31_controles:
    'GS-31 · §5.1.11 m) Controles mínimos: EPP y dispositivos, capacitación, protocolo de trabajo seguro y la normativa que los respalda · p. 8',
  ats_pizarra:
    'Capacitación Liderazgo en seguridad (SST del ICE) · ATS del día: la pizarra (trabajo, herramientas y equipos, obra, fecha, personal y actividades numeradas) · diap. 46–47',
  ats_muerte:
    'Capacitación Liderazgo en seguridad (SST del ICE) · Factores de muerte; si hay uno o más, se revisan en conjunto las acciones a implementar · diap. 48',
  ats_riesgos:
    'Capacitación Liderazgo en seguridad (SST del ICE) · Riesgos de cada tarea, manteniendo la numeración de las actividades · diap. 49',
  rec_anomalia:
    'GS-101 · §3.5 b) Técnico: informar al coordinador de cuadrilla y/o SST cualquier anomalía o desviación · p. 4',
  rec_inminente:
    'GS-101 · §5.6.4 g), final: si se observa inminente peligro para las personas, se interrumpe la actividad · p. 23',
  rec_cuasi:
    'GS-101 · §5.6 (reporte de incidentes, segunda sección) c) Casi incidente sin afectación a la salud: F01-GS-52 o F06-GS-52 · p. 41',
  rec_accidente:
    'GS-101 · §5.6 (reporte de incidentes, segunda sección) b) y d) Accidente: F07-GS-52 a la jefatura de inmediato, antes de terminar la jornada · pp. 40–41',
  rec_liderazgo:
    'Capacitación Liderazgo en seguridad (SST del ICE) · Reporte por comportamientos: retroalimentación correctiva y registro en el F02-CSCON-SST-00-25 con firma del trabajador; aviso a la jefatura inmediata · diap. 68',
  sol_clima:
    'GS-101 · §5.1 e) Suspensión de la actividad por condiciones climáticas desfavorables: tormentas eléctricas, lluvias u otras que pongan en riesgo a los ejecutores · p. 9',
  demo_generacion_autorizacion:
    'DEMO · contenido supuesto (sin manual oficial todavía) · El ingreso a la planta solar se coordina con su encargado, con autorización previa',
  demo_generacion_energizado:
    'DEMO · contenido supuesto (sin manual oficial todavía) · Los paneles generan electricidad mientras les da la luz: se tratan como energizados',
  demo_generacion_no_pisar:
    'DEMO · contenido supuesto (sin manual oficial todavía) · No se pisa ni se apoya nadie en los paneles ni en su estructura',
  demo_generacion_conexiones:
    'DEMO · contenido supuesto (sin manual oficial todavía) · Solo personal calificado manipula conexiones e inversores, según el procedimiento de la planta',
  demo_generacion_danos:
    'DEMO · contenido supuesto (sin manual oficial todavía) · Los daños en paneles, cables o inversores se reportan y no se tocan',
  demo_generacion_calor:
    'DEMO · contenido supuesto (sin manual oficial todavía) · Hidratarse, protegerse del sol y descansar a la sombra con frecuencia',
  mv_apoyo: 'GS-101 · §5.6.6: el vehículo sirve de soporte a la escalera a medio vano · p. 28',
  mv_dos_puntos: 'GS-101 · §5.6.6: la escalera se amarra al pantógrafo y al eje de una llanta, a dos puntos · p. 28',
  mv_nudos:
    'GS-101 · §5.6.6: nudo ocho aplicado para dar tensión y pata de chancho (ballestrinque) para terminar · p. 28',
  mv_subida: 'GS-101 · §5.6.6: para subir y bajar, la cuerda de seguridad va sujetada a la escalera · p. 28',
  mv_bajada: 'GS-101 · §5.6.4 j): subir y bajar de frente, con las manos libres y tres puntos de apoyo · p. 23',
  mv_tres: 'GS-101 · §5.6.4, nota de la Tabla N° 2: se prohíbe el uso de los tres peldaños superiores · p. 22',
  mv_tabla2: 'GS-101 · §5.6.4 f) y Tabla N° 2: altura máxima permitida de uso de cada escalera · p. 22',
  mv_inspeccion:
    'GS-101 · §5.6.4 c), l), t) y u): revisar peldaños, uniones, largueros y patas antes de usar la escalera · pp. 22–24',
  mv_senalizacion:
    'GS-101 · §5.6.4 g): perímetro mínimo de 2 m alrededor de la escalera, con cintas y conos · pp. 22–23',
  mv_camion: 'GS-101 · §5.8 e): al estacionar en carreteras o caminos, hacerlo en un lugar seguro y señalizar · p. 43',
  mv_herramientas: 'GS-101 · §5.6.4 k): materiales y herramientas con bolso, mecate o cuerda · p. 23',
  mv_guardar:
    'GS-101 · §5.6.4 a) y d): la escalera se maneja entre dos y se deposita, no se tira; se limpian los desechos de los peldaños · p. 22',
  mv_mover: 'GS-101 · §5.6.4 h): la escalera no se mueve ni se extiende mientras haya personal sobre ella · p. 23',
  insp_poste:
    'GS-101 · §5.6.3 Inspección de postería: se revisan el poste anterior, el local y el posterior antes de subir · p. 21',
  gs98_viento:
    'GS-98 Trabajos en altura · §5.2.21 Se suspenden las labores en altura si el viento supera los 40 km/h · v1 (2025)',
  gs98_anclaje:
    'GS-98 Trabajos en altura · §4 Anclaje: resistencia de 2 268 kg (5 000 libras) por persona conectada · v1 (2025)',
  cala_abertura:
    'Manual MNO-DS-GE-001 · §6.2.6.2 Dimensión de la cala: 1,5 m de largo por 1 m de ancho, como mínimo · p. 18',
  cala_pieza:
    'Manual MNO-DS-GE-001 · §6.2.6.3 Tubo de reparación: 50 cm más largo que la abertura entre los extremos del ducto · p. 18',
  cala_ranura:
    'Manual MNO-DS-GE-001 · §6.2.6.3 La abertura del corte longitudinal queda arriba y se cierra con dos medias secciones de PVC y pegamento · p. 18',
  cala_amarras:
    'Manual MNO-DS-GE-001 · §6.2.6.3 Tres cintas metálicas o tipo gaza con tornillo sin fin: una en cada extremo y otra en el centro · p. 18',
  cala_capas: 'Manual MNO-DS-GE-001 · §6.2.6.4 y Figura 2a: capas de cierre en su orden, espesor y material · p. 18',
  cala_empalme:
    'Manual MNO-DS-GE-001 · §6.4.3.2 Distancia del cierre de empalme al poste: 75 cm, con preformado de 75 cm o menos · p. 52',
  cala_anclas:
    'Manual MNO-DS-GE-001 · §6.2.8.15 Anclas de seguridad: cada 500 m en tramos rectos de 1 km o más, y en cruces de vía con vano mayor de 80 m en terreno plano · p. 36',
  cala_ancla_distancia:
    'Manual MNO-DS-GE-001 · §6.2.8.15 Ubicación del ancla: la mitad de la altura, medida del herraje a la base del poste · p. 36',
  cr_cliente:
    'GS-101 · §5.6.8 a) y b) Observar el cielorraso antes de empezar y preguntar al cliente por sus condiciones · p. 33',
  cr_estructura:
    'GS-101 · §5.6.8 c) La estructura se observa sin corrosión avanzada ni madera descompuesta, y estable · p. 33',
  cr_electrico:
    'GS-101 · §5.6.8 d) Cable eléctrico expuesto: el cliente desconecta la electricidad antes de subir; con guantes dieléctricos solo si no es posible · p. 33',
  cr_epp:
    'GS-101 · §5.6.8 e) EPP del cielorraso: anteojos, casco con barbiquejo y linterna, ropa, calzado, guantes dieléctricos y rodilleras · p. 34',
  cr_arnes:
    'GS-101 · §5.5 a) Trabajo a una altura, como en cielorrasos: equipo para trabajo en altura autorizado · p. 19',
  cr_extension:
    'GS-101 · §5.6.8 f) Valorar si es posible usar una extensión de fibra para evitar subir al cielorraso · p. 34',
  cr_avispas:
    'GS-101 · §5.6.8 g) Al ingresar, verificar desde el suelo la ausencia de colmenas de avispas o similares · p. 34',
  cr_caminar:
    'GS-101 · §5.6.7 h) por analogía: caminar por la estructura y no sobre la lámina (el cielorraso no se cita: duda, ver PENDIENTES_SST.md, J19) · p. 32',
  cr_escalera_tipo:
    'GS-101 · §5.6.4 q) Escaleras de abrir de fibra de vidrio; nota: el aluminio solo donde no hay riesgo eléctrico · p. 23',
  el_provisional:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Arts. 111 y 113 del Reglamento de Seguridad en Construcciones: instalaciones provisionales según el Código Eléctrico de CR (entubado, adecuado a la tensión nominal) · diap. 22–26',
  el_medidor:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Art. 112: medidores eléctricos provisionales con base estable y protección del agua · diap. 22–26',
  el_tablero:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Art. 114: tableros y cajas eléctricas tapados, identificados y cerrados · diap. 22–26',
  el_conductores:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Art. 115: conductores protegidos ante daños mecánicos de la construcción (maquinaria, vehículos, agua, químicos) · diap. 27',
  el_epp:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Art. 117: el personal en presencia de energía eléctrica cuenta con protección dieléctrica; no usar el EPP dieléctrico es un acto inseguro · diap. 27 y 51',
  el_condiciones:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Condiciones inseguras: enchufes deteriorados, uniones deterioradas o sin aislamiento y conexiones fuera de norma · diap. 46–48',
  el_autorizacion:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Acto inseguro: intervenir sin autorización · diap. 51',
  el_mojado:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Acto inseguro: manos o pies mojados; la piel húmeda tiene menor resistencia · diap. 13 y 51',
  el_combustible:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Anexo B del Código Eléctrico: materiales combustibles o explosivos donde se presente arco eléctrico; el arco es un fuego repentino con metal fundido · diap. 5 y 31',
  el_anexo_b:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Anexo B del Código Eléctrico: peligro inminente o alto riesgo (sin protección frente al contacto con partes energizadas o el cortocircuito; lluvia y tormentas eléctricas) · diap. 30–31',
  el_anexo_c:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Anexo C del Código Eléctrico: lista de verificación de instalaciones eléctricas, aplicada en conjunto con el técnico eléctrico · diap. 32–40',
  el_factores:
    'Capacitación Seguridad eléctrica para prevencionistas (Gerencia Electricidad/DISA) · Factores de la magnitud de un incidente eléctrico: intensidad, resistencia del cuerpo, tensión, tiempo de contacto y trayectoria · diap. 9',
};
const TEMAS = {
  sst: {
    nombre: 'Seguridad y Salud en el Trabajo',
    corto: 'SST',
    fuentes: 'GS-101 · GS-31',
  },
  fibra: {
    nombre: 'Instalación de fibra óptica',
    corto: 'Fibra óptica',
    fuentes: 'Manual MNO-DS-GE-001',
  },
  vial: {
    nombre: 'Seguridad vial',
    corto: 'Seguridad vial',
    fuentes: 'GS-101 §5.8 · Seguridad Vial 2026',
  },
  electrico: {
    nombre: 'Riesgo eléctrico',
    corto: 'Eléctrico',
    fuentes: 'Capacitación Seguridad eléctrica (DISA)',
  },
  ambiental: {
    nombre: 'Salud y gestión ambiental',
    corto: 'Ambiental',
    proximamente: true,
  },
  generacion: {
    nombre: 'Plantas de generación (hidro, solar, eólica)',
    corto: 'Generación',
    proximamente: true,
  },
};
const CLAVE_DE_REFERENCIA = new Map([
  ...Object.entries(NORMA).map(([a, e]) => [e, a]),
  ...Object.entries(REF_POSTE).map(([a, e]) => [e, 'poste_' + a]),
]);
function categoriaDeFalta(a) {
  if (a) {
    if (a.startsWith('demo_')) {
      return a.split('_')[1];
    } else if (a === 'vehiculos' || a.startsWith('sv_')) {
      return 'vial';
    } else if (a === 'ev_registro') {
      return 'sst';
    } else if ((NORMA[a] ?? '').startsWith('Capacitación Seguridad eléctrica')) {
      return 'electrico';
    } else if ((NORMA[a] ?? '').startsWith('Manual')) {
      return 'fibra';
    } else {
      return 'sst';
    }
  } else {
    return null;
  }
}
export { CLAVE_DE_REFERENCIA, CORREO_INSTRUCTOR, NORMA, TEMAS, categoriaDeFalta };
