---
title: Karaoke
description: Sing the songs of your Catalog for points, with the music without the voice and the lyrics in time.
---

**Karaoke** takes a song from your **Catalog**, removes the voice and shows you the lyrics in time, so you can sing over it. With a microphone it also gives points. Each song is prepared once, and it is prepared and played on your computer.

## Before you start

Karaoke is an add-on. Install it in the **Add-ons** section and **Karaoke** appears in the side panel. It is for 64-bit Windows and Linux with an Intel or AMD processor; not for Mac yet.

It relies on two more add-ons:

- The [**Separator**](/en/guia/separar/) removes the voice. It is always needed: if you don't have it, it downloads with the first song.
- The [**Transcriber**](/en/guia/transcribir/#on-your-computer-with-the-transcriber) hears when each word is sung. With it the lyrics are more precise. If a song can't be prepared without it, ymd offers to install it.

It also uses **ffmpeg**, which is in [**Dependencies**](/en/dependencias/).

Each version of ymd goes with its own version of Karaoke. If yours is another one, **Update** comes up when you open **Karaoke**. Your songs and your best scores stay as they are.

## Prepare a song

1. In the [**Catalog**](/en/guia/catalogo/), open the **⋯** menu (**More actions**) of the song and choose **Sing**. An audio or a video of up to 20 minutes will do, one of [your own files](/en/guia/catalogo/#your-own-files) too.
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

### If the song is already a karaoke

ymd notices it when it prepares the song, from the sound: there is no voice to separate. You sing it with the music and the lyrics, but **without points**, because they are counted by comparing your voice with the original one.

- Use **Find the lyrics**, which almost always has the times. Without a voice to hear, ymd can't time the ones you paste or make a draft.
- If you want points, prepare the version with a voice: ymd separates it by itself.
- A version with a choir, or where the voice was turned down but not removed, counts as a song with a voice.

### What leaves your computer

- **The site of the song** is asked whether it has captions when you open this window and when you prepare the song. It isn't asked for a section: the captions are for the whole video.
- **LRCLIB** gets what the field says when you press **Search**, and which lyrics you chose when you prepare the song. Like any site, it sees your IP address. It doesn't go through the proxy of **Settings → Network**. If you don't search, ymd doesn't connect to LRCLIB.
- **The people in your [online room](/en/guia/salas/#your-privacy)**, if you create one, get the lyrics of the song you choose.

## Check the lyrics

- **Listen** to a line with the button on its left: it plays with the original voice.
- **Correct** the text in the line itself. <kbd>Enter</kbd> adds another one, and the ones you leave empty are removed.
- **Hard to hear** marks the lines ymd is not sure about. Start with those.
- **Paste other lyrics** replaces all of them, with everything you corrected.

With **Save and sing**, ymd times what you changed, without touching the other lines or preparing the song again. If you close ymd without saving, the changes are lost.

You can come back at any time: **Karaoke → ⋯ → Check the lyrics**.

## Before singing

When you choose a song you see what there is to decide. ymd remembers it for the next one.

- **Who is singing**: from one to four people, in turns and with the same microphone. Each one sings the whole song. If you are in different homes, [sing online](#sing-online). The portrait next to each name is their [character](/en/guia/personajes/): press it to change it.
- **Difficulty**: how much you can be out of tune. **Easy** forgives a bit more than a semitone, which is the step from one piano key to the next. **Hard**, only half of one. Each level keeps its own best score.
- **Stage**: [where you sing](/en/guia/escenarios/). Press the card to change it, or choose **No stage** to leave only the lyrics, the notes and the points.
- **Microphone**: the system one or the one you choose. Sing a little until it says **It hears you well**: if you sing softly, that is how ymd learns to tell your voice. With **No microphone, no points** you get the lyrics and the music.
- **Reduce noise**: takes [the noise of your room](#the-noise-of-your-room) out of your microphone. It is on from the start.
- **Key**: if the song is too high or too low for you, [change it](#change-the-key).
- **Original voice**: how much you hear whoever sings the song, as a guide.

Press **Start** when you are ready.

:::tip[Use headphones]
The microphone only hears you, and the points are fairer.
:::

## Sing

The notes come at the top, as bars: the higher the bar, the higher the note. Your voice is a line over them, gold when it is right and lilac when it is not. The lyrics are below: the line to sing, in large type, and the next one. Each word is painted when its moment comes. Where ymd is not sure of each word, the whole line is painted.

### The points

A song is worth 10,000 points: 9,000 for the notes and 1,000 for the whole lines.

- **The octave doesn't matter.** You can sing lower or higher than the original.
- **Thin bars** are words without a clear note, as in rap. There, your voice only has to be heard in time.
- **After each line** you see how it went: **Perfect**, **Good**, **Almost** or **Missed**.

Between turns, ymd says who is next. The **Results** come at the end, and the best score is saved for each song and difficulty if you sang all of it. It starts again if you change the lyrics.

### Sing an album

If any song is in an [album](/en/guia/catalogo/#albums) of the **Catalog**, the **Album** list is over the songs. Choose one to see only its songs, or **All songs** to go back.

With an album chosen, once everyone has sung there is **Next: …** with the next song in the list. It takes you to **Before singing**, and the song doesn't start until you press **Start**. After the last one nothing is offered, and it isn't there in online rooms.

### The stage

When you sing for points, your character sings with you on the [stage](/en/guia/escenarios/) that you chose. It opens its mouth with your voice, moves with the music and celebrates what you get right.

- **Streak**: the lines in a row with **Good** or **Perfect**. With 4 the lights go on, and with 8 the stage blooms until the streak ends.
- **Stars**: from 1 to 5, by your points. The first one comes with 2,000 and the last one with 9,500.

It is only to look at: neither the character, the stage nor the streak changes the points. If your computer can't keep up, ymd turns off the scenery first and then the characters, and tells you. It tries again with the next song.

### If ymd can't hear you

If ymd says that it can't hear you, get closer to the microphone or turn it up in the system. If the microphone is unplugged, the song pauses: connect it and press **Try again**, or choose **Go on without it**.

### The noise of your room

**Reduce noise** takes out of your microphone what never stops: a fan, the rain, the street or a vacuum cleaner. It doesn't give you points or take them away, and in an [online room](/en/guia/salas/) the others hear you and not the fan.

It is in **Before singing** and in the room, under the microphone. ymd remembers what you choose for each microphone.

- **It takes a while to know the noise**: about a second, and up to half a minute if it begins in the middle of a song or if it whistles, as a vacuum cleaner does.
- **It doesn't take out other voices**, a television or single knocks, such as those of a keyboard.
- **Turn it off** if your voice sounds odd or if your microphone already takes the noise out by itself. It counts from the next song: one that is paused goes on as it began.

### Change the key

If you can't reach the high notes or the low ones, move the song with **−** and **+**, next to **Key**. It is in **Before singing** and also at the bottom while you sing: there is no need to pause.

- **Each step is a semitone**, and there are up to 6 each way. In **Original** it sounds as always.
- **The speed doesn't change**, and the lyrics stay in time.
- **The points follow the key that sounds.** Singing it lower doesn't take points away.
- **ymd remembers the key of each song**, even if you prepare it again.

The original voice moves with the music. The further you go, the less natural it sounds.

### Volumes and keys

At the bottom there are two volumes, **Music** and **Original voice**. Leave some voice if it helps you as a guide.

| Key              | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| <kbd>Space</kbd> | Pauses and continues. There is a countdown when it goes on |
| <kbd>Esc</kbd>   | Leaves the song                                            |
| <kbd>F</kbd>     | Starts full screen, and leaves it                          |

### In full screen

To sing in front of a TV, press **Full screen**, the round button at the end of the bar, or the <kbd>F</kbd> key. <kbd>F11</kbd> works too. The lyrics grow, and the bar and the pointer hide after 3 seconds. They come back when you move the mouse or press a key.

The song shows on the screen where the ymd window is: to see it on the TV, move the window there first.

In full screen, <kbd>Esc</kbd> leaves it first, and the second time it leaves the song. When you finish singing, the window goes back to its size. In an online room it works the same, but if it is your turn to sing, the second time <kbd>Esc</kbd> pauses.

### If you hide the window

If you minimize ymd or hide it in the tray, the song pauses. When you come back, press **Continue**.

### If the sound comes late

Some Bluetooth headphones and sound enhancers delay the sound without saying so. Then the lyrics come before what you hear, and your voice arrives late.

- **With speakers**, press **Test the delay** in **Before singing**. They play eight tones and ymd measures how long they take to reach the microphone.
- **With headphones** the microphone can't hear the tones. Adjust it while you sing, with the arrows next to **Lyrics**: **Show the lyrics sooner** and **Show the lyrics later**. That corrects your voice too.

ymd remembers it for each microphone and each sound output.

### Your voice is not saved

ymd opens the microphone only before singing, so you can try it, and while you sing. It closes it when you pause, when you leave and when you hide the window. It looks at which note your voice is and how loud it sounds, and doesn't record it. Of the noise of your room it remembers how loud it is while the song is open. It only leaves your computer when you sing in an [online room](/en/guia/salas/#your-privacy), so the others can hear you.

## Sing online

**Sing online**, in the **Karaoke** section, brings together up to eight people, each one at home. They sing the same song in turns, and the others hear whoever is singing and see their points.

Whoever invites creates the room in their free Cloudflare account and sends an invitation. Guests don't need an account. The guide to [Sing online](/en/guia/salas/) explains it step by step.

## What is saved and how to remove it

ymd keeps the music, the voice and the lyrics with their times in its data folder, not next to the original, which is not touched. It is about 5 MB per song. You can sing the song even if you delete its file.

- **Remove from Karaoke**, in the **⋯** menu of the song, deletes what was prepared, the lyrics you corrected and its scores. The song stays in the **Catalog**.
- When you delete it from the **Catalog**, it leaves Karaoke too. The same goes for **Clear missing** and **Empty catalog**.
- When you remove the add-on, your songs are kept and come back when you install it again. It can't be removed while it prepares a song or somebody sings.

:::tip
If you only want the video without the voice, to watch it somewhere else, use [**Separate voice → Karaoke video**](/en/guia/separar/#what-is-saved).
:::

## If something fails

The notice says what happened and brings the button that fixes it. The errors of Karaoke are in [Troubleshooting](/en/solucion-de-problemas/#karaoke).

If a song doesn't separate well, for example with many choirs, some voice will be heard even with **Original voice** at its lowest.

## Where it comes from

The program is [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke), which is open source. It doesn't use the internet: if you sing online, ymd is what carries the voices. ymd carries its size and its SHA-256 checksum, so it only accepts that file; new versions arrive with those of ymd.

:::caution
It is for personal use. The rights to the song and to its lyrics still belong to their authors.
:::
