---
title: Troubleshooting
description: What each error ymd shows means and how to fix it.
---

When a download fails, ymd turns the yt-dlp error into a message with its fix and a button that takes you there. Each entry on this page uses the title the app shows, followed by the error's internal code (useful when reporting a problem). **Show the error detail** expands yt-dlp's last line.

## Session and access

### YouTube wants to confirm you're not a bot

`bot_check`. YouTube blocked the request until you prove you're a person, which needs a signed-in session.

**Fix:** turn on your browser cookies in **Settings → Accounts**, then try again. The **Open Settings → Accounts** button takes you there. With Brave, Chrome, Edge or another Chromium browser, use the [ymd Cookies extension](/en/cookies/extension/) on any system; with Firefox (or Safari on macOS), ymd [reads the cookies directly](/en/cookies/navegador/).

If they're already on, click **Test cookies** on that same screen: it tells you whether YouTube accepts them.

### Age-restricted video

`age_restricted`. The video is only shown to accounts that confirmed they're adults.

**Fix:** sign in to an adult account in your browser and turn on its cookies in **Settings → Accounts**.

### This content requires signing in

`login_required`. The site requires a session for this content.

**Fix:** turn on your browser cookies or add your site account in **Settings → Accounts** (see [Site accounts](/en/cookies/cuentas/)).

### The video is private

`private`. The uploader marked it private.

**Fix:** if your account has access, turn on your browser cookies in **Settings → Accounts** and retry.

### The video is no longer available

`unavailable`. The site says the video doesn't exist or can't be watched.

**Fix:** it may have been removed or blocked. Open the link in your browser to confirm.

### Not available in your country

`geoblocked`. The uploader restricted the video by region.

**Fix:** download from a connection located in an allowed region.

## Browser cookies

### The browser is locking its cookies

`cookies_locked`. The browser is open and keeps its cookie database locked, so yt-dlp can't read it.

**Fix:** it happens with Chromium browsers, which ymd doesn't read directly. Choose **Extension** as the source in **Settings → Accounts** and use the [ymd Cookies extension](/en/cookies/extension/), which works with the browser open.

### Couldn't read the browser's cookies

`cookies_decrypt`. yt-dlp found the cookies but couldn't decrypt them. On Windows, Brave, Chrome and Edge encrypt them so no other program can read them (see [Chromium browsers](/en/cookies/navegador/#chromium-browsers)).

**Fix:** choose **Extension** as the source in **Settings → Accounts** and use the [ymd Cookies extension](/en/cookies/extension/). As an alternative, use [Firefox cookies](/en/cookies/navegador/).

## Tools

### ffmpeg is missing

`ffmpeg_missing`. yt-dlp needs ffmpeg to join video and audio or to convert the format.

**Fix:** install it with one click in **Dependencies** (the **Install ffmpeg** button). On macOS, install it with `brew install ffmpeg`.

### The JavaScript runtime (Node.js) is missing

`js_runtime_missing`. YouTube requires running JavaScript to list formats, and there's no supported runtime.

