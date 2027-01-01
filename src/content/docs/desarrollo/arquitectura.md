---
title: Arquitectura
description: Módulos de Rust, frontend, contrato IPC y backend simulado.
tableOfContents: false
---

ymd es una aplicación [Tauri 2](https://v2.tauri.app/): un backend en Rust (`src-tauri/`) y una interfaz en React 19 y TypeScript (`src/`) que se comunican por IPC.

<figure class="archify-figure">
  <iframe data-archify="/diagramas/arquitectura.html" title="Diagrama de arquitectura de ymd" loading="lazy"></iframe>
  <figcaption>Cómo viaja un enlace desde la interfaz hasta yt-dlp, y dónde guarda ymd cada cosa. <a href="/diagramas/arquitectura.html" target="_blank" rel="noopener">Abrir el diagrama interactivo</a></figcaption>
</figure>

| Ruta         | Contenido                                                         |
| ------------ | ----------------------------------------------------------------- |
| `src/`       | Interfaz (React 19, TypeScript, Vite, zustand, i18next)           |
| `src-tauri/` | Backend: la aplicación de Tauri 2 y, en `core/`, el núcleo (Rust) |
| `extension/` | Extensión ymd Cookies (Manifest V3)                               |
| `e2e/`       | Tests end-to-end (Playwright)                                     |
| `rooms/`     | El servidor de las salas de Karaoke, un Worker de Cloudflare      |

## Backend (`src-tauri/`)

Son dos paquetes:

- **`ymd-core`** (`src-tauri/core/`) sabe todo lo que hace ymd y no conoce ninguna ventana: no depende de Tauri.
- **`ymd`** (`src-tauri/`) es la aplicación. Recibe lo que pide la interfaz, llama al núcleo y responde. Tiene `lib.rs` (arranque y cierre), `commands/`, `tray.rs` (icono de la bandeja) y `shell.rs`.

Es una arquitectura hexagonal: las reglas están en el centro y hablan con lo de fuera por interfaces, que las pruebas sustituyen. Son `app::Shell` (la ventana: avisos, idioma y portapapeles), `JobEnv`, `TranscriptEnv`, `SeparateEnv`, `KaraokeEnv`, `SkinEnv`, `RoomsEnv`, `CloudEnv`, `TelegramEnv`, `SecretStore` (las cuentas) y `Vault` (el llavero del sistema, con una sola puerta). `only_adapters_reach_outside` vigila qué archivos usan la red, otros procesos, SQLite y el llavero.

Cada módulo del núcleo usa los de su capa o los de abajo, y nunca en círculo. Lo comprueba `modules_only_use_the_layers_below`:

| Capa             | Módulos                                                          |
| ---------------- | ---------------------------------------------------------------- |
| 6. Casos de uso  | `app`                                                            |
| 5. Trabajos      | `jobs`, `transcribe`, `separate`, `karaoke`, `rooms`, `telegram` |
| 4. Servicios     | `auth`, `history`, `addon`                                       |
| 3. Herramientas  | `ytdlp`, `deps`                                                  |
| 2. Configuración | `settings`, `diagnostics`                                        |
| 1. Base          | `model`, `paths`, `process`, `tmp`, `timers`, `open_url`         |

`rooms` usa `karaoke` para cantar y para oír, y `karaoke` no sabe que hay salas.

La interfaz nunca pasa rutas para abrir: `open_item` recibe un id o una carpeta conocida y busca la ruta en Rust. `open_link` solo abre páginas web.

### El núcleo (`src-tauri/core/src/`)

- **`app/`**: lo que se le puede pedir a ymd, por temas: abrir y mantener al día (`start.rs`), herramientas, ajustes, cola, catálogo, cuentas y diagnóstico. `core.rs` tiene lo que comparten todos, y `shell.rs`, la interfaz con la ventana y sus avisos.
- **`model.rs`**: todos los tipos del IPC (serde, camelCase). Es la fuente de verdad del contrato.
- **`deps/`**: herramientas gestionadas.
  - `catalog.rs`: datos puros; qué archivo descargar por sistema y arquitectura, y cómo verificarlo.
  - `manager.rs`: descarga, verificación SHA-256 y cancelación. `files.rs` pone cada archivo en su sitio de una vez, y lo devuelve si algo falla. `download.rs` corta una descarga que trae más bytes de los previstos.
  - `transcriber.rs`, `translator.rs`, `separator.rs` y `karaoke.rs`: los programas y modelos de los add-ons, con su tamaño y su suma fijos.
  - `jsruntime.rs`: detección de Node (el gestionado primero), Deno, Bun y QuickJS; `nodejs.rs`: la última LTS de Node desde `nodejs.org/dist/index.json`.
- **`ytdlp/`**: integración con yt-dlp.
  - `args.rs`: construye la lista argv (función pura, con snapshots de `insta`).
  - `progress.rs`: interpreta las marcas de progreso de la salida estándar.
  - `errors.rs`: traduce stderr a un `ErrorCode` (ver [Solución de problemas](/solucion-de-problemas/)).
  - `probe.rs`: convierte la salida de `-J` en la ficha del enlace.
- **`jobs.rs`**: la cola FIFO, con un límite de descargas simultáneas (1 a 8); cancelar mata el árbol de procesos. `jobs/run.rs` ejecuta cada descarga y `jobs/names.rs` le da su nombre final. Ver el [ciclo de una descarga](#ciclo-de-una-descarga).
- **`history.rs`**: el catálogo, en SQLite. `history/songs.rs` guarda ahí las canciones de Karaoke con su letra (migración 7) y sus mejores marcas (migración 8), y si traen la voz original (migración 9): cada una es de su entrada y se va con ella.
- **`addon/`**: lo que comparten los add-ons. `runs.rs` es la lista de lo que hace cada uno: por turnos, en el orden en que se pidió, con cancelar, resolver y olvidar. `program.rs` ejecuta su programa con prioridad baja, lo lee línea a línea, con límites, y lo cierra; `media.rs` mide la duración con ffprobe y saca el audio con ffmpeg; `files.rs` guarda el resultado junto al original sin pisar nada.
- **`transcribe/`**: subtítulos y texto de un archivo del catálogo, uno a la vez y fuera de la cola de descargas.
  - `captions.rs`: elige la pista y la pide con yt-dlp, sin reintentos.
  - `engine.rs`: sin subtítulos, ejecuta [ymd-transcribe](https://github.com/Sakuori/ymd-transcribe) y lee lo que oye. Su `PROTOCOL.md` describe la conversación.
  - `translate.rs`: lo mismo con [ymd-translate](https://github.com/Sakuori/ymd-translate), frase a frase. `sentences.rs` junta los subtítulos en frases y reparte la traducción en el mismo tramo.
  - `cues.rs`: convierte `json3`, VTT, SRT o las palabras oídas en los dos archivos; `files.rs` les da nombre.
- **`separate/`**: la voz y la música de un archivo del catálogo, por turnos con las transcripciones y las canciones de Karaoke.
  - `engine.rs`: ejecuta [ymd-separate](https://github.com/Sakuori/ymd-separate) y comprueba lo que devuelve. Su `PROTOCOL.md` describe la conversación.
  - `media.rs`: hace los archivos con ffmpeg, con las etiquetas y la carátula del original. `names.rs` les da nombre, y por él reconoce lo que un archivo ya tiene hecho.
- **`karaoke/`**: prepara las canciones del catálogo y las hace sonar con la letra a tiempo. Avisa con `karaoke://prep` (cómo va cada preparación), `karaoke://songs` (la lista cambió), `karaoke://sing` (por dónde va la que suena y sus puntos), `karaoke://voice` (la nota y el volumen de quien canta, unas 30 veces por segundo) y `karaoke://check` (cómo va la prueba del micrófono).
  - `prepare.rs`: las etapas, de una en una: letra, audio, separar la voz con `separate::engine`, melodía y tiempos. Trabaja en `tmp/` y la carpeta pasa entera a su sitio al final, que conoce `library.rs`.
  - `lyrics.rs`: convierte en líneas los subtítulos, el texto pegado o lo que se oyó. `timing.rs`: encuentra cada palabra en la canción a partir de lo que oye el Transcriptor, sin otro modelo.
  - `engine.rs` y `sing.rs`: ejecutan [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke) para preparar y para cantar. Su `PROTOCOL.md` describe la conversación. Al cantar, solo la interfaz dice que sigue ahí (`alive`); sin eso, el programa se pausa a los 2 s y se cierra a los 30.
  - `stage.rs`: lo que está abierto, una canción o una prueba del micrófono, nunca dos cosas. `check.rs` prueba el micrófono y mide su retraso, `devices.rs` dice cuáles hay y `talk.rs` lee lo que cuenta el programa.
  - `score.rs`: los puntos, una cuenta pura con la melodía que lee `melody.rs`. Decide también qué es una voz y qué es la música de los parlantes; la ventana solo dibuja.
  - Con la ventana escondida o minimizada, `Karaoke::in_view` la pausa y no deja que siga: ver [Con la ventana escondida, la canción seguía](/desarrollo/casos-de-borde/#con-la-ventana-escondida-la-canción-seguía). Los requisitos están en [`docs/specs/karaoke.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/karaoke.md).
  - `share.rs` y `together.rs`: lo que sale de una canción que se canta para otros, 10 veces por segundo. `hear.rs` y `stage/heard.rs`: la que canta otra persona, que suena con `ymd-karaoke hear` sobre la copia propia.
- **`rooms/`**: las [salas en línea](/guia/salas/). No se conecta a nada hasta que se crea una o se entra en una, y hay una a la vez. Avisa con `room://update` (cómo va la sala) y `room://server` (cómo va el servidor de la persona).
  - `room/`: las reglas de una sala, sin reloj ni conexión. `live.rs` y `live/` les ponen el reloj, la conexión y el escenario, y hacen lo que ellas dicen.
  - `link.rs`: la conexión, un WebSocket que vuelve solo. `seal.rs`: el cifrado de extremo a extremo (XChaCha20-Poly1305). La clave va en la invitación (`invite.rs`), detrás de `#`, y el servidor no la recibe.
  - `trust.rs` revisa lo que dicen los demás antes de usarlo. `address.rs` arma la dirección de una canción a partir del sitio y su id: por la sala nunca viaja una. `match_up.rs` compara dos copias por lo fuerte que suena su música, y dice si son la misma grabación y cuánto se lleva una de la otra.
  - `cloud/`: monta, actualiza y quita el servidor en la cuenta de la persona. `by_hand.rs` toma el permiso que ella copia. `sign_in.rs` lo pide con un botón, y está apagado mientras ymd no esté registrado en Cloudflare. El permiso solo está en memoria; la llave del servidor, en el llavero (`kept.rs`).
  - El servidor es un solo archivo, `rooms/server.js`, en la raíz del repositorio: un Worker con un Durable Object por sala, que reparte mensajes cifrados y no guarda nada. ymd lo lleva dentro y lo sube tal cual. Los requisitos y los mensajes están en [`docs/specs/salas.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/salas.md).
- **`telegram/`**: descarga lo que la persona pide desde su teléfono y le envía archivos del catálogo, por su propio bot. Es el único add-on sin programa aparte. Apagado no se conecta; encendido escucha el chat sin abrir ningún puerto.
  - `mod.rs`: encender, vincular y apagar. `key.rs`: la clave, que solo vive en el llavero, igual que los datos de la app de la persona (`app.rs`). `link.rs`: el código de un solo uso y de quién se acepta.
  - `api.rs`: habla con `api.telegram.org`, sin redirecciones, con respuestas de hasta 1 MiB, y quita la clave de cada error. `sends.rs`: los envíos, uno a la vez y aparte de la cola de descargas. `media.rs`: portada, duración y las partes de un audio largo.
  - `direct.rs`: lo que pasa de 50 MB, directo a los servidores de Telegram con su protocolo, MTProto. El cifrado es de [`grammers`](https://codeberg.org/Lonami/grammers), con la versión fija. Entra como el bot, con la sesión solo en memoria, y sube el archivo en partes de 512 KiB por dos conexiones que duran lo que dura el envío. Tras un corte sigue por la primera parte que falta. Las pruebas usan un servidor propio que habla ese protocolo (`tests/support/straight.rs`).
  - `chat/`: pide los mensajes a Telegram con una petición larga a la vez y solo atiende a la cuenta vinculada. Cada enlace pasa la misma comprobación que los del navegador y llega a la cola por el puerto `TelegramEnv`. Después sigue la descarga, con lo que cuenta `news.rs`, y edita su mensaje cada 5 s como mucho. `words.rs` tiene lo que dice el bot, `fit.rs` calcula las calidades de un video, y `menu.rs` pone los botones para pedir un archivo en otro formato. Se descarga con un preajuste `fit-…` u `other-…` de `settings.rs`, que no sale en **Ajustes** y da a cada formato su propio nombre de archivo. `errands.rs` pide a los add-ons lo que hay en **Otros formatos**, con los puertos `separations` y `transcripts` de `TelegramEnv`: es un trabajo como los de la ventana, y si ella pidió lo mismo hay uno solo. `captions.rs`, fuera de `chat/`, pone los subtítulos en el video con FFmpeg. Los requisitos están en [`docs/specs/telegram-botones.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/telegram-botones.md).
  - Si deja de escuchar, `TelegramStatus.chatTrouble` dice por qué. Sin conexión reintenta solo; en los demás casos, el comando `telegram_listen` vuelve a empezar, salvo que la clave ya no sirva.
- **`settings.rs`**: ajustes en JSON, saneados al leer.
- **`auth/`**: navegadores y perfiles, cookies, llavero del sistema, ayudante `--netrc-cmd`, y el host nativo del [puente de cookies](/desarrollo/puente-de-cookies/) con su registro en los navegadores.
- **`diagnostics/`**: registros locales en JSON, sin datos sensibles, su retención y el zip de **Exportar diagnóstico**. Nada se envía por red.
- **`open_url.rs`** (enlaces que llegan de **Descargar con ymd**) y **`timers.rs`** (tareas periódicas que respetan la suspensión del equipo).
- **`paths.rs`**, **`tmp.rs`** (la carpeta de trabajo de cada descarga) y **`process/`** (procesos sin consola, en su propio grupo; `run.rs`: una ejecución corta, con límite de tiempo y cancelación; `appimage.rs`: lo que un AppImage configura para ymd no llega a los demás programas).

## Ciclo de una descarga

Cada trabajo de la cola pasa por estas etapas (`JobStage` en `model.rs`). Uniendo y Procesando solo aparecen cuando hacen falta. Pausar funciona en cualquier etapa sin terminar; al reanudar, el trabajo vuelve al frente de la cola.

<figure class="archify-figure">
  <iframe data-archify="/diagramas/ciclo-de-descarga.html" title="Diagrama de estados de una descarga" loading="lazy"></iframe>
  <figcaption>Reintentar no revive el trabajo: encola uno nuevo con la misma petición. <a href="/diagramas/ciclo-de-descarga.html" target="_blank" rel="noopener">Abrir el diagrama interactivo</a></figcaption>
</figure>

## Frontend (`src/`)

- **`ipc/`**: `types.ts` (espejo de `model.rs`), `commands.ts` (el único sitio que llama a `invoke`), `events.ts` (`listen` tipado) y `mock/` (backend simulado).
- **`screens/`**: Recibir, Registro, Catálogo, Karaoke (con su add-on), Dependencias, Add-ons, Ajustes y la pantalla de inicio.
- **`app/`**: ventana principal, arranque, atajos y avisos.
- **`ui/`**: componentes primitivos. **`store/`**: estado con zustand. **`theme/`** y **`styles/`**: tokens de diseño y temas. **`i18n/`**: textos en español e inglés.
- Tiene capas, como el núcleo: cada carpeta usa solo las de abajo, y solo `ipc/` habla con Tauri. Están en [`docs/specs/ventana.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/ventana.md) y `src/__tests__/architecture.test.ts` las comprueba.
- **`data/`**: lista de sitios compatibles, generada por `scripts/gen-supported-sites.mjs`. **`shared/`**: código que también usa la extensión.

## Contrato IPC

Un comando o evento del IPC abarca estas piezas:

1. `src-tauri/core/src/model.rs`: tipos serde (camelCase). Un aviso nuevo es una variante de `Event`, en `app/shell.rs`.
2. `src-tauri/core/src/app/`: qué hace, con su prueba en `core/tests/app.rs`.
3. `src-tauri/src/commands/*.rs`: el `#[tauri::command]`, que solo recibe, llama y responde, y su registro en `lib.rs`.
4. `src/ipc/types.ts`: el espejo TypeScript de los tipos.
5. `src/ipc/commands.ts` (o `events.ts`): el wrapper tipado.
6. `src/ipc/mock/backend.ts`: su implementación en el backend simulado; si falta, el modo mock y los tests fallan con `unhandled command`.
7. Tests: Rust para la lógica, un test del mock y los de la pantalla que lo use.

## Backend simulado

`src/ipc/mock/` implementa todo el contrato en memoria. Lo usan `pnpm dev:mock`, los tests de Vitest y los e2e de Playwright.

```ts
import { installMockBackend } from "../ipc/mock";
const be = installMockBackend({ scenario: "first-run", clock: "manual" });
// ... renderizar, hacer clic en "Instalar" ...
await be.manualClock.advanceAsync(2000);
```

`src/test/setup.ts` limpia el DOM y el backend después de cada test. Los escenarios y las URL que simulan errores están en [Modo mock](/desarrollo/contribuir/#modo-mock). En Rust, los tests de integración usan [un yt-dlp falso](/desarrollo/tests-y-ci/#el-yt-dlp-falso).
