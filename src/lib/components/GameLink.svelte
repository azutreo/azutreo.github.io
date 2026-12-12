<script lang="ts">
	import IconArrowUpRight from "~icons/tabler/arrow-up-right";

	let { url, name, isPublisher = false }: { url: string; name: string; isPublisher?: boolean } = $props();
</script>

<a class="py-0.5 underline-offset-4 hover:underline" href={url} rel="noopener" target="_blank">
	{name}<span class="whitespace-nowrap">&nbsp;<IconArrowUpRight aria-hidden="true" class="inline size-4 align-middle" /></span>
	<span class="sr-only">{isPublisher ? " publisher" : " game"} (opens in a new tab)</span>
</a>
