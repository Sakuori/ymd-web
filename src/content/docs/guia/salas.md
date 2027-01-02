---
title: Cantar en línea
description: Canta por turnos con hasta siete personas más, cada quien en su casa, en una sala que ymd pone en tu cuenta gratis de Cloudflare.
---

Una sala junta hasta ocho personas que cantan la misma canción por turnos, cada una en su casa. Cuando alguien canta, los demás oyen su voz y ven sus puntos.

Las voces necesitan un lugar en internet por donde pasar, y ymd no tiene servidores propios. Por eso quien invita pone uno pequeño en su cuenta de [Cloudflare](https://www.cloudflare.com/), una empresa que presta computadoras conectadas a internet y tiene un plan gratis. ymd lo monta por ti, una sola vez. **Los invitados no necesitan cuenta.**

## Qué hace falta

- **Todos:** [Karaoke](/guia/karaoke/#antes-de-empezar), instalado en **Add-ons**. A quien le falte el [Separador](/guia/separar/), la sala se lo ofrece con la primera canción. El Transcriptor no hace falta para entrar a una sala.
- **Para cantar:** un micrófono. Sin él puedes entrar y escuchar.
- **Quien crea la sala:** una cuenta gratis de Cloudflare y una canción [ya preparada](/guia/karaoke/#preparar-una-canción).

## Crear una sala

1. En **Karaoke**, abre **Cantar en línea** y elige **Crear sala**.
2. En **Tu nombre en la sala**, escribe cómo quieres que te vean. El retrato es tu [personaje](/guia/personajes/).
3. La primera vez, lee **Antes de aceptar** y pulsa **Conectar con Cloudflare**. ymd te pide un permiso para montar el servidor.

Desde la segunda vez no hay permiso ni Cloudflare: pulsas **Crear sala** y entras.

### Dar el permiso

Si ymd te muestra la pantalla **Dale el permiso a ymd**, el permiso lo creas tú en la página de Cloudflare, que está en inglés, y lo copias.

1. Pulsa **Abrir Cloudflare** y entra en tu cuenta. Si no tienes, créala con un correo y una contraseña, y [confirma el mensaje que te mandan](https://developers.cloudflare.com/fundamentals/account/create-account/).
2. La página del permiso viene llena. Baja sin cambiar nada, pulsa **Continue to summary** y luego **Create token**. Si no sale o está vacía, vuelve a ymd y pulsa **Abrir Cloudflare** otra vez.
3. Copia el permiso, que empieza con `cfut_`. Cloudflare lo enseña una sola vez. ymd lo toma del portapapeles y lo borra de ahí. Si no lo hace, pulsa **Pegarlo a mano**, ponlo en **Permiso** y pulsa **Usarlo**.
4. Si ymd pregunta **¿En cuál cuenta va tu sala?**, elige una tuya, no la del trabajo. Después monta el servidor solo.
5. Cuando diga **Tu sala está lista. Borra el permiso**, pulsa **Abrir la lista**. En Cloudflare, abre el menú de tres puntos de **ymd** y elige **Delete**. Vuelve a ymd y pulsa **Ya lo borré**.

La sala sigue funcionando sin el permiso. [Tu privacidad](#el-permiso-de-cloudflare) explica qué abre y por qué conviene borrarlo.

## Invitar y dejar entrar

1. En la sala, pulsa **Copiar invitación** y pégala en el chat de tus amigos.
2. Cada quien abre **Cantar en línea → Entrar a una sala**, pega la invitación y pulsa **Entrar**. ymd le muestra **Tocando la puerta**.
3. A ti te sale quién quiere entrar. Pulsa **Dejar entrar** o **No**. Si estás en otra sección de ymd, llega un aviso con el botón **Ver**.

- **Para sacar a alguien**, abre el menú **⋯** de su tarjeta y elige **Sacar de la sala**. Sale en el acto y la invitación cambia. La anterior ya no sirve: copia la nueva para quien falte.
- **Si alguien que no conoces no deja de tocar**, dile que **No**. Sale entonces **Cambiar invitación**: la de antes deja de servir y nadie sale de la sala. Copia la nueva para quien falte.
- **Para ir a otra parte de ymd** no hace falta salir de la sala. En **Karaoke**, **Volver a la sala** te lleva de regreso. Si te toca cantar, sale un aviso donde estés.
- **Para terminar**, quien la creó pulsa **Cerrar la sala**, y se acaba para todos. También se acaba si sale de ymd. Si solo cierra la ventana y ymd se queda en la bandeja del sistema, le pregunta: **Dejarla abierta** o **Cerrar la sala**. Abierta, sigue gastando el tiempo gratis de ese día. Los demás usan **Salir de la sala**, y para volver tienen que dejarlos entrar otra vez.

## Elegir la canción

La elige quien creó la sala, con **Elegir canción**. Salen las que ya preparó en Karaoke. No sirven las que [no traen voz](/guia/karaoke/#si-la-canción-ya-es-un-karaoke), porque no dan puntos, ni los tramos de un video, que los demás no podrían encontrar.

También pone la **Dificultad** y el orden: arrastra a las personas, o usa **Cantar antes** y **Cantar después** en el menú **⋯** de cada una.

Todos cantan con la letra de quien creó la sala, con lo que haya corregido. [Revísala](/guia/karaoke/#revisar-la-letra) antes de invitar.

### Si no tienes la canción

El audio no pasa por la sala: cada quien usa su propia copia. Cuando se elige una que te falta, la sala te dice qué hacer:

| Qué ves                           | Qué pasa                                            | Qué hacer                                                                                                                  |
| --------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Descargar y preparar**          | No la tienes                                        | Púlsalo. Tu ymd la descarga de su sitio y la prepara con la letra de quien creó la sala                                    |
| **Preparar**                      | Está en tu Catálogo, sin preparar                   | Púlsalo                                                                                                                    |
| **ymd no puede descargarla aquí** | Es de un sitio que las salas no descargan solas     | Búscala en ese sitio, descárgala desde **Recibir** y prepárala en Karaoke                                                  |
| **Otra versión**                  | Tu copia es otra grabación, por ejemplo una en vivo | Pulsa **Abrir Catálogo** y bórrala, con su letra corregida y sus marcas. En la sala sale entonces **Descargar y preparar** |

ymd compara la música de las dos copias para saber si son la misma. Si la tuya solo empieza antes o después, la ajusta sin preguntarte.

La canción se queda en tu Catálogo y en Karaoke cuando la sala termina.

Quien creó la sala no tiene que esperar: puede **Empezar sin** quien falte. Esa persona ve de quién es el turno y sus puntos, pero no oye nada.

## Cantar por turnos

**Cuando te toca** sale **Te toca**. Mira que el micrófono te oiga y pulsa **Empezar**. Cantas [igual que a solas](/guia/karaoke/#cantar). Si no quieres, pulsa **Paso esta vez**.

**Cuando canta otra persona** ves primero que está por empezar. Luego oyes su voz sobre la música de tu copia, y ves la letra, sus notas y sus puntos. Abajo hay un volumen para la **Música** y otro para su voz. La voz tarda en llegar, así que ymd espera a tenerla y la pone en su lugar de la canción. La canción suena siempre en su tono original. No puedes pausar a quien canta. Si apagó su voz, lo dice en el lugar de ese volumen, y sigues viendo sus notas y sus puntos.

**Si pausas**, los demás esperan. Tu turno sigue donde iba, con tus puntos, aunque tardes en volver.

Quien creó la sala puede **Saltar su turno** a alguien que no empieza. Al final salen los **Resultados**, y desde ahí elige **Otra canción** u **Otra vez**. Lo que se canta en una sala no cuenta para tus mejores marcas.

### Si no quieres que te oigan

- **Que no me oigan** corta tu voz al instante. Los demás siguen viendo tus notas y tus puntos. Está en la sala, en **Te toca** y mientras cantas, donde dice **Te oyen** o **No te oyen**. Hay que marcarlo en cada sala nueva.
- **Sin micrófono, solo escucho**, en la lista del micrófono, te deja en la sala sin turno. Para cantar otra vez, elige un micrófono.

### Audífonos y parlantes

Usa audífonos si puedes. Con parlantes el micrófono también oye la canción: ymd la quita de tu voz antes de mandarla, pero no siempre del todo.

Si son Bluetooth y la letra no va con lo que oyes, usa las flechas de **Letra**, a la derecha, cuando cantas y cuando escuchas. Es [el mismo ajuste](/guia/karaoke/#si-el-sonido-llega-tarde) que usas a solas, y ymd lo recuerda para esos audífonos.

**Reducir ruido**, debajo del micrófono, [quita el ventilador y otros ruidos que no paran](/guia/karaoke/#el-ruido-de-tu-cuarto). Mientras no cantas, los demás casi no oyen tu cuarto.

## Si alguien pierde la conexión

ymd intenta volver solo. A quien se le cortó se le guardan el lugar y los puntos durante 2 minutos.

- **Si cantas y sale «Quizá no te oyen»**, tu red lleva unos segundos quieta. Sigue cantando: casi siempre vuelve sola.
- **Si se corta mientras cantas**, la canción queda en pausa. Al volver, pulsa **Seguir** y tu turno sigue donde iba, con tus puntos. Si mientras tanto cantaste otra canción a solas, empieza desde el principio. Quien creó la sala puede seguir con la persona siguiente sin esperar.
- **Si se le corta a quien creó la sala**, los demás esperan esos 2 minutos. Si no vuelve, la sala termina.
- **Si el servidor pierde la sala**, algo raro, quien la creó tiene que dejarte entrar otra vez. Con el mismo nombre y el mismo personaje recuperas tus puntos y tu turno. Si estabas cantando, empiezas la canción desde el principio.
- **Si pasaron los 2 minutos**, pulsa **Tocar otra vez** para que te dejen entrar.

## Cuánto dura

Cada sala dura 4 horas como mucho. Cuando termina puedes crear otra enseguida y mandar su invitación.

El [plan gratis de Cloudflare](https://developers.cloudflare.com/durable-objects/platform/pricing/) alcanza para unas 28 horas de sala al día. Cuentan las horas que está abierta, aunque nadie cante, así que ciérrala al terminar. Si se acaban, ymd muestra **Se acabó lo gratis de hoy** con la hora a la que se renueva. Es siempre a las 00:00 UTC: las 6 de la tarde en Centroamérica, las 7 en Colombia y Perú, y la 1 o las 2 de la madrugada en España.

ymd no contrata nada en tu cuenta. Si ya pagas un plan de Workers, el uso de las salas va con los precios de ese plan.

## Tu servidor

**Cantar en línea → Mi servidor de salas** sale cuando ya tienes uno. Las dos opciones piden el permiso otra vez:

- **Actualizarlo**, cuando una versión de ymd trae uno más nuevo.
- **Quitar mi servidor** lo borra de tu cuenta. Si creas otra sala, ymd lo monta de nuevo.

Crea tus salas siempre desde la misma computadora. La llave se queda en el llavero de su sistema. Desde otra, ymd pide el permiso otra vez y cambia la llave, y la primera deja de poder crear salas hasta que se conecte de nuevo.

## Tu privacidad

- **Cloudflare no puede oírlos ni leerlos.** La voz, la letra, los nombres y los puntos van cifrados de un ymd a otro.
- **Sí ve que se conectaron.** Quien entra a una sala se conecta al servidor de quien la creó. Ese servidor y Cloudflare ven su dirección IP, las horas y cuánto se manda. El servidor que instala ymd no lo guarda ni lo anota, pero está en la cuenta de esa persona. Entra solo con la invitación de alguien que conoces.
- **La invitación lleva el nombre de tu servidor**, que termina en `workers.dev`. Cloudflare lo forma con el de tu cuenta, y ahí puede salir tu nombre o parte de tu correo. Lo ve quien reciba la invitación.
- **La clave va en la invitación.** Quien la consiga puede tocar la puerta, y no entra hasta que lo dejen. Mándala en un chat privado, no en un lugar público.
- **Te oyen los de la sala, y nadie más.** Solo mientras cantas: **Probar** el micrófono no manda nada. Cualquiera de ellos podría grabarte, como en una llamada, y ymd no puede evitarlo ni avisarte.
- **Qué más reciben los demás:** tu nombre, qué personaje de la galería usas y tus puntos. Si creas la sala, también el título de la canción, de qué sitio es y su letra, con tus correcciones.
- **ymd no se conecta a nada de esto** hasta que creas una sala o entras en una. No pasa por el proxy de **Ajustes → Red**.

### El permiso de Cloudflare

El permiso que pide ymd es amplio: deja cambiar todos los servidores de tu cuenta, que Cloudflare llama _Workers_, y los de otras cuentas en las que participes. Cloudflare [no tiene uno](https://developers.cloudflare.com/workers/authorization/workers/) que deje crear un servidor y no toque los demás.

ymd lo usa para montar el suyo, `ymd-rooms`, y no toca otros. No lo guarda. Pero quien tuviera ese texto podría usarlo hasta que lo borres, y uno que copiaste solo lo puedes borrar tú.

**Para comprobar que ya no está**, abre [My Profile → API Tokens](https://dash.cloudflare.com/profile/api-tokens) en Cloudflare. No debe salir ninguno llamado **ymd**. Si sale, bórralo: tu sala no lo necesita.

## Si algo falla

El aviso dice qué pasó. Los errores de las salas están en [Solución de problemas](/solucion-de-problemas/#salas-de-karaoke).
