---
title: Escenarios
description: Elige dónde cantan en el karaoke, descarga escenarios de la galería o dibuja el tuyo.
---

Cuando cantas con puntos, tu [personaje](/guia/personajes/) actúa en [un escenario](/guia/karaoke/#el-escenario). Con la racha se encienden sus luces y después florece. Con Karaoke vienen tres, **Teatro de papel**, **Patio nocturno** y **Terraza de piedra**, y puedes tener más.

Un escenario es solo un dibujo: no cambia los puntos ni lo que ves de las notas.

## Elegir el tuyo

1. Elige una canción en **Karaoke**.
2. En **Antes de cantar**, pulsa la tarjeta **Escenario**. Se abre **Escenarios**.
3. Pulsa el que quieras y luego **Listo**.

ymd lo recuerda para la siguiente canción. Con **Sin escenario** quedan solo la letra, las notas y los puntos.

En una [sala en línea](/guia/salas/) cada persona ve el suyo: el que elijas no cambia el de los demás.

## La galería

**Ver más** abre la galería, con los escenarios que dibujan otras personas. Pulsa **Descargar** en el que te guste, y desde entonces lo tienes también sin internet. Si su autor lo mejora, sale **Actualizar**.

Con el botón **ⓘ** de cada uno ves su ficha: el autor, la licencia y cuánto pesa. Ahí también puedes **Quitar** el que descargaste o **Reportar** uno que no debería estar.

- **Una persona mira cada dibujo antes de que entre.** La galería está en [Sakuori/ymd-skins](https://github.com/Sakuori/ymd-skins), a la vista de todos, junto a la de personajes.
- **ymd solo se conecta cuando la abres** o cuando descargas uno. Los pide a GitHub, que ve tu dirección IP como cualquier sitio.
- **Ya no está en la galería** quiere decir que lo retiraron. El tuyo sigue funcionando, pero si lo quitas no se puede descargar otra vez.

Si el dibujo del que elegiste se daña, ymd canta en el **Teatro de papel** hasta que lo descargues otra vez desde su ficha.

## Dibujar el tuyo

Hace falta un editor de imágenes con capas y transparencia, como Krita, GIMP o Photopea. No hay que animar nada: tú pintas las piezas y ymd las mueve.

1. En **Escenarios**, pulsa **Crear el mío** y luego **Guardar plantilla**. ymd crea una carpeta con la hoja, una guía y los datos, y la abre.
2. Abre `sheet.png` en tu editor y pon `guide.png` en una capa debajo. Pinta las once piezas, cada una en su casilla.
3. Quita la guía y guarda `sheet.png`. En `stage.json` escribe el nombre y quién lo hizo.
4. Pulsa **Probar mi carpeta**. Alguien canta ahí mismo, se encienden las luces y el escenario florece. Cuando cambies algo, guarda y pulsa **Volver a leer**.

Mientras ymd está abierto, lo puedes elegir en **Escenarios** y cantar en él. Al cerrarlo se olvida: pulsa **Probar mi carpeta** otra vez.

### Las once piezas

| Pieza               | Qué es                                                | Hasta dónde llega                       |
| ------------------- | ----------------------------------------------------- | --------------------------------------- |
| **El cielo**        | El fondo de todo                                      | Llena su casilla, sin nada transparente |
| **El telón**        | Una mitad; la otra es la misma en espejo              | Llena su casilla, sin nada transparente |
| **El lado**         | Una columna, o el telón recogido; se repite en espejo | Hasta la izquierda y hasta abajo        |
| **La cenefa**       | El adorno de arriba, que se repite                    | Hasta la izquierda, la derecha y arriba |
| **El suelo**        | El borde del escenario, que se repite                 | Hasta la izquierda, la derecha y abajo  |
| **Lo que florece**  | Lo que sale abajo, a los lados, cuando florece        | Hasta la izquierda y hasta abajo        |
| **La rama**         | Lo que sale en una esquina de arriba                  | Sin tocar los bordes de su casilla      |
| **Los dos faroles** | Cuelgan de arriba y se encienden con la racha         | Sin tocar los bordes de su casilla      |
| **Los dos pétalos** | Lo que cae cuando florece: pétalos, hojas, burbujas   | Sin tocar los bordes de su casilla      |

Deja el centro del cielo tranquilo: encima van las notas y la letra. Las medidas de cada casilla están en [la guía del repositorio](https://github.com/Sakuori/ymd-skins/blob/main/README.es.md#la-hoja-de-un-escenario).

### Si algo está mal

ymd dice qué pieza es y cómo arreglarla:

| Aviso                                         | Qué hacer                                                                                 |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Una pieza **no llega hasta su borde**         | Alárgala hasta donde enseña la guía: si no, se vería un hueco                             |
| Una pieza **toca un borde de su casilla**     | Hazla un poco más pequeña o muévela: si no, saldría cortada                               |
| **Hay algo pintado fuera de las casillas**    | Bórralo. Casi siempre es la guía, que se quedó puesta, o una mancha                       |
| **Falta** una pieza                           | Píntala en su casilla. Hacen falta las once                                               |
| **La hoja no mide lo que debe**               | Tiene que medir 2560×1600 y pesar 8 MB como mucho                                         |
| **sheet.png no es un PNG que sirva**          | Guárdalo como PNG de 8 bits, con transparencia y sin animación                            |
| **stage.json tiene algo que ymd no entiende** | Casi siempre es una coma o una comilla de más. Deja solo los datos que traía la plantilla |
| **Falta el nombre o el autor, o no vale**     | Escríbelos en `stage.json`, con 40 letras como mucho cada uno                             |
| **Falta un archivo en la carpeta**            | Tiene que haber un `sheet.png` y un `stage.json`                                          |

## Enviarlo a la galería

Hace falta una cuenta de GitHub, pero no saber usar Git.

1. Cuando tu escenario ya se vea bien, pulsa **Enviar a la galería**. Se abre un formulario en tu navegador, con los datos puestos, y la carpeta con tu hoja.
2. Arrastra `sheet.png` al formulario, marca las reglas y envíalo.
3. En unos minutos te contesta ahí mismo una revisión automática. Si falta algo, edita tu propuesta y se revisa otra vez.
4. Después una persona mira el dibujo. Si lo acepta, aparece en **Ver más** para todos.

**Las reglas** son las de los personajes: que el dibujo sea tuyo; que no sea un lugar de una serie, una película o un juego, ni lleve marcas o personas reales; que no ofenda a nadie; y que lo compartas con la licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Están completas en [RULES.md](https://github.com/Sakuori/ymd-skins/blob/main/RULES.md#reglas).

:::caution
Lo que envías es público, con el nombre de autor que escribas. Pon uno con el que estés a gusto.
:::

Cada escenario se comprueba igual que un personaje: la lista firmada, el tamaño y la suma SHA-256. Está explicado en [Qué se comprueba](/guia/personajes/#qué-se-comprueba).
