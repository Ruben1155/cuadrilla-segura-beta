const REF_POSTE = {
  inspeccion: 'GS-101 · Inspección de postería (§5.6.3) · p. 21',
  demarcacion: 'GS-101 · Demarcación (§5.6.2) · p. 21',
  equipo: 'GS-101 · Trabajo seguro en postes (§5.6.1) · pp. 20–21',
};
const CONDICIONES_POSTE = {
  a: {
    texto: 'El poste parece obviamente inseguro.',
    corto: 'Poste obviamente inseguro',
    material: null,
    aplicaAntesDeSubir: true,
    dibujable: false,
  },
  b: {
    texto: 'El poste se mueve.',
    corto: 'Poste que se mueve',
    material: null,
    aplicaAntesDeSubir: true,
    dibujable: false,
  },
  c: {
    texto: 'El poste está inclinado.',
    corto: 'Poste inclinado',
    material: null,
    aplicaAntesDeSubir: true,
    dibujable: true,
  },
  d: {
    texto: 'La base del poste se alteró mientras se trabajaba arriba.',
    corto: 'Base alterada',
    material: null,
    aplicaAntesDeSubir: false,
    dibujable: false,
  },
  e: {
    texto: 'Al despojar el poste de algunos cables y retenidas, se observa que está soportado por los cables.',
    corto: 'Soportado por los cables',
    material: null,
    aplicaAntesDeSubir: false,
    dibujable: false,
  },
  f: {
    texto: 'El terreno presenta deslizamientos.',
    corto: 'Deslizamiento del terreno',
    material: null,
    aplicaAntesDeSubir: true,
    dibujable: false,
  },
  g: {
    texto:
      'Poste de madera con fisuras, quemado o podrido: el daño no debe superar una tercera parte del diámetro. Tampoco nudos con agrietamiento, ni agrietamientos a lo largo que comprometan más de una tercera parte del poste.',
    corto: 'Madera fisurada o podrida',
    material: 'madera',
    aplicaAntesDeSubir: true,
    dibujable: true,
  },
  h: {
    texto:
      'Poste de metal con oxidación que supera una tercera parte del diámetro, o con perforaciones superiores a una tercera parte del diámetro, o con una línea eléctrica en posible contacto directo con el poste.',
    corto: 'Metal oxidado o perforado',
    material: 'metal',
    aplicaAntesDeSubir: true,
    dibujable: true,
  },
};
const CONDICIONES_ANTES_DE_SUBIR = Object.keys(CONDICIONES_POSTE).filter(a => CONDICIONES_POSTE[a].aplicaAntesDeSubir);
export { CONDICIONES_ANTES_DE_SUBIR, CONDICIONES_POSTE, REF_POSTE };
