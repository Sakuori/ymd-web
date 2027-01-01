---
title: Solución de problemas
description: Qué significa cada error que muestra ymd y cómo resolverlo.
---

Cuando una descarga falla, ymd traduce el error de yt-dlp en un mensaje con su arreglo y un botón que lleva a él. Cada entrada de esta página usa el título que muestra la app, seguido del código interno del error (útil al reportar un problema). **Mostrar el detalle del error** despliega la última línea de yt-dlp.

## Sesión y acceso

### YouTube pide confirmar que no eres un bot

`bot_check`. YouTube bloqueó la petición hasta que confirmes que eres una persona, algo que exige una sesión iniciada.

**Arreglo:** activa las cookies de tu navegador en **Ajustes → Cuentas** y vuelve a intentarlo. El botón **Abrir Ajustes → Cuentas** lleva ahí. Con Brave, Chrome, Edge u otro navegador Chromium, usa la [extensión ymd Cookies](/cookies/extension/) en cualquier sistema; con Firefox (o Safari en macOS), ymd [lee las cookies directamente](/cookies/navegador/).

Si ya las tienes activas, pulsa **Probar cookies** en esa misma pantalla: te dice si YouTube las acepta.

### Video con restricción de edad

`age_restricted`. El video solo se muestra a cuentas que confirmaron ser mayores de edad.

**Arreglo:** inicia sesión en tu navegador con una cuenta mayor de edad y activa sus cookies en **Ajustes → Cuentas**.

### Este contenido requiere iniciar sesión

`login_required`. El sitio exige una sesión para este contenido.

**Arreglo:** activa las cookies de tu navegador o agrega tu cuenta del sitio en **Ajustes → Cuentas** (ver [Cuentas por sitio](/cookies/cuentas/)).

### El video es privado

`private`. El autor lo marcó como privado.

**Arreglo:** si tu cuenta tiene acceso, activa las cookies de tu navegador en **Ajustes → Cuentas** y reintenta.

### El video ya no está disponible

`unavailable`. El sitio dice que el video no existe o no se puede ver.

**Arreglo:** puede que lo hayan eliminado o bloqueado. Abre el enlace en tu navegador para confirmarlo.

### No disponible en tu país

`geoblocked`. El autor limitó el video por región.

**Arreglo:** descarga desde una conexión ubicada en una región permitida.

## Cookies del navegador

### El navegador tiene bloqueadas sus cookies

`cookies_locked`. El navegador está abierto y mantiene bloqueada su base de cookies, así que yt-dlp no puede leerla.

**Arreglo:** ocurre con navegadores Chromium, que ymd no lee directamente. Elige **Extensión** como origen en **Ajustes → Cuentas** y usa la [extensión ymd Cookies](/cookies/extension/), que funciona con el navegador abierto.

### No se pudieron leer las cookies del navegador

