// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const appRoot = fileURLToPath(new URL("../../", import.meta.url));
export const gtConfig = JSON.parse(readFileSync(new URL("../../gt.config.json", import.meta.url), "utf8"));

export function localizationMode(value = process.env.ORYN_I18N_MODE) {
  const mode = value ?? "off";
  if (!["off", "cached", "generate"].includes(mode)) {
    throw new Error(`Invalid ORYN_I18N_MODE: ${mode}`);
  }
  return mode;
}

// Changes to this brief invalidate translations, including native messages.
// Native adapters supply this as keyed context. Configure the GT project's
// shared translation instructions with the same brief before the first run.
export const translationPolicy = {
  revision: 2,
  context: "Oryn desktop interface. Use concise, clear interface language. Keep oryn, product names, brands, keyboard shortcuts, paths, and technical identifiers unchanged. Preserve placeholders and rich-text structure. In Japanese use natural, concise interface labels and polite desu/masu wording for explanatory sentences. Avoid literal English phrasing and unnecessary pronouns. Never translate user content, recorded content, transcripts, AI responses, or executable prompts.",
};
