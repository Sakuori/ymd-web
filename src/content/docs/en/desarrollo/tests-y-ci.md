---
title: Tests and CI
description: Which tests exist, where they live and what each workflow runs.
---

## Where tests live

| Layer                               | Where                                                                              | Tooling                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Rust, unit                          | next to the code (`mod tests` or `<module>/tests.rs`)                              | `cargo test`, `insta` for argv snapshots                                                           |
| Rust, integration                   | `src-tauri/core/tests/*.rs`; in `src-tauri/tests/`, the ones that need `ymd` built | fake yt-dlp, `httpmock`, `tempfile`                                                                |
| Rust, with real programs or network | `#[ignore]` tests, most of them named `real_*`                                     | by hand, with `-- --ignored`; each one says what it needs                                          |
| Frontend                            | `src/**/__tests__/*.test.ts(x)` or next to the module                              | Vitest + Testing Library + mock backend                                                            |
| Invariants                          | `src/i18n`, `src/theme`                                                            | Vitest: identical es/en keys, AA contrast, tokens                                                  |
| UI end-to-end                       | `e2e/*.spec.ts`                                                                    | Playwright + mock backend                                                                          |
| Server of the rooms                 | `rooms/server.test.ts`                                                             | Vitest with an imitation of Cloudflare's runtime                                                   |
| Extension                           | `extension/src/**/__tests__`, `extension/e2e`                                      | Vitest with a fake `chrome.*`; Playwright with real Chromium and a fake native host                |
| This site                           | [`ymd-web`](https://github.com/Sakuori/ymd-web) repository                         | Internal links and Playwright against the built site: security, accessibility, weight and the demo |

## The fake yt-dlp

Rust integration tests don't touch the network: they run `src-tauri/core/tests/support/fake_ytdlp.rs`, built with `--features test-support` and located with `env!("CARGO_BIN_EXE_fake-ytdlp")`. Environment variables control it:

| Variable               | Effect                                                                                                                                                                                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FAKE_YTDLP_SCENARIO`  | Scenario: `success`, `playlist`, `slow`, `error/<fixture>`, `warned/<fixture>`, `hang`, `hang-once`, `playlist-hang`, `sleep`, `orphan`, `probe-video`, `probe-playlist` or `json/<path>`, which answers with that file. The URL `fake://<scenario>` selects it too, which suits parallel tests |
| `FAKE_YTDLP_SCRIPT`    | A custom script, one directive per line (`out`, `err`, `sleep`, `hang`, `touch`, `cat`, `exit`)                                                                                                                                                                                                 |
| `FAKE_YTDLP_ARGV_FILE` | File where it records the arguments it received                                                                                                                                                                                                                                                 |

Copied under the name `ffprobe`, `ffmpeg`, `ymd-transcribe`, `ymd-translate`, `ymd-separate` or `ymd-karaoke`, it plays that program. The header of that file documents the remaining options. The one of Karaoke is apart, in `support/karaoke.rs`: it plays nothing and opens no microphone, and it can answer orders like the real one.

## The Karaoke rooms

No test connects to Cloudflare:

- `core/tests/rooms.rs` opens several ymds at once with a local server that does the same as the real one.
- `core/tests/rooms_cloud.rs` sets up, updates and removes the server in a fake Cloudflare (`support/cloudflare.rs`).
- `e2e/rooms.spec.ts` and `e2e/room.spec.ts` use the mock backend. In `pnpm dev:mock`, `window.__YMD_MOCK__.rooms` plays the others: `knock()` knocks on the door and `enter()` brings somebody in.

If you change `rooms/server.js`, try it by hand too in Cloudflare's runtime, which runs on your computer without an account or the internet:

1. Install `workerd` in a folder outside the repository. Put there a copy of `server.js` and the `rooms.capnp` that is in the header of `rooms/try.mjs`, with a key in `HOST_KEY`.
2. In that folder, run `npx workerd serve rooms.capnp`.
3. In the repository, run `node rooms/try.mjs http://127.0.0.1:8787 <key>`. It brings eight people into a room, with cuts and too many messages, and tells what each one noticed.

`core/tests/rooms/real.rs` does the same with several ymds and the real `ymd-karaoke`, without sounding or opening the microphone. Its header says what it needs and which command runs it.

## CI (`ci.yml`)

`ci.yml` validates every change. `main` only takes a PR, and only when its last job, `ci`, is green: it answers for all the others but the dependency audit. A `changes` job decides which areas a change touches with path filters:

| Filter      | Main paths                                                                          | Jobs                                                                                          |
| ----------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `rust`      | `src-tauri/**`, `rooms/server.js`                                                   | `rust` (fmt, clippy, tests on Windows and Linux; on `main`, on macOS too)                     |
| `frontend`  | `src/**`, `e2e/**`, `rooms/**`, `public/**`, Vite, TypeScript and Oxlint config     | `frontend` (lint, types, build), `unit` (with coverage), `e2e` in three parts and `snapshots` |
| `extension` | `extension/**`, `src/styles/**`                                                     | `extension` (lint, unit, build, zip, e2e)                                                     |
| `deps`      | `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `Cargo.toml`, `Cargo.lock` | `audit` (pnpm audit and cargo audit)                                                          |

- A change to `ci.yml` or to `.github/actions` turns on every filter.
- The snapshots of `e2e/__screenshots__` are of Windows, and only the `snapshots` job compares them. The `e2e` ones run the same tests on Linux without comparing, because its letters are different.
- `format` (oxfmt) always runs, since it covers the documentation too.
- **macOS only runs on `main` and by hand.** Its machines take about five minutes to arrive, more than everything else together, so a PR doesn't wait for them. If a change touches macOS code, run `ci.yml` by hand on its branch.
- On Linux, the `rust` job runs the tests with `cargo llvm-cov` instead of `cargo test`: the same suite, which also produces the coverage report (a summary in the run and the `rust-coverage` artifact, no threshold). Windows and macOS use `cargo test`. On Windows the tests' temporary folder is in the work disk, which is much faster.
- `build-check` builds the real app (frontend, extension and Tauri, debug and without installers) on Linux only, with its own Rust cache. The installers for all three OSes are built by `release.yml`.
- clippy, the tests and the CI builds use `--locked`: if `Cargo.lock` is out of date, CI fails instead of updating it.
- **On `main` everything runs**, regardless of paths, except `extension`, which almost never changes and only runs if it did. Manual runs (`workflow_dispatch`) run everything.
- A new push to a PR cancels that PR's previous run; on `main` every push finishes its run.

Skipped jobs count as passing. What each part may take, and what was measured to decide it, is in [`docs/specs/ci.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/ci.md); the repository rules, in [`docs/specs/repositorios.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/repositorios.md).

## Caches

GitHub limits cache to 10 GB per repository. Rust caches are saved from `main` only (PRs read them without overwriting) and there is one per purpose and OS: `debug-<runner>` (the `rust` job), `build-<runner>` (`build-check`) and `release-<runner>` (installers). They carry the runner in their name so that one version of Ubuntu does not read what another one built. The Ubuntu packages that Tauri needs come from the cache too, except in `release.yml`, which downloads the ones of that day.

A cache saved from a tag can only be read by that tag, so `release.yml` does not save its own: `warm-release-cache.yml` prepares it by building the same release binaries on `main` (same runners, targets and environment variables). A change to the matrix or environment of `release.yml` is repeated in `warm-release-cache.yml`, in the same PR.

## Other workflows

| Workflow                 | When                                                                   | What it does                                                                            |
| ------------------------ | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `release.yml`            | `v*` tags                                                              | Signed installers and a draft release (see [Releases](/en/desarrollo/releases/))        |
| `warm-release-cache.yml` | pushes to `main` touching `Cargo.lock` or `Cargo.toml`, weekly, manual | Builds the release binaries without installers and saves the cache `release.yml` reads  |
| `cache-cleanup.yml`      | when a PR closes; when CI ends on `main`; daily; manual                | Deletes the closed PR's caches; on `main` keeps only the newest cache of each key group |
