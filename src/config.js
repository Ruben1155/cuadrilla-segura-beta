// Configuración pública del juego.
// URL_PUBLICA y PREFIJO se fijan al compilar (scripts/construir.mjs): la beta y el sitio oficial comparten dominio,
// así que cada uno guarda su progreso con un prefijo distinto en localStorage.
export const URL_PUBLICA =
  typeof __URL_PUBLICA__ == 'string'
    ? __URL_PUBLICA__
    : globalThis.process?.env?.URL_PUBLICA || 'https://ruben1155.github.io/cuadrilla-segura/';
export const PREFIJO =
  typeof __PREFIJO__ == 'string' ? __PREFIJO__ : globalThis.process?.env?.PREFIJO_ALMACEN || 'cuadrilla-segura:';
export const version = 'v5.1 · 2026-11';

// Proyecto de Supabase (ranking, salas, certificados). La llave "publishable" es pública por diseño:
// la seguridad la dan las políticas RLS y las funciones RPC del proyecto (ver docs/SUPABASE.md).
export const SUPABASE = {
  url: 'https://okhbiliodjuofzsjkolg.supabase.co',
  llave: 'sb_publishable_F3-PMi9uLDPR655ZOCs60g_m0S_C6Ec',
};

export const PROVINCIAS = ['San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'];

// Enlace opcional a un formulario externo para enviar resultados (vacío = desactivado).
export const FORMULARIO_RESULTADOS = { enlace: '' };
