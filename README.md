<div align="center">

<h1>ymd-web</h1>

<p><strong>The website and documentation of ymd.</strong><br>In English and Spanish.</p>

[![Site](https://github.com/Sakuori/ymd-web/actions/workflows/site.yml/badge.svg?branch=main)](https://github.com/Sakuori/ymd-web/actions/workflows/site.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Built with Starlight](https://img.shields.io/badge/built%20with-Starlight-5b3fc4)](https://starlight.astro.build)

[**Visit the site**](https://ymd.galexbh.dev/en/) ·
[Development](#development) ·
[ymd](https://github.com/Sakuori/ymd)

[![Your videos and your music. Saved and within reach.](public/share-en.png)](https://ymd.galexbh.dev/en/)

</div>

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), and published on GitHub Pages.

## Where things are

| Path                | Contents                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/content/docs/` | The guide, in Markdown. English is in `en/`, with the same file names as Spanish.                                 |
| `src/views/`        | The home, download, demo, add-on and release pages.                                                               |
| `scripts/`          | What is taken from ymd, the screenshots and the checks against the published files.                               |
| `diagrams/`         | The sources of the diagrams in the development pages, with [how to update them](diagrams/README.md) (in Spanish). |
| `tests/`            | The Playwright tests, which run on the built site.                                                                |

## What it takes from ymd

`pnpm sync` downloads the source of the latest **published** version of ymd and takes what they share: colors, brand, the pictures and texts of the add-ons, sizes, installers with their SHA-256, release notes and the demo. None of it is committed or edited here. For another version, run `YMD_TAG=v0.16.0 pnpm sync`.

## Development

You need Node 24 and pnpm.

```sh
pnpm install
pnpm sync              # once, and whenever there is a new version of ymd
pnpm dev               # http://localhost:4321
```

| Command                | What it does                                                                              |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| `pnpm build`           | Builds into `dist/` and checks the internal links                                         |
| `pnpm serve`           | Serves the build at `http://127.0.0.1:4322`, as GitHub Pages does                         |
| `pnpm test`            | Tests the scripts and the contract with the extension                                     |
| `pnpm e2e`             | Runs Playwright on `dist/`, so build first. Once: `pnpm exec playwright install chromium` |
| `pnpm check:published` | Compares sizes and installers with the published ones                                     |
| `pnpm format`          | Formats with oxfmt                                                                        |
| `pnpm pictures`        | Takes the screenshots of the app again, and the cards for sharing                         |

## Rules

- **No third parties.** No page asks another server for anything, and each one carries its content security policy (`scripts/lib/policy.mjs`). The demo runs in an isolated frame, without network.
- **Colors come from ymd's `tokens.css`**, in light and dark.
- **Both languages change together**, with the real labels of the app.
- **A visible change in ymd means a PR in each repository.** The one here is merged when the version is published.

## Publishing

`site.yml` tests every PR and publishes what reaches `main`. It is also run by hand as the last step of each ymd release, and a daily run publishes if the latest version is missing.

## License

[MIT](LICENSE).
