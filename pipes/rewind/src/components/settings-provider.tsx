"use client";

import {
	getOrynAppSettings,
	updateOrynAppSettings,
} from "@/lib/actions/get-oryn-app-settings";
import { Settings } from "@oryn/js";
import { createContext, ReactNode, useEffect, useState } from "react";

export const SettingsContext = createContext<{
	settings: Partial<Settings> | null;
	loading: boolean;
	updateSettings: (value: Partial<Settings>) => Promise<boolean>;
} | null>(null);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
	const [settings, setSettings] = useState<Partial<Settings> | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		loadSettings();
		console.log("fetched");
	}, []);

	const loadSettings = async () => {
		try {
			// Load oryn app settings
			const orynSettings = await getOrynAppSettings();

			// Merge everything together
			setSettings({
				...orynSettings,
			});
		} catch (error) {
			console.error("failed to load settings:", error);
		} finally {
			setLoading(false);
		}
	};

	const updateSettings = async (orynAppSettings: Partial<Settings>) => {
		try {
			// Update oryn settings if provided
			if (orynAppSettings) {
				await updateOrynAppSettings({
					...settings,
					...orynAppSettings,
				});
			}

			// Update state with everything
			setSettings({
				...orynAppSettings,
			});
			return true;
		} catch (error) {
			console.error("failed to update settings:", error);
			return false;
		}
	};

	return (
		<SettingsContext.Provider value={{ settings, loading, updateSettings }}>
			{children}
		</SettingsContext.Provider>
	);
};
