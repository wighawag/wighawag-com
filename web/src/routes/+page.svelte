<script lang="ts">
	import {projects} from '$lib/data/projects';
	import ProjectCard from '$lib/components/ProjectCard.svelte';

	const featured = projects.filter((p) => p.featured);
	const rest = projects.filter((p) => !p.featured);
</script>

<svelte:head>
	<title>wighawag — projects & tools</title>
	<meta
		name="description"
		content="The catalog of Ronan Sandford's projects, games and tools. Every project lives at wighawag.com/<name>."
	/>
</svelte:head>

<section class="mb-12">
	<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Projects & Tools</h1>
	<p class="text-muted-foreground mt-3 max-w-2xl">
		Games, web3 infrastructure and creative tools. Each one has its own page at
		<span class="text-foreground">wighawag.com/&lt;name&gt;</span> — a hosted build, a details page,
		or a redirect to its own home.
	</p>
</section>

{#if featured.length}
	<section class="mb-12">
		<h2 class="text-muted-foreground mb-4 text-sm font-semibold tracking-wide uppercase">
			Featured
		</h2>
		<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each featured as project (project.id)}
				<ProjectCard {project} />
			{/each}
		</div>
	</section>
{/if}

<section>
	<h2 class="text-muted-foreground mb-4 text-sm font-semibold tracking-wide uppercase">
		All projects
	</h2>
	<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each rest as project (project.id)}
			<ProjectCard {project} />
		{/each}
	</div>
</section>
