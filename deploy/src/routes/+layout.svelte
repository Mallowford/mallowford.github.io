<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Navbar from '#lib/components/Navbar.svelte'
	import Footer from '#lib/components/Footer.svelte'
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar/>
<main class="bg-slate-300">
	{@render children()}
</main>
<Footer />
