import type { Lang } from "@/types";

/**
 * URLs and hreflang clusters for the localized project pages (Agent Store,
 * GEO Journal). Same convention as the jurisdiction pages: the legacy root
 * URL /store/ and /geo/ serves the projects' home language (Russian), every
 * other language lives at /{lang}/store/ and /{lang}/geo/.
 */

const LEGACY_LANG = { store: "ru", geo: "ru" } as const;

export type ProjectPage = keyof typeof LEGACY_LANG;

export function projectHref(page: ProjectPage, lang: Lang): string {
  return LEGACY_LANG[page] === lang ? `/${page}/` : `/${lang}/${page}/`;
}

/** Full hreflang cluster (8 languages incl. the legacy root URL), absolute. */
export function clusterLangsProject(page: ProjectPage): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of ["en", "ru", "vi", "ko", "ja", "id", "es", "pt"] as Lang[]) {
    out[lang] = `https://regkits.com${projectHref(page, lang)}`;
  }
  return out;
}

/** The seven languages served under /{lang}/{page}/ (legacy lang excluded). */
export const PROJECT_LOCALIZED_LANGS: ReadonlyArray<Lang> = (
  ["en", "ru", "vi", "ko", "ja", "id", "es", "pt"] as Lang[]
).filter((l) => l !== LEGACY_LANG.store);

export const PROJECT_TOOLS: ReadonlyArray<string> = [
  "ai-label",
  "chatbot-disclosure",
  "deadline-calculator",
];
