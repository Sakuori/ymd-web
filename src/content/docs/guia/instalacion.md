---
title: Instalación
description: Cómo instalar ymd en Windows, macOS y Linux.
---

Descarga la última versión desde la [página de releases](https://github.com/Sakuori/ymd/releases/latest) del repositorio.

| Plataforma          | Archivo                                 | Notas                                                   |
| ------------------- | --------------------------------------- | ------------------------------------------------------- |
| Windows 10/11 (x64) | `ymd_<versión>_x64-setup.exe`           | Instalación por usuario, sin permisos de administrador. |
| macOS 11+           | `ymd_<versión>_universal.dmg`           | Universal: Apple Silicon e Intel.                       |
| Linux (x64)         | `ymd_<versión>_amd64.AppImage` / `.deb` |                                                         |

El instalador no incluye yt-dlp ni FFmpeg. ymd los descarga desde sus fuentes oficiales la primera vez que lo abres (ver [Primer uso](/guia/primer-uso/)).

## Windows

1. Descarga `ymd_<versión>_x64-setup.exe`.
2. Ejecútalo. El instalador instala ymd únicamente para tu usuario y no pide permisos de administrador.
3. Abre ymd desde el menú Inicio.

### Aviso de SmartScreen

El instalador no tiene firma de código (Authenticode), así que Windows SmartScreen puede mostrar «Windows protegió su PC» la primera vez. Selecciona **Más información** y luego **Ejecutar de todas formas**.

Las actualizaciones posteriores de ymd sí van firmadas para el actualizador integrado (ver [Actualizaciones](/guia/actualizaciones/)); SmartScreen solo interviene en la instalación manual.

## macOS

1. Descarga `ymd_<versión>_universal.dmg`. Funciona en Apple Silicon e Intel.
2. Abre el `.dmg` y arrastra ymd a **Aplicaciones**.

En macOS no hay una compilación de FFmpeg que ymd pueda descargar. La pantalla **Dependencias** muestra el comando para instalarlo con Homebrew: `brew install ffmpeg`.

## Linux

ymd necesita Ubuntu 24.04, Debian 13 u otra distribución con glibc 2.39 o más nueva. Para ver la tuya, ejecuta `ldd --version`. En un sistema más antiguo, usa la [0.24.0](https://github.com/Sakuori/ymd/releases/tag/v0.24.0), la última que se abre ahí, y no la actualices.

- **AppImage:** descarga `ymd_<versión>_amd64.AppImage`, dale permiso de ejecución (`chmod +x`) y ábrelo.
- **Debian y Ubuntu:** instala el `.deb` con `sudo apt install ./ymd_<versión>_amd64.deb`.

## Desinstalar

Usa **Ajustes → Avanzado → Quitar ymd**. Antes de borrar nada, ymd te muestra qué se va, cuánto ocupa y qué se queda.

**Se borra:**

- Las herramientas y los add-ons que descargó ymd.
- Las canciones, los personajes y los escenarios de Karaoke.
- El catálogo, las cookies y los ajustes.
- Las cuentas y las claves guardadas en el llavero del sistema.

**Se queda** todo lo que descargaste, en sus carpetas.

Después, según tu sistema:

- **Windows:** ymd se cierra y se abre su desinstalador, con la casilla **Borrar también herramientas, add-ons, cuentas y ajustes** ya marcada. También puedes llegar desde **Configuración → Aplicaciones**: ahí la casilla viene sin marcar. Si la dejas así, solo se quita el programa, y al instalarlo otra vez lo encuentras como estaba.
- **macOS:** ymd se cierra al terminar. Arrastra ymd de **Aplicaciones** a la Papelera.
- **Linux:** ymd se cierra al terminar. Quita el paquete con `sudo apt remove ymd`, o borra el AppImage.

En macOS y Linux, si quitas el programa sin pasar por **Quitar ymd**, sus datos se quedan en el equipo.

Si elegiste otra [carpeta de herramientas](/dependencias/#carpeta-de-herramientas), ymd borra de ella solo lo que descargó, y lo tuyo se queda. Si no puede saber qué descargó, o está en un disco que no está conectado, no borra nada ahí y te avisa.

### Lo que tienes en otros servicios

ymd no borra lo que está en tus cuentas:

- **El servidor de salas** sigue en tu cuenta de Cloudflare. Quítalo antes de desinstalar, en **Karaoke → Cantar en línea → Mi servidor de salas** ([cómo se hace](/guia/salas/#tu-servidor)). Después tendrás que borrarlo en la web de Cloudflare.
- **El bot** sigue en Telegram. Para borrarlo, envía `/deletebot` a BotFather.

### Si ya desinstalaste una versión anterior

Hasta la 0.25.0, desinstalar dejaba las herramientas, los add-ons y las claves, aunque marcaras la casilla de Windows. Lo más fácil es instalar la última versión y usar **Quitar ymd**.

Para hacerlo a mano, borra estas carpetas. Mira antes si hay descargas tuyas dentro: ymd las guarda ahí cuando el sistema no tiene carpeta de Videos o de Música.

| Sistema | Carpetas                                                                                                             |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| Windows | `%LOCALAPPDATA%\ymd\bin`, `%APPDATA%\com.ymd.app` y `%LOCALAPPDATA%\com.ymd.app`                                     |
| macOS   | `~/Library/Application Support/com.ymd.app`, y las que se llaman igual en `Caches` y `WebKit`, dentro de `~/Library` |
| Linux   | `~/.local/share/com.ymd.app`, `~/.config/com.ymd.app` y `~/.cache/com.ymd.app`                                       |

Las claves se borran en el llavero del sistema:

- **Windows:** en **Administrador de credenciales → Credenciales de Windows**, las que terminan en `.ymd`.
- **macOS:** en **Acceso a Llaveros**, las que se llaman `ymd`.
- **Linux:** en **Contraseñas y claves**, o el programa de tu escritorio, las del servicio `ymd`.
