<script lang="ts">
	import {type Project, resolveKind, resolveFrame} from '$lib/data/projects';
	import * as Card from '$lib/shadcn/ui/card';
	import {Badge} from '$lib/shadcn/ui/badge';

	let {project}: {project: Project} = $props();

	const kind = $derived(resolveKind(project));

	// Every project has a valid hub URL at /<id>. The card always links there:
	//  - redirect          -> /<id> is a hub page that bounces to url/source
	//  - embed docked/inline-> /<id> is our banner + the site (same tab)
	//  - embed full        -> /<id> IS the hosted site (new tab: no banner there)
	//  - page              -> /<id> is a hub details page (same tab)
	const href = $derived(`/${project.id}`);
	// Only full-page embeds lack our banner, so open those in a new tab.
	const fullEmbed = $derived(kind === 'embed' && resolveFrame(project) === 'full');
	const external = $derived(fullEmbed);

	const kindLabel = $derived(
		kind === 'embed' ? 'hosted here' : kind === 'page' ? 'details' : 'external'
	);
	const cta = $derived(kind === 'embed' ? 'Open' : kind === 'page' ? 'View' : 'Visit');
</script>

<!--
	The whole card is one clickable link. The "source" link is a nested anchor
	(illegal to nest <a>), so it lives OUTSIDE the flow of the card link via an
	absolutely-positioned overlay pattern: the big link covers the card, and the
	source anchor sits above it (higher z-index) so it stays independently
	clickable.
-->
<Card.Root
	class="hover:border-primary/50 focus-within:border-primary/50 relative flex h-full flex-col transition-colors"
>
	<a
		{href}
		target={external ? '_blank' : undefined}
		rel={external ? 'noreferrer' : undefined}
		class="absolute inset-0 z-0 rounded-xl focus:outline-none"
		aria-label={`${cta} ${project.name}`}
	></a>

	<Card.Header>
		<div class="flex items-start justify-between gap-2">
			<Card.Title class="text-lg">{project.name}</Card.Title>
			<Badge variant="secondary" class="shrink-0 capitalize">{kindLabel}</Badge>
		</div>
		<Card.Description>{project.title}</Card.Description>
	</Card.Header>

	<Card.Content class="flex-1">
		<p class="text-muted-foreground text-sm">{project.description}</p>
	</Card.Content>

	<Card.Footer class="gap-3 text-sm">
		<span class="text-primary font-medium">{cta} &rarr;</span>
		{#if project.sourcecode}
			<a
				href={project.sourcecode}
				target="_blank"
				rel="noreferrer"
				class="text-muted-foreground hover:text-foreground relative z-10 ml-auto"
			>
				source
			</a>
		{/if}
	</Card.Footer>
</Card.Root>