**Fix:** install Node.js in **Dependencies** (the **Install Node.js** button). See [JavaScript runtime](/en/dependencias/#javascript-runtime).

### A required tool is missing

`binary_missing`. yt-dlp or another required tool can't be found.

**Fix:** open **Dependencies** and install whatever is marked as missing (the **Install what's missing** button).

## Link and network

### This link isn't supported

`unsupported_url`. yt-dlp doesn't recognize the address.

**Fix:** check that it points to a video or a playlist. If the site is new, update yt-dlp in **Dependencies** (the **Check yt-dlp in Dependencies** button). See also [Supported sites](/en/cookies/cuentas/#supported-sites).

### The connection dropped

`network`. The connection dropped or the server didn't answer.

**Fix:** check your internet connection and try again. If you use a proxy in [**Settings → Network**](/en/guia/red/), check that it is running and that the address is right; a proxy that doesn't answer causes this same error.

### The site limited your connection

`rate_limited`. The site got too many requests from your network and stopped answering for a while (error 429). Traffic from other devices that share your address can also cause it.

**Fix:** the **Open in the browser** button opens the link; if the site asks for a captcha, solve it. Then wait before you press **Retry**: every attempt can make the limit last longer, and there is no fixed time for it to end. If you can't wait, use another connection. Updating yt-dlp doesn't lift it.

## Disk and folders

### The disk is full

`disk_full`. The destination folder's disk is full.

**Fix:** free up space or choose another destination folder in **Settings → Downloads** (the **Change folder in Settings** button).

### No permission to write to the folder

`permission_denied`. Your user can't write to the destination folder.

**Fix:** choose another destination folder in **Settings → Downloads**.

## Transcripts and separations

### The site has no captions that can be used

`no_captions`. ymd found no captions in the spoken language, or the ones there are don't fit your file because it is a section or isn't as long as the original.

**Fix:** if the video is dubbed, or if you know which language they speak, use **Choose the language**. You will only see this notice where the [Transcriber](/en/guia/transcribir/#on-your-computer-with-the-transcriber) isn't available; on the other systems, it makes the text.

### The Transcriber is missing

`transcriber_missing`. The site has no captions that can be used, or you asked not to use them, and the program that turns speech into text is missing.

**Fix:** press **Install and continue**. ymd downloads it only once, about 710 MiB, and goes on with your file.

### The Transcriber doesn't understand that language

`language_unsupported`. You chose a language the [model doesn't cover](/en/guia/transcribir/#on-your-computer-with-the-transcriber), or it is the one the site says is spoken.

**Fix:** if the file is in another language, use **Choose the language**.

### No speech was found in the file

`no_speech`. The Transcriber went through all the audio and heard no words. That is normal in instrumental music or in a video without sound. Nothing was saved.

### The file changed or is gone

`file_changed`. The file or its catalog entry changed while ymd was working on it. Nothing was saved.

**Fix:** check that the file is still in its folder and try again.

### The file's folder can't be written to

`folder_not_writable`. The result is saved next to the file, and your user can't write there.

**Fix:** the **Open folder** button takes you to it. Check that it isn't read-only and press **Retry**.

### Couldn't transcribe the file

`transcribe_failed`. Something failed while asking for the captions, making the text or saving it, for a reason ymd doesn't recognize.

**Fix:** press **Retry**. If it fails again, update yt-dlp in **Dependencies** and copy the technical detail if you need to report it.

If it failed on your computer, the fix is in the Transcriber: remove it in **Add-ons** and install it again. If there is little free memory, close other programs before you retry. On Windows, **Smart App Control** can block it, because the program isn't signed.

### The Translator is missing

`translator_missing`. The program that translates, or the language you asked for, is missing. The original text is already saved.

**Fix:** press **Install and continue**. ymd downloads only what is missing and goes on with the [translation](/en/guia/transcribir/#in-another-language-with-the-translator).

### The text is already in that language

`same_language`. There was nothing to translate, and the text is saved.

**Fix:** if it is really in another language, use **Choose the language**.

### Couldn't translate the text

`translate_failed`. The Translator didn't recognize the language of the text, has none for it, or failed. The original is saved.

**Fix:** press **Retry** or use **Choose the language**. If it fails again, remove the Translator in **Add-ons** and install it again. On Windows, **Smart App Control** can block it, because the program isn't signed.

### The Separator is missing

`separator_missing`. The program that separates the voice, or the model for **Best**, is missing.

**Fix:** press **Install and continue**. ymd downloads only what is missing and goes on with the [separation](/en/guia/separar/).

### The file has no sound

`no_audio`. There is nothing to separate. It happens with videos downloaded without audio.

### Couldn't separate the voice

`separate_failed`. The Separator failed, ran out of memory or the graphics card stopped answering. Nothing was saved.

**Fix:** press **Retry**. If you were using **Best**, **Use Fast** doesn't need the graphics card; updating its driver can fix it too. If there is little free memory, close other programs. If it fails again, remove the Separator in **Add-ons** and install it again. On Windows, **Smart App Control** can block it, because the program isn't signed.

## Karaoke

### Karaoke is missing

`karaoke_missing`. The program that prepares and plays the songs is missing, or another add-on it needs.

**Fix:** press **Install and continue**. ymd downloads only what is missing and goes on with the [song](/en/guia/karaoke/).

### No lyrics to sing were found

`no_lyrics`. The site has no captions that can be used, the text you pasted has no words, or nobody was heard singing.

**Fix:** press **Choose other lyrics** and use **Find the lyrics** or **Paste the lyrics**.

### This version does not have the original voice

`no_voice`. The song is already a karaoke, and without a voice to hear nobody can tell when each line of the lyrics you pasted, or of the draft, is sung.

**Fix:** press **Choose other lyrics** and use **Find the lyrics**, which almost always has the times. Or [prepare the version with a voice](/en/guia/karaoke/#if-the-song-is-already-a-karaoke).

### The lyrics are too long

`lyrics_too_long`. They can have 20,000 characters and 5,000 words.

**Fix:** paste only the lyrics of that song.

### The song is too long

`song_too_long`. Karaoke prepares songs of up to 20 minutes.

**Fix:** if it is part of a long video, [download only that section](/en/guia/descargar/) and prepare it.

### The prepared song can’t be opened

`song_damaged`. Something of what was saved is missing or damaged.

**Fix:** use **Remove from Karaoke** and prepare it again from the **Catalog**.

### The microphone can’t be used

`microphone_failed`. It isn't connected, or another program has it.

**Fix:** close the calls or programs that use it, or choose another one in **Before singing**. You can also sing with **No microphone, no points**.

### Your system doesn’t allow the microphone

`microphone_blocked`. The system blocked the permission.

**Fix:** on Windows, open **Settings → Privacy & security → Microphone** and let desktop apps access it. Then press **Try again**.

### There is no sound output

`speakers_failed`. There are no speakers or headphones to play through.

**Fix:** connect them and try again.

### The microphone didn’t hear the tones

`delay_unheard`. **Test the delay** didn't find in the microphone what was played.

**Fix:** move it closer to the speakers and turn up the volume. With headphones it can't hear them: [adjust the delay while you sing](/en/guia/karaoke/#if-the-sound-comes-late).

### The gallery could not be opened

`gallery_unreachable`. ymd did not reach GitHub, where the [gallery of characters](/en/guia/personajes/#the-gallery) and the [one of stages](/en/guia/escenarios/#the-gallery) are.

**Fix:** check your connection and try again. What you already have keeps working.

### The gallery could not be verified

`gallery_untrusted`. The list doesn't have the right signature, or it is older than the last one you saw. ymd doesn't use it.

**Fix:** try again in a few minutes, because a list that was just published takes a while to be everywhere. If it stays the same, [update ymd](/en/guia/actualizaciones/).

### Something failed with the character or the stage

`character_failed` and `venue_failed`. The program that reads the drawings failed, or took too long.

**Fix:** try again. If it fails again, remove Karaoke in **Add-ons** and install it again: your songs are kept.

### Karaoke stopped because of an error

`karaoke_failed`. The program failed, took too long or answered something ymd doesn't recognize.

**Fix:** press **Retry**. If there is little free memory or disk space, make some room first. If it fails again, remove Karaoke in **Add-ons** and install it again: your songs are kept. On Windows, **Smart App Control** can block it, because the program isn't signed.

## Karaoke rooms

The guide to [Sing online](/en/guia/salas/) explains each step. With Cloudflare, each attempt asks for a new permission: [delete the ones you no longer use](/en/guia/salas/#the-cloudflare-permission).

### That invitation doesn’t work

`room_invitation`. A piece of it is missing, or what you pasted is something else.

**Fix:** copy all of it, from `https` to the end, and paste it again. If it still fails, ask for a new one.

### That room is no longer there

`room_not_found`. The room ended, or the invitation changed.

**Fix:** ask whoever created it for another invitation.

### They didn't let you in

Whoever created the room pressed **No**.

**Fix:** write to them in the chat, so they know it is you, and press **Knock again**.

### Couldn’t connect to the room

`room_unreachable`. There is no connection, your network blocks the server of the room, or the server doesn't answer.

**Fix:** check your connection and try again. If you were already in the room, ymd comes back by itself: your place is kept for [2 minutes](/en/guia/salas/#if-somebody-loses-the-connection).

### That was all the free time for today

`room_limit`. The account of whoever created the room reached the daily limit of Cloudflare's free plan.

**Fix:** wait until the time that ymd says, when [it starts again](/en/guia/salas/#how-long-it-lasts). Meanwhile, somebody else in the group can create the room in their account.

### Your copy is another version

`room_other_version`. Your song is not the same recording as the one of whoever created the room, and the voice would not match the music.

**Fix:** press **Open Catalog** and delete yours. Then **Download and prepare** comes up in the room. You can also stay and watch the points.

### The server closed the connection

The server of the room received something it didn't expect and put you out.

**Fix:** [update ymd](/en/guia/actualizaciones/) and come in again.

### You don’t have a server for your rooms yet

`room_server_missing`. This computer doesn't have the key of a server. It also happens if you created a room [from another computer](/en/guia/salas/#your-server), because the key changed, and if you deleted the server in the Cloudflare page.

**Fix:** press **Connect to Cloudflare**, and ymd sets it up in your account.

### ymd didn’t get the permission

`cloudflare_denied`. You didn't accept the permission, or ymd waited for some minutes and it didn't arrive.

**Fix:** press **Connect again** and [follow the steps](/en/guia/salas/#give-the-permission).

### The Cloudflare permission isn’t enough

`cloudflare_permission`. Something is missing in the permission you copied, it expired or you already deleted it.

**Fix:** press **Connect again** and create another one without changing anything that is already filled in.

### Your Cloudflare account’s email isn’t confirmed

`cloudflare_email`. Cloudflare doesn't allow setting up a server until you confirm your email.

**Fix:** open the message they sent you, confirm it and press **I confirmed it**. If you don't see it, look in the spam folder.

### Your account already has another ymd-rooms that ymd didn’t create

`cloudflare_name_taken`. There is already a server with that name, and ymd doesn't touch what is not its own.

**Fix:** press **Open Cloudflare** and delete it or rename it, if you know that it is yours and you don't use it. Or press **Use another account**.

### Couldn’t reach Cloudflare

`cloudflare_unreachable`. There is no connection, or your network blocks Cloudflare.

**Fix:** check your connection and press **Retry**.

### Something failed with Cloudflare

`cloudflare_failed`. Cloudflare answered something that ymd doesn't recognize, or it had a problem.

**Fix:** press **Retry** in a few minutes. If it fails again, copy the technical detail if you need to report it.

## Telegram

### Your bot doesn't answer

You send a link to the chat and nothing happens. The PC may be off or ymd closed, or ymd may have stopped listening.

**Fix:** open ymd and go to **Add-ons → Telegram**. If it stopped listening, it says why there; the guide explains [what to do in each case](/en/guia/telegram/#if-the-bot-doesnt-answer).

### Telegram doesn't accept your bot's key

`telegram_key`. The key changed in BotFather, the bot was deleted or ymd no longer has it.

**Fix:** in **Add-ons → Telegram**, press **Turn off** and [turn it on](/en/guia/telegram/#turning-it-on) again. In BotFather you can copy the key of a bot you already have.

### Another program already uses this bot

`telegram_busy`. Another program, or ymd on another PC, gets the messages of that bot, and Telegram allows only one.

**Fix:** close the other program, or create a new bot for ymd.

### Your bot can't write to you

`telegram_blocked`. You blocked the bot or deleted its chat.

**Fix:** press **Open the chat** and, in Telegram, **Start** or **Unblock**. Then, **Retry**.

### The file is too large for your bot

`telegram_too_large`. A bot can send [up to 50 MB per file](/en/guia/telegram/#up-to-50-mb-per-file), or about 2 GB with the API. Larger audio goes in parts; a video doesn't.

**Fix:** [set up the API](/en/guia/telegram/#files-of-up-to-2-gb), or download the video again with a lighter preset, such as MP4 720p. If you ask for it in the chat, the bot offers you a quality that fits, if there is one.

### Telegram doesn't accept the API details

`telegram_api`. The `api_id` or the `api_hash` are incomplete or wrong, or Telegram stopped accepting them.

**Fix:** in **Add-ons → Telegram**, in **Telegram's API**, press **Set up** and copy them again from my.telegram.org. Until then, your bot sends files of up to 50 MB.

### Couldn't connect to Telegram

`telegram_unreachable`. There is no connection, or your network blocks Telegram. It also shows when the connection dropped with the file already delivered: ymd doesn't repeat it by itself, so that it doesn't reach you twice.

**Fix:** check whether the file is in the chat. If it isn't, press **Retry**. If it only fails with files over 50 MB, your network may be blocking [the API](/en/guia/telegram/#files-of-up-to-2-gb), which doesn't use the system proxy.

### Something failed with Telegram

`telegram_failed`. Telegram answered something ymd doesn't recognize, or getting the file ready failed.

**Fix:** press **Retry**. If it fails again, copy the technical detail if you need to report it.

## Other

### The download failed for an unexpected reason

`unknown`. yt-dlp failed with an error ymd doesn't recognize.

**Fix:** try again. If it fails again, update yt-dlp in **Dependencies** and copy the technical detail if you need to report it. Sites change often; the [Nightly](/en/guia/actualizaciones/#update-channel) channel usually gets the fix first.

### Windows protected your PC (SmartScreen)

When installing ymd on Windows, SmartScreen may show this warning because the installer isn't code-signed (Authenticode).

**Fix:** select **More info**, then **Run anyway**. See [Installation](/en/guia/instalacion/#smartscreen-warning).

## Reporting a problem

### ymd's logs

ymd notes what it does (how long each stage of a download takes, how it ended, the error code, tool updates and how many cookies came in from the extension) in text files inside its data folder, under `logs`:

- **Windows:** `%APPDATA%\com.ymd.app\logs`
- **macOS:** `~/Library/Application Support/com.ymd.app/logs`
- **Linux:** `~/.local/share/com.ymd.app/logs`

**Settings → Advanced → Open data folder** opens that folder. There's one file per day (`ymd.YYYY-MM-DD.jsonl`), and ymd automatically deletes the ones older than 14 days (and the oldest ones if together they exceed 20 MB).

The logs never leave your computer: ymd has no analytics or telemetry and sends them nowhere. They don't store links, passwords, 2FA codes or cookies either; before writing each line, ymd strips web addresses, the video id, server and file that yt-dlp quotes in its errors, your home-folder paths and anything that looks like a token. Only the addresses ymd downloads its own tools from remain.

### Export diagnostics

To report a problem in [ymd's issues](https://github.com/Sakuori/ymd/issues):

1. Open **Settings → Advanced** and click **Export diagnostics**.
2. Choose where to save the `ymd-diagnostico-YYYYMMDD-HHMM.zip` file. When it's done, the **Diagnostics saved** notice has **Show in folder**.
3. Attach that zip to the issue and describe what you did and what you expected.

The zip is created on your computer and is only shared if you attach it. It contains:

- `info.txt`: ymd's version, operating system and architecture, language, the yt-dlp, FFmpeg and Node.js versions, the JavaScript runtime in use and a summary of your settings (only options and numbers, like the yt-dlp channel or how many simultaneous downloads; no folders).
- `logs/`: the logs from the last 14 days, cleaned again on export.
- `timings.txt`: how long each stage (download, merge, post-processing) of the latest downloads took.

It doesn't contain your history, the download archive, cookies, passwords, system keychain data or your settings file.
