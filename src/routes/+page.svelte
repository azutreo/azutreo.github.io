<script lang="ts">
	import GameGrid from "#lib/components/GameGrid.svelte";
	import { games } from "#lib/data/experience.ts";

	const title: string = "Azutreo - Game Portfolio";
	const description: string = "Games I've worked on as Azutreo, from independent projects to studio releases.";
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
</svelte:head>

<main id="games" class="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-16 xl:px-20">
	<header class="mb-7 flex flex-wrap items-center gap-4 sm:mb-10 sm:gap-6">
		<h1 class="font-display text-4xl font-extrabold tracking-tighter sm:text-6xl">Azutreo</h1>
		<div class="h-px grow bg-border"></div>
		<p class="font-mono text-sm font-bold tracking-widest text-accent uppercase">{games.length} games</p>
	</header>
	<GameGrid {games} />
</main>
