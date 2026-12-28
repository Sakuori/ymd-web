---
title: Send to Telegram
sidebar:
  label: Send to Telegram
description: The files of the Catalog on your phone, through a Telegram bot that is yours alone.
---

**Send to Telegram** puts a file of your **Catalog** on your phone. It arrives in the chat of a bot that is yours alone, with its title and cover. There you can play it, save it or forward it.

It is free and there is no ymd server in between: your PC talks to Telegram directly. To send, it has to be on and ymd open.

## Turning it on

You do it only once, in **Add-ons → Telegram → Turn on**. You need Telegram on the PC or on the phone.

**1. Create your bot.** Press **Open BotFather**, the Telegram bot that creates bots, and then **Create a New Bot**. ymd gives you the two values it asks for, with a button to copy each one. Press **Create Bot** and copy the key: ymd detects it and goes on by itself. On macOS, come back to the ymd window after copying it.

**2. Link your account.** Press **Open my bot** and, in the chat, **Start**. That tells ymd who you are. The link works only once and expires in 10 minutes.

If you would rather ymd didn't look at the clipboard, use **Paste the key by hand**. It only looks while that window is open, and clears the key from it once saved.

## Sending a file

In the [**Catalog**](/en/guia/catalogo/), open the row's **⋯** menu (**More actions**) and choose **Send to Telegram**. The row shows the percentage, and the **X** cancels it. If you ask for several, they go one by one, without taking the turn of a download.

If the connection drops, ymd keeps trying by itself for a while. Trying again audio in parts goes on from the one that is missing. Closing ymd cancels anything it is sending.

## Up to 50 MB per file

That is Telegram's limit for the files a bot sends.

| File           | What happens                                              |
| -------------- | --------------------------------------------------------- |
| Up to 50 MB    | It arrives whole                                          |
| Larger audio   | It arrives in parts, with no loss. The menu says how many |
| A larger video | It can't be sent. Download it again with a lighter preset |

## Your privacy

- **It goes through Telegram.** This is the only add-on that uses the internet: the files and their titles go through Telegram's servers, and chats with bots have no end-to-end encryption. While it is off, ymd doesn't connect to Telegram.
- **The bot key** is kept in your system's keychain and nowhere else. ymd never shows it again or writes it in its logs. If your system has no keychain, it lasts until you close ymd.
- **Only your account.** The bot ignores everyone else, and only sends what you choose in the Catalog.
- **Don't share the key.** Whoever has it can write to you as the bot and read what you write to it. If you think somebody saw it, change it in BotFather and turn Telegram on again.

## Turning it off

**Add-ons → Telegram → Turn off** deletes the key from your computer, stops connecting and cancels anything it is sending. The bot stays in your Telegram account; if you no longer want it, delete it in BotFather.

:::caution
It is for personal use. Telegram may suspend a bot that hands out copyrighted content.
:::
