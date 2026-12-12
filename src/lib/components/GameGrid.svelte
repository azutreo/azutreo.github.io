<script lang="ts">
	import type { Game } from "#lib/data/experience.ts";
	import GameIcon from "./GameIcon.svelte";
	import GameLink from "./GameLink.svelte";
	import GameVisits from "./GameVisits.svelte";

	let { games }: { games: Game[] } = $props();
</script>

<ul role="list" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
	{#each games as game (game.url ?? game.name)}
		<li class="flex min-w-0 flex-col gap-4 rounded-xl bg-surface p-4 wrap-anywhere xl:p-5">
			<div class="flex items-start gap-4">
				<GameIcon item={game} class="size-20 rounded-lg text-3xl xl:size-24" />
				<div class="min-w-0">
					<h3 class="font-display text-lg leading-tight font-bold tracking-tight">
						{#if game.url !== undefined}
							<GameLink name={game.name} url={game.url} />
						{:else}
							{game.name}
						{/if}
					</h3>
					<p class="mt-1 text-sm text-muted">
						{#if game.url !== undefined}
							by <GameLink {...game.publisher} isPublisher />
						{:else}
							{game.studio}
						{/if}
					</p>
					<p class="mt-2 text-sm font-medium text-accent">{game.role}</p>
				</div>
			</div>
			{#if game.url !== undefined}
				<div class="mt-auto border-t border-border pt-3 text-sm text-muted">
					<GameVisits {game} />
				</div>
			{/if}
		</li>
	{/each}
</ul>
