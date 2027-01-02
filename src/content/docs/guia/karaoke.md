---
title: Karaoke
description: Canta las canciones de tu Catálogo por puntos, con la música sin la voz y la letra a tiempo.
---

**Karaoke** toma una canción de tu **Catálogo**, le quita la voz y te muestra la letra a tiempo para que cantes encima. Con un micrófono también da puntos. Cada canción se prepara una vez, y se prepara y suena en tu equipo.

## Antes de empezar

Karaoke es un add-on. Instálalo en la sección **Add-ons** y tendrás **Karaoke** en el panel lateral. Está para Windows y Linux de 64 bits con procesador Intel o AMD; todavía no para Mac.

Se apoya en dos add-ons más:

- El [**Separador**](/guia/separar/) quita la voz. Hace falta siempre: si no lo tienes, se descarga con la primera canción.
- El [**Transcriptor**](/guia/transcribir/#en-tu-equipo-con-el-transcriptor) oye en qué momento se canta cada palabra. Con él la letra queda más precisa. Si una canción no se puede preparar sin él, ymd ofrece instalarlo.

También usa **ffmpeg**, que está en [**Dependencias**](/dependencias/).

Cada versión de ymd va con su versión de Karaoke. Si la tuya es otra, al abrir **Karaoke** sale **Actualizar**. Tus canciones y tus marcas se quedan como están.

## Preparar una canción

1. En el [**Catálogo**](/guia/catalogo/), abre el menú **⋯** (**Más acciones**) de la canción y elige **Cantar**. Sirve un audio o un video de hasta 20 minutos, también uno de [tus propios archivos](/guia/catalogo/#tus-propios-archivos).
2. Elige [de dónde sale la letra](#de-dónde-sale-la-letra).
3. Pulsa **Preparar**, o **Descargar y preparar** si falta el Separador.

Tarda unos minutos, según tu equipo: una canción de 3 minutos y medio, cerca de 1 minuto en una PC con tarjeta gráfica. El avance se ve en la fila del **Catálogo** y en **Karaoke**, y la **X** lo cancela sin dejar restos. Se prepara una canción a la vez, por turnos con las transcripciones y las separaciones, y puedes seguir usando ymd.

Al terminar, el aviso dice **Lista para cantar** o **Falta revisar la letra**. Las demás veces, **Cantar** la abre directamente.

## De dónde sale la letra

| Opción                      | Qué es                                                                                                        | Al terminar |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------- |
| **Buscar la letra**         | La que escribió una persona: los subtítulos del sitio de la canción o, si no los hay, la que elijas en LRCLIB | Ya se canta |
| **Pegar la letra**          | El texto que tú pongas: una frase por línea y una línea vacía entre estrofas                                  | Se revisa   |
| **Empezar con un borrador** | Lo que ymd oye, o los subtítulos automáticos del sitio. Suele traer errores                                   | Se corrige  |

### Buscar en LRCLIB

[LRCLIB](https://lrclib.net) es una base de letras abierta, que la gente escribe y que no pide cuenta.

1. Elige **Buscar la letra**. Si el sitio de la canción ya la tiene, pulsa **Buscar otra** para mirar en LRCLIB.
2. Revisa **Título y artista**: ymd lo rellena con el nombre del archivo. Cuanto más corto, mejor.
3. Pulsa **Buscar**. Salen hasta cinco letras, con sus primeras líneas y si duran lo mismo que tu archivo.
4. Elige la de tu canción. Si dura otra cosa, puede ser de otra versión, con otras palabras.

Si no aparece, como pasa con muchos remixes, pega la letra o empieza con un borrador. Si tu archivo es un tramo, pega solo la parte que se oye: LRCLIB tiene la letra entera.

### Si la canción ya es un karaoke

ymd lo nota al prepararla, por el sonido: no hay una voz que separar. Se canta con la música y la letra, pero **sin puntos**, porque se cuentan comparando tu voz con la original.

- Usa **Buscar la letra**, que casi siempre trae los tiempos. Sin una voz que oír, ymd no puede poner a tiempo la que pegues ni hacer un borrador.
- Si quieres puntos, prepara la versión con voz: ymd la separa solo.
- Una versión con coros, o a la que le bajaron la voz sin quitarla del todo, cuenta como una canción con voz.

### Qué sale de tu equipo

- **Al sitio de la canción**, ymd le pregunta si tiene subtítulos cuando abres esta ventana y cuando preparas la canción. De un tramo no se lo pregunta: los subtítulos son del video entero.
- **A LRCLIB** le llega lo que diga el campo cuando pulsas **Buscar**, y qué letra elegiste al preparar la canción. Como cualquier sitio, ve tu dirección IP. No pasa por el proxy de **Ajustes → Red**. Si no buscas, ymd no se conecta a LRCLIB.
- **A quienes están en tu [sala en línea](/guia/salas/#tu-privacidad)**, si creas una, les llega la letra de la canción que elijas.

## Revisar la letra

- **Escucha** una línea con el botón de su izquierda: suena con la voz original.
- **Corrige** el texto en la misma línea. <kbd>Enter</kbd> agrega otra, y las que dejes vacías se quitan.
- **Se oye poco claro** marca las líneas en las que ymd duda. Empieza por esas.
- **Pegar otra letra** reemplaza la letra entera, con lo que hayas corregido.

Con **Guardar y cantar**, ymd pone a tiempo lo que cambiaste, sin tocar las demás líneas ni preparar la canción otra vez. Si cierras ymd sin guardar, los cambios se pierden.

Puedes volver cuando quieras: **Karaoke → ⋯ → Revisar la letra**.

## Antes de cantar

Al elegir una canción sale lo que hace falta decidir. ymd recuerda lo que pongas para la siguiente.

- **Quiénes cantan**: de una a cuatro personas, por turnos y con el mismo micrófono. Cada una canta la canción entera. Si están en casas distintas, [canten en línea](#cantar-en-línea). El retrato junto al nombre es su [personaje](/guia/personajes/): púlsalo para cambiarlo.
- **Dificultad**: cuánto puedes desafinar. **Fácil** perdona hasta algo más de un semitono, que es el paso de una tecla del piano a la de al lado. **Difícil**, solo medio. La marca de cada nivel se guarda aparte.
- **Escenario**: [dónde cantan](/guia/escenarios/). Pulsa la tarjeta para cambiarlo, o elige **Sin escenario** para dejar solo la letra, las notas y los puntos.
- **Micrófono**: el del sistema o el que elijas. Canta un poco hasta que salga **Te oye bien**: si cantas bajito, así ymd aprende a distinguirte. Con **Sin micrófono, sin puntos** queda la letra y la música.
- **Reducir ruido**: quita de tu micrófono [el ruido de tu cuarto](#el-ruido-de-tu-cuarto). Viene activado.
- **Tono**: si la canción te queda alta o baja, [cámbialo](#cambiar-el-tono).
- **Voz original**: cuánto se oye a quien canta la canción, como guía.

Pulsa **Empezar** cuando estés listo.

:::tip[Usa audífonos]
Así el micrófono solo te oye a ti y los puntos son más justos.
:::

## Cantar

Arriba vienen las notas, como barras: más altas, más agudas. Tu voz es una línea encima, dorada cuando aciertas y lila cuando no. Abajo va la letra: la línea que toca, en grande, y la siguiente. Cada palabra se pinta cuando le toca. Donde ymd no está seguro de cada palabra, se pinta la línea entera.

### Los puntos

Una canción vale 10 000 puntos: 9000 por las notas y 1000 por las frases completas.

- **La octava no cuenta.** Puedes cantar más grave o más agudo que la original.
- **Las barras delgadas** son palabras sin una nota clara, como en el rap. Ahí basta con que se oiga tu voz a tiempo.
- **Al terminar cada línea** sale cómo te fue: **Perfecto**, **Bien**, **Casi** o **Se fue**.

Entre un turno y otro, ymd dice a quién le toca. Al final salen los **Resultados**, y la mejor marca queda guardada por canción y dificultad si la cantaste entera. Empieza de cero si cambias la letra.

### Cantar un álbum

Si alguna canción está en un [álbum](/guia/catalogo/#álbumes) del **Catálogo**, sobre la lista sale el selector **Álbum**. Elige uno para ver solo sus canciones, o **Todas las canciones** para volver.

Con un álbum elegido, cuando ya cantaron todos aparece **Siguiente: …** con la próxima canción de la lista. Te lleva a **Antes de cantar**, y la canción no empieza hasta que pulses **Empezar**. Después de la última no se ofrece ninguna, y en las salas en línea no aparece.

### El escenario

Cuando cantas con puntos, tu personaje canta contigo en el [escenario](/guia/escenarios/) que elegiste. Abre la boca con tu voz, se mueve con la música y celebra tus aciertos.

- **Racha**: las líneas seguidas en **Bien** o **Perfecto**. Con 4 se encienden las luces, y con 8 el escenario florece hasta que la racha se corte.
- **Estrellas**: de 1 a 5, según tus puntos. La primera llega con 2000 y la última con 9500.

Es solo para verlo: ni el personaje, ni el escenario, ni la racha cambian los puntos. Si tu PC no da abasto, ymd apaga primero el decorado y luego los personajes, y lo avisa. En la siguiente canción lo intenta otra vez.

### Si ymd no te oye

Si ymd dice que no te oye, acércate al micrófono o sube su volumen en el sistema. Si el micrófono se desconecta, la canción se pausa: conéctalo y pulsa **Intentar otra vez**, o elige **Seguir sin micrófono**.

### El ruido de tu cuarto

**Reducir ruido** quita de tu micrófono lo que no para de sonar: un ventilador, la lluvia, la calle o una aspiradora. Así no te da ni te quita puntos, y en una [sala en línea](/guia/salas/) los demás te oyen a ti y no al ventilador.

Está en **Antes de cantar** y en la sala, debajo del micrófono. ymd recuerda lo que elijas para cada micrófono.

- **Tarda un poco en conocer el ruido**: cerca de un segundo, y hasta medio minuto si empieza a media canción o si silba, como una aspiradora.
- **No quita otras voces**, un televisor ni los golpes sueltos, como los de un teclado.
- **Desactívalo** si tu voz suena rara o si tu micrófono ya quita el ruido por su cuenta. Cuenta desde la siguiente canción: la que está en pausa sigue como empezó.

### Cambiar el tono

Si no llegas a las notas altas o a las bajas, mueve la canción con **−** y **+**, junto a **Tono**. Está en **Antes de cantar** y también abajo mientras cantas: no hace falta pausar.

- **Cada paso es un semitono**, y hay hasta 6 hacia cada lado. En **Original** suena como siempre.
- **La velocidad no cambia**, y la letra sigue a tiempo.
- **Los puntos siguen el tono que suena.** Cantarla más grave no te quita puntos.
- **ymd recuerda el tono de cada canción**, también si la preparas otra vez.

La voz original se mueve con la música. Cuanto más te alejas, menos natural suena.

### Volúmenes y teclas

Abajo hay dos volúmenes, **Música** y **Voz original**. Deja un poco de voz si te sirve de guía.

| Tecla              | Qué hace                                      |
| ------------------ | --------------------------------------------- |
| <kbd>Espacio</kbd> | Pausa y sigue. Al seguir hay una cuenta atrás |
| <kbd>Esc</kbd>     | Sale de la canción                            |
| <kbd>F</kbd>       | Pone la pantalla completa, y la quita         |

### En pantalla completa

Para cantar frente a una tele, pulsa **Pantalla completa**, el botón redondo al final de la barra, o la tecla <kbd>F</kbd>. También sirve <kbd>F11</kbd>. La letra crece, y la barra y el cursor se esconden a los 3 segundos. Vuelven al mover el ratón o pulsar una tecla.

La canción sale en la pantalla donde esté la ventana de ymd: si quieres verla en la tele, llévala ahí antes.

En pantalla completa, <kbd>Esc</kbd> sale primero de ella, y la segunda vez sale de la canción. Al terminar de cantar, la ventana vuelve a su tamaño. En una sala en línea funciona igual, pero si te toca cantar, la segunda vez <kbd>Esc</kbd> pausa.

### Si escondes la ventana

Si minimizas ymd o lo escondes en la bandeja, la canción se pausa. Al volver, pulsa **Seguir**.

### Si el sonido llega tarde

Algunos audífonos Bluetooth y programas que mejoran el sonido lo atrasan sin avisar. Entonces la letra va antes de lo que oyes, y tu voz llega tarde.

- **Con parlantes**, pulsa **Probar retraso** en **Antes de cantar**. Suenan ocho tonos y ymd mide cuánto tardan en llegar al micrófono.
- **Con audífonos** el micrófono no oye los tonos. Ajústalo mientras cantas, con las flechas junto a **Letra**: **Adelantar la letra** y **Atrasar la letra**. También corrige tu voz.

ymd recuerda el ajuste de cada micrófono y cada salida de sonido.

### Tu voz no se guarda

ymd abre el micrófono solo antes de cantar, para que lo pruebes, y mientras cantas. Lo cierra al pausar, al salir y al esconder la ventana. De tu voz mira qué nota es y qué tan fuerte suena, y no la graba. Del ruido de tu cuarto recuerda cuánto suena mientras la canción está abierta. Solo sale de tu equipo cuando cantas en una [sala en línea](/guia/salas/#tu-privacidad), para que te oigan los demás.

## Cantar en línea

Con **Cantar en línea**, en la sección **Karaoke**, se juntan hasta ocho personas, cada una en su casa. Cantan por turnos la misma canción, y los demás oyen a quien canta y ven sus puntos.

Quien invita crea la sala en su cuenta gratis de Cloudflare y manda una invitación. Los invitados no necesitan cuenta. La guía de [Cantar en línea](/guia/salas/) lo explica paso a paso.

## Qué se guarda y cómo se quita

ymd guarda la música, la voz y la letra con sus tiempos en su carpeta de datos, no junto al original, que no se toca. Son unos 5 MB por canción. La canción se puede cantar aunque borres su archivo.

- **Quitar de Karaoke**, en el menú **⋯** de la canción, borra lo preparado, la letra que hayas corregido y sus marcas. La canción sigue en el **Catálogo**.
- Al borrarla del **Catálogo**, también sale de Karaoke. Pasa lo mismo con **Limpiar faltantes** y **Vaciar catálogo**.
- Al quitar el add-on, tus canciones se conservan y vuelven al instalarlo otra vez. No se puede quitar mientras prepara una canción o alguien canta.

:::tip
Si solo quieres el video sin la voz, para verlo en otro aparato, usa [**Separar voz → Video de karaoke**](/guia/separar/#qué-se-guarda).
:::

## Si algo falla

El aviso dice qué pasó y trae el botón que lo arregla. Los errores de Karaoke están en [Solución de problemas](/solucion-de-problemas/#karaoke).

Si una canción se separa mal, por ejemplo con muchos coros, se oirá algo de voz aunque **Voz original** esté al mínimo.

## De dónde sale

El programa es [ymd-karaoke](https://github.com/Sakuori/ymd-karaoke), de código abierto. No usa internet: si cantas en línea, la voz la lleva y la trae ymd. ymd lleva dentro su tamaño y su suma SHA-256, así que solo acepta ese archivo; sus versiones nuevas llegan con las de ymd.

:::caution
Es para uso personal. Los derechos de la canción y de su letra siguen siendo de sus autores.
:::
