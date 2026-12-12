<script lang="ts">
	import type { Game } from "#lib/data/experience.ts";

	let { item, class: className = "" }: { item: Game; class?: string } = $props();

	const initials: string = $derived(
		item.name
			.split(" ")
			.slice(0, 2)
			.map((word: string): string => word[0])
			.join(""),
	);
</script>

{#if item.icon}
	<img
		class={["shrink-0 bg-surface", item.platform === "Core" ? "aspect-video" : "aspect-square", className]}
		src={item.icon}
		alt=""
		loading="lazy"
	/>
{:else}
	<div
		aria-hidden="true"
		class="flex aspect-square shrink-0 items-center justify-center bg-tint font-display font-bold text-accent {className}"
	>
		{initials}
	</div>
{/if}
