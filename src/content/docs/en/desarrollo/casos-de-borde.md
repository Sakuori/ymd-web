---
title: Edge cases
description: Real problems solved while developing ymd, with their cause, their fix and where the code lives.
---

Real failures found while developing ymd, their cause and where the fix lives. Each case follows **Symptom → Cause → Fix → Where it lives**.

## Edge showed as “open” with no windows

- **Symptom:** when reading Edge's cookies, ymd asked to close it even though no window was open.
- **Cause:** Edge's Startup boost keeps the browser running in the background, and the cookie database stays locked meanwhile.
- **Fix:** ymd doesn't read Chromium browsers directly: their cookies come through the extension (**Extension** in **Cookie source**).
- **Where it lives:** `src/screens/settings/AccountsSettings.tsx`.

## yt-dlp can't decrypt Chrome cookies on Windows

- **Symptom:** with Chrome, Brave or Edge on Windows, yt-dlp fails to decrypt the cookies (“Failed to decrypt with DPAPI”).
- **Cause:** Chromium's app-bound encryption only lets the browser itself decrypt its cookies.
- **Fix:** the ymd Cookies extension reads the cookies from inside the browser and hands them to ymd over Native Messaging, with no network. See [Cookie bridge protocol](/en/desarrollo/puente-de-cookies/).
- **Where it lives:** `src-tauri/core/src/auth/native_host.rs`, `extension/src/lib/sync.ts`.

## yt-dlp overwrote freshly synced cookies

- **Symptom:** after a download, the cookies the extension had just sent went back to an old version.
- **Cause:** on exit, yt-dlp rewrites the file it got through `--cookies` with what it had in memory when it started.
- **Fix:** each download gets its own copy of the cookie file inside its temporary folder, deleted along with it.
- **Where it lives:** `ephemeral_copy` and `ephemeral_args` in `src-tauri/core/src/auth/cookies.rs`, used from `src-tauri/core/src/jobs/run.rs`.

## Cookies stored in plain text

- **Symptom:** the cookie file arriving through the extension was readable by any program running as the user.
- **Cause:** storing it as-is undid the protection Chromium gives its own cookies.
- **Fix:** the file is sealed with ChaCha20-Poly1305 and a random key kept in the system keychain. Without a keychain (Linux with no Secret Service), it stays an owner-only file and the log says so.
- **Where it lives:** `src-tauri/core/src/auth/jar.rs`.

## A keychain hiccup left the cookies unencrypted

- **Symptom:** if the keychain failed for a moment (locked, prompt dismissed), the next sync replaced the encrypted file with a plain-text one.
- **Cause:** not being able to read the key was treated the same as having no keychain.
- **Fix:** a file that is already encrypted is never replaced by a plain one: the sync fails, the extension shows the error and the next one tries again. Deleting the cookies in **Settings** starts over.
- **Where it lives:** `write_jar_with` in `src-tauri/core/src/auth/cookies.rs`.

## ymd deleted other programs' files in the tools folder

- **Symptom:** with a folder already in use (Downloads, for example) as the **Tools folder**, other programs' `.old` and `.part` files disappeared.
- **Cause:** the clean-up of installation leftovers went by extension, without checking whose file it was.
- **Fix:** only the names ymd leaves are deleted: `<tool>.old`, `<tool>.<uuid>.old` and `<tool>.part`.
- **Where it lives:** `leftover_of` in `src-tauri/core/src/deps/manager.rs`.

## A failed update could leave ymd without the tool

- **Symptom:** none known; found in a code review.
- **Cause:** to replace a tool, the previous one is renamed to `.old`. If both the replacement and the way back failed, nothing said so, and the next start deleted the `.old`, which was the only copy.
- **Fix:** the error says where the copy is. On start, if the manifest still lists the tool and its file is gone, the newest `.old` is put back.
- **Where it lives:** `restore` and `restore_replaced` in `src-tauri/core/src/deps/manager.rs`.

## A half-done update passed for a good one

- **Symptom:** none known; it was found in a code review.
- **Cause:** an add-on is several files. If ymd closed between one and the next, programs of two versions were left, and the manifest still said the install was right.
- **Fix:** before touching the first file, the manifest marks the tool as unverified, and it only counts as good at the end. A half-done one is shown as not installed and is installed again from scratch.
- **Where it lives:** `set_verified` in `src-tauri/core/src/deps/manager.rs`.

## Saving an account could drop the others from the list

