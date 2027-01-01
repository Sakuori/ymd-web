---
title: Stages
description: Choose where you sing in karaoke, download stages from the gallery or draw your own.
---

When you sing for points, your [character](/en/guia/personajes/) acts on [a stage](/en/guia/karaoke/#the-stage). With a streak its lights go on, and then it blooms. Three come with Karaoke, **Paper theater**, **Night courtyard** and **Stone terrace**, and you can have more.

A stage is only a drawing: it doesn't change the points or what you see of the notes.

## Choose yours

1. Choose a song in **Karaoke**.
2. In **Before singing**, press the **Stage** card. **Stages** opens.
3. Press the one you like, and then **Done**.

ymd remembers it for the next song. With **No stage** there are only the lyrics, the notes and the points.

In an [online room](/en/guia/salas/) each person sees their own: the one you choose doesn't change the one of the others.

## The gallery

**See more** opens the gallery, with the stages that other people draw. Press **Download** on the one you like, and from then on you have it without the internet too. If its author improves it, **Update** appears.

The **ⓘ** button of each one opens its card: the author, the license and how much it weighs. There you can also **Remove** one that you downloaded, or **Report** one that should not be there.

- **A person looks at each drawing before it gets in.** The gallery is in [Sakuori/ymd-skins](https://github.com/Sakuori/ymd-skins), for everybody to see, next to the one of characters.
- **ymd only connects when you open it** or when you download one. It asks GitHub for them, which sees your IP address as any site does.
- **No longer in the gallery** means that it was withdrawn. Yours keeps working, but if you remove it you can't download it again.

If the drawing of the one you chose is damaged, ymd uses the **Paper theater** until you download it again from its card.

## Draw your own

You need an image editor with layers and transparency, such as Krita, GIMP or Photopea. There is nothing to animate: you paint the pieces and ymd moves them.

1. In **Stages**, press **Create mine** and then **Save template**. ymd makes a folder with the sheet, a guide and the data, and opens it.
2. Open `sheet.png` in your editor and put `guide.png` in a layer below. Paint the eleven pieces, each one in its box.
3. Take the guide away and save `sheet.png`. In `stage.json`, write the name and who made it.
4. Press **Try my folder**. Somebody sings right there, the lights go on and the stage blooms. When you change something, save it and press **Read it again**.

While ymd is open you can choose it in **Stages** and sing in it. It is forgotten when you close ymd: press **Try my folder** again.

### The eleven pieces

| Piece              | What it is                                                 | How far it goes                         |
| ------------------ | ---------------------------------------------------------- | --------------------------------------- |
| **The sky**        | What is behind everything                                  | Fills its box, with nothing transparent |
| **The curtain**    | One half; the other is the same, mirrored                  | Fills its box, with nothing transparent |
| **The side**       | A column, or the curtain drawn back; mirrored on the right | To the left and the bottom              |
| **The valance**    | The trimming at the top, which repeats                     | To the left, the right and the top      |
| **The floor**      | The edge of the stage, which repeats                       | To the left, the right and the bottom   |
| **What blooms**    | What comes out at the bottom, on both sides                | To the left and the bottom              |
| **The branch**     | What comes out in a corner at the top                      | Without touching the edges of its box   |
| **The two lamps**  | They hang from the top and go on with the streak           | Without touching the edges of its box   |
| **The two petals** | What falls when it blooms: petals, leaves, bubbles         | Without touching the edges of its box   |

Keep the middle of the sky calm: the notes and the lyrics go over it. The sizes of each box are in [the guide of the repository](https://github.com/Sakuori/ymd-skins/blob/main/README.md#the-sheet-of-a-stage).

### If something is wrong

ymd says which piece it is and how to fix it:

| Notice                                                    | What to do                                                                                 |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| A piece **does not get to its edge**                      | Make it reach as far as the guide shows: otherwise there would be a gap                    |
| A piece **touches an edge of its box**                    | Make it a bit smaller or move it: otherwise it would come out cut                          |
| **Something is painted outside the boxes**                | Erase it. It is almost always the guide, left on, or a stain                               |
| **Missing:** a piece                                      | Paint it in its box. All eleven are needed                                                 |
| **The sheet has the wrong size**                          | It has to measure 2560×1600 and weigh 8 MB at most                                         |
| **sheet.png is not a PNG that can be used**               | Save it as an 8-bit PNG, with transparency and no animation                                |
| **stage.json has something that ymd does not understand** | It is almost always a comma or a quote too many. Leave only the data that the template had |
| **The name or the author is missing, or can't be used**   | Write them in `stage.json`, with 40 letters at most each                                   |
| **A file is missing in the folder**                       | There has to be a `sheet.png` and a `stage.json`                                           |

## Send it to the gallery

It takes a GitHub account, but you don't need to know how to use Git.

1. Once your stage looks right, press **Send to the gallery**. A form opens in your browser, with the data in place, and so does the folder with your sheet.
2. Drag `sheet.png` to the form, tick the rules and send it.
3. In a few minutes an automatic review answers right there. If something is missing, edit your proposal and it is reviewed again.
4. Then a person looks at the drawing. If they accept it, it appears in **See more** for everybody.

**The rules** are those of the characters: the drawing is your own; it is not a place from a series, a film or a game, and has no brands or real people; it offends nobody; and you share it under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). All of them are in [RULES.md](https://github.com/Sakuori/ymd-skins/blob/main/RULES.md).

:::caution
What you send is public, with the author's name that you write. Use one that you are comfortable with.
:::

Each stage is checked as a character is: the signed list, the size and the SHA-256 checksum. It is explained in [What is checked](/en/guia/personajes/#what-is-checked).
