import { REF_POSTE } from './inspeccion-poste.js';
import { NORMA } from './normativa.js';
const PELIGROS = {
  registro: {
    titulo: 'Una persona camina mirando el celular hacia el registro abierto',
    opciones: [
      {
        t: 'STOP: Andrey la detiene y la guía por fuera del área señalizada',
        ok: true,
      },
      {
        t: 'Le gritamos desde adentro del registro',
        ok: false,
      },
      {
        t: 'Seguimos: los conos ya están puestos',
        ok: false,
      },
      {
        t: 'Ponemos la tapa encima con el compañero adentro',
        ok: false,
      },
    ],
    explicacion:
      'Un registro abierto es un hueco en plena acera. El perímetro se asegura con señalización vial y peatonal y, si alguien entra al área, se detiene la labor y se le guía fuera.',
    ref: NORMA.ev_registro,
    consecuencia: 'La persona tropezó con el borde del registro y por poco cae adentro, sobre tu compañero.',
  },
  impaciente: {
    titulo: 'Un conductor impaciente ignora el ALTO del banderero',
    opciones: [
      {
        t: 'STOP: todos fuera de la calzada, dejamos pasar al vehículo y luego retomamos el control del tránsito',
        ok: true,
      },
      {
        t: 'Andrey se planta frente al auto para obligarlo a frenar',
        ok: false,
      },
      {
        t: 'Seguimos pasando el cable: ya va a frenar',
        ok: false,
      },
      {
        t: 'Le gritamos y le golpeamos el auto cuando pase',
        ok: false,
      },
    ],
    explicacion:
      'Ninguna paleta detiene a un auto que no quiere detenerse. Ante un conductor que no respeta la señal, se evacua la calzada y nadie se le atraviesa; después se retoma el control (y se reporta si es necesario).',
    ref: NORMA.ev_impaciente,
    consecuencia:
      'El auto pasó a centímetros de Andrey, que estaba en medio de la calzada con la guía del cable. La paleta ALTO no es un escudo.',
  },
  peaton: {
    titulo: 'Una persona entró al área señalizada',
    opciones: [
      {
        t: 'Detengo la labor y pido a Andrey que guíe a la persona fuera del área',
        ok: true,
      },
      {
        t: 'Sigo tensando: ya casi termino',
        ok: false,
      },
      {
        t: 'Le grito desde arriba que se aleje, sin dejar de trabajar',
        ok: false,
      },
      {
        t: 'Bajo rápido por la escalera para sacarla yo',
        ok: false,
      },
    ],
    explicacion:
      'El área restringida protege a terceros de la caída de herramientas o materiales. Se detiene la labor hasta despejarla.',
    ref: NORMA.demarcacion,
    consecuencia:
      'Un herraje se soltó y cayó a medio metro de la persona. Nadie salió herido, pero pudo terminar en tragedia.',
  },
  companero: {
    titulo: 'Andrey quiere subir a la escalera para ayudarte',
    opciones: [
      {
        t: 'Lo detengo: solo un trabajador en la escalera; que suba el material con la cuerda',
        ok: true,
      },
      {
        t: 'Que suba, son solo unos segundos',
        ok: false,
      },
      {
        t: 'Que suba hasta la mitad y desde ahí me pase el herraje',
        ok: false,
      },
      {
        t: 'Que me lance el herraje desde abajo',
        ok: false,
      },
    ],
    explicacion:
      'Sobre la escalera portátil se permite un solo trabajador. Los materiales se suben con bolso, mecate o cuerda.',
    ref: NORMA.escaleras,
    consecuencia:
      'Con dos personas encima, la escalera se torció en el amarre medio. Los dos quedaron colgando de la línea de vida.',
  },
  vehiculo: {
    titulo: 'Un vehículo se acerca rápido al área de trabajo',
    opciones: [
      {
        t: 'Detengo la labor; Andrey regula el paso con la señalización y esperamos a que pase',
        ok: true,
      },
      {
        t: 'Sigo trabajando: los conos son suficientes',
        ok: false,
      },
      {
        t: 'Bajo corriendo a quitar los conos del camino',
        ok: false,
      },
      {
        t: 'Le hago señas desde la escalera sin dejar de trabajar',
        ok: false,
      },
    ],
    explicacion:
      'La señalización vial protege a la cuadrilla. Si un vehículo no respeta el área, se detiene la labor y se regula el tránsito antes de continuar.',
    ref: NORMA.demarcacion,
    consecuencia:
      'El auto pasó rozando la escalera: la sacudida casi te tira. La señalización sola no basta si nadie vigila el tránsito.',
  },
  tormenta: {
    titulo: 'La lluvia se volvió torrencial y hay rayería',
    opciones: [
      {
        t: 'Suspendo: aseguro herramientas, desciendo con tres puntos de apoyo y espero a que pase',
        ok: true,
      },
      {
        t: 'Termino rápido el tensado antes de bajar',
        ok: false,
      },
      {
        t: 'Me quedo arriba esperando a que escampe',
        ok: false,
      },
      {
        t: 'Me quito los guantes mojados para tener más agarre',
        ok: false,
      },
    ],
    explicacion: 'Se prohíbe el trabajo en altura con tormenta eléctrica, con lluvia o con viento de más de 40 km/h.',
    ref: NORMA.altura,
    consecuencia:
      'Un rayo cayó a dos cuadras. Con el agua, los peldaños quedaron resbalosos y perdiste un apoyo al bajar.',
  },
  viento: {
    titulo: 'Una ráfaga supera los 60 km/h mientras la cuadrilla trabaja en el techo',
    opciones: [
      {
        t: 'Suspender la labor y bajar del techo, anclados a la línea vertical de la escalera',
        ok: true,
      },
      {
        t: 'Seguir: la ráfaga pasa en unos segundos',
        ok: false,
      },
      {
        t: 'Seguir agachados, sin soltar el trabajo',
        ok: false,
      },
      {
        t: 'Bajar de un salto para no esperar la escalera',
        ok: false,
      },
    ],
    consecuencia: 'Con vientos superiores a 60 km/h no se trabaja en techos.',
    explicacion:
      'No se debe trabajar en techos con vientos superiores a 60 km/h. Se suspende la labor y se baja de forma segura.',
    ref: NORMA.t_techo_clima,
  },
  presion: {
    titulo: 'Andrey quiere subir ya: «el poste local se ve bien»',
    opciones: [
      {
        t: 'Seguimos: se inspeccionan el poste anterior, el local, el posterior y el tendido antes de subir',
        ok: true,
      },
      {
        t: 'Subimos: el poste local está bien',
        ok: false,
      },
      {
        t: 'Que suba Andrey a revisar, es rápido',
        ok: false,
      },
      {
        t: 'Subimos y revisamos los demás postes después',
        ok: false,
      },
    ],
    explicacion:
      'El encargado de cuadrilla verifica y asegura el ascenso al poste antes de iniciar la actividad. La inspección incluye el poste anterior, el posterior, el local y el tendido entre postes.',
    ref: REF_POSTE.inspeccion,
    consecuencia:
      'El poste posterior tenía una falla visible. Subir sin inspeccionarlo habría sido hacerlo sobre un poste no verificado.',
  },
  poda_peaton: {
    titulo: 'Un peatón camina por la acera y entra en la zona de caída de la rama',
    opciones: [
      {
        t: 'STOP: se detiene la labor y un compañero lo guía fuera de la zona señalizada',
        ok: true,
      },
      {
        t: 'Le gritamos, pero seguimos cortando',
        ok: false,
      },
      {
        t: 'Seguimos: la rama ya cayó',
        ok: false,
      },
      {
        t: 'Que pase rápido por debajo de la rama',
        ok: false,
      },
    ],
    explicacion:
      'Mientras haya una rama por caer o caída en la zona, la labor se detiene y se regula el paso: nadie camina dentro de la zona de caída (GS-101 §5.6.10 n y o).',
    ref: NORMA.poda_trayectoria,
    consecuencia: 'La persona quedó bajo la rama. Quien corta debe detener la labor a tiempo.',
  },
  galeria_vigia: {
    titulo: 'El compañero de afuera deja de responder desde la tapa mientras estás en la galería',
    opciones: [
      {
        t: 'STOP: se detiene la labor y quien está adentro sale por la escalera',
        ok: true,
      },
      {
        t: 'Seguimos: el compañero seguro está atento',
        ok: false,
      },
      {
        t: 'Gritamos desde el fondo de la galería y seguimos con las pletinas',
        ok: false,
      },
      {
        t: 'Dejamos el detector y seguimos cerca del rollo',
        ok: false,
      },
    ],
    explicacion:
      'Sin contacto con quien vigila la tapa, se detiene la labor y se sale. La fuente no describe la comunicación en espacios confinados: se anota como duda en PENDIENTES_SST.md (J10).',
    ref: NORMA.gal_vigia,
    consecuencia: 'Quien estaba adentro siguió trabajando sin que nadie lo viera desde la tapa.',
  },
};
export { PELIGROS };
