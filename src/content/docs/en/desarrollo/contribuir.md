---
title: Contributing
description: Setup, commands and merge requirements.
---

## Setup

Requirements: Node 24+, stable Rust (`rustup`) and, on Linux, the [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/).

pnpm is used through corepack; the exact version is in `package.json` → `packageManager`. Node 24 bundles corepack; from Node 25 on you have to install it (`npm install -g corepack`).

```sh
corepack enable        # once (or "corepack pnpm ..." for every command)
pnpm install
pnpm tauri dev         # full desktop app (Rust + webview)
pnpm dev:mock          # UI only, at http://localhost:1420, with a fake backend
```

### Mock mode

`pnpm dev:mock` runs the frontend against a stateful fake backend (`src/ipc/mock/`): dependencies, downloads with progress, history, settings, cookies and credentials, all in memory and offline. It is configured with URL parameters, remembered in `localStorage` (except `clipboard`, `theme` and `lang`):

| Parameter   | Values                                                                    | Effect                        |
| ----------- | ------------------------------------------------------------------------- | ----------------------------- |
| `scenario`  | `first-run`, `ready` (default), `outdated`, `complete`, `system-outdated` | State of the dependencies     |
| `speed`     | a number, e.g. `4`                                                        | Speeds up simulated downloads |
| `brave`     | `closed`                                                                  | Brave is closed               |
| `firefox`   | `missing`                                                                 | Firefox isn't installed       |
| `ext`       | `none` (default), `synced`, `outdated`, `nobridge`                        | State of the cookie bridge    |
| `platform`  | `windows` (default), `macos`, `linux`                                     | Simulated system and window   |
| `clipboard` | text                                                                      | Contents of the clipboard     |
| `theme`     | `light`, `dark`                                                           | Theme it starts with          |
| `lang`      | `es`, `en`                                                                | Language it starts with       |

In the console, `window.__YMD_MOCK__` gives access to the backend, for example `__YMD_MOCK__.setScenario("first-run")`. URLs containing `bot`, `private`, `age` or `geo` fail with the matching error; `notfound` and `offline` fail when the link is checked.

## Commands

| Command              | What it does                                                       |
| -------------------- | ------------------------------------------------------------------ |
| `pnpm check`         | lint + format + types + frontend tests                             |
| `pnpm test:coverage` | Vitest with v8 coverage                                            |
| `pnpm e2e`           | Playwright against `dev:mock`                                      |
| `pnpm test:rust`     | `cargo test --workspace --features test-support`                   |
| `pnpm lint:rust`     | `cargo fmt --all --check` + `cargo clippy --workspace -D warnings` |
| `pnpm ext:test`      | ymd Cookies extension tests                                        |

Full local check: `pnpm check && pnpm test:rust && pnpm lint:rust`.

### Debugging the backend

Development and test builds carry little debug information, so that they link sooner and take less disk: errors show the file and line, but a debugger can't see the variables. To see them, build with `CARGO_PROFILE_DEV_DEBUG=true` in the environment. Dependencies still go without; to include them, remove `[profile.dev.package."*"]` from `src-tauri/Cargo.toml` for a moment.

## Merge requirements

A PR is merged when it meets these requirements:

- **Tests and CI:** the change includes tests for new or modified behavior, and every CI job passes (see [Tests and CI](/en/desarrollo/tests-y-ci/)). A failing test is fixed or reported, never disabled.
- **IPC contract:** commands and events stay in sync across `model.rs`, the Rust command, `src/ipc/types.ts`, `commands.ts` or `events.ts`, the mock backend and their tests (see [Architecture](/en/desarrollo/arquitectura/#ipc-contract)).
- **i18n:** Spanish and English with identical keys; components contain no hard-coded strings.
- **Design:** components use tokens only (theme CSS variables), and visual changes are checked in light and dark themes. Respect `prefers-reduced-motion` and visible focus.
- **Security:** yt-dlp and the other tools run with an argv list, never through a shell. No secret is stored on disk in plain text. Account passwords go from the keychain to yt-dlp through `--netrc-cmd`, never in arguments; a video password and a 2FA code are only passed to that one run and are never stored. Downloaded binaries and authentication material are never committed.
- **Documentation:** user-visible changes come with another PR in `ymd-web`, with the Spanish and English pages and the app's real UI labels (`src/i18n/*.json`).

## Documentation

This site has its own repository, [`ymd-web`](https://github.com/Sakuori/ymd-web) (Astro Starlight). Spanish pages are at the root and English pages under `en/`, with the same file names.

- A user-visible change in ymd takes one PR in each repository, linked to each other. The `ymd-web` one is merged when the version is published, so the site never gets ahead of what can be downloaded.
- The site takes the colors, the brand, the texts and sizes of the add-ons, `CHANGELOG.md` and the demo from the latest published version: none of it is copied by hand.
- The [cookie bridge](/en/desarrollo/puente-de-cookies/) contract changes together with the extension and `native_host.rs`. A test in `ymd-web` reads the `key` block and the "Extension ID" line from both pages and compares them with the extension: keep their format.
- In `ymd`, `docs/assets/` holds only the README images.
