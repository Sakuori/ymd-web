---
title: Karaoke
description: Sing the songs of your Catalog, with the music without the voice and the lyrics in time.
---

**Karaoke** takes a song from your **Catalog**, removes the voice and shows you the lyrics in time, so you can sing over it. Each song is prepared once, and it is prepared and played on your computer.

## Before you start

Karaoke is an add-on. Install it in the **Add-ons** section and **Karaoke** appears in the side panel. It is for 64-bit Windows and Linux with an Intel or AMD processor; not for Mac yet.

It relies on two more add-ons:

- The [**Separator**](/en/guia/separar/) removes the voice. It is always needed: if you don't have it, it downloads with the first song.
- The [**Transcriber**](/en/guia/transcribir/#on-your-computer-with-the-transcriber) hears when each word is sung. With it the lyrics are more precise. If a song can't be prepared without it, ymd offers to install it.

It also uses **ffmpeg**, which is in [**Dependencies**](/en/dependencias/).

## Prepare a song

1. In the [**Catalog**](/en/guia/catalogo/), open the **⋯** menu (**More actions**) of the song and choose **Sing**. An audio or a video of up to 20 minutes will do.
2. Choose [where the lyrics come from](#where-the-lyrics-come-from).
3. Press **Prepare**, or **Download and prepare** if the Separator is missing.

It takes a few minutes, depending on your computer: a song of 3 and a half minutes, about 1 minute in a PC with a graphics card. You can follow it in the row of the **Catalog** and in **Karaoke**, and the **X** cancels it without leaving anything behind. One song is prepared at a time, taking turns with the transcripts and the separations, and you can go on using ymd.

When it ends, the notice says **Ready to sing** or **The lyrics need checking**. From then on, **Sing** opens it right away.

## Where the lyrics come from

| Option                 | What it is                                                                                                    | When it ends     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------- |
| **Find the lyrics**    | The ones a person wrote: the captions of the song's site or, if there are none, the ones you choose in LRCLIB | Ready to sing    |
| **Paste the lyrics**   | The text you give: one phrase per line and an empty line between verses                                       | You check them   |
| **Start with a draft** | What ymd hears, or the site's automatic captions. It usually has mistakes                                     | You correct them |

### Look in LRCLIB

[LRCLIB](https://lrclib.net) is an open lyrics database that people write, and it needs no account.

1. Choose **Find the lyrics**. If the site of the song already has them, press **Look for others** to look in LRCLIB.
2. Check **Title and artist**: ymd fills it with the name of the file. The shorter, the better.
3. Press **Search**. Up to five lyrics come up, with their first lines and whether they last the same as your file.
4. Choose the ones of your song. If the length is different, they can be of another version, with other words.

If they aren't there, as with many remixes, paste the lyrics or start with a draft. If your file is a section, paste only the part that is heard: LRCLIB has the whole lyrics.

### What leaves your computer

- **The site of the song** is asked whether it has captions when you open this window and when you prepare the song. It isn't asked for a section: the captions are for the whole video.
- **LRCLIB** gets what the field says when you press **Search**, and which lyrics you chose when you prepare the song. Like any site, it sees your IP address. It doesn't go through the proxy of **Settings → Network**. If you don't search, ymd doesn't connect to LRCLIB.

## Check the lyrics

- **Listen** to a line with the button on its left: it plays with the original voice.
- **Correct** the text in the line itself. <kbd>Enter</kbd> adds another one, and the ones you leave empty are removed.
- **Hard to hear** marks the lines ymd is not sure about. Start with those.
- **Paste other lyrics** replaces all of them, with everything you corrected.

With **Save and sing**, ymd times what you changed, without touching the other lines or preparing the song again. If you close ymd without saving, the changes are lost.

You can come back at any time: **Karaoke → ⋯ → Check the lyrics**.

## Sing

The lyrics take the whole window: the line to sing, in large type, and the next one below. Each word is painted when its moment comes. Where ymd is not sure of each word, the whole line is painted.

For now Karaoke doesn't use the microphone or give points.

At the bottom there are two volumes, **Music** and **Original voice**. Leave some voice if it helps you as a guide.

If the lyrics come before or after what you hear, adjust them with the arrows next to **Lyrics**: **Show the lyrics sooner** and **Show the lyrics later**. It happens with some Bluetooth headphones and sound enhancers, which delay the sound without saying so. ymd remembers it; if you change headphones, check it again.

| Key              | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| <kbd>Space</kbd> | Pauses and continues. There is a countdown when it goes on |
| <kbd>Esc</kbd>   | Leaves the song                                            |

If you minimize ymd or hide it in the tray, the song pauses. When you come back, press **Continue**.

## What is saved and how to remove it

ymd keeps the music, the voice and the lyrics with their times in its data folder, not next to the original, which is not touched. It is about 5 MB per song. You can sing the song even if you delete its file.

- **Remove from Karaoke**, in the **⋯** menu of the song, deletes what was prepared and the lyrics you corrected. The song stays in the **Catalog**.
- When you delete it from the **Catalog**, it leaves Karaoke too. The same goes for **Clear missing** and **Empty catalog**.
- When you remove the add-on, your songs are kept and come back when you install it again. It can't be removed while it prepares a song or somebody sings.

:::tip
If you only want the video without the voice, to watch it somewhere else, use [**Separate voice → Karaoke video**](/en/guia/separar/#what-is-saved).
:::

## If something fails

The notice says what happened and brings the button that fixes it. The errors of Karaoke are in [Troubleshooting](/en/solucion-de-problemas/#karaoke).

If a song doesn't separate well, for example with many choirs, some voice will be heard even with **Original voice** at its lowest.

## Where it comes from

The program is [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke), which is open source. It doesn't use the internet. ymd carries its size and its SHA-256 checksum, so it only accepts that file; new versions arrive with those of ymd.

:::caution
It is for personal use. The rights to the song and to its lyrics still belong to their authors.
:::
