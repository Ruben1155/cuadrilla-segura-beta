# Supabase

El juego usa un proyecto de Supabase para el ranking nacional, las salas de capacitación, los certificados y el mundo multijugador. La configuración está en `src/config.js`:

- URL: `https://okhbiliodjuofzsjkolg.supabase.co`
- Llave: la **publishable** (pública). Va dentro de la página y es seguro que se vea. **Nunca** poner aquí la `service_role` / secret key.

El proyecto de Supabase vive en la nube y **no se perdió con la laptop**. Lo que solo estaba en la laptop (si estaba) eran los archivos SQL. Las tablas, funciones y políticas siguen en Supabase.

## Guardar el esquema en el repo (pendiente, recomendado)

El código del juego llama a funciones SQL (RPC) cuyo código está solo en el panel de Supabase. Para no depender de eso, conviene guardarlo en `supabase/` dentro de este repo.

**Opción rápida (sin instalar nada):** en el panel de Supabase → *SQL Editor*, ejecutar:

```sql
select n.nspname as esquema, p.proname as funcion, pg_get_functiondef(p.oid) as definicion
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
order by p.proname;
```

y copiar cada `definicion` a `supabase/funciones/<nombre>.sql`. Para las tablas: *Database → Tables* y, para las políticas, *Authentication → Policies*.

**Opción completa (CLI de Supabase):** pide la contraseña de la base de datos (*Project Settings → Database*).

```
npx supabase login
npx supabase link --project-ref okhbiliodjuofzsjkolg
npx supabase db dump --schema public -f supabase/esquema.sql
```

`supabase/esquema.sql` no contiene datos de jugadores, solo la estructura. **No** subir dumps con datos (`--data-only`): tienen nombres de participantes.

## Autenticación

| Uso | Llamada | Notas |
| --- | --- | --- |
| Jugador | `POST auth/v1/signup` con `{}` | Usuario **anónimo**. Requiere *Authentication → Sign In / Providers → Allow anonymous sign-ins* activado. |
| Renovar | `POST auth/v1/token?grant_type=refresh_token` | Automático cuando vence el token. |
| Instructor | `POST auth/v1/token?grant_type=password` | Correo y contraseña. La cuenta debe existir en *Authentication → Users* y `es_instructor()` debe devolver `true`. |

La sesión se guarda en `localStorage` con la clave `<prefijo>sesion`. El prefijo es `cuadrilla-segura-beta:` en la beta y `cuadrilla-segura:` en la oficial.

## Funciones (RPC) que llama el juego

Todas se llaman con `POST rest/v1/rpc/<nombre>` y el token del usuario. Los nombres de los parámetros salen del código; los tipos son los probables.

| Función | Parámetros | Devuelve | Dónde |
| --- | --- | --- | --- |
| `registrar_partida` | `p_codigo` (sala o null), `p_clave` (jornada), `p_version`, `p_dificultad`, `p_eventos` (json), `p_tiempo` (s, entero) | resultado; si llama muy seguido, falla con un mensaje que contiene «demasiado rápido» y el juego reintenta a los 11 s | `servidor/supabase.js` (cola sin señal) |
| `marcador` | `p_tipo` (`global` / `tema` / `jornada`), `p_valor` (tema o clave de jornada), `p_region` (provincia o null) | filas `{puesto, nombre, region, jornadas, faltas, puntos, es_yo}` | `marcador.js` (botón 🏆 del menú) |
| `crear_sala` | — | código de sala (texto) | `sala.js` (instructor) |
| `unirse_sala` | `p_codigo`, `p_nombre`, `p_region` | datos de la sala | `sala.js` (`?sala=CODIGO`) |
| `estado_sala` | `p_codigo` | filas `{usuario, nombre, region, jornadas, puntos, estado}`; `estado` = `pendiente` / `validado` / `rechazado` | panel del instructor (cada 5 s) |
| `validar_participante` | `p_codigo`, `p_usuario`, `p_estado` | — | panel del instructor |
| `cerrar_sala` | `p_codigo` | — | panel del instructor |
| `es_instructor` | — | booleano | panel del instructor |
| `emitir_certificado` | — | `{codigo, nombre, region, emitido, puntaje, jornadas, temas}` | al aprobar la certificación |
| `verificar_certificado` | `p_codigo` | lo mismo, o vacío | `?verificar=CODIGO` (no necesita sesión) |

Reglas del marcador, según el texto que muestra el juego:

- **Global:** suma del mejor puntaje de cada jornada.
- **Tema:** suma del mejor puntaje del tema en cada jornada que lo evalúa.
- **Jornada:** mejor puntaje en esa jornada.
- **Desempate:** menos faltas y, después, menos tiempo. Solo cuentan los resultados **validados**, y solo la dificultad *Técnico*.

## Tiempo real (mundo multijugador)

`src/mundo/red.js` se conecta a `wss://…/realtime/v1/websocket` con la llave pública y entra al canal **público** `mundo-<sala>` (`private: false`) con *broadcast* (`self: true`) y *presence* (clave = id del jugador). No usa tablas.

Las posiciones entre jugadores van, cuando se puede, por un canal de datos WebRTC directo (STUN público de Google); el canal de Supabase sirve para la señalización y como respaldo. No hay servidor TURN, así que en algunas redes la conexión directa no se logra y todo va por Supabase.

## Probar sin tocar el ranking real

La beta y la oficial usan el **mismo** proyecto de Supabase. Las partidas de prueba entran al ranking nacional. Si hace falta probar cambios del ranking sin ensuciarlo, hay dos opciones:

- crear un segundo proyecto de Supabase con el mismo esquema y apuntar la beta a él (`SUPABASE` en `src/config.js`), o
- agregar una columna o un parámetro de «entorno» en `registrar_partida`/`marcador` para separar la beta.
