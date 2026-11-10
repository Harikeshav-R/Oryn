"use server";

import { pipe } from "@oryn/js";
import type { Settings as OrynAppSettings } from "@oryn/js";

export async function getOrynAppSettings() {
  return await pipe.settings.getAll();
}

export async function updateOrynAppSettings(
  newSettings: Partial<OrynAppSettings>
) {
  return await pipe.settings.update(newSettings);
}
