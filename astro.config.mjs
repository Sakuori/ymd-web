// ymd's website: pages of its own, and a guide built with Starlight. Published to GitHub Pages at
// https://ymd.galexbh.dev. `pnpm sync` first: it brings what the site shares with the app.
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import { policy } from "./scripts/lib/policy.mjs";

export default defineConfig({
  site: "https://ymd.galexbh.dev",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "ymd",
      description:
        "Documentación de ymd, la aplicación de escritorio para descargar video y audio con yt-dlp.",
      favicon: "/favicon.svg",
      disable404Route: true,
      editLink: { baseUrl: "https://github.com/Sakuori/ymd-web/edit/main/" },
      lastUpdated: true,
      defaultLocale: "root",
      locales: {
        root: { label: "Español", lang: "es" },
        en: { label: "English", lang: "en" },
      },
      customCss: ["./src/styles/starlight.css"],
      components: {
        Header: "./src/components/starlight/Header.astro",
        Footer: "./src/components/starlight/Footer.astro",
        MobileMenuFooter: "./src/components/starlight/MobileMenuFooter.astro",
        ThemeProvider: "./src/components/ThemeScript.astro",
      },
      // Themes and sizes the embedded Archify diagrams (public/diagramas/).
      head: [{ tag: "script", attrs: { src: "/diagramas/embed.js", defer: true } }],
      plugins: [
        starlightLinksValidator({
          errorOnInconsistentLocale: true,
          // pages of the site's own, checked by tests/links.spec.ts
          exclude: ["/novedades/**", "/en/novedades/**", "/add-ons/**", "/en/add-ons/**"],
        }),
      ],
      sidebar: [
        {
          label: "Guía",
          translations: { en: "Guide" },
          items: [
            "guia/instalacion",
            "guia/primer-uso",
            "guia/descargar",
            "guia/catalogo",
            "guia/transcribir",
            "guia/separar",
            "guia/karaoke",
            "guia/personajes",
            "guia/escenarios",
            "guia/salas",
            "guia/telegram",
            "guia/portapapeles",
            "guia/red",
            "guia/apariencia-e-idioma",
            "guia/actualizaciones",
          ],
        },
        {
          label: "Cookies y cuentas",
          translations: { en: "Cookies and accounts" },
          items: [
            "cookies/por-que",
            "cookies/extension",
            "cookies/navegador",
            "cookies/cuentas",
            "cookies/privacidad-extension",
          ],
        },
        "dependencias",
        "solucion-de-problemas",
        {
          label: "Desarrollo",
          translations: { en: "Development" },
          collapsed: true,
          items: [
            "desarrollo/contribuir",
            "desarrollo/arquitectura",
            "desarrollo/tests-y-ci",
            "desarrollo/releases",
            "desarrollo/puente-de-cookies",
            "desarrollo/casos-de-borde",
          ],
        },
      ],
    }),
    policy(),
  ],
});
