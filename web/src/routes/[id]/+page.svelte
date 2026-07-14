<script lang="ts">
	import {onMount} from 'svelte';
	import {Button} from '$lib/shadcn/ui/button';
	import {Badge} from '$lib/shadcn/ui/badge';
	import Separator from '$lib/shadcn/ui/separator/separator.svelte';
	import {resolveKind, resolveFrame, redirectTarget} from '$lib/data/projects';
	import type {PageData} from './$types';

	let {data}: {data: PageData} = $props();
	const project = $derived(data.project);

	const kind = $derived(resolveKind(project));
	const target = $derived(redirectTarget(project));
	const frame = $derived(kind === 'embed' ? resolveFrame(project) : undefined);
	const docked = $derived(frame === 'docked');
	const inline = $derived(frame === 'inline');

	let iframeEl = $state<HTMLIFrameElement | null>(null);
	let frameHeight = $state(800);

	onMount(() => {
		// Redirect projects bounce to their canonical target (url first, else repo).
		if (kind === 'redirect' && target) {
			window.location.replace(target);
			return;
		}
		// Only 'inline' embeds auto-size to content; 'docked' fills the viewport.
		if (!inline) return;

		let ro: ResizeObserver | undefined;
		const measure = () => {
			try {
				const doc = iframeEl?.contentDocument;
				if (!doc?.documentElement) return;
				frameHeight = doc.documentElement.scrollHeight;
			} catch {
				// cross-origin (shouldn't happen for /<id>/_site/): keep fallback height
			}
		};
		const onLoad = () => {
			measure();
			const doc = iframeEl?.contentDocument;
			if (doc?.documentElement && 'ResizeObserver' in window) {
				ro = new ResizeObserver(measure);
				ro.observe(doc.documentElement);
			}
		};
		iframeEl?.addEventListener('load', onLoad);
		return () => {
			ro?.disconnect();
			iframeEl?.removeEventListener('load', onLoad);
		};
	});
</script>

<svelte:head>
	<title>{project.name} — wighawag</title>
	<meta name="description" content={project.title} />
	{#if kind === 'redirect' && target}
		<meta http-equiv="refresh" content={`0; url=${target}`} />
		<link rel="canonical" href={target} />
	{/if}
</svelte:head>

{#if docked}
	<!-- Full-bleed: this page's <main> is flex-1 (see +layout). A thin sub-bar,
	     then the site fills the remaining height with its own scroll. -->
	<div class="flex min-h-0 flex-1 flex-col">
		<div
			class="border-border/60 text-muted-foreground flex items-center gap-3 border-b px-4 py-2 text-sm sm:px-6"
		>
			<a href="/" class="hover:text-foreground">&larr; All projects</a>
			<span class="text-foreground font-medium">{project.name}</span>
			<span class="hidden sm:inline">— {project.title}</span>
			<div class="ml-auto flex gap-3">
				<a class="text-primary hover:underline" href="./_site/" target="_blank" rel="noreferrer"
					>open full ↗</a
				>
				{#if project.sourcecode}
					<a
						class="hover:text-foreground"
						href={project.sourcecode}
						target="_blank"
						rel="noreferrer">source</a
					>
				{/if}
			</div>
		</div>
		<iframe
			src="./_site/"
			title={`${project.name} — embedded site`}
			class="min-h-0 w-full flex-1 border-0"
		></iframe>
	</div>
{:else if inline}
	<div class="border-border/60 mb-6 flex items-center gap-3 border-b pb-3">
		<a href="/" class="text-muted-foreground hover:text-foreground text-sm">&larr; All projects</a>
		<span class="text-foreground font-semibold">{project.name}</span>
		<span class="text-muted-foreground hidden text-sm sm:inline">— {project.title}</span>
		<div class="ml-auto flex gap-3 text-sm">
			<a class="text-primary hover:underline" href="./_site/" target="_blank" rel="noreferrer"
				>open full ↗</a
			>
			{#if project.sourcecode}
				<a
					class="text-muted-foreground hover:text-foreground"
					href={project.sourcecode}
					target="_blank"
					rel="noreferrer">source</a
				>
			{/if}
		</div>
	</div>
	<iframe
		bind:this={iframeEl}
		src="./_site/"
		title={`${project.name} — embedded site`}
		class="w-full border-0"
		style={`height:${frameHeight}px`}
		loading="lazy"
	></iframe>
{:else}
	<article class="mx-auto max-w-2xl">
		<a href="/" class="text-muted-foreground hover:text-foreground text-sm">&larr; All projects</a>

		<header class="mt-6 flex items-start justify-between gap-3">
			<div>
				<h1 class="text-3xl font-bold tracking-tight">{project.name}</h1>
				<p class="text-muted-foreground mt-2 text-lg">{project.title}</p>
			</div>
			{#if project.tags?.length}
				<div class="flex flex-wrap justify-end gap-1.5">
					{#each project.tags as tag (tag)}
						<Badge variant="outline">{tag}</Badge>
					{/each}
				</div>
			{/if}
		</header>

		<Separator class="my-6" />

		{#if kind === 'redirect' && target}
			<p class="text-muted-foreground">
				Redirecting to <a class="text-primary underline" href={target}>{target}</a>…
			</p>
			<div class="mt-6">
				<Button href={target}>Go to {project.name}</Button>
			</div>
		{:else}
			<p class="text-base leading-relaxed">{project.description}</p>

			<div class="mt-8 flex flex-wrap gap-3">
				{#if project.url}
					<Button href={project.url} target="_blank" rel="noreferrer">Visit site</Button>
				{/if}
				{#if project.sourcecode}
					<Button variant="outline" href={project.sourcecode} target="_blank" rel="noreferrer">
						Source code
					</Button>
				{/if}
			</div>
		{/if}
	</article>
{/if}