- **Symptom:** none known; found in a code review.
- **Cause:** when `accounts.json` could not be read, it was taken as empty and written over. The passwords of the other accounts stayed in the keychain, but ymd no longer saw them.
- **Fix:** the list is read before the keychain is touched. If it can't be read, the whole change fails; if it is damaged, it is set aside as `accounts.json.bak-<date>` and a new one starts.
- **Where it lives:** `index_to_change` and `OsKeychain::change` in `src-tauri/core/src/auth/keychain.rs`.

## ymd could fail to open without saying why

- **Symptom:** none known; found in a code review.
- **Cause:** an error in `setup` ends Tauri with a panic, and the released build has no console. A **Tools folder** on a drive that is not connected, or a damaged Catalog, was enough. Besides, settings that could not be read were taken as empty and saved over.
- **Fix:** without the folder, the tools show as not installed and ymd opens. A damaged Catalog or settings file is set aside as `history.sqlite3.bak-<date>` or `settings.json.bak-<date>`. Whatever still stops ymd from starting is explained in a dialog.
- **Where:** `start` and `tell_and_quit` in `src-tauri/src/lib.rs`, `open_or_begin_again` in `src-tauri/core/src/history.rs`, `set_aside` in `src-tauri/core/src/paths.rs`.

## A finished download could stay in progress

- **Symptom:** yt-dlp had already exited, but the download did not end until it was canceled.
- **Cause:** ymd waited for yt-dlp's output to close, and a process yt-dlp had started (FFmpeg, aria2c) could outlive it and keep it open.
- **Fix:** once yt-dlp exits, ymd waits for the rest of the output for `PIPE_GRACE` (5 s) at most, as it does when checking a link or testing the cookies.
- **Where it lives:** `execute` in `src-tauri/core/src/jobs/run.rs`; the fake yt-dlp's `orphan` scenario.

## A locked keychain could hold downloads back

- **Symptom:** none known; found in a code review.
- **Cause:** the keychain, SQLite and the disk were used inside `async` tasks. When the system asked to unlock the keychain, the wait held one of the threads that move downloads along.
- **Fix:** that work goes to `spawn_blocking` through the `blocking` function: the use cases, the queue, the add-ons and the tools have it. Use it in any new use case that touches the keychain, the database or the disk.
- **Where it lives:** `blocking` in `src-tauri/core/src/app/mod.rs`, `src-tauri/core/src/jobs.rs`, `src-tauri/core/src/addon/mod.rs` and `src-tauri/core/src/deps/manager.rs`.

## A title could pass itself off as one of ymd's lines

- **Symptom:** none known; found in a security review.
- **Cause:** yt-dlp printed the title as is, and a line break followed by `YMD_FILE|…` read as the path of the final file.
- **Fix:** the title and the file's details are requested as JSON (`%(title)j`, `%(.{filepath,id,…})j`), which escapes line breaks.
- **Where it lives:** `src-tauri/core/src/ytdlp/args.rs`, `src-tauri/core/src/ytdlp/progress.rs`.

## The browser never closed the pipe to ymd

- **Symptom:** after **Download with ymd**, the browser kept waiting for the bridge to close a pipe that never closed.
- **Cause:** on Windows, the ymd launched by the bridge inherited the bridge's standard input and output (the browser's pipes), so the browser never saw them close.
- **Fix:** before launching ymd, the bridge marks those handles as non-inheritable with `SetHandleInformation`.
- **Where it lives:** `src-tauri/core/src/open_url.rs`.

## On Linux, the browser kept a path that went away

- **Symptom:** with the AppImage and ymd closed, the extension couldn't hand over the cookies nor open ymd.
- **Cause:** an AppImage runs from a folder in `/tmp` that goes away when it closes, and that was the path ymd left in the browsers. On a shared computer, another account could also create something in that place.
- **Fix:** ymd gives them the path of the `.AppImage` file, which comes in `APPIMAGE`. It only trusts it when it is running inside `APPDIR`: the programs an AppImage opens inherit those variables, and an installed ymd must not point to another app.
- **Where it lives:** `program` and `current_program` in `src-tauri/core/src/paths.rs`.

## On Linux, the extension's folder went away when ymd closed

- **Symptom:** with the AppImage, the extension loaded without the store stopped working after closing ymd and restarting the browser.
- **Cause:** the browser reads that folder every time it opens, and it was inside the AppImage's temporary mount.
- **Fix:** inside an AppImage, ymd gives a copy in its data folder. When it opens, it compares it with the one it brings and, if something is missing or changed, replaces the whole of it.
- **Where it lives:** `folder` and `keep` in `src-tauri/core/src/auth/extension.rs`.

