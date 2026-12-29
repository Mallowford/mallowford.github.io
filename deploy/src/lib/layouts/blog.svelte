<script lang="ts">
    import type { Snippet } from 'svelte';
    interface Props {
        title?: string,
        date?: string,
        children?: Snippet;
    };

	let {title, date, children} : Props = $props();
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>
<main>
    <h1>{title}</h1>
    {#if date}
        <p>{date}</p>
    {/if}
    {@render children?.()}
</main>