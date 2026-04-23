import "server-only";

import type { Locale } from "./config";

// Lazy-load each dictionary so only the active locale is bundled per request.
const dictionaries = {
  en: () =>
    import("../../dictionaries/en.json").then((module) => module.default),
  uk: () =>
    import("../../dictionaries/uk.json").then((module) => module.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["en"]>>;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