## On Linux, yt-dlp from `apt` or `pip` didn't start

- **Symptom:** with the AppImage, the system's yt-dlp failed with `Failed to import encodings module`. On a Linux newer than the one of the build, links, files and folders didn't open either.
- **Cause:** the AppImage prepares the environment for the programs it carries: `PYTHONHOME` points to a folder without Python, and `LD_LIBRARY_PATH` to its libraries. Everything ymd started inherited it, including `gio`, which desktops use to open things.
- **Fix:** ymd starts the other programs without those variables. It recognizes them because their value points to the mount, and keeps what the user had in the same list. The Tauri plugin that opens links and files doesn't allow it, so inside an AppImage ymd opens them itself.
- **Careful:** start a new program with `process::command` or `process::launch`, never with `Command::new`. A Tauri plugin that starts programs has the same problem.
- **Where it lives:** `src-tauri/core/src/process/appimage.rs` and `src-tauri/src/commands/open.rs`.

## The link was lost when the browser opened ymd

- **Symptom:** with ymd closed, **Download with ymd** opened the app but **Receive** stayed empty (in development).
- **Cause:** the link is taken from the backend only once, and in development React StrictMode mounts, unmounts and remounts effects: the first mount took it and lost it on unmount.
- **Fix:** the taken link waits at module level and whichever mount is still alive delivers it, once first-run setup is done.
- **Where it lives:** `src/store/clipboard.ts`.

## The context menu was missing on YouTube's video

- **Symptom:** **Download with ymd** showed on links and on the page, but not when right-clicking YouTube's player.
- **Cause:** Chrome matches `targetUrlPatterns` against the video's `srcUrl`, which on YouTube is a `blob:` URL, so the entry vanished.
- **Fix:** the entry only uses `documentUrlPatterns`, and `clickedLink` picks the right link: the clicked link, the selection or the page, skipping anything that isn't a web link.
- **Where it lives:** `extension/src/lib/sync.ts`, `extension/src/lib/links.ts`.

## Unpacked extensions don't update automatically

- **Symptom:** after updating ymd, the extension loaded in the browser stayed on its previous version.
- **Cause:** an extension loaded unpacked gets no automatic updates; it has to be reloaded by hand.
- **Fix:** the extension sends its version with every sync. When the one bundled with ymd is newer, the extension card asks to open the browser's extensions and click reload on ymd Cookies.
- **Where it lives:** `src/screens/settings/ExtensionCard.tsx`, `extensionOutdated` in `src/screens/settings/extension.ts`.

## A nightly test that was always green and checked nothing

- **Symptom:** the daily test against YouTube passed 30 days in a row without downloading a single video.
- **Cause:** YouTube answers GitHub's runners “Sign in to confirm you're not a bot”, and that counted as a warning, not as a failure. Besides, its Rust step looked for tests named `smoke_*` and none was left: `cargo test` ends well even when the filter finds nothing.
- **Fix:** it was removed. Real downloads are tested by hand, from a home connection, with the `#[ignore]` tests.
- **Where it lives:** `src-tauri/core/tests/deps_manager.rs` and `src-tauri/core/tests/transcripts.rs`, `real_*` tests.

## A site's limit looked like an unknown failure

- **Symptom:** YouTube limited the connection (HTTP 429), and checking a link said “The download failed for an unexpected reason”, with **Retry** in plain sight.
- **Cause:** yt-dlp only mentioned the 429 in a warning, and its error was “No player URL available”. ymd checked links with `--no-warnings`, so the warning never reached it.
- **Fix:** checking a link and testing the cookies let warnings through. The `rate_limited` code recognizes the 429 and YouTube's hourly limit, which starts with “Video unavailable”. When the `ERROR` line says something more precise, it wins.
- **Where it lives:** `src-tauri/core/src/ytdlp/errors.rs`, `probe_args` in `src-tauri/core/src/ytdlp/args.rs`, `test_argv` in `src-tauri/core/src/auth/cookies.rs`.

## The cookie test passed what YouTube turned down

