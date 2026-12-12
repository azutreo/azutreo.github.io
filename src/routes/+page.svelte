<script lang="ts">
	import IconGamepad from "~icons/tabler/device-gamepad-2";
	import GameGrid from "#lib/components/GameGrid.svelte";
	import { games } from "#lib/data/experience.ts";

	const title: string = "Azutreo - Roblox Game Developer";
	const description: string = "I've been building games on Roblox since 2017. I led weekly updates for Car Dealership Tycoon at Gamefam and worked on The Emote Shop at Supersocial. These days, I design, program, and publish my own games.";
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
</svelte:head>

<main class="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 xl:px-20">
	<header class="grid items-center gap-6 py-10 sm:py-14 md:grid-cols-5 md:gap-10 lg:py-16">
		<div class="md:col-span-2">
			<h1 class="font-display text-6xl font-extrabold tracking-tighter lg:text-7xl">Azutreo</h1>
			<p class="mt-2 font-mono text-sm font-bold tracking-widest text-accent uppercase">Roblox Game Developer</p>
		</div>
		<div class="md:col-span-3">
			<h2 class="font-display text-2xl font-bold tracking-tight">About Me</h2>
			<p class="mt-2 leading-relaxed text-muted lg:text-lg lg:leading-relaxed">{description}</p>
		</div>
	</header>

	<section id="games" aria-labelledby="games-title" class="border-t border-border pt-7 sm:pt-9">
		<div class="mb-6 flex items-center justify-between gap-4">
			<h2 id="games-title" class="flex items-center gap-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
				<IconGamepad aria-hidden="true" class="size-8 text-accent" />
				Games
			</h2>
			<span class="font-mono text-sm font-bold tracking-widest text-muted uppercase">{games.length} games</span>
		</div>
		<GameGrid {games} />
	</section>
</main>
