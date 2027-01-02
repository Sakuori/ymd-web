---
title: Architecture
description: Rust modules, frontend, IPC contract and mock backend.
tableOfContents: false
---

ymd is a [Tauri 2](https://v2.tauri.app/) app: a Rust backend (`src-tauri/`) and a React 19 + TypeScript UI (`src/`) talking over IPC.

<figure class="archify-figure">
  <iframe data-archify="/diagramas/en/architecture.html" title="ymd architecture diagram" loading="lazy"></iframe>
  <figcaption>How a link travels from the interface to yt-dlp, and where ymd keeps each thing. <a href="/diagramas/en/architecture.html" target="_blank" rel="noopener">Open the interactive diagram</a></figcaption>
</figure>

| Path         | Contents                                                  |
| ------------ | --------------------------------------------------------- |
| `src/`       | UI (React 19, TypeScript, Vite, zustand, i18next)         |
| `src-tauri/` | Backend: the Tauri 2 app and, in `core/`, the core (Rust) |
| `extension/` | ymd Cookies extension (Manifest V3)                       |
| `e2e/`       | End-to-end tests (Playwright)                             |
| `rooms/`     | The server of the Karaoke rooms, a Cloudflare Worker      |

## Backend (`src-tauri/`)

There are two crates:

- **`ymd-core`** (`src-tauri/core/`) knows everything ymd does and no window at all: it doesn't depend on Tauri.
- **`ymd`** (`src-tauri/`) is the app. It takes what the interface asks for, calls the core and answers. It has `lib.rs` (start-up and quitting), `commands/`, `tray.rs` (tray icon) and `shell.rs`.

It is a hexagonal architecture: the rules are in the center and reach the outside through interfaces, which the tests replace. They are `app::Shell` (the window: events, language and clipboard), `JobEnv`, `TranscriptEnv`, `SeparateEnv`, `KaraokeEnv`, `SkinEnv`, `RoomsEnv`, `CloudEnv`, `TelegramEnv`, `SecretStore` (the accounts) and `Vault` (the system keychain, with a single door). `only_adapters_reach_outside` watches which files use the network, other processes, SQLite and the keychain.

Each module of the core uses those of its own layer or of the ones below it, never in a circle. `modules_only_use_the_layers_below` checks it:

| Layer            | Modules                                                          |
| ---------------- | ---------------------------------------------------------------- |
| 6. Use cases     | `app`                                                            |
| 5. Jobs          | `jobs`, `transcribe`, `separate`, `karaoke`, `rooms`, `telegram` |
| 4. Services      | `auth`, `history`, `addon`                                       |
| 3. Tools         | `ytdlp`, `deps`                                                  |
| 2. Configuration | `settings`, `diagnostics`                                        |
| 1. Base          | `model`, `paths`, `process`, `tmp`, `timers`, `open_url`         |

`rooms` uses `karaoke` to sing and to hear, and `karaoke` doesn't know that there are rooms.

The interface never passes a path to open: `open_item` takes an id or a known folder and looks the path up in Rust. `open_link` only opens web pages.

### The core (`src-tauri/core/src/`)

- **`app/`**: what can be asked of ymd, by subject: opening and keeping up (`start.rs`), tools, settings, queue, catalog, accounts and diagnostics. `core.rs` holds what they all share, and `shell.rs` the interface with the window and its events.
- **`model.rs`**: every IPC type (serde, camelCase). The source of truth of the contract.
- **`deps/`**: managed tools.
  - `catalog.rs`: pure data; which asset to download per OS and architecture, and how to verify it.
  - `manager.rs`: download, SHA-256 verification and cancellation. `files.rs` puts each file in its place in one go, and puts the former one back if something fails. `download.rs` cuts off a download that brings more bytes than expected.
  - `transcriber.rs`, `translator.rs`, `separator.rs` and `karaoke.rs`: the programs and models of the add-ons, with their size and checksum pinned.
  - `jsruntime.rs`: Node (managed first), Deno, Bun and QuickJS detection; `nodejs.rs`: the latest Node LTS from `nodejs.org/dist/index.json`.
- **`ytdlp/`**: yt-dlp integration.
  - `args.rs`: builds the argv list (a pure function, with `insta` snapshots).
  - `progress.rs`: parses the progress markers on standard output.
  - `errors.rs`: maps stderr to an `ErrorCode` (see [Troubleshooting](/en/solucion-de-problemas/)).
  - `probe.rs`: turns `-J` output into the link's card.
- **`jobs.rs`**: the FIFO queue, with a limit on simultaneous downloads (1 to 8); cancel kills the process tree. `jobs/run.rs` runs each download and `jobs/names.rs` gives it its final name. See the [download lifecycle](#download-lifecycle).
- **`history.rs`**: the catalog, in SQLite. `history/songs.rs` keeps the songs of Karaoke there with their lyrics (migration 7) and their best marks (migration 8), and whether they have the original voice (migration 9): each one belongs to its entry and leaves with it.
- **`addon/`**: what the add-ons share. `runs.rs` is the list of what each one does: by turns, in the order they were asked for, with cancel, resolve and forget. `program.rs` runs their program with low priority, reads it line by line, with limits, and closes it; `media.rs` measures the length with ffprobe and takes the audio out with ffmpeg; `files.rs` saves the result next to the original without overwriting anything.
- **`transcribe/`**: captions and text of a file in the catalog, one at a time and outside the download queue.
  - `captions.rs`: picks the track and asks yt-dlp for it, without retries.
  - `engine.rs`: without captions, runs [ymd-transcribe](https://github.com/Sakuori/ymd-transcribe) and reads what it hears. Its `PROTOCOL.md` describes the conversation.
  - `translate.rs`: the same with [ymd-translate](https://github.com/Sakuori/ymd-translate), sentence by sentence. `sentences.rs` joins the captions into sentences and spreads the translation over the same stretch.
  - `cues.rs`: turns `json3`, VTT, SRT or the words that were heard into the two files; `files.rs` names them.
- **`separate/`**: the voice and the music of a file in the catalog, taking turns with the transcripts and the songs of Karaoke.
  - `engine.rs`: runs [ymd-separate](https://github.com/Sakuori/ymd-separate) and checks what it gives back. Its `PROTOCOL.md` describes the conversation.
  - `media.rs`: makes the files with ffmpeg, with the tags and the cover of the original. `names.rs` names them, and that is how it knows what a file has already.
- **`karaoke/`**: prepares songs of the catalog and plays them with the lyrics in time. It tells with `karaoke://prep` (how each preparation goes), `karaoke://songs` (the list changed), `karaoke://sing` (where the one that plays is, and its points), `karaoke://voice` (the note and the volume of who sings, some 30 times a second) and `karaoke://check` (how the trial of the microphone goes).
  - `prepare.rs`: the stages, one at a time: lyrics, audio, separating the voice with `separate::engine`, melody and times. It works in `tmp/`, and the folder goes whole to its place at the end, which `library.rs` knows.
  - `lyrics.rs`: turns captions, pasted text or what was heard into lines. `timing.rs`: finds each word in the song from what the Transcriber hears, with no other model.
  - `engine.rs` and `sing.rs`: run [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke) to prepare and to sing. Its `PROTOCOL.md` describes the conversation. While singing, only the interface says that it is still there (`alive`); without that, the program pauses after 2 s and closes after 30.
  - `stage.rs`: what is open, a song or a trial of the microphone, never both. `check.rs` tries the microphone and measures its delay, `devices.rs` says which ones there are and `talk.rs` reads what the program tells.
  - `score.rs`: the points, plain arithmetic with the melody that `melody.rs` reads. It also decides what is a voice and what is the music of the speakers; the window only draws.
  - With the window hidden or minimized, `Karaoke::in_view` pauses it and keeps it paused: see [With the window hidden, the song went on](/en/desarrollo/casos-de-borde/#with-the-window-hidden-the-song-went-on). The requirements are in [`docs/specs/karaoke.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/karaoke.md) (in Spanish).
  - `share.rs` and `together.rs`: what goes out of a song that is sung for others, 10 times a second. `hear.rs` and `stage/heard.rs`: the one that somebody else sings, played with `ymd-karaoke hear` over the own copy.
- **`rooms/`**: the [online rooms](/en/guia/salas/). It connects to nothing until one is created or joined, and there is one at a time. It emits `room://update` (how the room goes) and `room://server` (how the person's server goes).
  - `room/`: the rules of a room, without a clock or a connection. `live.rs` and `live/` give them the clock, the connection and the stage, and do what they say.
  - `link.rs`: the connection, a WebSocket that comes back by itself. `seal.rs`: the end-to-end encryption (XChaCha20-Poly1305). The key goes in the invitation (`invite.rs`), after `#`, and the server doesn't get it.
  - `trust.rs` checks what the others say before it is used. `address.rs` makes the address of a song from its site and its id there: one never travels through the room. `match_up.rs` compares two copies by how loud their music is, and tells whether they are the same recording and how far one is from the other.
  - `cloud/`: sets up, updates and removes the server in the person's account. `by_hand.rs` takes the permission that they copy. `sign_in.rs` asks for it with a button, and is off while ymd is not registered in Cloudflare. The permission is only in memory; the key of the server, in the keychain (`kept.rs`).
  - The server is a single file, `rooms/server.js`, at the root of the repository: a Worker with one Durable Object per room, which hands out encrypted messages and stores nothing. ymd carries it inside and uploads it as it is. The requirements and the messages are in [`docs/specs/salas.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/salas.md) (in Spanish).
- **`telegram/`**: downloads what the person asks for from their phone and sends them files of the catalog, through their own bot. It is the only add-on without a separate program. Off, it doesn't connect; on, it listens to the chat without opening any port.
  - `mod.rs`: turning on, linking and turning off. `key.rs`: the key, which only lives in the keychain, like the details of the person's own app (`app.rs`). `link.rs`: the one-use code and who it accepts it from.
  - `api.rs`: talks to `api.telegram.org`, with no redirects and answers of up to 1 MiB, and takes the key out of every error. `sends.rs`: the sends, one at a time and apart from the download queue. `media.rs`: cover, length and the parts of long audio.
  - `direct.rs`: what is over 50 MB, straight to Telegram's servers with their protocol, MTProto. The encryption is from [`grammers`](https://codeberg.org/Lonami/grammers), with its version pinned. It signs in as the bot, with the session only in memory, and uploads the file in 512 KiB parts over two connections that last as long as the send. After a cut it goes on from the first part that is missing. The tests use a server of their own that speaks that protocol (`tests/support/straight.rs`).
  - `chat/`: asks Telegram for the messages with one long request at a time and only answers the linked account. Each link passes the same check as the ones from the browser and reaches the queue through the `TelegramEnv` port. Then it follows the download, with what `news.rs` tells, and edits its message every 5 s at most. `words.rs` has what the bot says, `fit.rs` works out the qualities of a video, and `menu.rs` puts the buttons to ask for a file in another format. It downloads with a `fit-…` or `other-…` preset of `settings.rs`, which doesn't show in **Settings** and gives each format a file name of its own. `errands.rs` asks the add-ons for what is in **Other formats**, through the `separations` and `transcripts` ports of `TelegramEnv`: it is a run like the ones of the window, and if the window asked for the same there is only one. `captions.rs`, outside `chat/`, puts the captions in the video with FFmpeg. The requirements are in [`docs/specs/telegram-botones.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/telegram-botones.md) (in Spanish).
  - If it stops listening, `TelegramStatus.chatTrouble` says why. Without a connection it tries again by itself; in the other cases, the `telegram_listen` command starts again, unless the key no longer works.
- **`settings.rs`**: JSON settings, sanitized on read.
- **`auth/`**: browsers and profiles, cookies, system keychain, the `--netrc-cmd` helper, and the [cookie bridge](/en/desarrollo/puente-de-cookies/) native host with its browser registration.
- **`diagnostics/`**: local JSON logs without sensitive data, their retention and the **Export diagnostics** zip. Nothing is sent over the network.
- **`open_url.rs`** (links arriving from **Download with ymd**) and **`timers.rs`** (periodic tasks that cope with the computer sleeping).
- **`paths.rs`**, **`tmp.rs`** (the working folder of each download) and **`process/`** (console-less processes in their own group; `run.rs`: one short run, with a time limit and cancellation; `appimage.rs`: what an AppImage sets up for ymd doesn't reach the other programs).

## Download lifecycle

Every queued job goes through these stages (`JobStage` in `model.rs`). Merging and Processing only show up when needed. Pausing works at any unfinished stage; resuming puts the job back at the front of the queue.

<figure class="archify-figure">
  <iframe data-archify="/diagramas/en/download-lifecycle.html" title="Download state diagram" loading="lazy"></iframe>
  <figcaption>Retry doesn't revive the job: it enqueues a new one with the same request. <a href="/diagramas/en/download-lifecycle.html" target="_blank" rel="noopener">Open the interactive diagram</a></figcaption>
</figure>

## Frontend (`src/`)

- **`ipc/`**: `types.ts` (mirror of `model.rs`), `commands.ts` (the only place that calls `invoke`), `events.ts` (typed `listen`) and `mock/` (fake backend).
- **`screens/`**: Receive, Ledger, Catalog, Karaoke (with its add-on), Dependencies, Add-ons, Settings and the welcome screen.
- **`app/`**: main window, start-up, shortcuts and notices.
- **`ui/`**: primitive components. **`store/`**: zustand state. **`theme/`** and **`styles/`**: design tokens and themes. **`i18n/`**: Spanish and English strings.
- It has layers, like the core: each folder uses only the ones below it, and only `ipc/` talks with Tauri. They are in [`docs/specs/ventana.md`](https://github.com/Sakuori/ymd/blob/main/docs/specs/ventana.md) and `src/__tests__/architecture.test.ts` checks them.
- **`data/`**: the supported-sites list, generated by `scripts/gen-supported-sites.mjs`. **`shared/`**: code the extension uses too.

## IPC contract

An IPC command or event spans these pieces:

1. `src-tauri/core/src/model.rs`: serde types (camelCase). A new event is a variant of `Event`, in `app/shell.rs`.
2. `src-tauri/core/src/app/`: what it does, with its test in `core/tests/app.rs`.
3. `src-tauri/src/commands/*.rs`: the `#[tauri::command]`, which only takes, calls and answers, and its registration in `lib.rs`.
4. `src/ipc/types.ts`: the TypeScript mirror of the types.
5. `src/ipc/commands.ts` (or `events.ts`): the typed wrapper.
6. `src/ipc/mock/backend.ts`: its fake-backend implementation; without it, mock mode and tests fail with `unhandled command`.
7. Tests: Rust for the logic, a mock test and the tests of the screen that uses it.

## Mock backend

`src/ipc/mock/` implements the whole contract in memory. `pnpm dev:mock`, the Vitest tests and the Playwright e2e tests all use it.

```ts
import { installMockBackend } from "../ipc/mock";
const be = installMockBackend({ scenario: "first-run", clock: "manual" });
// ... render, click "Install" ...
await be.manualClock.advanceAsync(2000);
```

`src/test/setup.ts` resets the DOM and the backend after every test. The scenarios and the URLs that simulate errors are in [Mock mode](/en/desarrollo/contribuir/#mock-mode). On the Rust side, integration tests use [a fake yt-dlp](/en/desarrollo/tests-y-ci/#the-fake-yt-dlp).