- **Symptom:** **Test cookies** said “The cookies work” even though YouTube asked to confirm you're not a bot, limited the connection or had closed the session.
- **Cause:** the test uses `--ignore-no-formats-error` so the cookies don't take the blame when Node.js is missing. With that option yt-dlp turns the refusal into a warning and exits 0; an expired session is never more than a warning, because the test video is public. ymd only looked at the exit code.
- **Fix:** when yt-dlp exits 0, `refusal` reads its warnings. It is a refusal when the session expired, or when no format is left and a warning says why. A lone 429 doesn't count if the video can be played.
- **Where it lives:** `test_url` and `refusal` in `src-tauri/core/src/auth/cookies.rs`; samples in `src-tauri/core/tests/fixtures/stderr/cookie_test/`.

## The captions of a video could be a translation

- **Symptom:** none; it was avoided while designing **Transcribe**.
- **Cause:** YouTube offers over a hundred languages in `automatic_captions`, and nearly all are machine translations of the others. Asking for `es` in an English video returns text nobody said. A dubbed video also has one original track for each dub.
- **Fix:** only the `subtitles` tracks in the spoken language and the automatic ones that end in `-orig` count. With several `-orig` and no known language, ymd asks to choose it.
- **Where it lives:** `choose` in `src-tauri/core/src/transcribe/captions.rs`.

## The data of a video could carry the cookies to disk

- **Symptom:** none; it was avoided while designing **Transcribe**.
- **Cause:** yt-dlp can start from the data of an earlier query (`--load-info-json`), so the site isn't asked twice. But `-J` output includes the session's cookies and the headers of each format, in plain text.
- **Fix:** the whole answer stays in memory. The temporary `info.json` only has the chosen track, without `cookies` or session headers, and is deleted at the end.
- **Where it lives:** `only` and `anonymous` in `src-tauri/core/src/transcribe/captions.rs`.

## The graphics card can fail halfway through a transcript

- **Symptom:** none; it was avoided when the **Transcriber** was designed.
- **Cause:** a graphics driver can fail, run out of memory, hang or end the program without a word. With the same file, the processor does finish.
- **Fix:** if the program says that the graphics card failed, or dies or hangs while using it, ymd drops what it got and tries once more with `--backend cpu`. It counts as hung after 2 minutes without loading the model or 5 without getting further; the time the computer sleeps doesn't count. It doesn't repeat it if it was already on the processor or if you canceled it.
- **Where:** `transcribe` and `attempt` in `src-tauri/core/src/transcribe/engine.rs`, and `Patience` in `src-tauri/core/src/addon/program.rs`.

## The captions came before the voice

- **Symptom:** in a video whose audio starts 2.7 s after the picture, the `.srt` was 2.7 s early. A review found it before it was published.
- **Cause:** the Transcriber gets samples without times, and FFmpeg doesn't put silence where the file has no audio, neither at the start nor in a gap.
- **Fix:** the filter `aresample=async=1:first_pts=0` fills those holes.
- **Where:** `samples` in `src-tauri/core/src/addon/media.rs`. The test `real_ffmpeg_keeps_the_times` uses the real FFmpeg and is run by hand.

## Cancel didn't stop an install when the folder changed

- **Symptom:** after changing the tools folder while one was being installed, **Cancel** did nothing and the download went on into the former folder. A review found it.
- **Cause:** each folder has its own `DepsManager`, and the cancel went to the new one.
- **Fix:** changing the folder cancels what was being installed in the former one, and the report always comes from the current one.
- **Where:** `save_settings` in `src-tauri/core/src/app/settings.rs`.

## The file name didn't carry the language

- **Symptom:** `Talk.srt` instead of `Talk.en.srt` when transcribing on the computer with **Detect**.
- **Cause:** the model understands 25 languages, but doesn't say which one it heard. Asking another speech model gets it right less than nine times out of ten.
- **Fix:** ymd doesn't guess. The language is only written if the site says it, you choose it, or the Translator recognizes it, since it sees it in the text.
- **Where:** `speaks` in `src-tauri/core/src/deps/transcriber.rs` and `listen` in `src-tauri/core/src/transcribe/mod.rs`.

## Translating captions one by one broke the sentences

- **Symptom:** none; it was avoided when the **Translator** was designed.
- **Cause:** a caption is usually half a sentence. Translated on its own it loses its meaning, and the order of words changes from one language to another. YouTube's automatic ones also come, at times, without periods or capitals.
- **Fix:** they are joined until the sentence is complete, it is translated whole, and it is spread over the same stretch. If the text has no punctuation and the Transcriber is installed, ymd listens to the audio, because the Transcriber does write it.
- **Where:** `src-tauri/core/src/transcribe/sentences.rs` and `hears_better` in `src-tauri/core/src/transcribe/mod.rs`.

