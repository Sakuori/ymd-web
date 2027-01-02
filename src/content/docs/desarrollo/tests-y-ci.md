---
title: Tests y CI
description: Qué tests hay, dónde viven y qué ejecuta cada workflow.
---

## Dónde viven los tests

| Capa                             | Dónde                                                                                 | Herramienta                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Rust, unitarios                  | junto al código (`mod tests` o `<módulo>/tests.rs`)                                   | `cargo test`, `insta` para snapshots de argv                                                             |
| Rust, integración                | `src-tauri/core/tests/*.rs`; en `src-tauri/tests/`, las que necesitan `ymd` compilado | yt-dlp falso, `httpmock`, `tempfile`                                                                     |
| Rust, con programas o red reales | tests `#[ignore]`, casi todos llamados `real_*`                                       | a mano, con `-- --ignored`; cada uno dice qué necesita                                                   |
| Frontend                         | `src/**/__tests__/*.test.ts(x)` o junto al módulo                                     | Vitest + Testing Library + backend simulado                                                              |
| Invariantes                      | `src/i18n`, `src/theme`                                                               | Vitest: claves es/en idénticas, contraste AA, tokens                                                     |
| E2E de la interfaz               | `e2e/*.spec.ts`                                                                       | Playwright + backend simulado                                                                            |
| Servidor de las salas            | `rooms/server.test.ts`                                                                | Vitest con una imitación del entorno de Cloudflare                                                       |
| Extensión                        | `extension/src/**/__tests__`, `extension/e2e`                                         | Vitest con un `chrome.*` falso; Playwright con Chromium real y un host nativo falso                      |
| Este sitio                       | repositorio [`ymd-web`](https://github.com/Sakuori/ymd-web)                           | Enlaces internos y Playwright sobre el sitio compilado: seguridad, accesibilidad, peso y la demostración |

## El yt-dlp falso

Los tests de integración de Rust no usan la red: ejecutan `src-tauri/core/tests/support/fake_ytdlp.rs`, que se compila con `--features test-support` y se obtiene con `env!("CARGO_BIN_EXE_fake-ytdlp")`. Se controla con variables de entorno:

| Variable               | Efecto                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `FAKE_YTDLP_SCENARIO`  | Escenario: `success`, `playlist`, `slow`, `error/<fixture>`, `warned/<fixture>`, `hang`, `hang-once`, `playlist-hang`, `sleep`, `orphan`, `probe-video`, `probe-playlist` o `json/<ruta>`, que responde con ese archivo. También se elige con la URL `fake://<escenario>`, útil para tests en paralelo |
| `FAKE_YTDLP_SCRIPT`    | Guion propio, con una instrucción por línea (`out`, `err`, `sleep`, `hang`, `touch`, `cat`, `exit`)                                                                                                                                                                                                    |
| `FAKE_YTDLP_ARGV_FILE` | Archivo donde registra los argumentos recibidos                                                                                                                                                                                                                                                        |

Copiado con el nombre `ffprobe`, `ffmpeg`, `ymd-transcribe`, `ymd-translate`, `ymd-separate` o `ymd-karaoke`, hace de ese programa. La cabecera del archivo documenta el resto de opciones. El de Karaoke está aparte, en `support/karaoke.rs`: no suena ni abre ningún micrófono, y puede contestar a las órdenes como el de verdad.

## Las salas de Karaoke

Ningún test se conecta a Cloudflare:

- `core/tests/rooms.rs` abre varios ymd a la vez con un servidor local que hace lo mismo que el de verdad.
- `core/tests/rooms_cloud.rs` monta, actualiza y quita el servidor en un Cloudflare falso (`support/cloudflare.rs`).
- `e2e/rooms.spec.ts` y `e2e/room.spec.ts` usan el backend simulado. En `pnpm dev:mock`, `window.__YMD_MOCK__.rooms` hace de los demás: `knock()` toca la puerta y `enter()` mete a alguien.

Si cambias `rooms/server.js`, pruébalo también a mano en el entorno de Cloudflare, que corre en tu equipo sin cuenta ni internet:

1. Instala `workerd` en una carpeta fuera del repositorio. Copia ahí `server.js` y el `rooms.capnp` que está en la cabecera de `rooms/try.mjs`, con una llave en `HOST_KEY`.
2. En esa carpeta, ejecuta `npx workerd serve rooms.capnp`.
3. En el repositorio, ejecuta `node rooms/try.mjs http://127.0.0.1:8787 <llave>`. Mete a ocho personas en una sala, con cortes y mensajes de más, y cuenta qué notó cada una.

`core/tests/rooms/real.rs` hace lo mismo con varios ymd y el `ymd-karaoke` de verdad, sin sonar ni abrir el micrófono. Su cabecera dice qué necesita y con qué orden se lanza.

## CI (`ci.yml`)

`ci.yml` valida cada cambio. A `main` solo se llega con un PR, y solo si su último job, `ci`, está en verde: responde por todos los demás menos la auditoría de dependencias. Un job `changes` decide qué áreas toca el cambio con filtros de rutas:

| Filtro      | Rutas principales                                                                       | Jobs                                                                                        |
| ----------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `rust`      | `src-tauri/**`, `rooms/server.js`                                                       | `rust` (fmt, clippy, tests en Windows y Linux; en `main`, también en macOS)                 |
| `frontend`  | `src/**`, `e2e/**`, `rooms/**`, `public/**`, configuración de Vite, TypeScript y Oxlint | `frontend` (lint, tipos, build), `unit` (con cobertura), `e2e` en tres partes y `snapshots` |
| `extension` | `extension/**`, `src/styles/**`                                                         | `extension` (lint, unitarios, build, zip, e2e)                                              |
| `deps`      | `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `Cargo.toml`, `Cargo.lock`     | `audit` (pnpm audit y cargo audit)                                                          |

- Un cambio en `ci.yml` o en `.github/actions` activa todos los filtros.
- Las capturas de `e2e/__screenshots__` son de Windows, y solo el job `snapshots` las compara. Los de `e2e` hacen las mismas pruebas en Linux sin comparar, porque su letra es otra.
- `format` (oxfmt) corre siempre, porque cubre también la documentación.
- **macOS corre solo en `main` y a mano.** Sus máquinas tardan unos cinco minutos en llegar, más que todo lo demás junto, así que un PR no las espera. Si un cambio toca código de macOS, lanza `ci.yml` a mano sobre su rama.
- En Linux, el job `rust` corre los tests con `cargo llvm-cov` en lugar de `cargo test`: la misma suite, que también genera el informe de cobertura (resumen en la ejecución y artefacto `rust-coverage`, sin umbral). Windows y macOS usan `cargo test`. En Windows, la carpeta temporal de las pruebas está en el disco de trabajo, que es mucho más rápido.
- `build-check` compila la app real (frontend, extensión y Tauri, en modo debug y sin instaladores) solo en Linux, con su propia caché de Rust. Los instaladores de los tres sistemas se compilan en `release.yml`.
- clippy, los tests y las compilaciones de CI usan `--locked`: si `Cargo.lock` no está al día, CI falla en vez de actualizarlo.
- **En `main` corre todo**, sin importar las rutas, menos `extension`, que casi nunca cambia y solo corre si cambió. Al lanzarlo a mano (`workflow_dispatch`) corre todo.
- Un push nuevo a un PR cancela la ejecución anterior de ese PR; en `main` cada push termina su ejecución.

Los jobs omitidos cuentan como aprobados. Qué puede tardar cada parte, y qué se midió para decidirlo, está en [`docs/specs/ci.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/ci.md); las reglas del repositorio, en [`docs/specs/repositorios.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/repositorios.md).

## Cachés

GitHub limita la caché a 10 GB por repositorio. Las cachés de Rust se guardan solo desde `main` (los PR las leen sin sobrescribirlas) y hay una por propósito y sistema: `debug-<runner>` (job `rust`), `build-<runner>` (`build-check`) y `release-<runner>` (instaladores). Llevan el runner en el nombre para que una versión de Ubuntu no lea lo que compiló otra. Los paquetes de Ubuntu que Tauri necesita también salen de la caché, menos en `release.yml`, que baja los del día.

Una caché guardada desde un tag solo la puede leer ese tag, así que `release.yml` no guarda la suya: la prepara `warm-release-cache.yml`, que compila en `main` los mismos binarios de release (mismos runners, targets y variables de entorno). Un cambio en la matriz o el entorno de `release.yml` se repite en `warm-release-cache.yml`, en el mismo PR.

## Otros workflows

| Workflow                 | Cuándo                                                                  | Qué hace                                                                                           |
| ------------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `release.yml`            | tags `v*`                                                               | Instaladores firmados y release en borrador (ver [Releases](/desarrollo/releases/))                |
| `warm-release-cache.yml` | push a `main` que toca `Cargo.lock` o `Cargo.toml`, cada semana, a mano | Compila los binarios de release sin instaladores y guarda la caché que lee `release.yml`           |
| `cache-cleanup.yml`      | al cerrar un PR; al acabar el CI de `main`; cada día; a mano            | Borra las cachés del PR cerrado; en `main` deja solo la caché más reciente de cada grupo de claves |
