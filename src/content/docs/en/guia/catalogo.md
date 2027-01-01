---
title: Catalog
description: What ymd downloaded and the files you added.
---

The **Catalog** screen keeps everything ymd has archived, with its date, title, preset, size and location. Unlike the [Ledger](/en/guia/descargar/#the-ledger), which shows the current session, the catalog persists across sessions.

Each file has its entry. Files from the same playlist share the **No.**: search for it to see them together. If you download something again to the same file, its entry is replaced. When you paste a link that is already here, [Receive tells you](/en/guia/descargar/#what-you-already-have).

## Your own files

You can also use the add-ons with an audio or a video that you didn't download with ymd:

1. Press **Add files**, at the top of the Catalog.
2. Choose one or more, up to 50 at a time.

You can also drag them and drop them on the ymd window, from any screen. With a dialog open or while you sing, it does nothing.

Each one becomes an entry like the rest, with **Your file** in the **Preset** column. Its title comes from its tags or, if it has none, from the name of the file. ymd only writes it down: it doesn't move it, copy it or change it. What you make with it is saved next to it, in the same folder.

Its **⋯** menu has the same as the one of a download, except **Download again**, because it has no link. That's why **Transcribe** doesn't look for the site's captions, and the speech is turned into text on your computer.

If one can't be added, ymd tells you which and why, and adds the others:

- **It isn't an audio or video file.** ymd looks at the name and also at what is inside.
- **It is damaged or incomplete.** Open it in another program to check.
- **It is only in the cloud.** In Windows File Explorer, choose **Always keep on this device** and add it again.
- **The drive doesn't respond.** Check that it is connected.

Adding the same file again doesn't repeat it: ymd tells you that it was there and looks for it. It needs ffmpeg and, if you don't have it, ymd offers to install it.

## Search

**Search the catalog** finds entries by title, link, folder or accession number (**No.**). The **Type** filter narrows to video or audio. The catalog is paged.

## Actions

Each entry has **Open file** and **Show in folder** in sight. The **⋯** menu (**More actions**) has the rest:

- [**Transcribe**](/en/guia/transcribir/): saves the captions and the text of what is said. **Open text** appears afterwards.
- [**Separate voice**](/en/guia/separar/): saves the instrumental, the voice or a karaoke video. It appears with the **Separator** add-on installed.
- [**Sing**](/en/guia/karaoke/): prepares the song the first time and opens it with the lyrics on screen. It appears with the **Karaoke** add-on installed, and stays for a song that is ready even if its file is gone.
- [**Send to Telegram**](/en/guia/telegram/): puts it in your bot's chat, on your phone. It appears with the **Telegram** add-on turned on.
- **Download again**, with the same link. For a playlist, only that video. It isn't there for [your own files](#your-own-files).
- **Delete from catalog**: removes the entry, not the file. If the song was in **Karaoke**, it leaves it too.

If you moved or deleted the file outside ymd, the entry says **File moved or deleted**. **Clear missing** removes all those entries at once, including the ones on other pages; the button only appears when there are some.

A file on a drive that isn't connected also shows as **File moved or deleted**, but its entry is not cleared: it is available again when you connect the drive.

**Empty catalog** deletes every entry. The files stay in your folders, the ones you added too.
