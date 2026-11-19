<script lang="ts">
	import GameGrid from "#lib/components/GameGrid.svelte";
	import Hero from "#lib/components/Hero.svelte";
	import Section from "#lib/components/Section.svelte";
	import { games } from "#lib/data/experience.ts";
	import { profile } from "#lib/data/profile.ts";

	const description = `${profile.name}, ${profile.title}. Every game I have worked on.`;
	const resumeHost = new URL(profile.resumeUrl).host;
</script>

<svelte:head>
	<title>{profile.name}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={profile.name} />
	<meta property="og:description" content={description} />
</svelte:head>

<Hero {profile} gameCount={games.length} />

<main class="mx-auto flex max-w-7xl flex-col gap-11 px-4 pt-12 pb-16 sm:gap-14 sm:px-8 sm:pt-16 sm:pb-24">
	<Section id="games" title="Games">
		<GameGrid {games} />
	</Section>
</main>

<footer class="border-t border-border">
	<div
		class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-muted sm:flex-row sm:items-baseline sm:justify-between sm:px-8"
	>
		<p>
			Full experience and skills at
			<a
				class="font-medium text-accent underline decoration-muted/60 underline-offset-4 hover:decoration-accent"
				href={profile.resumeUrl}
				rel="me noopener">{resumeHost}</a
			>
		</p>
		<p class="text-sm">&copy; {new Date().getFullYear()} {profile.name}</p>
	</div>
</footer>
