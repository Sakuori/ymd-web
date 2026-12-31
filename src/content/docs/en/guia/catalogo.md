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

## Albums

An album groups files of the catalog under a name, such as “Family” or “To sing”. **No file is moved from its folder**, and the same one can be in several.

1. Press **New album** and give it a name.
2. In the **⋯** menu of a file, choose **Add to an album** and check the ones you want. You can create one there too.

The albums are above the list. Those that don't fit are in **View all**, with a search. When you choose one you see only what it has, and the search and the **Type** filter work inside it. The arrow next to the name goes back to the whole catalog.

With an album open:

- **Remove from this album**, in the **⋯** menu of a file, takes it out. It stays in the catalog.
- **Rename** takes up to 60 characters. There can't be two albums with the same name.
- **Delete album** deletes only the album: its files stay in the catalog and in your folders.

With an album open, **Add files** and what you drop on the window also go in that album.

You can also [choose the album when you download](/en/guia/descargar/#save-to-an-album). In **Karaoke** you can see and [sing only the songs of an album](/en/guia/karaoke/#sing-an-album).

If you download something again to the same file, it stays in its albums.

### Several files at once

1. Press **Select** and check the boxes of the ones you want, up to 500. You can change page, search or open another album without losing the selection.
2. In the bar below, press **Add to an album** and check the albums. A dash means that only some of the files are in that album, and only what you touch changes.

With an album open, the bar also has **Remove from this album**. **Cancel** or `Esc` ends the selection.

## Search

**Search the catalog** finds entries by title, link, folder or accession number (**No.**). The **Type** filter narrows to video or audio. The catalog is paged.

## Actions

Each entry has **Open file** and **Show in folder** in sight. The **⋯** menu (**More actions**) has the rest:

- [**Transcribe**](/en/guia/transcribir/): saves the captions and the text of what is said. **Open text** appears afterwards.
- [**Separate voice**](/en/guia/separar/): saves the instrumental, the voice or a karaoke video. It appears with the **Separator** add-on installed.
- [**Sing**](/en/guia/karaoke/): prepares the song the first time and opens it with the lyrics on screen. It appears with the **Karaoke** add-on installed, and stays for a song that is ready even if its file is gone.
- [**Send to Telegram**](/en/guia/telegram/): puts it in your bot's chat, on your phone. It appears with the **Telegram** add-on turned on.
- [**Add to an album**](#albums): puts it in one or more, or takes it out.
- **Download again**, with the same link. For a playlist, only that video. It isn't there for [your own files](#your-own-files).
- **Delete from catalog**: removes the entry, not the file. It leaves its albums too. If the song was in **Karaoke**, it leaves it too.

If you moved or deleted the file outside ymd, the entry says **File moved or deleted**. **Clear missing** removes all those entries at once, including the ones on other pages; the button only appears when there are some.

A file on a drive that isn't connected also shows as **File moved or deleted**, but its entry is not cleared: it is available again when you connect the drive.

**Empty catalog** deletes every entry. The albums are left empty, and the files stay in your folders, the ones you added too.
