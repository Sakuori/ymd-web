import type { Lang } from "./site";

// The site's own words. What the app already says (its labels, the add-ons) comes from the app.
const es = {
  nav: {
    label: "Sitio",
    guide: "Guía",
    addons: "Add-ons",
    news: "Novedades",
    demo: "Probar ymd",
    download: "Descargar",
    menu: "Menú",
    close: "Cerrar",
    home: "ymd, inicio",
    skip: "Saltar al contenido",
    language: "English",
    dark: "Cambiar a tema oscuro",
    light: "Cambiar a tema claro",
  },
  systems: { windows: "Windows", linux: "Linux", macos: "Mac" },
  runsOn: {
    windows: "Windows 10 y 11, de 64 bits",
    linux: "Linux de 64 bits",
    macos: "macOS 11 o posterior, con Apple Silicon o Intel",
  },
  and: "y",
  home: {
    title: "ymd: guarda video y música en tu computadora",
    description:
      "Pega un enlace, guarda el video o el audio en tu computadora y encuéntralo en tu catálogo. Gratis y de código abierto, para Windows, Linux y Mac.",
    headline: ["Tus videos y tu música.", "Guardados y a mano."],
    lead: "Pega un enlace, guarda el video o el audio en tu computadora y encuéntralo en tu catálogo.",
    tray: "Una bandeja de vidrio violeta con tres fichas: un video, un audio y un texto",
    free: "Gratis. Para Windows, Linux y Mac.",
    also: "Gratis. También para",
    receive: "Pega el enlace y elige",
    receiveText:
      "Ves la duración, la calidad y la carpeta antes de bajar nada. Después puedes pausar, seguir más tarde o traerte una lista entera.",
    receiveAlt: "Pantalla Recibir de ymd: la ficha de un video y dos descargas",
    try: "Probar ymd en el navegador",
    catalog: "Encuéntralo cuando haga falta",
    catalogText:
      "Cada archivo queda anotado con su número, su fecha y su carpeta. Búscalo por título, enlace o carpeta, y ábrelo desde ahí.",
    catalogAlt: "Pantalla Catálogo de ymd: una lista de archivos con número, fecha y tamaño",
    addons: "Haz más con lo que ya guardaste",
    addonsText:
      "Los add-ons son opcionales y se quitan cuando quieras. Trabajan en tu equipo: solo salen los archivos que mandas por Telegram y tu voz, si cantas en línea.",
    private: "Lo tuyo se queda en tu equipo",
    facts: [
      ["Sin cuenta y sin estadísticas", "ymd no pide registrarte ni mide lo que haces."],
      [
        "Las cookies son opcionales",
        "Solo hacen falta para los videos que piden tu sesión. ymd guarda su copia cifrada y la borras cuando quieras.",
      ],
      [
        "Las contraseñas, en el llavero",
        "Las guarda tu sistema. No pasan por el disco ni por los argumentos de ningún programa.",
      ],
      [
        "Nada sin comprobar",
        "yt-dlp, FFmpeg y Node.js se instalan en tu carpeta de usuario después de verificar su suma SHA-256.",
      ],
    ],
    get: "Descarga ymd",
  },
  download: {
    title: "Descargar ymd",
    description:
      "El instalador más reciente de ymd para Windows, Linux y Mac, con su tamaño y su suma SHA-256.",
    lead: "Gratis y de código abierto. Las versiones siguientes llegan desde la propia app.",
    button: "Descargar para",
    any: "Descargar ymd",
    choose: "Tu sistema",
    for: "para",
    file: "Descargar",
    kind: { exe: "Instalador", AppImage: "AppImage", deb: "Paquete .deb", dmg: "Imagen .dmg" },
    published: "Publicada el",
    older:
      "Es la última versión con instalador para Mac. Windows y Linux van por la {version}; la de Mac llegará cuando podamos compilarla.",
    phone:
      "ymd es para computadora. Abre esta página en la tuya, o mira cómo es en las capturas de la portada.",
    sum: "SHA-256",
    first: "La primera vez que lo abras",
    steps: {
      windows:
        "El instalador no tiene firma de código, así que Windows puede mostrar «Windows protegió su PC». Elige Más información y luego Ejecutar de todas formas.",
      linux:
        "Al AppImage dale permiso de ejecución con chmod +x. El .deb se instala con sudo apt install seguido de la ruta del archivo.",
      macos:
        "Abre el .dmg y arrastra ymd a Aplicaciones. FFmpeg se instala aparte: Dependencias te muestra el comando.",
    },
    guide: "Ver la guía de instalación",
    check: "Comprobar el archivo",
    checkText:
      "Compara la suma SHA-256 del archivo que bajaste con la de esta página. Si son iguales, llegó completo y sin cambios.",
    all: "Todas las versiones en GitHub",
  },
  demo: {
    title: "Probar ymd en el navegador",
    description: "La interfaz real de ymd con datos de ejemplo. No descarga nada.",
    lead: "Es la interfaz real, con archivos inventados. No descarga nada ni sale de esta página.",
    open: "Abrir la demostración",
    close: "Cerrar la demostración",
    notice: "Demostración con datos inventados: no descarga nada.",
    hint: "Escribe cualquier enlace en Recibir y pulsa Descargar.",
    frame: "Demostración de ymd",
    script: "Para abrirla, activa JavaScript en el navegador.",
    small:
      "La demostración necesita una pantalla más ancha. En una computadora se abre aquí mismo; mientras tanto, así se ve.",
  },
  addons: {
    title: "Add-ons",
    description:
      "Funciones que puedes sumar a ymd: transcribir, traducir, separar la voz de la música, cantar y pedir descargas desde tu teléfono.",
    lead: "Funciones que puedes sumar a ymd y quitar cuando quieras. Trabajan en tu equipo: solo salen los archivos que mandas por Telegram y tu voz, si cantas en línea.",
    about: "Qué hace",
    how: "Cómo se usa",
    facts: "Datos",
    size: "Descarga",
    perLanguage: "{size}, más cada idioma",
    best: "{size}, y {best} más si eliges Mejor",
    builtIn: "Ninguna: ya viene en ymd",
    internet: "Internet",
    online: {
      telegram: "Los enlaces y los archivos pasan por los servidores de Telegram",
      karaoke: "Para buscar letras, personajes y escenarios, y para cantar en línea",
    },
    languages: "Idiomas",
    model: "Modelo",
    needs: "También necesita",
    systems: "Sistemas",
    noMac:
      "La última versión con instalador para Mac es la {version}, que todavía no trae este add-on.",
    notForMac: "Este add-on todavía no está para Mac.",
    guide: "Leer la guía",
    all: "Todos los add-ons",
  },
  news: {
    title: "Novedades",
    description: "Qué trajo cada versión de ymd.",
    lead: "Qué trajo cada versión de ymd.",
    latest: "Última",
    spanish: "",
    one: "ymd {version}",
    oneDescription: "Qué cambió en ymd {version}.",
    all: "Todas las versiones",
    newer: "Más nueva",
    older: "Anterior",
  },
  missing: {
    title: "Aquí no hay nada archivado",
    text: "La página que buscas se movió o nunca existió.",
    home: "Ir al inicio",
    guide: "Abrir la guía",
  },
  footer: {
    label: "Pie de página",
    help: "Solución de problemas",
    develop: "Desarrollo",
    privacy: "Privacidad de la extensión",
    code: "Código en GitHub",
    note: "ymd usa yt-dlp y FFmpeg. Descarga solo lo que tengas derecho a guardar.",
  },
};

