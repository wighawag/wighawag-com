<script lang="ts">
	import '../app.css';
	import {page} from '$app/state';
	let {children} = $props();

	// Docked-embed pages render full-bleed under the sticky banner: no max-width,
	// no padding, no footer, and <main> takes the remaining viewport height.
	const fullBleed = $derived(Boolean(page.data?.fullBleed));
</script>

<div class="bg-background text-foreground flex min-h-screen flex-col">
	<header class="border-border/60 bg-background sticky top-0 z-20 border-b">
		<div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
			<a href="/" class="flex items-center gap-3">
				<img
					src="/logo.png"
					alt="wighawag"
					class="h-9 w-9 rounded-md"
					style="image-rendering: pixelated;"
				/>
				<span class="text-lg font-semibold tracking-tight">wighawag</span>
			</a>
			<nav class="text-muted-foreground ml-auto flex items-center gap-4 text-sm">
				<a class="hover:text-foreground transition-colors" href="/">Projects</a>
				<a
					class="hover:text-foreground transition-colors"
					href="https://github.com/wighawag"
					target="_blank"
					rel="noreferrer">GitHub</a
				>
				<a
					class="hover:text-foreground transition-colors"
					href="https://ronan.eth.limo"
					target="_blank"
					rel="noreferrer">ronan.eth</a
				>
			</nav>
		</div>
	</header>

	{#if fullBleed}
		<main class="flex min-h-0 flex-1 flex-col">
			{@render children()}
		</main>
	{:else}
		<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
			{@render children()}
		</main>

		<footer
			class="border-border/60 text-muted-foreground mx-auto w-full max-w-6xl border-t px-4 py-8 text-sm sm:px-6"
		>
			Built by <a class="text-foreground underline" href="https://ronan.eth.limo"
				>Ronan Sandford</a
			>. Every project lives at <span class="text-foreground">wighawag.com/&lt;name&gt;</span>.
		</footer>
	{/if}
</div>