## A translation passed for the original

- **Symptom:** with a video that was already translated, asking for its own language offered to replace the original with the translation of its translation. And after transcribing it again, the next translation came from another translation. The real test and a review found it before it was published.
- **Cause:** the catalog remembered the last text, and ymd worked out the original from the dates of the files. Replacing one gives it a new date.
- **Fix:** the catalog remembers the original, and a translation doesn't change it. The date only decides what **Open text** opens.
- **Where:** `earlier` and `last` in `src-tauri/core/src/transcribe/files.rs`, and `text` of `Ready` in `src-tauri/core/src/transcribe/mod.rs`.

## TikTok mixes machine translations with the captions

- **Symptom:** none; a review found it.
- **Cause:** yt-dlp puts all of them in `subtitles`, where other sites only have the ones a person wrote, and doesn't say which ones they are.
- **Fix:** on TikTok and Douyin they aren't used as a translation. The Translator does it.
- **Where:** `mixes_machines` in `src-tauri/core/src/transcribe/captions.rs`.

## Replacing both languages at once failed

- **Symptom:** pressing **Replace** with the original and the translation gave `The file exists`. A test found it before it was published.
- **Cause:** each file is first written under a temporary name, which only carried the extension. With two languages there are two `.srt` files.
- **Fix:** the temporary name carries the number of the file.
- **Where:** `replace` in `src-tauri/core/src/addon/files.rs`.

## Closing the Separator left the graphics card working

