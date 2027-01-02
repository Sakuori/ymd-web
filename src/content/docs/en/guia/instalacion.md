---
title: Installation
description: How to install ymd on Windows, macOS and Linux.
---

Download the latest version from the repository's [releases page](https://github.com/Sakuori/ymd/releases/latest).

| Platform            | File                                    | Notes                                             |
| ------------------- | --------------------------------------- | ------------------------------------------------- |
| Windows 10/11 (x64) | `ymd_<version>_x64-setup.exe`           | Per-user install, no administrator rights needed. |
| macOS 11+           | `ymd_<version>_universal.dmg`           | Universal: Apple Silicon and Intel.               |
| Linux (x64)         | `ymd_<version>_amd64.AppImage` / `.deb` |                                                   |

The installer doesn't include yt-dlp or FFmpeg. ymd downloads them from their official sources the first time you open it (see [First run](/en/guia/primer-uso/)).

## Windows

1. Download `ymd_<version>_x64-setup.exe`.
2. Run it. The installer installs ymd for your user only and doesn't ask for administrator rights.
3. Open ymd from the Start menu.

### SmartScreen warning

The installer isn't code-signed (Authenticode), so Windows SmartScreen may show “Windows protected your PC” the first time. Select **More info**, then **Run anyway**.

Later updates of ymd are signed for the built-in updater (see [Updates](/en/guia/actualizaciones/)); SmartScreen only steps in for the manual install.

## macOS

1. Download `ymd_<version>_universal.dmg`. It runs on Apple Silicon and Intel.
2. Open the `.dmg` and drag ymd to **Applications**.

There is no FFmpeg build ymd can download for macOS. The **Dependencies** screen shows the command to install it with Homebrew: `brew install ffmpeg`.

## Linux

ymd needs Ubuntu 24.04, Debian 13 or another distribution with glibc 2.39 or later. To see yours, run `ldd --version`. On an older system, use [0.24.0](https://github.com/Sakuori/ymd/releases/tag/v0.24.0), the last one that opens there, and don't update it.

- **AppImage:** download `ymd_<version>_amd64.AppImage`, make it executable (`chmod +x`) and open it.
- **Debian and Ubuntu:** install the `.deb` with `sudo apt install ./ymd_<version>_amd64.deb`.

## Uninstall

Use **Settings → Advanced → Remove ymd**. Before deleting anything, ymd shows you what goes, how much space it takes and what stays.

**Deleted:**

- The tools and add-ons that ymd downloaded.
- The songs, characters and stages of Karaoke.
- The catalog, the cookies and the settings.
- The accounts and keys saved in the system's keychain.

Everything you downloaded **stays**, in its folders.

Then, depending on your system:

- **Windows:** ymd closes and its uninstaller opens, with the box **Also delete tools, add-ons, accounts and settings** already checked. You can also get there from **Settings → Apps**: that way the box starts unchecked. If you leave it like that, only the program goes, and when you install it again you find it as it was.
- **macOS:** ymd closes when it is done. Drag ymd from **Applications** to the Trash.
- **Linux:** ymd closes when it is done. Remove the package with `sudo apt remove ymd`, or delete the AppImage.

On macOS and Linux, if you take the program away without using **Remove ymd**, its data stays on the computer.

If you chose another [tools folder](/en/dependencias/#tools-folder), ymd only deletes what it downloaded there, and your files stay. If it can't tell what it downloaded, or the folder is on a drive that isn't connected, it deletes nothing there and tells you.

### What you have in other services

ymd doesn't delete what is in your accounts:

- **The room server** stays in your Cloudflare account. Remove it before you uninstall, in **Karaoke → Sing online → My room server** ([how to do it](/en/guia/salas/#your-server)). After that, you will have to delete it on Cloudflare's website.
- **The bot** stays in Telegram. To delete it, send `/deletebot` to BotFather.

### If you already uninstalled an earlier version

Up to 0.25.0, uninstalling left the tools, the add-ons and the keys behind, even if you checked the box on Windows. The easiest way is to install the latest version and use **Remove ymd**.

To do it by hand, delete these folders. Check first whether any of your downloads are inside: ymd saves them there when the system has no Videos or Music folder.

| System  | Folders                                                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| Windows | `%LOCALAPPDATA%\ymd\bin`, `%APPDATA%\com.ymd.app` and `%LOCALAPPDATA%\com.ymd.app`                                        |
| macOS   | `~/Library/Application Support/com.ymd.app`, and the ones with the same name in `Caches` and `WebKit`, inside `~/Library` |
| Linux   | `~/.local/share/com.ymd.app`, `~/.config/com.ymd.app` and `~/.cache/com.ymd.app`                                          |

The keys are deleted in the system's keychain:

- **Windows:** in **Credential Manager → Windows Credentials**, the ones that end in `.ymd`.
- **macOS:** in **Keychain Access**, the ones called `ymd`.
- **Linux:** in **Passwords and Keys**, or your desktop's own program, the ones of the service `ymd`.
