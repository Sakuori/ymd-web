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

**1. Create your bot.** Press **Open BotFather**, the Telegram bot that creates bots, and then **Create a New Bot**. ymd gives you the two values it asks for, with a button to copy each one. Press **Create Bot** and copy the key: ymd detects it and goes on by itself. On macOS, come back to the ymd window after copying it.

**2. Link your account.** Press **Open my bot** and, in the chat, **Start**. That tells ymd who you are. The link works only once and expires in 10 minutes.

Once the bot writes that your account is linked, you can send it the first link.

If you would rather ymd didn't look at the clipboard, use **Paste the key by hand**. It only looks while that window is open, and clears the key from it once saved.

## Sending it a link

1. On your phone, open the video or the song, press **Share** and choose Telegram and your bot. You can also paste the link in the chat.
2. The bot answers with a message that it keeps up to date: the title, the **No.** of the download and how far it has got. Its **Cancel** button stops it. If the file was already on its way, it stays on your PC.
3. When the file arrives in the chat, that message goes away. If something fails, it gives the reason, the same one you would see in ymd; look it up in [Troubleshooting](/en/solucion-de-problemas/).

You can also forward your bot a message from another chat or from a channel, even if the link is in the text of a photo or a video.

You can put several links in one message: each one is a download. They all go through the usual queue, so you see them in the [**Ledger**](/en/guia/descargar/#the-ledger) and they stay in the [**Catalog**](/en/guia/catalogo/) of your PC.

### Choosing the format

Type `/format` in the chat. The bot shows a button for each preset in **Settings → Presets**: the six that come with ymd and [your own](/en/guia/descargar/#presets).

The one you choose applies to what you ask for in the chat from then on. Until you choose, it is **M4A (AAC)**, and it goes back to that one if you delete the preset you had chosen. The default preset of **Receive** doesn't change.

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

If the connection drops, ymd keeps trying by itself for a while. Trying again audio in parts goes on from the one that is missing. Closing ymd cancels what you send from here.

## Up to 50 MB per file

That is Telegram's limit for the files a bot sends.

| File                                  | What happens                                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Up to 50 MB                           | It arrives whole                                                                 |
| Larger audio                          | It arrives in parts, with no loss. In the Catalog, the menu says how many        |
| A larger video, asked for in the chat | It stays on your PC, and the bot offers you a quality that fits, if there is one |
| A larger video, from the Catalog      | It can't be sent. Download it again with a lighter preset                        |

The bot's button gives the quality and how much it would weigh, which is an estimate. If you press it, ymd downloads another file, with its own **No.** and the quality in its name, like `Concert (480p).mp4`. The first one isn't touched.

## If the bot doesn't answer

Check that the PC is on and ymd open. If so, open **Add-ons → Telegram**: when ymd stops getting your links, it says why there.

| Notice                                | What to do                                                                                                                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No connection to Telegram**         | Nothing: ymd keeps trying by itself, with longer and longer waits, of up to 5 minutes. If it doesn't go away, check your internet; some networks block Telegram                                                     |
| **Another program is using your bot** | Telegram gives the messages to only one. If it is ymd on another PC, close it there and press **Reconnect**. If you don't know what it is, change the key in BotFather and [turn Telegram on again](#turning-it-on) |
| **Your bot's key no longer works**    | You changed it or deleted the bot in BotFather. Press **Turn off** and [turn it on again](#turning-it-on) with the new key                                                                                          |
| **ymd stopped getting your links**    | Press **Reconnect**                                                                                                                                                                                                 |

## Your privacy

- **It goes through Telegram.** This is the only add-on that uses the internet: the links you send, the files and their titles go through Telegram's servers, and chats with bots have no end-to-end encryption. While it is off, ymd doesn't connect to Telegram.
- **The bot key** is kept in your system's keychain and nowhere else. ymd never shows it again or writes it in its logs. If your system has no keychain, it lasts until you close ymd.
- **Only your account.** The bot answers nobody else, and only sends what you ask for in the chat or choose in the Catalog. Its messages carry no folders, cookies or accounts.
- **Look after your Telegram account.** Whoever gets into it can ask for downloads, and ymd makes them with your cookies and saved accounts, if you have them on. They can't see them.
- **Don't share the key.** Whoever has it can write to you as the bot and read what you write to it, but can't ask ymd for downloads. If you think somebody saw it, change it in BotFather and turn Telegram on again.

## Turning it off

**Add-ons → Telegram → Turn off** deletes the key from your computer, stops connecting and cancels anything it is sending. The downloads that were already in the queue go on, like any other. The bot stays in your Telegram account; if you no longer want it, delete it in BotFather.

:::caution
It is for personal use. Telegram may suspend a bot that hands out copyrighted content.
:::
