import { useState, useEffect } from "react";
import type { Settings as OrynAppSettings } from "@oryn/js";
import {
	getOrynAppSettings,
	updateOrynAppSettings,
} from "@/lib/actions/get-oryn-app-settings";
import { Settings as PipeSettingsFromTypes } from "@/lib/types";
import { settingsStore, PipeSettings } from "@/lib/store/settings-store";

export function useSettings() {
	const [settings, setSettings] =
		useState<Partial<OrynAppSettings> | null>(
			settingsStore.getStore().globalSettings,
		);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadSettings = async () => {
			setLoading(true);
			await settingsStore.loadGlobalSettings();
			setLoading(false);
		};

		loadSettings();

		const unsubscribe = settingsStore.subscribe(() => {
			setSettings(settingsStore.getStore().globalSettings);
		});

		return () => {
			unsubscribe();
		};
	}, []);

	const updateSettings = async (
		newSettings: Partial<OrynAppSettings>,
	) => {
		return settingsStore.updateGlobalSettings(newSettings);
	};

	return { settings, updateSettings, loading };
}
