---
title: Pedir descargas desde el teléfono
sidebar:
  label: Telegram
description: Mándale un enlace a tu bot de Telegram y te devuelve el archivo. También envía los del Catálogo.
---

Con el add-on **Telegram**, le mandas un enlace a tu bot desde el teléfono, tu PC lo descarga y el archivo te llega al chat, con su título y su portada. También puedes [enviar uno que ya está en tu **Catálogo**](#enviar-un-archivo-del-catálogo).

El bot es solo tuyo y gratis. No hay ningún servidor de ymd en medio: tu PC habla directo con Telegram. Para descargar y enviar, tiene que estar encendida y con ymd abierto, aunque sea [en la bandeja del sistema](/guia/descargar/#al-cerrar-la-ventana).

## Activarlo

Se hace una sola vez, en **Add-ons → Telegram → Activar**. Necesitas Telegram en la PC o en el teléfono.

ymd pregunta cómo quieres usarlo:

| Qué cambia              | Con bot         | Con bot y API               |
| ----------------------- | --------------- | --------------------------- |
| Límite por archivo      | 50 MB           | Unos 2 GB                   |
| Un audio más grande     | Llega en partes | Llega entero                |
| Registrarte en Telegram | No hace falta   | Una vez, en my.telegram.org |
| Pasos                   | 2               | 3                           |

En los dos casos el bot es tuyo y ymd nunca entra a tu cuenta personal. Si dudas, empieza **Con bot**: la API [se añade después](#archivos-de-hasta-2-gb) sin crear otro.

**1. Crea tu bot.** Pulsa **Abrir BotFather**, que es el bot de Telegram que crea bots, y luego **Create a New Bot**. ymd te da los dos datos que pide, con un botón para copiar cada uno. Pulsa **Create Bot** y copia la clave: ymd la detecta y sigue solo. En macOS, vuelve a la ventana de ymd después de copiarla.

**2. Configura la API**, solo si la elegiste. Está explicado en [Archivos de hasta 2 GB](#archivos-de-hasta-2-gb).

**3. Vincula tu cuenta.** Pulsa **Abrir mi bot** y, en el chat, **Iniciar**. Así ymd sabe quién eres. El enlace sirve una sola vez y vence en 10 minutos.

Cuando el bot te escribe que tu cuenta quedó vinculada, ya puedes mandarle el primer enlace.

Si prefieres que ymd no mire el portapapeles, usa **Pegar la clave a mano**. Solo lo mira mientras esa ventana está abierta, y borra la clave de ahí al guardarla.

## Mandarle un enlace

1. En el teléfono, abre el video o la canción, pulsa **Compartir** y elige Telegram y tu bot. También puedes pegar el enlace en el chat.
2. El bot responde con un mensaje que se va actualizando: el título, el **N.º** de la descarga y por dónde va. Su botón **Cancelar** la detiene. Si el archivo ya iba en camino, se queda en tu PC.
3. Cuando el archivo llega al chat, ese mensaje desaparece. Debajo del archivo hay botones para [pedirlo en otro formato](#pedirlo-en-otro-formato). Si algo falla, dice el motivo, el mismo que verías en ymd; búscalo en [Solución de problemas](/solucion-de-problemas/).

También puedes reenviarle a tu bot un mensaje de otro chat o de un canal, aunque el enlace venga en el texto de una foto o un video.

Puedes poner varios enlaces en un mismo mensaje: cada uno es una descarga. Todas pasan por la cola de siempre, así que las ves en el [**Registro**](/guia/descargar/#el-registro) y quedan en el [**Catálogo**](/guia/catalogo/) de tu PC.

### Pedirlo en otro formato

Debajo de cada archivo hay botones:

- **Video** muestra las calidades que ese video tiene en el sitio, de 360p para arriba, y cuánto pesaría cada una. El peso es aproximado, y si el sitio no lo dice, no sale. Después salen [tus preajustes](/guia/descargar/#preajustes) de video, con su nombre. Solo aparece lo que cabe por Telegram: con [la API](#archivos-de-hasta-2-gb) hay más.
- **Música** muestra tus preajustes de audio: los de ymd y [los tuyos](/guia/descargar/#preajustes).
- **Otros formatos** abre lo que ymd puede hacer con ese archivo: [quitarle la voz o sacar lo que dice](#sin-voz-letra-y-subtítulos).

Lo que elijas en los dos primeros llega como otro archivo, con el formato en el nombre, como `Concierto (480p).mp4`. Si es un preajuste tuyo, lleva también su nombre, como `Concierto (Para la tele, 720p).webm`. El primero no se toca. Si ya lo tenías en tu PC en ese formato, el bot te lo envía sin descargarlo otra vez. Con un preajuste tuyo lo descarga de nuevo, por si lo cambiaste.

Los botones también salen en lo que envías desde el **Catálogo**, y siguen sirviendo aunque cierres ymd. Valen para los últimos 200 archivos: en uno más viejo, el bot te pide el enlace otra vez. Un tramo de un video no los trae, y uno de [tus propios archivos](/guia/catalogo/#tus-propios-archivos) solo tiene **Otros formatos**.

### Sin voz, letra y subtítulos

Están en **Otros formatos**, y salen de los add-ons de tu PC:

| Botón          | Qué llega                                                                                                    | Qué usa                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Sin voz**    | De una canción, la música sola. De un video, el mismo video sin la voz                                       | El [Separador](/guia/separar/), siempre en **Rápida**. Sin él, el botón no sale                                        |
| **Letra**      | Lo que dice la canción, en un mensaje. Si es muy larga, en un archivo `.txt`                                 | Los subtítulos del sitio o, si no tiene, el [Transcriptor](/guia/transcribir/#en-tu-equipo-con-el-transcriptor)        |
| **Subtítulos** | El video con los subtítulos puestos en la imagen, así que se ven en cualquier teléfono                       | Lo mismo que **Letra**, y FFmpeg                                                                                       |
| **Traducir**   | Lo mismo en el idioma de ymd. Si ya estaba en ese idioma, del español pasa al inglés y del inglés al español | El [Traductor](/guia/transcribir/#en-otro-idioma-con-el-traductor). Sale debajo de la letra o del video con subtítulos |

Un mensaje dice cómo va, con su botón **Cancelar**, y desaparece cuando llega el resultado. Es el mismo trabajo que verías en el **Catálogo**: si ya lo habías hecho en tu PC, el bot solo lo envía. Lo que se queda a medias al cerrar ymd empieza de nuevo cuando lo abres.

El video con subtítulos llega en 720p como mucho, o en 480p si así cabe por Telegram. Ponerlos toma varios minutos por cada hora de video. Sin [la API](#archivos-de-hasta-2-gb) cabe un video de unos 20 minutos, y con ella, uno de 2 horas. Si dura más, los subtítulos llegan aparte, en un archivo `.srt`, y el bot te lo dice.

Desde el chat no se instala nada ni se reemplaza ningún archivo. Si falta un add-on, el bot te dice cuál, y se instala en **Add-ons**, en tu PC. Si en la carpeta ya hay un archivo con ese nombre, ymd te pregunta en su ventana qué hacer.

### Cambiar el formato de siempre

Lo que pides llega en **M4A (AAC)** mientras no lo cambies. Para cambiarlo, pide un archivo en el formato que quieras y toca **Pedir siempre así**, el botón que llega con él.

Vale para lo que pidas desde el chat a partir de ese momento. Si era un preajuste tuyo y lo borras, vuelve a **M4A (AAC)**. El preajuste predeterminado de **Recibir** no cambia.

### Con la PC apagada

Telegram guarda tus pedidos hasta 24 horas, y ymd los atiende al abrirse. Si pasó más tiempo, mándalos otra vez.

Si cerraste ymd con un pedido del chat a medias, sigue solo la próxima vez que lo abras.

### Lo que no hace

- **Listas enteras.** Si el enlace es de un video dentro de una lista, descarga ese video. Si es de la lista, solo el primero. Para traerla completa, pégala en [**Recibir**](/guia/descargar/#playlists).
- **Enlaces escondidos.** Solo cuentan los que se ven escritos en el mensaje. Si está detrás de una palabra, como «aquí», cópialo y mándaselo.
- **Contraseñas, carpetas y otras opciones.** Un video con contraseña o un tramo se piden en **Recibir**.
- **Más de 50 pedidos a la vez.** Con 50 sin terminar, espera a que acabe alguno y manda el enlace otra vez.

## Enviar un archivo del Catálogo

En el [**Catálogo**](/guia/catalogo/), abre el menú **⋯** (**Más acciones**) de la fila y elige **Enviar a Telegram**. La fila muestra el porcentaje, y la **X** lo cancela. Si pides varios, van uno por uno, sin ocupar el turno de una descarga.

Si se corta la conexión, ymd vuelve a intentarlo solo durante un rato. Un archivo de más de 50 MB sigue por donde iba, y un audio en partes, por la que falta. Cerrar ymd cancela lo que envías desde aquí.

## Hasta 50 MB por archivo

Es el límite de Telegram para los archivos que envía un bot. Con [la API](#archivos-de-hasta-2-gb) es de unos 2 GB.

| Archivo, sin la API                    | Qué pasa                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| Hasta 50 MB                            | Llega entero                                                                 |
| Un audio más grande                    | Llega en partes, sin perder calidad. En el Catálogo, el menú dice en cuántas |
| Un video más grande, pedido en el chat | Se queda en tu PC, y el bot te ofrece una calidad que quepa, si la hay       |
| Un video más grande, desde el Catálogo | Hace falta la API, o descargarlo otra vez con un preajuste más ligero        |

El botón del bot dice la calidad y cuánto pesaría, que es un cálculo aproximado. Si lo pulsas, ymd descarga otro archivo, con su propio **N.º** y la calidad en el nombre, como `Concierto (480p).mp4`. El primero no se toca.

## Archivos de hasta 2 GB

Con la **API de Telegram**, tu bot envía archivos de hasta unos 2 GB, enteros. Un video en MP4 se ve en el chat; uno en MKV o WebM llega como archivo. Es gratis, pero Telegram pide que registres una app con tu número.

Elige **Con bot y API** al activar el add-on. Si ya lo usas, abre **Add-ons → Telegram** y, en **API de Telegram**, pulsa **Configurar**.

1. Pulsa **Abrir my.telegram.org**, entra con tu número y elige **API development tools**. El código de acceso te llega a Telegram, no por SMS.
2. Crea la app con los dos datos que te da ymd, **App title** y **Short name**, y la plataforma **Desktop**. Lo demás es opcional. Si ya tienes una, usa sus datos: Telegram solo permite una por número.
3. Copia en ymd el **api_id** y el **api_hash**, y pulsa **Guardar**. ymd los prueba con Telegram antes de guardarlos.

La API solo se usa para lo que pesa más de 50 MB; lo demás sigue como antes. Cuánto tarda depende de tu velocidad de **subida**: con 10 Mbps, 1 GB son unos 15 minutos.

Para dejar de usarla, pulsa **Quitar la API** en la misma tarjeta. Los datos se borran de tu equipo y el bot sigue, con sus 50 MB.

:::note
Estos archivos van directo a los servidores de Telegram, sin pasar por el proxy del sistema. En una red que solo deja salir por un proxy, el bot puede funcionar y la API no.
:::

### Si Telegram rechaza los datos

La tarjeta dice **Telegram rechazó los datos de la API**. ymd los borra y vuelve solo a los 50 MB: las canciones siguen llegando, y los audios grandes, en partes. Pulsa **Configurar** para ponerlos otra vez, o **Seguir solo con el bot**.

## Si el bot no responde

Comprueba que la PC esté encendida y con ymd abierto. Si es así, abre **Add-ons → Telegram**: cuando ymd deja de recibir tus enlaces, ahí dice por qué.

| Aviso                                 | Qué hacer                                                                                                                                                                                                 |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sin conexión con Telegram**         | Nada: ymd lo sigue intentando solo, con esperas cada vez más largas, de hasta 5 minutos. Si no se quita, revisa tu internet; hay redes que bloquean Telegram                                              |
| **Otro programa está usando tu bot**  | Telegram le entrega los mensajes a uno solo. Si es ymd en otra PC, ciérralo ahí y pulsa **Volver a conectar**. Si no sabes cuál es, cambia la clave en BotFather y [activa Telegram otra vez](#activarlo) |
| **La clave de tu bot ya no funciona** | La cambiaste o borraste el bot en BotFather. Pulsa **Desactivar** y [actívalo otra vez](#activarlo) con la clave nueva                                                                                    |
| **ymd dejó de recibir tus enlaces**   | Pulsa **Volver a conectar**                                                                                                                                                                               |

## Tu privacidad

- **Pasa por Telegram.** Es el único add-on que manda tus archivos por internet: los enlaces que mandas, los archivos y sus títulos pasan por los servidores de Telegram, y los chats con bots no tienen cifrado de extremo a extremo. Desactivado, ymd no se conecta a Telegram.
- **La clave del bot** se guarda en el llavero de tu sistema, y en ningún otro sitio. ymd no la vuelve a mostrar ni la escribe en sus registros. Si tu sistema no tiene llavero, dura hasta que cierres ymd.
- **Los datos de la API** (`api_id` y `api_hash`) se guardan igual que la clave. ymd entra a Telegram como tu bot, no como tú: no puede ver tus chats ni tus contactos. La sesión solo está en memoria y se cierra al desactivar Telegram o cerrar ymd.
- **Solo tu cuenta.** El bot no le responde a nadie más, y solo envía lo que pides en el chat o eliges en el Catálogo. Sus mensajes no llevan carpetas, cookies ni cuentas.
- **Cuida tu cuenta de Telegram.** Quien entre en ella puede pedir descargas, y ymd las hace con tus cookies y tus cuentas guardadas, si las tienes activas. No puede verlas.
- **No compartas la clave.** Quien la tenga puede escribirte en nombre del bot y leer lo que le escribas, pero no pedirle descargas a ymd. Si crees que alguien la vio, cámbiala en BotFather y vuelve a activar Telegram. Tampoco compartas el `api_hash`: Telegram lo asocia con tu número.

## Desactivarlo

**Add-ons → Telegram → Desactivar** borra de tu equipo la clave y los datos de la API, deja de conectarse y cancela lo que esté enviando. Las descargas que ya estaban en la cola siguen, como cualquier otra. El bot se queda en tu cuenta de Telegram; si ya no lo quieres, bórralo en BotFather.

:::caution
Es para uso personal. Telegram puede suspender un bot que reparte contenido con derechos de autor.
:::