- **Symptom:** if something killed `ymd-separate`, its graphics engine went on alone for minutes, with the temporary folder open. A review found it before it was published.
- **Cause:** **Best** uses a second program, a child of the first, and a child isn't told when its parent dies.
- **Fix:** the engine listens to a pipe that only the parent keeps open; when it closes, it ends. On cancel, ymd also closes the process tree.
- **Where:** `engine/leash.cpp` in [ymd-separate](https://github.com/Sakuori/ymd-separate) and `run` in `src-tauri/core/src/addon/program.rs`.

## The cover was lost in Opus and doubled in MKV

- **Symptom:** none in a published version. Opus was avoided while designing the **Separator**; a review found MKV.
- **Cause:** each format carries it in its own way. Ogg, inside a tag that FFmpeg doesn't write. Matroska, as an attached file, and when FFmpeg copies it, it becomes a second video track.
- **Fix:** ymd takes the image out. For Opus it builds the `METADATA_BLOCK_PICTURE` tag and hands it to FFmpeg in a file, because it wouldn't fit in the arguments. For MKV it attaches it again with `-attach`.
- **Where:** `picture`, `block` and `karaoke` in `src-tauri/core/src/separate/media.rs`. The test `real_ffmpeg_keeps_everything_but_the_sound` uses the real FFmpeg and is run by hand.

## A question at the end could cost half an hour

- **Symptom:** none; it was avoided while designing **Separate voice**.
- **Cause:** Transcribe asks about the files that already exist once it has the result. Separating takes minutes, and discarding it then would throw that work away.
- **Fix:** the names are known before it starts, so it asks before. If a file appears meanwhile, it asks again at the end: it never replaces without that click.
- **Where:** `Separations::run` and `resolve` in `src-tauri/core/src/separate/mod.rs`.

## Replace also covered files the question didn't name

- **Symptom:** ymd asked about one file and, if another appeared before saving, it replaced both. A review found it. In **Transcribe** it was there since 0.13.0, while the question was still waiting for an answer.
- **Cause:** the answer was kept as a yes for the whole run.
- **Fix:** the yes keeps the names in the question. If there is another file in the way when saving, none is touched and it asks again. And a separation canceled at the last moment replaces nothing either.
- **Where:** `put` in `src-tauri/core/src/addon/files.rs`.

## The second file went ahead of the first

- **Symptom:** when asking for several separations in a row, the second one sometimes began first. It showed mostly in a test that failed now and then.
- **Cause:** each run asked for its turn from its own task, and nothing says in which order tasks start.
- **Fix:** the turn is asked for before spawning the task, and the add-ons share it. While ymd takes its first look at a file, the ones asked for after it wait.
- **Where:** `take_ticket` and `Runs` in `src-tauri/core/src/addon/runs.rs`.

## With the window hidden, the song went on

- **Symptom:** none; it was seen when trying **Karaoke** in a real window, before it was published. When ymd was hidden in the tray, nothing told the core that it was out of view.
- **Cause:** on Windows, minimizing a Tauri window gives events, but hiding it doesn't. And the page can't be trusted to notice and stop giving orders.
- **Fix:** whoever hides the window says so, and each order also looks at whether it can be seen. With the window out of view, the core pauses the song and lets neither **Continue** nor `alive` through. If the program doesn't take the pause, it is closed.
- **Where:** `on_window_event` in `src-tauri/src/shell.rs`, `src-tauri/src/tray.rs` and `in_view` in `src-tauri/core/src/karaoke/sing.rs`.

## The bot key travels inside the address

- **Symptom:** none; it was avoided when designing the **Telegram** add-on.
- **Cause:** Telegram asks for the key in the path (`/bot<key>/method`), and `reqwest` puts the address in the text of its errors. A network failure would have left it in the logs and on the screen.
- **Fix:** every error goes through `without_url` and the key is also taken out of its text. `Key` can't be printed even with `{:?}`, and the log filter has a rule for anything that looks like one.
- **Where:** `explain` and `hide` in `src-tauri/core/src/telegram/api.rs`, `key.rs` and `src-tauri/core/src/diagnostics/redact.rs`.

## Trying a send again could deliver it twice

- **Symptom:** none; it was avoided when designing **Send to Telegram**.
- **Cause:** if the connection drops after the file is delivered and before the answer, or Telegram answers with an error of its own (5xx), ymd doesn't know whether it took it.
- **Fix:** ymd tries again by itself what was not delivered whole. In the other case, the notice asks to look at the chat before repeating. With the API there is no need: each message has a number of its own, and Telegram creates it only once, however many times it is asked to.
- **Where:** `whole` in `src-tauri/core/src/telegram/api.rs` and `deliver` in `src-tauri/core/src/telegram/sends.rs`.

## Somebody in the middle of the network could keep ymd busy

- **Symptom:** none; it was found when reviewing `grammers` before using it for the files over 50 MB.
- **Cause:** before the key is agreed on, anybody between ymd and Telegram can answer whatever they like. `grammers` 0.12 takes apart the number it gets without looking at it: with a very small one it never ends, and with other malformed answers it stops with a `panic`. It didn't let anybody read or change anything.
- **Fix:** ymd does the handshake step by step. It checks that number before using it, puts a time limit on every wait and treats a `panic` as one more cut. The `an_impostor_gets_nowhere` test answers as an impostor would.
- **Where:** `agree`, `is_product` and `contained` in `src-tauri/core/src/telegram/direct.rs`.

## An MP3 reached Telegram without its cover

- **Symptom:** none in a published version; a test with the real FFmpeg found it. The fake one couldn't.
- **Cause:** in an MP3, `-ss` goes past the cover, even `-ss 0`. FFmpeg leaves an empty file and ends without an error.
- **Fix:** `-ss` is only used with videos. The test `real_ffmpeg_finds_the_cover` goes through every format with a cover and is run by hand, with `YMD_TEST_FFMPEG`.
- **Where:** `picture` in `src-tauri/core/src/telegram/media.rs`.

## Messages from a stranger could leave the chat deaf

- **Symptom:** none; it was found when reviewing the chat before it was published. ymd would have stopped getting links for up to 24 hours, even with **Reconnect**.
- **Cause:** anybody can write to a bot, and each message takes up to 256 KiB in the answer of `getUpdates`. ymd asked for ten at a time and reads 1 MiB at most: with several very long ones the answer didn't fit, and asking again brought the same ones.
- **Fix:** it asks for three at a time, which always fit. How much is read and how much is asked for depend on each other.
- **Where:** `UPDATES` and `ANSWER_MAX` in `src-tauri/core/src/telegram/api.rs`.

## Turning Telegram off could leave its file

- **Symptom:** when the add-on was turned off just as it was writing something down, `telegram.json` came back with the name of the account. The key was deleted.
- **Cause:** canceling a Tokio task doesn't stop what already runs in `spawn_blocking`. The turn to write was let go with the task, and the write ended after the file was deleted.
- **Fix:** the write keeps the turn until it ends (`lock_owned`), and turning it off waits.
- **Where:** `write_down` in `src-tauri/core/src/telegram/mod.rs`.

## A lighter copy took twice what was announced

- **Symptom:** none; it was seen when trying the app before it was published. The bot offered a video of 26 MB and one of 42 arrived.
- **Cause:** the sum used one format and yt-dlp chose another. YouTube sometimes offers surround sound, which takes as much as the video, and formats that don't say their size.
- **Fix:** the copy is downloaded only from formats that say their size, in stereo, and the sum uses the largest one yt-dlp could choose. A site can give the exact size of one quality and the approximate size of a taller one, so it looks first among the ones as tall as what was asked for, however they give their size. Both rules have to change together.
- **Where:** `fit_format` in `src-tauri/core/src/ytdlp/args.rs` and `size_of` in `src-tauri/core/src/telegram/chat/fit.rs`.

## The link of a playlist downloaded all of it

- **Symptom:** with **Whole playlists** off, the link of a playlist downloaded all its videos.
- **Cause:** `--no-playlist` only decides when the link is of a video and of a playlist at once. If it is only of a playlist, yt-dlp downloads it whole.
- **Fix:** `--playlist-items 1` is added.
- **Where:** `playlist_args` in `src-tauri/core/src/ytdlp/args.rs`.

## Two videos with the same title ended up as one

- **Symptom:** none; it was avoided when the identifier left the default name.
- **Cause:** without `%(id)s` in the template, yt-dlp sees the first video's file and takes the second as downloaded, with no error. At the same time, both write to the same place.
- **Fix:** yt-dlp always works with ` [%(id)s]` in the name. At the end, ymd takes it off only if the clean name is free; otherwise the file keeps the identifier. The name is reserved by creating it exclusively, so two downloads can't take the same one.
- **Where it lives:** `marks_id` in `src-tauri/core/src/ytdlp/args.rs`, `settle_name` in `src-tauri/core/src/jobs/run.rs` and `src-tauri/core/src/jobs/names.rs`.

## A video with a huge title didn't reach the Catalog

- **Symptom:** the download ended up as **Archived**, but the video wasn't in the **Catalog**.
- **Cause:** ymd cuts yt-dlp's very long lines so that they don't fill the memory. One of its own (`YMD_…`) was cut too, and half of it was no longer valid JSON. Some 1,200 non-Latin characters were enough.
- **Fix:** ymd's lines have their own limit, a much larger one.
- **Where it lives:** `MAX_OWN_LINE_BYTES` in `src-tauri/core/src/jobs.rs`, and `src-tauri/core/src/jobs/output.rs`.

## A download that wasn't filed looked like it was in the Catalog

- **Symptom:** when the database couldn't keep the entry, only the logs said so. Resuming a playlist skipped that video. With **Skip what's already downloaded** it was always skipped, even when asked for again.
- **Cause:** the notice of a saved file returned nothing, so the queue never knew about the failure. And yt-dlp notes what it downloads in its archive, knowing nothing of the Catalog.
- **Fix:** it returns a `Result`. The row and the notice say so (`notFiled`), and that item isn't noted in `saved.txt`, so that resuming tries it again. With **Skip what's already downloaded**, yt-dlp gets a copy of `download-archive.txt`, and it is ymd that notes in the original what is in the Catalog.
- **Where it lives:** `saved` of `JobEnv` in `src-tauri/core/src/jobs.rs`, `file_saved` in `src-tauri/core/src/jobs/run.rs` and `skip_list` in `src-tauri/core/src/tmp.rs`.

## A playlist with a very long name couldn't be saved on Linux

- **Symptom:** every download of the playlist failed when creating its folder.
- **Cause:** on Linux a name takes 255 bytes, not 255 characters, and an ideograph takes 3.
- **Fix:** the folder uses at most 200 bytes of the playlist's name (`.200B` in yt-dlp's template).
- **Where it lives:** `src-tauri/core/src/ytdlp/args.rs`.