`cookies_decrypt`. yt-dlp encontró las cookies pero no pudo descifrarlas. En Windows, Brave, Chrome y Edge las cifran de forma que ningún otro programa puede leerlas (ver [Navegadores Chromium](/cookies/navegador/#navegadores-chromium)).

**Arreglo:** elige **Extensión** como origen en **Ajustes → Cuentas** y usa la [extensión ymd Cookies](/cookies/extension/). Como alternativa, usa las [cookies de Firefox](/cookies/navegador/).

## Herramientas

### Falta ffmpeg

`ffmpeg_missing`. yt-dlp necesita ffmpeg para unir video y audio o para convertir el formato.

**Arreglo:** instálalo con un clic en **Dependencias** (botón **Instalar ffmpeg**). En macOS, instálalo con `brew install ffmpeg`.

### Falta el entorno JavaScript (Node.js)

`js_runtime_missing`. YouTube exige ejecutar JavaScript para entregar los formatos, y no hay un entorno compatible.

**Arreglo:** instala Node.js en **Dependencias** (botón **Instalar Node.js**). Ver [Entorno JavaScript](/dependencias/#entorno-javascript).

### Falta una herramienta necesaria

`binary_missing`. No se encuentra yt-dlp u otra herramienta requerida.

**Arreglo:** abre **Dependencias** e instala lo que aparece como faltante (botón **Instalar lo que falta**).

## Enlace y red

### Este enlace no es compatible

`unsupported_url`. yt-dlp no reconoce la dirección.

**Arreglo:** comprueba que sea la dirección de un video o una lista. Si el sitio es nuevo, actualiza yt-dlp en **Dependencias** (botón **Revisar yt-dlp en Dependencias**). Ver también [Sitios compatibles](/cookies/cuentas/#sitios-compatibles).

### Se perdió la conexión

`network`. La conexión se cortó o el servidor no respondió.

**Arreglo:** revisa tu conexión a internet y vuelve a intentarlo. Si usas un proxy en [**Ajustes → Red**](/guia/red/), comprueba que esté en marcha y que la dirección sea la correcta; un proxy que no responde produce este mismo error.

### El sitio limitó tu conexión

`rate_limited`. El sitio recibió demasiadas peticiones desde tu red y dejó de responder por un rato (error 429). También puede deberse al tráfico de otros equipos que comparten tu dirección.

**Arreglo:** el botón **Abrir en el navegador** abre el enlace; si el sitio pide un captcha, resuélvelo. Después espera antes de pulsar **Reintentar**: cada intento puede alargar el límite, que no tiene un plazo fijo. Si no puedes esperar, usa otra conexión. Actualizar yt-dlp no lo quita.

## Disco y carpetas

### No queda espacio en el disco

`disk_full`. El disco de la carpeta de destino se llenó.

**Arreglo:** libera espacio o elige otra carpeta de destino en **Ajustes → Descargas** (botón **Cambiar carpeta en Ajustes**).

### No hay permiso para escribir en la carpeta

`permission_denied`. Tu usuario no puede escribir en la carpeta de destino.

**Arreglo:** elige otra carpeta de destino en **Ajustes → Descargas**.

## Transcripciones y separaciones

### El sitio no tiene subtítulos que sirvan

`no_captions`. ymd no encontró subtítulos en el idioma hablado, o los que hay no encajan con tu archivo porque es un tramo o no dura lo mismo que el original.

**Arreglo:** si el video está doblado, o si sabes en qué idioma hablan, usa **Elegir el idioma**. Solo verás este aviso donde el [Transcriptor](/guia/transcribir/#en-tu-equipo-con-el-transcriptor) no está disponible; en los demás sistemas, el texto lo hace él.

### Falta el Transcriptor

`transcriber_missing`. El sitio no tiene subtítulos que sirvan, o pediste no usarlos, y falta el programa que convierte la voz en texto.

**Arreglo:** pulsa **Instalar y seguir**. ymd lo descarga una sola vez, unos 710 MiB, y sigue con tu archivo.

### El Transcriptor no entiende ese idioma

`language_unsupported`. Elegiste un idioma que el [modelo no cubre](/guia/transcribir/#en-tu-equipo-con-el-transcriptor), o es el que el sitio dice que se habla.

**Arreglo:** si en el archivo hablan otro idioma, usa **Elegir el idioma**.

### No se encontró voz en el archivo

`no_speech`. El Transcriptor revisó todo el audio y no oyó palabras. Es normal en música instrumental o en un video sin sonido. No se guardó nada.

### El archivo cambió o ya no está

`file_changed`. El archivo o su entrada del Catálogo cambiaron mientras ymd trabajaba con él. No se guardó nada.

**Arreglo:** comprueba que el archivo siga en su carpeta y vuelve a intentarlo.

### No se puede guardar en la carpeta del archivo

`folder_not_writable`. El resultado se guarda junto al archivo, y tu usuario no puede escribir ahí.

**Arreglo:** el botón **Abrir carpeta** te lleva a ella. Revisa que no sea de solo lectura y pulsa **Reintentar**.

### No se pudo transcribir

`transcribe_failed`. Algo falló al pedir los subtítulos, al hacer el texto o al guardarlo, por un motivo que ymd no reconoce.

**Arreglo:** pulsa **Reintentar**. Si falla de nuevo, actualiza yt-dlp en **Dependencias** y copia el detalle técnico si necesitas reportarlo.

Si falló en tu equipo, el arreglo está en el Transcriptor: quítalo en **Add-ons** e instálalo de nuevo. Con poca memoria libre, cierra otros programas antes de reintentar. En Windows, el **Control inteligente de aplicaciones** puede bloquearlo, porque el programa no está firmado.

### Falta el Traductor

`translator_missing`. Falta el programa que traduce, o el idioma que pediste. El texto original ya está guardado.

**Arreglo:** pulsa **Instalar y seguir**. ymd descarga solo lo que falta y sigue con la [traducción](/guia/transcribir/#en-otro-idioma-con-el-traductor).

### El texto ya está en ese idioma

`same_language`. No había nada que traducir, y el texto está guardado.

**Arreglo:** si en realidad está en otro idioma, usa **Elegir el idioma**.

### No se pudo traducir

`translate_failed`. El Traductor no reconoció el idioma del texto, no tiene uno para él o falló. El original está guardado.

**Arreglo:** pulsa **Reintentar** o usa **Elegir el idioma**. Si falla de nuevo, quita el Traductor en **Add-ons** e instálalo otra vez. En Windows, el **Control inteligente de aplicaciones** puede bloquearlo, porque el programa no está firmado.

### Falta el Separador

`separator_missing`. Falta el programa que separa la voz, o el modelo de **Mejor**.

**Arreglo:** pulsa **Instalar y seguir**. ymd descarga solo lo que falta y sigue con la [separación](/guia/separar/).

### El archivo no tiene sonido

`no_audio`. No hay nada que separar. Pasa con videos descargados sin audio.

### No se pudo separar la voz

`separate_failed`. El Separador falló, se quedó sin memoria o la tarjeta gráfica dejó de responder. No se guardó nada.

**Arreglo:** pulsa **Reintentar**. Si usabas **Mejor**, **Usar Rápida** no necesita la tarjeta gráfica; actualizar su controlador también puede arreglarlo. Con poca memoria libre, cierra otros programas. Si falla de nuevo, quita el Separador en **Add-ons** e instálalo otra vez. En Windows, el **Control inteligente de aplicaciones** puede bloquearlo, porque el programa no está firmado.

## Karaoke

### Falta Karaoke

`karaoke_missing`. Falta el programa que prepara y hace sonar las canciones, u otro add-on que necesita.

**Arreglo:** pulsa **Instalar y seguir**. ymd descarga solo lo que falta y sigue con la [canción](/guia/karaoke/).

### No se encontró una letra que cantar

`no_lyrics`. El sitio no tiene subtítulos que sirvan, el texto que pegaste no tiene palabras, o no se oyó a nadie cantar.

**Arreglo:** pulsa **Elegir otra letra** y usa **Buscar la letra** o **Pegar la letra**.

### Esta versión no trae la voz original

`no_voice`. La canción ya es un karaoke, y sin una voz que oír no se sabe cuándo va cada línea de la letra que pegaste o del borrador.

**Arreglo:** pulsa **Elegir otra letra** y usa **Buscar la letra**, que casi siempre trae los tiempos. O [prepara la versión con voz](/guia/karaoke/#si-la-canción-ya-es-un-karaoke).

### La letra es muy larga

`lyrics_too_long`. Caben 20.000 caracteres y 5.000 palabras.

**Arreglo:** pega solo la letra de esa canción.

### La canción dura demasiado

`song_too_long`. Karaoke prepara canciones de hasta 20 minutos.

**Arreglo:** si es parte de un video largo, [descarga solo ese tramo](/guia/descargar/#descargar-solo-un-tramo) y prepáralo.

### No se puede abrir la canción preparada

`song_damaged`. Falta algo de lo que se guardó, o está dañado.

**Arreglo:** usa **Quitar de Karaoke** y prepárala otra vez desde el **Catálogo**.

### No se puede usar el micrófono

`microphone_failed`. No está conectado, o lo tiene otro programa.

**Arreglo:** cierra las llamadas o programas que lo usen, o elige otro en **Antes de cantar**. También puedes cantar con **Sin micrófono, sin puntos**.

### El sistema no deja usar el micrófono

`microphone_blocked`. El sistema bloqueó el permiso.

**Arreglo:** en Windows, abre **Configuración → Privacidad y seguridad → Micrófono** y permite el acceso a las aplicaciones de escritorio. Después pulsa **Intentar otra vez**.

### No hay salida de sonido

`speakers_failed`. No hay parlantes ni audífonos donde sonar.

**Arreglo:** conéctalos y vuelve a intentarlo.

### El micrófono no oyó los tonos

`delay_unheard`. **Probar retraso** no encontró en el micrófono lo que sonó.

**Arreglo:** acércalo a los parlantes y sube el volumen. Con audífonos no los puede oír: [ajusta el retraso mientras cantas](/guia/karaoke/#si-el-sonido-llega-tarde).

### No se pudo abrir la galería

`gallery_unreachable`. ymd no llegó a GitHub, donde están la [galería de personajes](/guia/personajes/#la-galería) y la [de escenarios](/guia/escenarios/#la-galería).

**Arreglo:** revisa tu conexión y vuelve a intentarlo. Lo que ya tienes sigue funcionando.

### La galería no se pudo comprobar

`gallery_untrusted`. La lista no trae la firma que debe, o es más vieja que la última que viste. ymd no la usa.

**Arreglo:** vuelve a intentarlo en unos minutos, porque una lista recién publicada tarda un poco en llegar a todos lados. Si sigue igual, [actualiza ymd](/guia/actualizaciones/).

### Algo falló con el personaje o con el escenario

`character_failed` y `venue_failed`. El programa que lee los dibujos falló, o tardó demasiado.

**Arreglo:** vuelve a intentarlo. Si falla de nuevo, quita Karaoke en **Add-ons** e instálalo otra vez: tus canciones se conservan.

### Karaoke se detuvo por un error

`karaoke_failed`. El programa falló, tardó demasiado o respondió algo que ymd no reconoce.

**Arreglo:** pulsa **Reintentar**. Con poca memoria o espacio libre, libera un poco antes. Si falla de nuevo, quita Karaoke en **Add-ons** e instálalo otra vez: tus canciones se conservan. En Windows, el **Control inteligente de aplicaciones** puede bloquearlo, porque el programa no está firmado.

## Salas de Karaoke

La guía de [Cantar en línea](/guia/salas/) explica cada paso. Con Cloudflare, cada intento pide un permiso nuevo: [borra los que ya no uses](/guia/salas/#el-permiso-de-cloudflare).

### Esa invitación no vale

`room_invitation`. Le falta un pedazo, o lo que pegaste es otra cosa.

**Arreglo:** cópiala entera, desde `https` hasta el final, y pégala otra vez. Si sigue igual, pide una nueva.

### Esa sala ya no está

`room_not_found`. La sala terminó, o la invitación cambió.

**Arreglo:** pide otra invitación a quien la creó.

### No te dejaron entrar

Quien creó la sala pulsó **No**.

**Arreglo:** escríbele por el chat, para que sepa que eres tú, y pulsa **Tocar otra vez**.

### No se pudo conectar con la sala

`room_unreachable`. No hay conexión, tu red bloquea el servidor de la sala, o el servidor no contesta.

**Arreglo:** revisa tu conexión y vuelve a intentarlo. Si ya estabas en la sala, ymd vuelve solo: te guardan el lugar [2 minutos](/guia/salas/#si-alguien-pierde-la-conexión).

### Se acabó lo gratis de hoy

`room_limit`. La cuenta de quien creó la sala llegó al tope diario del plan gratis de Cloudflare.

**Arreglo:** espera a la hora que dice ymd, cuando [se renueva](/guia/salas/#cuánto-dura). Mientras tanto, otra persona del grupo puede crear la sala en su cuenta.

### Tu copia es otra versión

`room_other_version`. Tu canción no es la misma grabación que la de quien creó la sala, y la voz no iría con la música.

**Arreglo:** pulsa **Abrir Catálogo** y borra la tuya. En la sala sale entonces **Descargar y preparar**. También puedes quedarte a ver los puntos.

### El servidor cortó la conexión

El servidor de la sala recibió algo que no esperaba y te sacó.

**Arreglo:** [actualiza ymd](/guia/actualizaciones/) y entra otra vez.

### Todavía no tienes un servidor para tus salas

`room_server_missing`. Esta computadora no tiene la llave de un servidor. También pasa si creaste una sala [desde otra computadora](/guia/salas/#tu-servidor), porque la llave cambió, y si borraste el servidor en la página de Cloudflare.

**Arreglo:** pulsa **Conectar con Cloudflare**, y ymd lo monta en tu cuenta.

### ymd no recibió el permiso

`cloudflare_denied`. No aceptaste el permiso, o ymd esperó unos minutos y no llegó.

**Arreglo:** pulsa **Conectar otra vez** y [sigue los pasos](/guia/salas/#dar-el-permiso).

### El permiso de Cloudflare no alcanza

`cloudflare_permission`. Al permiso que copiaste le falta algo, venció o ya lo borraste.

**Arreglo:** pulsa **Conectar otra vez** y crea otro sin cambiar nada de lo que viene lleno.

### Falta confirmar el correo de tu cuenta de Cloudflare

`cloudflare_email`. Cloudflare no deja montar un servidor hasta que confirmes tu correo.

**Arreglo:** abre el mensaje que te mandó, confírmalo y pulsa **Ya lo confirmé**. Si no lo ves, busca en el correo no deseado.

### Tu cuenta ya tiene otro ymd-rooms que ymd no creó

`cloudflare_name_taken`. Ya hay un servidor con ese nombre, y ymd no toca lo que no es suyo.

**Arreglo:** pulsa **Abrir Cloudflare** y bórralo o cámbiale el nombre, si sabes que es tuyo y no lo usas. O pulsa **Usar otra cuenta**.

### No se pudo conectar con Cloudflare

`cloudflare_unreachable`. No hay conexión, o tu red bloquea Cloudflare.

**Arreglo:** revisa tu conexión y pulsa **Reintentar**.

### Algo falló con Cloudflare

`cloudflare_failed`. Cloudflare respondió algo que ymd no reconoce, o tuvo un problema.

**Arreglo:** pulsa **Reintentar** en unos minutos. Si falla de nuevo, copia el detalle técnico si necesitas reportarlo.

## Telegram

### Tu bot no responde

Mandas un enlace al chat y no pasa nada. Puede que la PC esté apagada o ymd cerrado, o que ymd haya dejado de escuchar.

**Arreglo:** abre ymd y entra en **Add-ons → Telegram**. Si dejó de escuchar, ahí dice por qué; la guía explica [qué hacer en cada caso](/guia/telegram/#si-el-bot-no-responde).

### Telegram no acepta la clave de tu bot

`telegram_key`. La clave cambió en BotFather, el bot se borró o ymd ya no la tiene.

**Arreglo:** en **Add-ons → Telegram**, pulsa **Desactivar** y vuelve a [activarlo](/guia/telegram/#activarlo). En BotFather puedes copiar la clave de un bot que ya tienes.

### Este bot ya lo usa otro programa

`telegram_busy`. Otro programa, o ymd en otra PC, recibe los mensajes de ese bot, y Telegram solo admite uno.

**Arreglo:** cierra el otro programa, o crea un bot nuevo para ymd.

### Tu bot no puede escribirte

`telegram_blocked`. Bloqueaste el bot o borraste su chat.

**Arreglo:** pulsa **Abrir el chat** y, en Telegram, **Iniciar** o **Desbloquear**. Luego, **Reintentar**.

### El archivo es muy grande para tu bot

`telegram_too_large`. Un bot puede enviar [hasta 50 MB por archivo](/guia/telegram/#hasta-50-mb-por-archivo), o unos 2 GB con la API. Un audio más grande va en partes; un video, no.

**Arreglo:** [configura la API](/guia/telegram/#archivos-de-hasta-2-gb), o descarga el video otra vez con un preajuste más ligero, como MP4 720p. Si lo pides desde el chat, el bot te ofrece una calidad que quepa, si la hay.

### Telegram no acepta los datos de la API

`telegram_api`. El `api_id` o el `api_hash` están incompletos o no son correctos, o Telegram dejó de aceptarlos.

**Arreglo:** en **Add-ons → Telegram**, en **API de Telegram**, pulsa **Configurar** y cópialos otra vez desde my.telegram.org. Mientras tanto, tu bot envía archivos de hasta 50 MB.

### No se pudo conectar con Telegram

`telegram_unreachable`. No hay conexión, o tu red bloquea Telegram. También sale si la conexión se cortó con el archivo ya entregado: ymd no lo repite solo, para que no te llegue dos veces.

**Arreglo:** mira si el archivo está en el chat. Si no, pulsa **Reintentar**. Si solo falla con archivos de más de 50 MB, tu red puede estar bloqueando [la API](/guia/telegram/#archivos-de-hasta-2-gb), que no usa el proxy del sistema.

### Algo falló con Telegram

`telegram_failed`. Telegram respondió algo que ymd no reconoce, o falló la preparación del archivo.

**Arreglo:** pulsa **Reintentar**. Si falla de nuevo, copia el detalle técnico si necesitas reportarlo.

## Otros

### La descarga falló por un motivo inesperado

`unknown`. yt-dlp falló con un error que ymd no reconoce.

**Arreglo:** vuelve a intentarlo. Si falla de nuevo, actualiza yt-dlp en **Dependencias** y copia el detalle técnico si necesitas reportarlo. Los sitios cambian a menudo; el canal [Nightly](/guia/actualizaciones/#canal-de-actualización) suele traer el arreglo antes.

### Windows protegió su PC (SmartScreen)

Al instalar ymd en Windows, SmartScreen puede mostrar este aviso porque el instalador no tiene firma de código (Authenticode).

**Arreglo:** selecciona **Más información** y luego **Ejecutar de todas formas**. Ver [Instalación](/guia/instalacion/#aviso-de-smartscreen).

## Reportar un problema

### Registros de ymd

ymd anota lo que hace (cuánto tarda cada etapa de una descarga, cómo terminó, el código de error, las actualizaciones de herramientas y cuántas cookies llegaron de la extensión) en archivos de texto dentro de su carpeta de datos, en `logs`:

- **Windows:** `%APPDATA%\com.ymd.app\logs`
- **macOS:** `~/Library/Application Support/com.ymd.app/logs`
- **Linux:** `~/.local/share/com.ymd.app/logs`

**Ajustes → Avanzado → Abrir carpeta de datos** abre esa carpeta. Hay un archivo por día (`ymd.AAAA-MM-DD.jsonl`) y ymd borra automáticamente los que tienen más de 14 días (y los más antiguos si entre todos superan 20 MB).

Los registros nunca salen de tu equipo: ymd no tiene analíticas ni telemetría y no los envía a ningún lado. Tampoco guardan enlaces, contraseñas, códigos 2FA ni cookies; antes de escribir cada línea, ymd borra las direcciones web, el id, el servidor y el archivo del video que yt-dlp cita en sus errores, las rutas de tu carpeta personal y cualquier cosa con forma de token. Solo quedan las direcciones de donde ymd descarga sus herramientas.

### Exportar diagnóstico

Para reportar un problema en los [issues de ymd](https://github.com/Sakuori/ymd/issues):

1. Abre **Ajustes → Avanzado** y pulsa **Exportar diagnóstico**.
2. Elige dónde guardar el archivo `ymd-diagnostico-AAAAMMDD-HHMM.zip`. Al terminar, el aviso **Diagnóstico guardado** trae **Mostrar en la carpeta**.
3. Adjunta ese zip al issue y cuenta qué hiciste y qué esperabas.

El zip se genera en tu equipo y solo se comparte si tú lo adjuntas. Contiene:

- `info.txt`: versión de ymd, sistema operativo y arquitectura, idioma, versiones de yt-dlp, FFmpeg y Node.js, el entorno JavaScript en uso y un resumen de tus ajustes (solo opciones y números, como el canal de yt-dlp o cuántas descargas simultáneas; ninguna carpeta).
- `logs/`: los registros de los últimos 14 días, limpiados otra vez al exportarlos.
- `timings.txt`: cuánto tardó cada etapa (descarga, unión, posprocesado) de las últimas descargas.

No contiene tu historial, el registro de descargas, cookies, contraseñas, datos del llavero del sistema ni tu archivo de ajustes.
