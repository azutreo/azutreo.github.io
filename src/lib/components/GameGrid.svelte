<script lang="ts">
	import type { Game } from "#lib/data/experience.ts";
	import GameIcon from "./GameIcon.svelte";

	let { games }: { games: Game[] } = $props();
</script>

<ul role="list" class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
	{#each games as game (game.studio + game.name)}
		<li
			class={[
				"group relative flex flex-col overflow-hidden rounded-md border border-border bg-surface",
				game.url && "focus-within:border-accent hover:border-accent",
			]}
		>
			<GameIcon item={game} class="aspect-square w-full text-3xl" />
			<div class="flex min-w-0 flex-col gap-1 p-3 wrap-anywhere sm:p-4">
				<h3 class="leading-snug font-semibold">
					{#if game.url}
						<a
							class="after:absolute after:inset-0 group-hover:text-accent focus-visible:text-accent focus-visible:outline-none"
							href={game.url}
							rel="noopener"
							target="_blank"
						>
							{game.name}
						</a>
					{:else}
						{game.name}
					{/if}
				</h3>
				{#if game.role}
					<p class="text-sm font-medium text-accent">{game.role}</p>
				{/if}
				<p class="text-sm text-muted">
					{game.studio}{#if game.period}<span aria-hidden="true">&nbsp;&middot;</span><span class="sr-only">,</span>
						<span class="tabular-nums">{game.period}</span>{/if}
				</p>
			</div>
		</li>
	{/each}
</ul>
