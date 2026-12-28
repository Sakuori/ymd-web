---
title: Enviar a Telegram
sidebar:
  label: Enviar a Telegram
description: Los archivos del Catálogo en tu teléfono, por un bot de Telegram que es solo tuyo.
---

**Enviar a Telegram** pone en tu teléfono un archivo de tu **Catálogo**. Te llega al chat de un bot que es solo tuyo, con su título y su portada. Ahí puedes oírlo o verlo, guardarlo o reenviarlo.

Es gratis y no hay ningún servidor de ymd en medio: tu PC habla directo con Telegram. Para enviar, tiene que estar encendida y con ymd abierto.

## Activarlo

Se hace una sola vez, en **Add-ons → Telegram → Activar**. Necesitas Telegram en la PC o en el teléfono.

**1. Crea tu bot.** Pulsa **Abrir BotFather**, que es el bot de Telegram que crea bots, y luego **Create a New Bot**. ymd te da los dos datos que pide, con un botón para copiar cada uno. Pulsa **Create Bot** y copia la clave: ymd la detecta y sigue solo. En macOS, vuelve a la ventana de ymd después de copiarla.

**2. Vincula tu cuenta.** Pulsa **Abrir mi bot** y, en el chat, **Iniciar**. Así ymd sabe quién eres. El enlace sirve una sola vez y vence en 10 minutos.

Si prefieres que ymd no mire el portapapeles, usa **Pegar la clave a mano**. Solo lo mira mientras esa ventana está abierta, y borra la clave de ahí al guardarla.

## Enviar un archivo

En el [**Catálogo**](/guia/catalogo/), abre el menú **⋯** (**Más acciones**) de la fila y elige **Enviar a Telegram**. La fila muestra el porcentaje, y la **X** lo cancela. Si pides varios, van uno por uno, sin ocupar el turno de una descarga.

Si se corta la conexión, ymd vuelve a intentarlo solo durante un rato. Al reintentar un audio en partes, sigue por la que falta. Cerrar ymd cancela lo que esté enviando.

## Hasta 50 MB por archivo

Es el límite de Telegram para los archivos que envía un bot.

| Archivo             | Qué pasa                                                            |
| ------------------- | ------------------------------------------------------------------- |
| Hasta 50 MB         | Llega entero                                                        |
| Un audio más grande | Llega en partes, sin perder calidad. El menú dice en cuántas        |
| Un video más grande | No se puede enviar. Descárgalo otra vez con un preajuste más ligero |

## Tu privacidad

- **Pasa por Telegram.** Es el único add-on que usa internet: los archivos y sus títulos pasan por los servidores de Telegram, y los chats con bots no tienen cifrado de extremo a extremo. Desactivado, ymd no se conecta a Telegram.
- **La clave del bot** se guarda en el llavero de tu sistema, y en ningún otro sitio. ymd no la vuelve a mostrar ni la escribe en sus registros. Si tu sistema no tiene llavero, dura hasta que cierres ymd.
- **Solo tu cuenta.** El bot no le hace caso a nadie más, y solo envía lo que tú eliges en el Catálogo.
- **No compartas la clave.** Quien la tenga puede escribirte en nombre del bot y leer lo que le escribas. Si crees que alguien la vio, cámbiala en BotFather y vuelve a activar Telegram.

## Desactivarlo

**Add-ons → Telegram → Desactivar** borra la clave de tu equipo, deja de conectarse y cancela lo que esté enviando. El bot sigue en tu cuenta de Telegram; si ya no lo quieres, bórralo en BotFather.

:::caution
Es para uso personal. Telegram puede suspender un bot que reparte contenido con derechos de autor.
:::
