import { readable, type Readable } from "svelte/store";
import { games, type Game } from "#lib/data/experience.ts";

const universeIds: Set<number> = new Set(
	games.flatMap((game: Game): number[] => ("universeId" in game ? [game.universeId] : [])),
);

type Visits = ReadonlyMap<number, number>;

function isCount(value: unknown): value is number {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function parseVisits(payload: unknown): Visits {
	const result: Map<number, number> = new Map();

	if (!payload || typeof payload !== "object" || !("data" in payload) || !Array.isArray(payload.data)) {
		return result;
	}

	const rows: unknown[] = payload.data;
	for (const row of rows) {
		if (!row || typeof row !== "object" || !("id" in row) || !("visits" in row)) {
			continue;
		}

		if (isCount(row.id) && universeIds.has(row.id) && isCount(row.visits)) {
			result.set(row.id, row.visits);
		}
	}

	return result;
}

export const gameVisits: Readable<Visits> = readable<Visits>(new Map(), (set) => {
	if (typeof document === "undefined" || !universeIds.size) {
		return;
	}

	const controller: AbortController = new AbortController();
	const timeout: number = window.setTimeout(() => controller.abort(), 10_000);
	const url: string = "https://games.roproxy.com/v1/games?universeIds=" + [...universeIds].join(",");

	async function loadVisits(): Promise<void> {
		try {
			const response: Response = await fetch(url, {
				signal: controller.signal,
				credentials: "omit",
				referrerPolicy: "no-referrer",
			});

			if (response.ok) {
				set(parseVisits(await response.json()));
			}
		} catch {
			// Keep the verified totals rendered with the page when the proxy is unavailable.
			set(new Map());
		} finally {
			window.clearTimeout(timeout);
		}
	}

	void loadVisits();
	return () => controller.abort();
});
