<script lang="ts">
	import type { Game } from "#lib/data/experience.ts";
	import GameIcon from "./GameIcon.svelte";

	let { games }: { games: Game[] } = $props();
</script>

<ul
	role="list"
	aria-label="Games"
	class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 xl:grid-cols-6"
>
	{#each games as game (game.studio + game.name)}
		<li class="group relative min-w-0 wrap-anywhere">
			<GameIcon item={game} class="mb-3 aspect-square w-full rounded-xl text-4xl" />
			<h2 class="font-display text-base leading-tight font-bold tracking-tight sm:text-lg">
				{#if game.url}
					<a
						class="after:absolute after:inset-0 after:rounded-xl group-hover:text-accent focus-visible:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
						href={game.url}
						rel="noopener"
						target="_blank"
					>
						{game.name}&nbsp;<span aria-hidden="true" class="font-sans text-sm text-accent">&nearr;</span>
						<span class="sr-only"> on Roblox (opens in a new tab)</span>
					</a>
				{:else}
					{game.name}
				{/if}
			</h2>
			{#if game.role}
				<p class="mt-1 text-sm font-medium text-accent">{game.role}</p>
			{/if}
			<p class="text-sm text-muted">{game.studio}</p>
		</li>
	{/each}
</ul>
