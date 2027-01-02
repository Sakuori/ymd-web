---
title: Characters
description: Choose who sings with you on the karaoke stage, download characters from the gallery or draw your own.
---

When you sing for points, a paper character acts with you on [the stage](/en/guia/karaoke/#the-stage). It opens its mouth with your voice and celebrates when you get it right. Two come with Karaoke, **Kiri** and **Amate**, and you can have more.

A character is only a drawing: it doesn't change the points, the movements or what you see of the notes.

## Choose yours

1. Choose a song in **Karaoke**.
2. In **Before singing**, press the portrait next to your name. **Characters** opens.
3. Press the one you like, and then **Done**.

Each person chooses their own, and ymd remembers it with their name.

In an [online room](/en/guia/salas/) the others see it too. What travels through the room is which one it is, not the drawing: ymd offers to download it from the gallery to whoever doesn't have it. One that you tried from your folder is seen as one of the included ones.

## The gallery

**See more** opens the gallery, with the characters that other people draw. Press **Download** on the one you like, and from then on you have it without the internet too. If its author improves it, **Update** appears.

The **ⓘ** button of each one opens its card: the author, the license and how much it weighs. There you can also **Remove** one that you downloaded, or **Report** one that should not be there.

- **A person looks at each drawing before it gets in.** The gallery is in [Sakuori/ymd-skins](https://github.com/Sakuori/ymd-skins), for everybody to see.
- **ymd only connects when you open it** or when you download one. It asks GitHub for them, which sees your IP address as any site does.
- **No longer in the gallery** means that it was withdrawn. Yours keeps working, but if you remove it you can't download it again.

## Draw your own

You need an image editor with layers and transparency, such as Krita, GIMP or Photopea. There is nothing to animate: you paint the pieces and ymd moves them.

1. In **Characters**, press **Create mine** and then **Save template**. ymd makes a folder with the sheet, a guide and the instructions, and opens it.
2. Open `sheet.png` in your editor and put `guide.png` in a layer below. Paint each piece inside its cell, without touching the edge.
3. Take the guide away and save `sheet.png`. In `character.json`, write the name, who made it and the colors of the face.
4. Press **Try my folder**. Your character sings right there. When you change something, save it and press **Read it again**.

While ymd is open you can choose it in **Characters** and sing with it. It is forgotten when you close ymd: press **Try my folder** again.

The head goes **without eyes or mouth**, because ymd draws them. The other arm and the other leg can be left empty: the first one is used, mirrored. The sizes and the points where each piece joins are in [the guide of the repository](https://github.com/Sakuori/ymd-skins/blob/main/README.md#the-sheet).

### If something is wrong

ymd says which piece it is and how to fix it:

| Notice                                                   | What to do                                                                                 |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| A piece **touches the edge of its cell**                 | Make it a bit smaller or move it: otherwise it would come out cut                          |
| **Something is painted outside the cells**               | Erase it. It is almost always the guide, left on, or a stain                               |
| **Missing:** a piece                                     | Paint it in its cell. Only the other arm and the other leg can be empty                    |
| **The sheet is not the right size**                      | It has to measure 2048×1280 and weigh 4 MB at most                                         |
| **sheet.png is not a PNG that works**                    | Save it as an 8-bit PNG, with transparency and no animation                                |
| **character.json has something ymd does not understand** | It is almost always a comma or a quote too many. Leave only the data that the template had |
| **The name or the author is missing, or is too long**    | Write them in `character.json`, with 40 letters at most each                               |
| A piece **can’t be joined there**                        | Fix that point in `character.json`, or remove it to use the one of the template            |

## Send it to the gallery

It takes a GitHub account, but you don't need to know how to use Git.

1. Once your character sings, press **Send to the gallery**. A form opens in your browser, with the data in place, and so does the folder with your sheet.
2. Drag `sheet.png` to the form, tick the rules and send it.
3. In a few minutes an automatic review answers right there. If something is missing, edit your proposal and it is reviewed again.
4. Then a person looks at the drawing. If they accept it, it appears in **See more** for everybody.

**The rules:** the drawing is your own; it is not a known character, a real person or a brand; it offends nobody; and you share it under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). With that license, anyone can use it and change it if they name its author. All of them are in [RULES.md](https://github.com/Sakuori/ymd-skins/blob/main/RULES.md).

:::caution
What you send is public, with the author's name that you write. Use one that you are comfortable with.
:::

## What is checked

- The list of the gallery is **signed**, as the updates of ymd are. If the signature is not the right one, ymd doesn't use it.
- Each drawing has to match the size and the SHA-256 checksum of that list, when it is downloaded and each time it is opened.
- Nobody gets the original file. `ymd-karaoke` paints it again from its pixels, so nothing else of it goes any further.

The errors are in [Troubleshooting](/en/solucion-de-problemas/#karaoke).
