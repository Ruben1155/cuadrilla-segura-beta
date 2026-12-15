# Cuadrilla Segura · versión de prueba (v5)

Versión en desarrollo del simulador 3D de seguridad para cuadrillas de tendido aéreo de fibra óptica. **No es la versión oficial**: sirve para probar los cambios en el teléfono.

**Probar:** https://ruben1155.github.io/cuadrilla-segura-beta/ (en el teléfono, en horizontal).

---

## Desarrollo

El código fuente está en `src/`. Lo que hay en la raíz (`index.html`, `mundo/`, `sw.js`…) es lo **publicado**: se genera con `npm run publicar` y no se edita a mano.

> El código de `src/` se **reconstruyó en diciembre de 2026 a partir de lo publicado** el 2026-11-23 (la laptop original quedó en el taller). El juego compilado se comporta igual que el publicado. Las funciones y los módulos tienen nombres legibles, pero muchas variables internas todavía tienen nombres cortos (`a`, `e`, `t`…) o heredados de la minificación (`Wh`, `su`, `ix`…). Se van renombrando a medida que se toca cada parte.

### Preparar una computadora nueva (Windows)

1. Instalar **Git** y **Node.js LTS** (versión 20 o más nueva). En PowerShell:
   ```
   winget install Git.Git OpenJS.NodeJS.LTS
   ```
   (o descargarlos de git-scm.com y nodejs.org). Cerrar y abrir la terminal después.
2. Clonar y entrar:
   ```
   git clone https://github.com/Ruben1155/cuadrilla-segura-beta.git
   cd cuadrilla-segura-beta
   ```
3. Instalar las dependencias: `npm install`
4. Arrancar en modo desarrollo: `npm run dev` y abrir http://localhost:8000 (el mundo abierto está en http://localhost:8000/mundo/). Cada vez que se guarda un archivo de `src/`, la página se recarga sola.

Para probar en el teléfono en la misma red wifi: abrir `http://<IP-de-la-laptop>:8000` (la IP sale con `ipconfig`).

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local con recarga automática (puerto 8000; otro puerto en PowerShell: `$env:PUERTO=8080; npm run dev`). |
| `npm run build` | Compila la beta en `dist/`. |
| `npm run build:oficial` | Compila para el sitio oficial en `dist/`. |
| `npm test` | Revisa los datos (jornadas, temas, preguntas) y que la compilación salga completa. |
| `npm run formato` | Da formato al código con Prettier. |
| `npm run publicar` | Compila la beta, la copia a la raíz de este repo y hace el commit. Con `-- --push` también lo sube. |
| `npm run publicar -- --oficial --destino ../cuadrilla-segura` | Lo mismo para el sitio oficial (clon local del repo `cuadrilla-segura`). |

GitHub Pages publica la rama `main`: hay que publicar estando en `main`. Pages tarda 1–2 minutos en actualizarse.

### Cómo está organizado `src/`

| Carpeta | Contenido |
| --- | --- |
| `main.js` | Arranque del juego principal: registra niveles, menú, partida y resultados. |
| `config.js` | URL pública, prefijo de `localStorage`, versión, Supabase, provincias. |
| `datos/` | Contenido: jornadas, preguntas, peligros, EPP, normativa (GS-101, GS-31…), anticaídas. |
| `jornadas/` | Tareas de cada tipo de jornada y el registro que las une con los niveles. |
| `niveles/` | Un archivo por tipo de trabajo (aéreo/poste, ducto, techo, media tensión, poda, galería, vial, cala, solar…). |
| `escena/`, `graficos/`, `motor/` | Personajes, camión, barrio, ciudad, texturas, geometría, reloj. |
| `ui/` | Interfaz, iconos, fuentes, opciones. |
| `audio/` | Música y efectos generados (sin archivos de sonido). |
| `servidor/supabase.js` | Sesión anónima, cola de partidas sin señal y llamadas RPC. |
| `sala.js` | Sala de capacitación (instructor + QR). |
| `marcador.js` | Marcador nacional: podio, tu posición y lo último guardado para ver sin señal. |
| `certificado.js`, `verificar.js` | Certificado con código y su verificación pública (`?verificar=`). |
| `progreso.js`, `puntaje.js` | Progreso guardado en el teléfono y cálculo de puntaje. |
| `mundo/` | Mundo abierto multijugador (`/mundo/`): terreno de Costa Rica, carreteras, tránsito, avatares y la conexión en tiempo real. Usa varios módulos del juego principal. |
| `recursos/` | Fuentes Montserrat, logo, modelo del personaje (`.glb`) y relieve (`.bin`). |

`publico/` tiene los archivos que se copian tal cual al publicar (service worker, manifiesto, iconos).

La base de datos (ranking, salas, certificados) está en Supabase: ver [docs/SUPABASE.md](docs/SUPABASE.md).
