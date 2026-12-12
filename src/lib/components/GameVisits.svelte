<script lang="ts">
	import IconChartBar from "~icons/tabler/chart-bar";
	import { gameVisits } from "#lib/gameVisits.ts";
	import type { RobloxGame } from "#lib/data/experience.ts";

	let { game }: { game: RobloxGame } = $props();

	const current: number | undefined = $derived($gameVisits.get(game.universeId));
	const visits: number = $derived(current ?? game.visits);
</script>

<span class="inline-flex items-center gap-1.5 tabular-nums">
	<IconChartBar aria-hidden="true" class="size-4 shrink-0" />
	<span>{visits.toLocaleString("en-US")}{current === undefined ? "+" : ""} total visits</span>
</span>