const en: typeof es = {
  nav: {
    label: "Site",
    guide: "Guide",
    addons: "Add-ons",
    news: "What's new",
    demo: "Try ymd",
    download: "Download",
    menu: "Menu",
    close: "Close",
    home: "ymd, home",
    skip: "Skip to content",
    language: "Español",
    dark: "Switch to dark theme",
    light: "Switch to light theme",
  },
  systems: { windows: "Windows", linux: "Linux", macos: "Mac" },
  runsOn: {
    windows: "64-bit Windows 10 and 11",
    linux: "64-bit Linux",
    macos: "macOS 11 or later, on Apple Silicon or Intel",
  },
  and: "and",
  home: {
    title: "ymd: save video and music on your computer",
    description:
      "Paste a link, save the video or the audio on your computer and find it in your catalog. Free and open source, for Windows, Linux and Mac.",
    headline: ["Your videos and your music.", "Saved and within reach."],
    lead: "Paste a link, save the video or the audio on your computer and find it in your catalog.",
    tray: "A violet glass tray with three cards: a video, an audio and a text",
    free: "Free. For Windows, Linux and Mac.",
    also: "Free. Also for",
    receive: "Paste the link and choose",
    receiveText:
      "You see the length, the quality and the folder before anything downloads. Then you can pause, resume later or bring a whole playlist.",
    receiveAlt: "The Receive screen of ymd: the card of a video and two downloads",
    try: "Try ymd in the browser",
    catalog: "Find it when you need it",
    catalogText:
      "Every file is noted down with its number, its date and its folder. Search by title, link or folder, and open it from there.",
    catalogAlt: "The Catalog screen of ymd: a list of files with number, date and size",
    addons: "Do more with what you saved",
    addonsText:
      "Add-ons are optional and you can remove them at any time. They work on your computer: only the files you send through Telegram leave it, and your voice if you sing online.",
    private: "What is yours stays on your computer",
    facts: [
      ["No account, no statistics", "ymd does not ask you to sign up or measure what you do."],
      [
        "Cookies are optional",
        "They are only needed for videos that ask for your session. ymd keeps its copy encrypted and you can delete it at any time.",
      ],
      [
        "Passwords in the keychain",
        "Your system keeps them. They never reach the disk or the arguments of any program.",
      ],
      [
        "Nothing unchecked",
        "yt-dlp, FFmpeg and Node.js are installed in your user folder after their SHA-256 sum is verified.",
      ],
    ],
    get: "Download ymd",
  },
  download: {
    title: "Download ymd",
    description:
      "The latest ymd installer for Windows, Linux and Mac, with its size and SHA-256 sum.",
    lead: "Free and open source. Later versions arrive from the app itself.",
    button: "Download for",
    any: "Download ymd",
    choose: "Your system",
    for: "for",
    file: "Download",
    kind: { exe: "Installer", AppImage: "AppImage", deb: ".deb package", dmg: ".dmg image" },
    published: "Published on",
    older:
      "This is the last version with a Mac installer. Windows and Linux are on {version}; the Mac one will come when we can build it.",
    phone:
      "ymd is for computers. Open this page on yours, or see it in the pictures on the home page.",
    sum: "SHA-256",
    first: "The first time you open it",
    steps: {
      windows:
        "The installer is not code signed, so Windows may show “Windows protected your PC”. Choose More info and then Run anyway.",
      linux:
        "Make the AppImage executable with chmod +x. The .deb installs with sudo apt install followed by the path of the file.",
      macos:
        "Open the .dmg and drag ymd to Applications. FFmpeg is installed separately: Dependencies shows you the command.",
    },
    guide: "See the installation guide",
    check: "Check the file",
    checkText:
      "Compare the SHA-256 sum of the file you downloaded with the one on this page. If they match, it arrived whole and unchanged.",
    all: "Every version on GitHub",
  },
  demo: {
    title: "Try ymd in the browser",
    description: "The real interface of ymd with sample data. It downloads nothing.",
    lead: "This is the real interface, with made-up files. It downloads nothing and never leaves this page.",
    open: "Open the demo",
    close: "Close the demo",
    notice: "Demo with made-up data: it downloads nothing.",
    hint: "Type any link in Receive and press Download.",
    frame: "Demo of ymd",
    script: "To open it, turn on JavaScript in your browser.",
    small:
      "The demo needs a wider screen. On a computer it opens right here; meanwhile, this is how it looks.",
  },
  addons: {
    title: "Add-ons",
    description:
      "Features you can add to ymd: transcribe, translate, split voice from music, sing and ask for downloads from your phone.",
    lead: "Features you can add to ymd and remove at any time. They work on your computer: only the files you send through Telegram leave it, and your voice if you sing online.",
    about: "What it does",
    how: "How to use it",
    facts: "Facts",
    size: "Download",
    perLanguage: "{size}, plus each language",
    best: "{size}, and {best} more if you choose Best",
    builtIn: "None: it comes with ymd",
    internet: "Internet",
    online: {
      telegram: "The links and the files go through Telegram's servers",
      karaoke: "To look for lyrics, characters and stages, and to sing online",
    },
    languages: "Languages",
    model: "Model",
    needs: "It also needs",
    systems: "Systems",
    noMac:
      "The last version with a Mac installer is {version}, which does not have this add-on yet.",
    notForMac: "This add-on is not for Mac yet.",
    guide: "Read the guide",
    all: "All add-ons",
  },
  news: {
    title: "What's new",
    description: "What each version of ymd brought.",
    lead: "What each version of ymd brought.",
    latest: "Latest",
    spanish: "These notes are written in Spanish only.",
    one: "ymd {version}",
    oneDescription: "What changed in ymd {version}.",
    all: "Every version",
    newer: "Newer",
    older: "Older",
  },
  missing: {
    title: "Nothing filed here",
    text: "The page you are looking for has moved or never existed.",
    home: "Go to the home page",
    guide: "Open the guide",
  },
  footer: {
    label: "Footer",
    help: "Troubleshooting",
    develop: "Development",
    privacy: "Extension privacy",
    code: "Code on GitHub",
    note: "ymd uses yt-dlp and FFmpeg. Download only what you have the right to keep.",
  },
};

export const ui: Record<Lang, typeof es> = { es, en };
/** Puts values in a text: `fill("ymd {version}", { version })`. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
