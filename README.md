# ymd-web

La web y la documentación de [ymd](https://github.com/Sakuori/ymd), en español e inglés: **<https://ymd.galexbh.dev>**.

Está hecha con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build). Las páginas de la guía son Markdown, en `src/content/docs/` (las inglesas en `en/`, con los mismos nombres de archivo); la portada, la descarga, los add-ons y las novedades están en `src/views/`.

## Qué toma de ymd

`pnpm sync` descarga el código de la última versión **publicada** de ymd y saca de ahí lo que comparten: colores, marca, imágenes y textos de los add-ons, tamaños, instaladores con su SHA-256, novedades y la demostración. No se sube al repositorio ni se edita aquí. Para otra versión: `YMD_TAG=v0.16.0 pnpm sync`.

## Desarrollo

Hace falta Node 24 y pnpm.

```sh
pnpm install
pnpm sync              # una vez, y cuando salga otra versión de ymd
pnpm dev               # http://localhost:4321
pnpm build             # compila en dist/ y revisa los enlaces internos
pnpm serve             # lo compilado, en http://127.0.0.1:4322, como en GitHub Pages
pnpm test              # tests de los scripts y del contrato con la extensión
pnpm e2e               # Playwright sobre dist/: compila antes
pnpm check:published   # compara tamaños e instaladores con lo publicado
pnpm format            # oxfmt
pnpm pictures          # rehace las capturas de la app y las tarjetas para compartir
```

La primera vez, `pnpm exec playwright install chromium`.

## Reglas

- **Sin terceros:** ninguna página pide nada a otro servidor, y cada una lleva su política de contenido (`scripts/lib/policy.mjs`). La demostración va en un marco aislado, sin red.
- **Los colores salen de `tokens.css`** de ymd, en claro y oscuro.
- **Los dos idiomas a la vez**, con los textos reales de la app.
- **Un cambio visible en ymd lleva un PR en cada repositorio.** El de aquí se fusiona al publicar la versión.

## Publicación

`site.yml` prueba cada PR y publica en GitHub Pages lo que llega a `main`. También se lanza a mano, como último paso de cada versión de ymd, y una revisión diaria publica si falta la última.

Los diagramas de `desarrollo/` se explican en [diagrams/README.md](diagrams/README.md).
