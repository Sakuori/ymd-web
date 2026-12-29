import release from "../generated/release.json";

export type Lang = "es" | "en";
export type System = "windows" | "linux" | "macos";
export const SYSTEMS: System[] = ["windows", "linux", "macos"];

export const REPO = "https://github.com/Sakuori/ymd";
export const { tag, commit, installers, addons: sizes, texts } = release;
export const version = tag.slice(1);

/** Address of a page in a language: Spanish at the root, English under `/en/`. */
export const to = (lang: Lang, path: string) => (lang === "en" ? `/en${path}` : path);
/** The same page in the other language. Every page exists in both, with the same name. */
export const other = (lang: Lang, path: string) =>
  lang === "en" ? path.replace(/^\/en(?=\/)/, "") || "/" : `/en${path}`;

const LOCALE = { es: "es", en: "en-US" };

/** `5,3 MiB`, with the units and decimals the app uses. */
export function size(bytes: number, lang: Lang): string {
  const mib = bytes / 1024 ** 2;
  const digits = mib < 100 ? 1 : 0;
  return `${mib.toLocaleString(LOCALE[lang], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} MiB`;
}

/** `27 dic 2026` */
export function day(iso: string, lang: Lang): string {
  const parts = new Intl.DateTimeFormat(LOCALE[lang], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${iso}T00:00:00Z`));
  const get = (type: string) => parts.find((p) => p.type === type)?.value.replace(".", "") ?? "";
  return `${get("day")} ${get("month")} ${get("year")}`;
}

export type AddonId = "transcriber" | "translator" | "separator" | "karaoke" | "telegram";
interface Addon {
  id: AddonId;
  slug: string;
  /** Version of ymd that brought it: a system whose installer is older does not have it. */
  since?: string;
  /** The systems it is made for, when they are not all. */
  systems?: System[];
  guide: string;
  /** File names in `src/generated/addons`, by the app's own names of its features. */
  pictures: Record<string, string>;
}
const every: Addon[] = [
  {
    id: "transcriber",
    slug: "transcriptor",
    since: "0.13.0",
    guide: "/guia/transcribir/",
    pictures: { captions: "transcriber-subtitles", offline: "transcriber-private" },
  },
  {
    id: "translator",
    slug: "traductor",
    since: "0.15.0",
    guide: "/guia/transcribir/",
    pictures: { captions: "translator-languages", offline: "translator-private" },
  },
  {
    id: "separator",
    slug: "separador",
    since: "0.16.0",
    guide: "/guia/separar/",
    pictures: { captions: "separator-outputs", offline: "separator-private" },
  },
  {
    id: "karaoke",
    slug: "karaoke",
    systems: ["windows", "linux"],
    guide: "/guia/karaoke/",
    pictures: { captions: "karaoke-lyrics", offline: "karaoke-private" },
  },
  {
    id: "telegram",
    slug: "telegram",
    since: "0.17.0",
    guide: "/guia/telegram/",
    pictures: {
      phone: "telegram-share",
      catalog: "telegram-catalog",
    },
  },
];
/** Those that the published version of ymd has. */
export const ADDONS = every.filter(({ id }) => id in texts.es.names);

/** Negative when `a` is older than `b`. */
export function compare(a: string, b: string): number {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

/** The systems it is made for and whose latest installer brings it. */
export const systemsWith = ({ since = "0.0.0", systems = SYSTEMS }: Addon) =>
  systems.filter((system) => compare(installers[system][0].version, since) >= 0);
