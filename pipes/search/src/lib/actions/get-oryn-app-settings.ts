"use server";

import { pipe } from "@oryn/js";
import type { Settings as OrynAppSettings } from "@oryn/js";
import { type PipeSettings } from "@/lib/hooks/use-settings";

export async function getOrynAppSettings() {
	return await pipe.settings.getAll();
}

export async function updateOrynAppSettings(
	newSettings: Partial<OrynAppSettings>,
) {
	return await pipe.settings.update(newSettings);
}

export async function updatePipeSettings(
	pipeName: string,
	newSettings: Partial<PipeSettings>,
) {
	return await pipe.settings.updateNamespaceSettings(pipeName, newSettings);
}
