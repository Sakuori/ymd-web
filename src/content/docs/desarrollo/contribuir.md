---
title: Contribuir
description: Puesta en marcha, comandos y requisitos para fusionar cambios.
---

## Puesta en marcha

Requisitos: Node 24+, Rust estable (`rustup`) y, en Linux, las [dependencias de Tauri 2](https://v2.tauri.app/start/prerequisites/).

pnpm se usa a través de corepack; la versión exacta está en `package.json` → `packageManager`. Node 24 incluye corepack; desde Node 25 hay que instalarlo (`npm install -g corepack`).

```sh
corepack enable        # una vez (o "corepack pnpm ..." en cada comando)
pnpm install
pnpm tauri dev         # app de escritorio completa (Rust + webview)
pnpm dev:mock          # solo la interfaz, en http://localhost:1420, con un backend simulado
```

### Modo mock

`pnpm dev:mock` arranca el frontend con un backend falso con estado (`src/ipc/mock/`): dependencias, descargas con progreso, historial, ajustes, cookies y credenciales, en memoria y sin red. Se configura con parámetros en la URL, que se recuerdan en `localStorage` (salvo `clipboard`, `theme` y `lang`):

| Parámetro   | Valores                                                                   | Efecto                          |
| ----------- | ------------------------------------------------------------------------- | ------------------------------- |
| `scenario`  | `first-run`, `ready` (defecto), `outdated`, `complete`, `system-outdated` | Estado de las dependencias      |
| `speed`     | número, p. ej. `4`                                                        | Acelera las descargas simuladas |
| `brave`     | `closed`                                                                  | Brave cerrado                   |
| `firefox`   | `missing`                                                                 | Firefox sin instalar            |
| `ext`       | `none` (defecto), `synced`, `outdated`, `nobridge`                        | Estado del puente de cookies    |
| `platform`  | `windows` (defecto), `macos`, `linux`                                     | Sistema simulado y su ventana   |
| `clipboard` | texto                                                                     | Contenido del portapapeles      |
| `theme`     | `light`, `dark`                                                           | Tema con el que empieza         |
| `lang`      | `es`, `en`                                                                | Idioma con el que empieza       |

En la consola, `window.__YMD_MOCK__` da acceso al backend, por ejemplo `__YMD_MOCK__.setScenario("first-run")`. Las URL que contienen `bot`, `private`, `age` o `geo` fallan con el error correspondiente; `notfound` y `offline` fallan al revisar el enlace.

## Comandos

| Comando              | Qué hace                                                           |
| -------------------- | ------------------------------------------------------------------ |
| `pnpm check`         | lint + formato + tipos + tests del frontend                        |
| `pnpm test:coverage` | Vitest con cobertura v8                                            |
| `pnpm e2e`           | Playwright contra `dev:mock`                                       |
| `pnpm test:rust`     | `cargo test --workspace --features test-support`                   |
| `pnpm lint:rust`     | `cargo fmt --all --check` + `cargo clippy --workspace -D warnings` |
| `pnpm ext:test`      | Tests de la extensión ymd Cookies                                  |

Comprobación local completa: `pnpm check && pnpm test:rust && pnpm lint:rust`.

### Depurar el backend

Las compilaciones de desarrollo y de tests llevan poca información de depuración, para enlazar antes y ocupar menos disco: los errores muestran archivo y línea, pero un depurador no ve las variables. Para verlas, compila con `CARGO_PROFILE_DEV_DEBUG=true` en el entorno. Las dependencias siguen sin ella; para incluirlas, quita por un momento `[profile.dev.package."*"]` de `src-tauri/Cargo.toml`.

## Requisitos para fusionar

Un PR se fusiona cuando cumple estos requisitos:

- **Tests y CI:** el cambio incluye tests para el comportamiento nuevo o modificado, y todos los jobs de CI pasan (ver [Tests y CI](/desarrollo/tests-y-ci/)). Un test que falla se arregla o se reporta; no se desactiva.
- **Contrato IPC:** los comandos y eventos se mantienen sincronizados entre `model.rs`, el comando Rust, `src/ipc/types.ts`, `commands.ts` o `events.ts`, el backend simulado y sus tests (ver [Arquitectura](/desarrollo/arquitectura/#contrato-ipc)).
- **i18n:** español e inglés con claves idénticas; los componentes no contienen textos fijos.
- **Diseño:** los componentes solo usan tokens (variables CSS del tema), y los cambios visuales se revisan en tema claro y oscuro. Respeta `prefers-reduced-motion` y el foco visible.
- **Seguridad:** yt-dlp y las demás herramientas se ejecutan con una lista argv, nunca con una shell. Ningún secreto se guarda en disco en texto plano. Las contraseñas de cuentas van del llavero a yt-dlp con `--netrc-cmd`, nunca por argumentos; la contraseña de un video y el código 2FA solo se pasan a esa ejecución y no se guardan. No se suben al repositorio binarios descargados ni material de autenticación.
- **Documentación:** los cambios visibles para el usuario llevan otro PR en `ymd-web`, con las páginas en español y en inglés y los textos reales de la interfaz (`src/i18n/*.json`).

## Documentación

Este sitio tiene su propio repositorio, [`ymd-web`](https://github.com/Sakuori/ymd-web) (Astro Starlight). Las páginas en español están en la raíz y las inglesas en `en/`, con los mismos nombres de archivo.

- Un cambio visible en ymd lleva un PR en cada repositorio, enlazados. El de `ymd-web` se fusiona al publicar la versión, para que la web no se adelante a lo que se puede descargar.
- El sitio toma de la última versión publicada los colores, la marca, los textos y tamaños de los add-ons, el `CHANGELOG.md` y la demostración: nada de eso se copia a mano.
- El contrato del [puente de cookies](/desarrollo/puente-de-cookies/) cambia junto con la extensión y `native_host.rs`. Un test de `ymd-web` lee de sus dos páginas el bloque de la `key` y la línea «ID de la extensión», y los compara con la extensión: no cambies su formato.
- En `ymd`, `docs/assets/` guarda solo las imágenes del README.
