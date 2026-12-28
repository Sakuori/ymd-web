import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../generated/addons/*.webp", {
  eager: true,
});

/** A picture of the app's add-ons, by its file name. */
export function cover(name: string): ImageMetadata {
  const file = files[`../generated/addons/${name}.webp`];
  if (!file) throw new Error(`ymd has no picture called ${name}`);
  return file.default;
}
