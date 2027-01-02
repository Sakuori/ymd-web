---
title: Personajes
description: Elige quién canta contigo en el escenario del karaoke, descarga personajes de la galería o dibuja el tuyo.
---

Cuando cantas con puntos, un personaje de papel actúa contigo en [el escenario](/guia/karaoke/#el-escenario). Abre la boca con tu voz y celebra tus aciertos. Con Karaoke vienen dos, **Kiri** y **Amate**, y puedes tener más.

Un personaje es solo un dibujo: no cambia los puntos, los movimientos ni lo que ves de las notas.

## Elegir el tuyo

1. Elige una canción en **Karaoke**.
2. En **Antes de cantar**, pulsa el retrato junto a tu nombre. Se abre **Personajes**.
3. Pulsa el que quieras y luego **Listo**.

Cada persona elige el suyo, y ymd lo recuerda con su nombre.

En una [sala en línea](/guia/salas/) los demás también lo ven. Por la sala viaja cuál es, no el dibujo: a quien no lo tiene, ymd le ofrece descargarlo de la galería. Uno que probaste desde tu carpeta se ve como uno de los incluidos.

## La galería

**Ver más** abre la galería, con los personajes que dibujan otras personas. Pulsa **Descargar** en el que te guste, y desde entonces lo tienes también sin internet. Si su autor lo mejora, sale **Actualizar**.

Con el botón **ⓘ** de cada uno ves su ficha: el autor, la licencia y cuánto pesa. Ahí también puedes **Quitar** el que descargaste o **Reportar** uno que no debería estar.

- **Una persona mira cada dibujo antes de que entre.** La galería está en [Sakuori/ymd-skins](https://github.com/Sakuori/ymd-skins), a la vista de todos.
- **ymd solo se conecta cuando la abres** o cuando descargas uno. Los pide a GitHub, que ve tu dirección IP como cualquier sitio.
- **Ya no está en la galería** quiere decir que lo retiraron. El tuyo sigue funcionando, pero si lo quitas no se puede descargar otra vez.

## Dibujar el tuyo

Hace falta un editor de imágenes con capas y transparencia, como Krita, GIMP o Photopea. No hay que animar nada: tú pintas las piezas y ymd las mueve.

1. En **Personajes**, pulsa **Crear el mío** y luego **Guardar plantilla**. ymd crea una carpeta con la hoja, una guía y las instrucciones, y la abre.
2. Abre `sheet.png` en tu editor y pon `guide.png` en una capa debajo. Pinta cada pieza dentro de su casilla, sin tocar el borde.
3. Quita la guía y guarda `sheet.png`. En `character.json` escribe el nombre, quién lo hizo y los colores de la cara.
4. Pulsa **Probar mi carpeta**. Tu personaje canta ahí mismo. Cuando cambies algo, guarda y pulsa **Volver a leer**.

Mientras ymd está abierto, lo puedes elegir en **Personajes** y cantar con él. Al cerrarlo se olvida: pulsa **Probar mi carpeta** otra vez.

La cabeza va **sin ojos ni boca**, porque los dibuja ymd. El otro brazo y la otra pierna pueden quedar vacíos, y entonces se usa el primero en espejo. Las medidas y los puntos donde se une cada pieza están en [la guía del repositorio](https://github.com/Sakuori/ymd-skins/blob/main/README.es.md#la-hoja).

### Si algo está mal

ymd dice qué pieza es y cómo arreglarla:

| Aviso                                             | Qué hacer                                                                                 |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Una pieza **toca el borde de su casilla**         | Hazla un poco más pequeña o muévela: si no, saldría cortada                               |
| **Hay algo pintado fuera de las casillas**        | Bórralo. Casi siempre es la guía, que se quedó puesta, o una mancha                       |
| **Falta** una pieza                               | Píntala en su casilla. Solo el otro brazo y la otra pierna pueden ir vacíos               |
| **La hoja no mide lo que debe**                   | Tiene que medir 2048×1280 y pesar 4 MB como mucho                                         |
| **sheet.png no es un PNG que sirva**              | Guárdalo como PNG de 8 bits, con transparencia y sin animación                            |
| **character.json tiene algo que ymd no entiende** | Casi siempre es una coma o una comilla de más. Deja solo los datos que traía la plantilla |
| **Falta el nombre o el autor, o es muy largo**    | Escríbelos en `character.json`, con 40 letras como mucho cada uno                         |
| Una pieza **no se puede unir ahí**                | Corrige ese punto en `character.json`, o quítalo para usar el de la plantilla             |

## Enviarlo a la galería

Hace falta una cuenta de GitHub, pero no saber usar Git.

1. Cuando tu personaje ya cante, pulsa **Enviar a la galería**. Se abre un formulario en tu navegador, con los datos puestos, y la carpeta con tu hoja.
2. Arrastra `sheet.png` al formulario, marca las reglas y envíalo.
3. En unos minutos te contesta ahí mismo una revisión automática. Si falta algo, edita tu propuesta y se revisa otra vez.
4. Después una persona mira el dibujo. Si lo acepta, aparece en **Ver más** para todos.

**Las reglas:** que el dibujo sea tuyo; que no sea un personaje conocido, una persona real ni una marca; que no ofenda a nadie; y que lo compartas con la licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Con ella, cualquiera puede usarlo y cambiarlo si nombra a su autor. Están completas en [RULES.md](https://github.com/Sakuori/ymd-skins/blob/main/RULES.md#reglas).

:::caution
Lo que envías es público, con el nombre de autor que escribas. Pon uno con el que estés a gusto.
:::

## Qué se comprueba

- La lista de la galería va **firmada**, como las actualizaciones de ymd. Si la firma no es la que debe, ymd no la usa.
- Cada dibujo tiene que coincidir con el tamaño y la suma SHA-256 de esa lista, al descargarlo y cada vez que se abre.
- Nadie recibe el archivo original. `ymd-karaoke` lo pinta de nuevo desde sus píxeles, así que nada más de él sigue adelante.

Los errores están en [Solución de problemas](/solucion-de-problemas/#karaoke).
