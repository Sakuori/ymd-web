import { getCollection } from "astro:content";
import { compare } from "./site";

/** Published versions, newest first. */
export const changelog = async () =>
  (await getCollection("changelog")).sort((a, b) => compare(b.data.version, a.data.version));

export const versionPaths = async () =>
  (await changelog()).map(({ data: { version } }) => ({ params: { version }, props: { version } }));
