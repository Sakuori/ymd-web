---
title: Sing online
description: Sing in turns with up to seven other people, each one at home, in a room that ymd puts in your free Cloudflare account.
---

A room brings together up to eight people who sing the same song in turns, each one at home. When somebody sings, the others hear their voice and see their points.

The voices need a place on the internet to go through, and ymd has no servers of its own. So whoever invites puts a small one in their account at [Cloudflare](https://www.cloudflare.com/), a company that lends computers connected to the internet and has a free plan. ymd sets it up for you, only once. **Guests don't need an account.**

## What you need

- **Everybody:** [Karaoke](/en/guia/karaoke/#before-you-start), installed in **Add-ons**. If somebody doesn't have the [Separator](/en/guia/separar/), the room offers it with the first song. The Transcriber is not needed to join a room.
- **To sing:** a microphone. Without one you can come in and listen.
- **Whoever creates the room:** a free Cloudflare account and a song that is [already prepared](/en/guia/karaoke/#prepare-a-song).

## Create a room

1. In **Karaoke**, open **Sing online** and choose **Create a room**.
2. In **Your name in the room**, write how you want to be seen. The portrait is your [character](/en/guia/personajes/).
3. The first time, read **Before you accept** and press **Connect to Cloudflare**. ymd asks you for a permission to set up the server.

From the second time on there is no permission and no Cloudflare: you press **Create a room** and you are in.

### Give the permission

If ymd shows you the screen **Give ymd the permission**, you create the permission yourself in Cloudflare's page and copy it.

1. Press **Open Cloudflare** and sign in. If you don't have an account, create one with an email and a password, and [confirm the message they send you](https://developers.cloudflare.com/fundamentals/account/create-account/).
2. The page of the permission is already filled in. Scroll down without changing anything, press **Continue to summary** and then **Create token**. If it doesn't open or it is empty, go back to ymd and press **Open Cloudflare** again.
3. Copy the permission, which begins with `cfut_`. Cloudflare shows it only once. ymd takes it from the clipboard and deletes it from there. If it doesn't, press **Paste it by hand**, put it in **Permission** and press **Use it**.
4. If ymd asks **Which account is your room for?**, choose one of your own, not the one from work. Then it sets up the server by itself.
5. When it says **Your room is ready. Delete the permission**, press **Open the list**. In Cloudflare, open the three-dot menu of **ymd** and choose **Delete**. Go back to ymd and press **I deleted it**.

The room keeps working without the permission. [Your privacy](#the-cloudflare-permission) explains what it opens and why it is better to delete it.

## Invite and let people in

1. In the room, press **Copy invitation** and paste it in the chat with your friends.
2. Each one opens **Sing online → Join a room**, pastes the invitation and presses **Join**. ymd shows them **Knocking on the door**.
3. You see who wants to come in. Press **Let in** or **No**. If you are in another section of ymd, a notice comes up with the button **View**.

- **To put somebody out**, open the **⋯** menu of their card and choose **Put out of the room**. They leave at once and the invitation changes. The old one no longer works: copy the new one for whoever is missing.
- **If somebody you don't know keeps knocking**, press **No**. Then **Change invitation** comes up: the one before stops working and nobody leaves the room. Copy the new one for whoever is missing.
- **To go somewhere else in ymd** you don't need to leave the room. In **Karaoke**, **Back to the room** takes you there again. If it is your turn to sing, a notice comes up wherever you are.
- **To finish**, whoever created it presses **Close the room**, and it ends for everybody. It also ends if they quit ymd. If they only close the window and ymd stays in the system tray, it asks them: **Leave it open** or **Close the room**. While it is open, it keeps using up that day’s free time. The others use **Leave the room**, and to come back they have to be let in again.

## Choose the song

Whoever created the room chooses it, with **Choose a song**. It shows the ones they already prepared in Karaoke. The ones that [have no voice](/en/guia/karaoke/#if-the-song-is-already-a-karaoke) can't be used, because they give no points, and neither can sections of a video, which the others could not find.

They also set the **Difficulty** and the order: drag people, or use **Sing earlier** and **Sing later** in the **⋯** menu of each one.

Everybody sings with the lyrics of whoever created the room, with everything they corrected. [Check them](/en/guia/karaoke/#check-the-lyrics) before you invite.

### If you don't have the song

The audio doesn't go through the room: each one uses their own copy. When a song that you don't have is chosen, the room tells you what to do:

| What you see                    | What is going on                                          | What to do                                                                                                                         |
| ------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Download and prepare**        | You don't have it                                         | Press it. Your ymd downloads it from its site and prepares it with the lyrics of whoever created the room                          |
| **Prepare**                     | It is in your Catalog, not prepared                       | Press it                                                                                                                           |
| **ymd cannot download it here** | It is from a site that rooms don't download by themselves | Look for it on that site, download it from **Receive** and prepare it in Karaoke                                                   |
| **Other version**               | Your copy is another recording, for example a live one    | Press **Open Catalog** and delete it, with its corrected lyrics and its scores. Then **Download and prepare** comes up in the room |

ymd compares the music of both copies to know whether they are the same. If yours only starts earlier or later, it adjusts it without asking you.

The song stays in your Catalog and in Karaoke when the room ends.

Whoever created the room doesn't have to wait: they can **Start without** whoever is missing. That person sees whose turn it is and their points, but hears nothing.

## Sing in turns

**When it is your turn**, **Your turn** comes up. See that the microphone hears you and press **Start**. You sing [just as you do alone](/en/guia/karaoke/#sing). If you'd rather not, press **I'll pass this time**.

**When somebody else sings** you first see that they are about to start. Then you hear their voice over the music of your copy, and you see the lyrics, their notes and their points. At the bottom there is one volume for the **Music** and another one for their voice. The voice takes a while to arrive, so ymd waits until it has it and puts it in its place in the song. The song always sounds in its original key. You can't pause whoever is singing. If they turned their voice off, it says so in the place of that volume, and you still see their notes and their points.

**If you pause**, the others wait. Your turn goes on where it was, with your points, even if you take a while to come back.

Whoever created the room can **Skip their turn** when somebody doesn't start. The **Results** come at the end, and from there they choose **Another song** or **Again**. What you sing in a room doesn't count for your best scores.

### If you don't want to be heard

- **Mute my voice** cuts your voice at once. The others still see your notes and your points. It is in the room, in **Your turn** and while you sing, where it says **They hear you** or **They don't hear you**. You have to turn it on in each new room.
- **No microphone, I just listen**, in the list of the microphone, leaves you in the room without a turn. To sing again, choose a microphone.

### Headphones and speakers

Use headphones if you can. With speakers the microphone hears the song too: ymd removes it from your voice before sending it, but not always completely.

If they are Bluetooth and the lyrics don't match what you hear, use the arrows of **Lyrics**, on the right, when you sing and when you listen. It is [the same adjustment](/en/guia/karaoke/#if-the-sound-comes-late) that you use alone, and ymd remembers it for those headphones.

**Reduce noise**, under the microphone, [takes out a fan and other noises that never stop](/en/guia/karaoke/#the-noise-of-your-room). While you aren't singing, the others hardly hear your room.

## If somebody loses the connection

ymd tries to come back by itself. Whoever was cut off keeps their place and their points for 2 minutes.

- **If you are singing and it says “They may not hear you”**, your network has been still for some seconds. Keep singing: it almost always comes back by itself.
- **If it is cut while you sing**, the song is paused. When you are back, press **Continue** and your turn goes on where it was, with your points. If you sang another song alone meanwhile, it starts from the beginning. Whoever created the room can go on with the next person without waiting.
- **If it is cut for whoever created the room**, the others wait for those 2 minutes. If they don't come back, the room ends.
- **If the server loses the room**, which is rare, whoever created it has to let you in again. With the same name and the same character you get back your points and your turn. If you were singing, you start the song from the beginning.
- **If the 2 minutes went by**, press **Knock again** to be let in.

## How long it lasts

Each room lasts 4 hours at most. When it ends you can create another one right away and send its invitation.

Cloudflare's [free plan](https://developers.cloudflare.com/durable-objects/platform/pricing/) is enough for about 28 hours of room a day. The hours it is open count, even if nobody sings, so close it when you finish. If they run out, ymd shows **That was all the free time for today** with the time when it starts again. It is always at 00:00 UTC: 7 or 8 in the evening in New York, 6 in the evening in Central America, and midnight or 1 in the morning in London.

ymd buys nothing in your account. If you already pay for a Workers plan, the rooms are charged at the prices of that plan.

## Your server

**Sing online → My room server** appears once you have one. Both options ask for the permission again:

- **Update it**, when a version of ymd brings a newer one.
- **Remove my server** deletes it from your account. If you create another room, ymd sets it up again.

Always create your rooms from the same computer. The key stays in the keychain of its system. From another one, ymd asks for the permission again and changes the key, and the first computer can't create rooms until it connects again.

## Your privacy

- **Cloudflare can't hear you or read you.** The voice, the lyrics, the names and the points travel encrypted from one ymd to another.
- **It does see that you connected.** Whoever comes into a room connects to the server of the person who created it. That server and Cloudflare see their IP address, the hours and how much is sent. The server that ymd installs neither keeps it nor logs it, but it is in that person's account. Come in only with an invitation from somebody you know.
- **The invitation has the name of your server**, which ends in `workers.dev`. Cloudflare makes it from the name of your account, and your name or part of your email can be in it. Whoever gets the invitation sees it.
- **The key is in the invitation.** Whoever gets it can knock on the door, and doesn't come in until they are let in. Send it in a private chat, not in a public place.
- **The people in the room hear you, and nobody else.** Only while you sing: trying the microphone with **Try it** sends nothing. Any of them could record you, as in a call, and ymd can't prevent it or warn you.
- **What else the others get:** your name, which character of the gallery you use and your points. If you create the room, also the title of the song, which site it is from and its lyrics, with your corrections.
- **ymd connects to none of this** until you create a room or join one. It doesn't go through the proxy of **Settings → Network**.

### The Cloudflare permission

The permission that ymd asks for is wide: it allows changing all the servers of your account, which Cloudflare calls _Workers_, and those of other accounts you take part in. Cloudflare [doesn't have one](https://developers.cloudflare.com/workers/authorization/workers/) that allows creating a server without reaching the rest.

ymd uses it to set up its own, `ymd-rooms`, and doesn't touch any other. It doesn't keep it. But whoever had that text could use it until you delete it, and only you can delete one that you copied.

**To check that it is gone**, open [My Profile → API Tokens](https://dash.cloudflare.com/profile/api-tokens) in Cloudflare. There should be none called **ymd**. If there is, delete it: your room doesn't need it.

## If something fails

The notice says what happened. The errors of the rooms are in [Troubleshooting](/en/solucion-de-problemas/#karaoke-rooms).
