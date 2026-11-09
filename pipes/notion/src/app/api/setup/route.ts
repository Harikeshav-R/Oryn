import { NextResponse } from "next/server";
import { automateNotionSetup } from "@/lib/notion/setup";
import { getOrynAppSettings } from "@/lib/actions/get-oryn-app-settings";

export async function GET() {
	try {
		const settings = (await getOrynAppSettings())["customSettings"]![
			"notion"
		];

		if (!settings.workspace) {
			return NextResponse.json(
				{ error: "Please provide workspace name" },
				{ status: 404 },
			);
		}

		const credentials = await automateNotionSetup(settings?.workspace);
		return NextResponse.json(credentials);
	} catch (error) {
		console.log(error);
		return NextResponse.json(
			{ error: "Failed to setup Notion" },
			{ status: 500 },
		);
	}
}