## Resuming downloads without storing secrets

- **Symptom:** quitting ymd mid-download lost those downloads; saving them as-is would have left video passwords or 2FA codes on disk.
- **Cause:** jobs lived only in memory, and their partial files depended on a per-job temporary folder.
- **Fix:** the `pending_jobs` table keeps each unfinished job with its same id, so **Resume** reuses `tmp/<id>` and yt-dlp continues from its `.part` files. Jobs that used a secret only store `needs_secret` and never resume automatically.
- **Where it lives:** `src-tauri/core/src/jobs.rs`, `src-tauri/core/src/history.rs`.

## Resuming could take a half-made file for a finished one

- **Symptom:** after stopping yt-dlp at a bad moment and resuming, the download ended as **Archived** with a song cut short or a damaged video. Verified with yt-dlp 2026.12.22.
- **Cause:** yt-dlp takes any file that already has the final name for a finished one, and it leaves three kinds half made:
  - **Converted audio:** FFmpeg writes straight to `X.mp3`, and its source `X.webm` is only deleted at the end.
  - **Copy between drives:** when the output folder is on another drive, moving means copying. On Windows a half-made copy already has the full size, with zeros in what is missing, so comparing sizes doesn't catch it.
  - **aria2c's `.part`:** it fills up in several places at once. If yt-dlp's own downloader takes over, it continues from the end and leaves the holes.
