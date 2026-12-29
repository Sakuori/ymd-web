---
title: Karaoke
description: Canta las canciones de tu Catálogo, con la música sin la voz y la letra a tiempo.
---

**Karaoke** toma una canción de tu **Catálogo**, le quita la voz y te muestra la letra a tiempo para que cantes encima. Cada canción se prepara una vez, y se prepara y suena en tu equipo.

## Antes de empezar

Karaoke es un add-on. Instálalo en la sección **Add-ons** y tendrás **Karaoke** en el panel lateral. Está para Windows y Linux de 64 bits con procesador Intel o AMD; todavía no para Mac.

Se apoya en dos add-ons más:

- El [**Separador**](/guia/separar/) quita la voz. Hace falta siempre: si no lo tienes, se descarga con la primera canción.
- El [**Transcriptor**](/guia/transcribir/#en-tu-equipo-con-el-transcriptor) oye en qué momento se canta cada palabra. Con él la letra queda más precisa. Si una canción no se puede preparar sin él, ymd ofrece instalarlo.

También usa **ffmpeg**, que está en [**Dependencias**](/dependencias/).

## Preparar una canción

1. En el [**Catálogo**](/guia/catalogo/), abre el menú **⋯** (**Más acciones**) de la canción y elige **Cantar**. Sirve un audio o un video de hasta 20 minutos.
2. Elige [de dónde sale la letra](#de-dónde-sale-la-letra).
3. Pulsa **Preparar**, o **Descargar y preparar** si falta el Separador.

Tarda unos minutos, según tu equipo: una canción de 3 minutos y medio, cerca de 1 minuto en una PC con tarjeta gráfica. El avance se ve en la fila del **Catálogo** y en **Karaoke**, y la **X** lo cancela sin dejar restos. Se prepara una canción a la vez, por turnos con las transcripciones y las separaciones, y puedes seguir usando ymd.

Al terminar, el aviso dice **Lista para cantar** o **Falta revisar la letra**. Las demás veces, **Cantar** la abre directamente.

## De dónde sale la letra

| Opción                      | Qué es                                                                                                          | Al terminar |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------- |
| **Usar la letra del sitio** | Los subtítulos que escribió una persona. Solo se puede elegir si el sitio los tiene y tu archivo no es un tramo | Ya se canta |
| **Pegar la letra**          | El texto que tú pongas: una frase por línea y una línea vacía entre estrofas                                    | Se revisa   |
| **Empezar con un borrador** | Lo que ymd oye, o los subtítulos automáticos del sitio. Suele traer errores                                     | Se corrige  |

ymd no busca letras en internet. Solo pregunta al sitio de la canción si tiene subtítulos, y solo cuando abres esta ventana o preparas la canción.

## Revisar la letra

- **Escucha** una línea con el botón de su izquierda: suena con la voz original.
- **Corrige** el texto en la misma línea. <kbd>Enter</kbd> agrega otra, y las que dejes vacías se quitan.
- **Se oye poco claro** marca las líneas en las que ymd duda. Empieza por esas.
- **Pegar otra letra** reemplaza la letra entera, con lo que hayas corregido.

Con **Guardar y cantar**, ymd pone a tiempo lo que cambiaste, sin tocar las demás líneas ni preparar la canción otra vez. Si cierras ymd sin guardar, los cambios se pierden.

Puedes volver cuando quieras: **Karaoke → ⋯ → Revisar la letra**.

## Cantar

La letra ocupa toda la ventana: la línea que toca, en grande, y la siguiente debajo. Cada palabra se pinta cuando le toca. Donde ymd no está seguro de cada palabra, se pinta la línea entera.

Por ahora Karaoke no usa el micrófono ni da puntos.

Abajo hay dos volúmenes, **Música** y **Voz original**. Deja un poco de voz si te sirve de guía.

Si la letra va antes o después de lo que oyes, ajústala con las flechas junto a **Letra**: **Adelantar la letra** y **Atrasar la letra**. Pasa con algunos audífonos Bluetooth y programas que mejoran el sonido, que lo atrasan sin avisar. ymd recuerda el ajuste; si cambias de audífonos, revísalo.

| Tecla              | Qué hace                                      |
| ------------------ | --------------------------------------------- |
| <kbd>Espacio</kbd> | Pausa y sigue. Al seguir hay una cuenta atrás |
| <kbd>Esc</kbd>     | Sale de la canción                            |

Si minimizas ymd o lo escondes en la bandeja, la canción se pausa. Al volver, pulsa **Seguir**.

## Qué se guarda y cómo se quita

ymd guarda la música, la voz y la letra con sus tiempos en su carpeta de datos, no junto al original, que no se toca. Son unos 5 MB por canción. La canción se puede cantar aunque borres su archivo.

- **Quitar de Karaoke**, en el menú **⋯** de la canción, borra lo preparado y la letra que hayas corregido. La canción sigue en el **Catálogo**.
- Al borrarla del **Catálogo**, también sale de Karaoke. Pasa lo mismo con **Limpiar faltantes** y **Vaciar catálogo**.
- Al quitar el add-on, tus canciones se conservan y vuelven al instalarlo otra vez. No se puede quitar mientras prepara una canción o alguien canta.

:::tip
Si solo quieres el video sin la voz, para verlo en otro aparato, usa [**Separar voz → Video de karaoke**](/guia/separar/#qué-se-guarda).
:::

## Si algo falla

El aviso dice qué pasó y trae el botón que lo arregla. Los errores de Karaoke están en [Solución de problemas](/solucion-de-problemas/#karaoke).

Si una canción se separa mal, por ejemplo con muchos coros, se oirá algo de voz aunque **Voz original** esté al mínimo.

## De dónde sale

El programa es [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke), de código abierto. No usa internet. ymd lleva dentro su tamaño y su suma SHA-256, así que solo acepta ese archivo; sus versiones nuevas llegan con las de ymd.

:::caution
Es para uso personal. Los derechos de la canción y de su letra siguen siendo de sus autores.
:::
