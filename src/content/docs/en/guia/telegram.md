---
title: Ask for downloads from your phone
sidebar:
  label: Telegram
description: Send a link to your Telegram bot and it sends you the file. It also sends the ones in the Catalog.
---

With the **Telegram** add-on, you send your bot a link from your phone, your PC downloads it and the file arrives in the chat, with its title and cover. You can also [send one that is already in your **Catalog**](#sending-a-file-from-the-catalog).

The bot is yours alone, and free. There is no ymd server in between: your PC talks to Telegram directly. To download and send, it has to be on and ymd open, even if only [in the system tray](/en/guia/descargar/#when-closing-the-window).

## Turning it on

You do it only once, in **Add-ons → Telegram → Turn on**. You need Telegram on the PC or on the phone.

ymd asks how you want to use it:

| What changes             | With a bot       | With a bot and the API   |
| ------------------------ | ---------------- | ------------------------ |
| Limit per file           | 50 MB            | About 2 GB               |
| Larger audio             | Arrives in parts | Arrives whole            |
| Signing up with Telegram | Not needed       | Once, at my.telegram.org |
| Steps                    | 2                | 3                        |

Either way the bot is yours, and ymd never signs in to your personal account. If in doubt, start **With a bot**: the API [can be added later](#files-of-up-to-2-gb) without creating another one.

**1. Create your bot.** Press **Open BotFather**, the Telegram bot that creates bots, and then **Create a New Bot**. ymd gives you the two values it asks for, with a button to copy each one. Press **Create Bot** and copy the key: ymd detects it and goes on by itself. On macOS, come back to the ymd window after copying it.

**2. Set up the API**, only if you chose it. It is explained in [Files of up to 2 GB](#files-of-up-to-2-gb).

**3. Link your account.** Press **Open my bot** and, in the chat, **Start**. That tells ymd who you are. The link works only once and expires in 10 minutes.

Once the bot writes that your account is linked, you can send it the first link.

If you would rather ymd didn't look at the clipboard, use **Paste the key by hand**. It only looks while that window is open, and clears the key from it once saved.

## Sending it a link

1. On your phone, open the video or the song, press **Share** and choose Telegram and your bot. You can also paste the link in the chat.
2. The bot answers with a message that it keeps up to date: the title, the **No.** of the download and how far it has got. Its **Cancel** button stops it. If the file was already on its way, it stays on your PC.
3. When the file arrives in the chat, that message goes away. Below the file there are buttons to [ask for it in another format](#asking-for-it-in-another-format). If something fails, it gives the reason, the same one you would see in ymd; look it up in [Troubleshooting](/en/solucion-de-problemas/).

You can also forward your bot a message from another chat or from a channel, even if the link is in the text of a photo or a video.

You can put several links in one message: each one is a download. They all go through the usual queue, so you see them in the [**Ledger**](/en/guia/descargar/#the-ledger) and they stay in the [**Catalog**](/en/guia/catalogo/) of your PC.

### Asking for it in another format

Below each file there are buttons:

- **Video** shows the qualities that video has on the site, from 360p up, and how much each one would weigh. The size is an estimate, and it isn't shown if the site doesn't say it. After them come [your own video presets](/en/guia/descargar/#presets), by name. Only what fits through Telegram appears: with [the API](#files-of-up-to-2-gb) there is more.
- **Music** shows your audio presets: the ones that come with ymd and [your own](/en/guia/descargar/#presets).
- **Other formats** opens what ymd can make from that file: [take the voice out or get what it says](#no-voice-lyrics-and-captions).

What you choose in the first two arrives as another file, with the format in its name, like `Concert (480p).mp4`. A preset of your own also adds its name, like `Concert (For the TV, 720p).webm`. The first one isn't touched. If your PC already had it in that format, the bot sends it without downloading it again. With a preset of your own it downloads it again, in case you changed it.

The buttons also come with what you send from the **Catalog**, and they keep working after you close ymd. They work for the last 200 files: on an older one, the bot asks you for the link again. A section of a video doesn't have them, and one of [your own files](/en/guia/catalogo/#your-own-files) only has **Other formats**.

### No voice, lyrics and captions

They are in **Other formats**, and the add-ons of your PC make them:

| Button        | What arrives                                                                                                  | What it uses                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **No voice**  | From a song, the music alone. From a video, the same video without the voice                                  | The [Separator](/en/guia/separar/), always in **Fast**. Without it, the button doesn't show                                    |
| **Lyrics**    | What the song says, in a message. If it is very long, in a `.txt` file                                        | The captions of the site or, if there are none, the [Transcriber](/en/guia/transcribir/#on-your-computer-with-the-transcriber) |
| **Captions**  | The video with its captions in the picture, so any phone shows them                                           | The same as **Lyrics**, and FFmpeg                                                                                             |
| **Translate** | The same in the language of ymd. If it already was in it, Spanish goes to English and English goes to Spanish | The [Translator](/en/guia/transcribir/#in-another-language-with-the-translator). It is below the lyrics or the captioned video |

A message says how it is going, with its **Cancel** button, and goes away when the result arrives. It is the same work you would see in the **Catalog**: if you had already done it on your PC, the bot only sends it. What is half done when you close ymd begins again when you open it.

The video with captions arrives in 720p at most, or in 480p if that is what fits through Telegram. Adding them takes several minutes for each hour of video. Without [the API](#files-of-up-to-2-gb) a video of about 20 minutes fits, and with it, one of 2 hours. If it is longer, the captions come separately, in an `.srt` file, and the bot tells you.

Nothing is installed or replaced from the chat. If an add-on is missing, the bot says which one, and you install it in **Add-ons**, on your PC. If the folder already has a file with that name, ymd asks you what to do in its window.

### Changing the usual format

What you ask for arrives as **M4A (AAC)** until you change it. To change it, ask for a file in the format you want and tap **Always ask for this**, the button that comes with it.

It applies to what you ask for in the chat from then on. If it was a preset of your own and you delete it, it goes back to **M4A (AAC)**. The default preset of **Receive** doesn't change.

### With the PC off

Telegram keeps your requests for up to 24 hours, and ymd takes them when it opens. If it has been longer, send them again.

If you closed ymd with a request from the chat half done, it goes on by itself the next time you open it.

### What it doesn't do

- **Whole playlists.** If the link is of a video inside a playlist, it downloads that video. If it is of the playlist, only the first one. To bring all of it, paste it in [**Receive**](/en/guia/descargar/#playlists).
- **Hidden links.** Only the ones you can see written in the message count. If it is behind a word, like “here”, copy it and send it.
- **Passwords, folders and other options.** Ask for a video with a password, or for a section, in **Receive**.
- **More than 50 requests at a time.** With 50 unfinished, wait for one to end and send the link again.

## Sending a file from the Catalog

In the [**Catalog**](/en/guia/catalogo/), open the row's **⋯** menu (**More actions**) and choose **Send to Telegram**. The row shows the percentage, and the **X** cancels it. If you ask for several, they go one by one, without taking the turn of a download.

If the connection drops, ymd keeps trying by itself for a while. A file over 50 MB goes on from where it was, and audio in parts, from the one that is missing. Closing ymd cancels what you send from here.

## Up to 50 MB per file

That is Telegram's limit for the files a bot sends. With [the API](#files-of-up-to-2-gb) it is about 2 GB.

| File, without the API                 | What happens                                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Up to 50 MB                           | It arrives whole                                                                 |
| Larger audio                          | It arrives in parts, with no loss. In the Catalog, the menu says how many        |
| A larger video, asked for in the chat | It stays on your PC, and the bot offers you a quality that fits, if there is one |
| A larger video, from the Catalog      | It needs the API, or downloading it again with a lighter preset                  |

The bot's button gives the quality and how much it would weigh, which is an estimate. If you press it, ymd downloads another file, with its own **No.** and the quality in its name, like `Concert (480p).mp4`. The first one isn't touched.

## Files of up to 2 GB

With **Telegram's API**, your bot sends files of up to about 2 GB, whole. A video in MP4 plays in the chat; one in MKV or WebM arrives as a file. It is free, but Telegram asks you to register an app with your phone number.

Choose **With a bot and the API** when you turn the add-on on. If you already use it, open **Add-ons → Telegram** and, in **Telegram's API**, press **Set up**.

1. Press **Open my.telegram.org**, sign in with your number and choose **API development tools**. The login code arrives in Telegram, not by SMS.
2. Create the app with the two values ymd gives you, **App title** and **Short name**, and the platform **Desktop**. The rest is optional. If you already have one, use its details: Telegram allows only one per number.
3. Copy the **api_id** and the **api_hash** into ymd and press **Save**. ymd tries them with Telegram before keeping them.

The API is only used for what is over 50 MB; the rest goes on as before. How long it takes depends on your **upload** speed: with 10 Mbps, 1 GB is about 15 minutes.

To stop using it, press **Remove the API** in the same card. The details are deleted from your computer and the bot goes on, with its 50 MB.

:::note
These files go straight to Telegram's servers, without going through the system proxy. On a network that only lets traffic out through a proxy, the bot may work and the API may not.
:::

### If Telegram rejects the details

The card says **Telegram rejected the API details**. ymd deletes them and goes back to 50 MB by itself: songs keep arriving, and large audio, in parts. Press **Set up** to enter them again, or **Go on with only the bot**.

## If the bot doesn't answer

Check that the PC is on and ymd open. If so, open **Add-ons → Telegram**: when ymd stops getting your links, it says why there.

| Notice                                | What to do                                                                                                                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No connection to Telegram**         | Nothing: ymd keeps trying by itself, with longer and longer waits, of up to 5 minutes. If it doesn't go away, check your internet; some networks block Telegram                                                     |
| **Another program is using your bot** | Telegram gives the messages to only one. If it is ymd on another PC, close it there and press **Reconnect**. If you don't know what it is, change the key in BotFather and [turn Telegram on again](#turning-it-on) |
| **Your bot's key no longer works**    | You changed it or deleted the bot in BotFather. Press **Turn off** and [turn it on again](#turning-it-on) with the new key                                                                                          |
| **ymd stopped getting your links**    | Press **Reconnect**                                                                                                                                                                                                 |

## Your privacy

- **It goes through Telegram.** This is the only add-on that sends your files over the internet: the links you send, the files and their titles go through Telegram's servers, and chats with bots have no end-to-end encryption. While it is off, ymd doesn't connect to Telegram.
- **The bot key** is kept in your system's keychain and nowhere else. ymd never shows it again or writes it in its logs. If your system has no keychain, it lasts until you close ymd.
- **The API details** (`api_id` and `api_hash`) are kept in the same way as the key. ymd signs in to Telegram as your bot, not as you: it can't see your chats or your contacts. The session is only in memory and ends when you turn Telegram off or close ymd.
- **Only your account.** The bot answers nobody else, and only sends what you ask for in the chat or choose in the Catalog. Its messages carry no folders, cookies or accounts.
- **Look after your Telegram account.** Whoever gets into it can ask for downloads, and ymd makes them with your cookies and saved accounts, if you have them on. They can't see them.
- **Don't share the key.** Whoever has it can write to you as the bot and read what you write to it, but can't ask ymd for downloads. If you think somebody saw it, change it in BotFather and turn Telegram on again. Don't share the `api_hash` either: Telegram ties it to your phone number.

## Turning it off

**Add-ons → Telegram → Turn off** deletes the key and the API details from your computer, stops connecting and cancels anything it is sending. The downloads that were already in the queue go on, like any other. The bot stays in your Telegram account; if you no longer want it, delete it in BotFather.

:::caution
It is for personal use. Telegram may suspend a bot that hands out copyrighted content.
:::
