<script lang="ts">
	import type { Tokens } from "marked";
	import ListItemRenderer from "./ListItem.svelte";

	let { token }: { token: Tokens.List } = $props();

	// Check if this is a task list (has any items with task: true)
	const isTaskList = $derived(token.items.some((item) => item.task));
</script>

<svelte:element
	this={token.ordered ? "ol" : "ul"}
	start={token.ordered && typeof token.start === "number" ? token.start : undefined}
	class={isTaskList ? "task-list" : "markdown-list"}
>
	{#each token.items as item, i (i)}
		<ListItemRenderer token={item} />
	{/each}
</svelte:element>

<style>
	.markdown-list {
		padding-inline-start: 1.5rem;
	}

	.markdown-list:has(+ :global(:is(h2, h3, h4, h5, h6))) {
		margin-block-end: 1.5rem;
	}

	/* Hide bullet markers for task lists */
	:global(.task-list) {
		list-style: none;
		padding-left: 0;
	}
</style>