- **Fix:** before starting yt-dlp again, `prepare` deletes audio that still has its source beside it, the half-made copy, and the `.part` with its `.aria2` when aria2c is no longer used. A copy only counts as half made if every byte equals the original's or is zero: a different file is never touched. The half-made copy is also deleted when canceling and when the download fails.
- **What needs nothing:** when merging video and audio, FFmpeg writes to a temporary file, and a cut thumbnail is downloaded again.
- **Where it lives:** `src-tauri/core/src/tmp.rs`.

## A resumed playlist went through what it already had

- **Symptom:** when resuming a playlist, yt-dlp extracted and tagged every saved item again.
- **Cause:** without **Skip what's already downloaded**, yt-dlp doesn't know which items it finished.
- **Fix:** ymd notes each item in `tmp/<id>/saved.txt` after recording it in the Catalog, and on resume it hands over a copy (`skip.txt`) as `--download-archive`. It is a copy because yt-dlp adds lines before ymd records the file: if it stopped right then, the item would be missing from the Catalog. For the same reason, stopping a download reads the `YMD_FILE` lines yt-dlp had already printed.
- **Where it lives:** `note_saved` in `src-tauri/core/src/tmp.rs`, `save_last_files` in `src-tauri/core/src/jobs/run.rs`.

## A paused download isn't a finished one

- **Symptom:** none; avoided while designing the pause.
- **Cause:** `RunGuard` failed any download whose run ended without a final status, and that is how a pause ends. Looking at the status doesn't help either: by the time the guard goes, the download may be resumed and running.
- **Fix:** each run notes in `settled` that it closed its download properly. Pausing and canceling are decided under the same lock (`park`), and canceling wins.
- **Where it lives:** `src-tauri/core/src/jobs/run.rs`.

## The production minifier rejected a CSS selector

- **Symptom:** the open animation of dropdown lists worked in development, but didn't get through the production CSS minifier.
- **Cause:** the CSS minifier doesn't accept `::picker(select):popover-open`.
- **Fix:** the open state is written with `:open` on the `select` (`.select:open::picker(select)`).
- **Where it lives:** `src/ui/Field.module.css`.

## Changing one window option on one system dropped the rest

- **Symptom:** setting `decorations: false` on Windows alone would leave the window without its title, size and minimum size.
- **Cause:** Tauri merges `tauri.windows.conf.json` into `tauri.conf.json` as a JSON Merge Patch, and a merge patch replaces whole arrays: `app.windows` is one.
- **Fix:** each platform file repeats the full window object, and a test checks that they only differ in what concerns that system.
- **Where:** `src-tauri/tauri.windows.conf.json`, `src-tauri/tauri.macos.conf.json`, `src/app/__tests__/windowConfig.test.ts`.

## The Rust tests left their folders behind on Windows

- **Symptom:** the computer's temporary folder piled up thousands of `.tmp??????` folders, up to more than 20 GB.
- **Cause:** Windows doesn't delete an open file. The fields of a `struct` are dropped in order, and the temporary folder came before the database kept inside it. `TempDir` doesn't tell when it can't delete.
- **Fix:** in the `struct`s of the tests, the temporary folder is the last field.
- **Where:** `_dir` in `src-tauri/core/tests/separations.rs`, `src-tauri/core/tests/transcripts.rs`, `src-tauri/core/tests/telegram.rs` and `src-tauri/core/tests/jobs_queue.rs`.

## Extension screenshots talked to the installed ymd

- **Symptom:** `pnpm ext:shots` left `cookie sync finished` warnings in the log of the ymd on the same machine.
- **Cause:** the extension syncs when installed. With the manifest `key` it keeps its fixed ID, which the installed bridge accepts even from a test Chromium. ymd refused those sends because they were empty.
- **Fix:** the script removes the `key` from its copy: with another ID, the bridge refuses it. Do the same in any script that loads `extension/dist`. The e2e tests register their own fake bridge and restore the previous one when they finish.
- **Where:** `extension/scripts/store-shots.mjs`, `extension/e2e/extension.spec.ts`.
