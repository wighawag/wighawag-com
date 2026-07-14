/**
 * The single source of truth for every project in the wighawag catalog.
 *
 * Every project resolves under `wighawag.com/<id>`. What `/<id>` DOES is chosen
 * per project by `kind`, but `kind` is OPTIONAL: when omitted, it is resolved
 * automatically from what the project has, in this order:
 *
 *   1. has `url`        -> redirect to the project's own website
 *   2. else has `sourcecode` -> redirect to the source repo
 *   3. else            -> render a hub details page (last-resort fallback)
 *
 * So a project with no site of its own does NOT get a bespoke page by default:
 * its home is its repo, and `/<id>` bounces there. Set `kind` explicitly only
 * to override that default:
 *
 *   - 'page'     -> force a hub-hosted details page at `/<id>` even if the
 *                   project has a url/sourcecode.
 *   - 'redirect' -> force a redirect (to `url`, else `sourcecode`).
 *   - 'embed'    -> copy the project's built static site into `/<id>/` at build
 *                   time (see scripts/embed-projects.mjs). `buildPath` points at
 *                   that project's `build/` output relative to the repo root.
 *
 * `ronan.eth.limo` (the personal site) can consume this same manifest to render
 * its portfolio grid, so the two sites never drift.
 */

export type ProjectKind = 'page' | 'redirect' | 'embed';

/** kind after applying the auto-resolution default (never 'undefined'). */
export type ResolvedKind = 'page' | 'redirect' | 'embed';

/**
 * For kind: 'embed', how the hosted site is presented at `/<id>`:
 *   - 'docked' -> (default) our top banner stays visible and the real site
 *                 fills the full width and remaining viewport height below it,
 *                 with its own scroll. Feels like the site docked under our nav.
 *   - 'inline' -> the real site is embedded in the page flow in an
 *                 auto-resizing iframe (no inner scroll; grows to content).
 *   - 'full'   -> `/<id>/` IS the project's site (full-page takeover, no banner).
 *                 Cards open it in a NEW TAB, since there is no hub header there.
 *
 * For 'docked' and 'inline' the real site is served at `/<id>/_site/`.
 * Defaults to 'docked' when omitted.
 */
export type EmbedFrame = 'docked' | 'inline' | 'full';

export interface Project {
	/** slug: resolves at wighawag.com/<id> */
	id: string;
	/** display name */
	name: string;
	/** one-line headline */
	title: string;
	/** longer description (shown on the card and the page) */
	description: string;
	/** how `/<id>` behaves; omit to auto-resolve (url -> sourcecode -> page) */
	kind?: ProjectKind;
	/** canonical external site, if any (used by redirect + as a card link) */
	url?: string;
	/** source repository */
	sourcecode?: string;
	/** for kind: 'embed', the built site folder relative to the repo root */
	buildPath?: string;
	/** for kind: 'embed', full-page takeover or hub-wrapped iframe (default 'full') */
	frame?: EmbedFrame;
	/** optional thumbnail (relative to static/, e.g. /images/portfolio/x.png). When
	 *  omitted the card stays text-only (no forced generic image). */
	image?: string;
	/** optional tags for filtering / grouping */
	tags?: string[];
	/** show prominently at the top of the hub */
	featured?: boolean;
}

export const projects: Project[] = [
	// --- examples of every kind you asked for -------------------------------
	{
		id: 'dorfl',
		name: 'dorfl',
		title: 'A file-based work contract and autonomous runner for agents',
		description:
			'Discovers, schedules, claims and runs work across many repos, as a guided human loop or an unattended autonomous runner, on top of a file-based work/ contract and an atomic git-ref claim protocol.',
		kind: 'embed',
		buildPath: '../dorfl/website/build',
		// frame defaults to 'docked' (banner on top, site fills the rest)
		image: '/images/portfolio/dorfl-preview.png',
		sourcecode: 'https://github.com/wighawag/dorfl',
		featured: true,
		tags: ['tooling', 'agents'],
	},
	{
		id: 'fuzd',
		name: 'FUZD',
		title: 'Delayed, condition-based transaction execution',
		description:
			'A service to schedule the execution of encrypted transactions in the future, revealed only when the time comes.',
		url: 'https://fuzd.dev',
		sourcecode: 'https://github.com/wighawag/fuzd',
		tags: ['tooling', 'web3'],
	},

	// --- projects with their own site: link/redirect ------------------------
	{
		id: 'conquest',
		name: 'conquest.eth',
		title: 'A Game of Strategy and Diplomacy Running on the EVM',
		description:
			'An unstoppable game of strategy and diplomacy running on the EVM. It allows players to collaborate through on-chain alliances while remaining sovereign. A first of its kind.',
		url: 'https://conquest.game',
		image: '/images/portfolio/conquest-preview.png',
		featured: true,
		tags: ['game'],
	},
	{
		id: 'stratagems',
		name: 'Stratagems',
		title: 'Stratagems, the infinite board game',
		description:
			'A persistent and permission-less game where a set of colors compete for the control of the board.',
		url: 'https://stratagems.world',
		sourcecode: 'https://github.com/wighawag/stratagems',
		image: '/images/portfolio/stratagems-preview.png',
		featured: true,
		tags: ['game'],
	},
	{
		id: 'ethernal',
		name: 'Ethernal',
		title: 'Multiplayer dungeon generated & owned by the players',
		description:
			'One of the first games fully running on the EVM. It let players explore (and generate) a dungeon to discover monsters and loot.',
		url: 'https://ethernal.world',
		sourcecode: 'https://github.com/0xgen0/ethernal',
		tags: ['game'],
	},
	{
		id: 'bleeps',
		name: 'bleeps.art',
		title: 'The Bleeps DAO and Its Fully Onchain Sounds',
		description:
			'The first composable sounds fully generated on-chain with zero externalities: no backend, no ipfs, no client-code, and a melody minter where some of the proceeds go to the Bleeps DAO and its members.',
		url: 'https://bleeps.art',
		sourcecode: 'https://github.com/wighawag/bleeps',
		tags: ['art', 'onchain'],
	},
	{
		id: 'mandalas',
		name: 'mandalas.eth',
		title: 'On-chain Generative Bitmaps With Zero Externalities',
		description:
			'The first on-chain generative art project to make full use of tokenURI to remove all external dependencies. It generates SVG and Bitmap from the smart contract directly.',
		url: 'https://mandalas.eth.limo',
		sourcecode: 'https://github.com/wighawag/mandalas',
		tags: ['art', 'onchain'],
	},
	{
		id: 'jolly-roger',
		name: 'Jolly Roger',
		title: 'Template to build decentralised applications',
		description:
			'A template to build production-ready decentralised applications with full support for IPFS. It combines the best tools out there including viem, hardhat and svelte.',
		url: 'https://jolly-roger.eth.limo',
		sourcecode: 'https://github.com/wighawag/jolly-roger',
		tags: ['tooling'],
	},
	{
		id: 'etherplay',
		name: 'Etherplay',
		title: 'Game Studio Building Unstoppable Games',
		description:
			'One of the oldest game studios in the blockchain gaming space. It created the first game playable with Metamask back in 2016.',
		url: 'https://etherplay.io',
		tags: ['studio'],
	},
	{
		id: 'sandbox',
		name: 'Sandbox',
		title: 'Voxel Virtual World With NFTs',
		description:
			'A voxel-based virtual world where game items and characters are NFTs. I was in charge of the smart contract development.',
		url: 'https://sandbox.game',
		sourcecode: 'https://github.com/thesandboxgame/sandbox-smart-contracts',
		tags: ['game'],
	},
	{
		id: 'mystery-market',
		name: 'Mystery Market',
		title: 'A Market For Random NFTs',
		description:
			'The first of its kind. Mystery Market allowed anyone to randomize their NFTs and sell them on a fully decentralised marketplace.',
		url: 'https://mystery.market',
		tags: ['web3'],
	},
	{
		id: 'yooloot',
		name: 'YooLoot',
		title: 'On Chain Card Game For Loot',
		description:
			'A battle game for Loot. Each Loot token represents a set of cards that you have to strategically play to win.',
		url: 'https://yooloot.xyz',
		sourcecode: 'https://github.com/wighawag/yooloot',
		tags: ['game'],
	},
	{
		id: 'embed-art',
		name: 'Embed.art',
		title: 'Embed Your Art Anywhere',
		description:
			'Platforms like twitter and facebook use meta tags to display previews when sharing a url. Embed.art gives you an easy way to share your token visuals on such platforms without running your own preview generator.',
		url: 'https://embed.art',
		sourcecode: 'https://github.com/wighawag/embed-art',
		tags: ['tooling'],
	},
	{
		id: 'duel-in-the-dark',
		name: 'Duel In The Dark',
		title: 'A hidden-information duel secured by ZK proofs',
		description:
			"A game where two players outwit each other to bring about their opponent's downfall while staying hidden. It uses Zero Knowledge Proofs to let the game run fairly on an open blockchain.",
		url: 'https://devfolio.co/projects/duel-in-the-dark-32c8',
		sourcecode: 'https://github.com/wighawag/duel-in-the-dark',
		tags: ['game', 'zk'],
	},
	{
		id: 'blue-coati',
		name: 'Blue Coati',
		title: 'Prediction-market based curation using off-chain betting',
		description:
			'A prediction-market based curation system using off-chain betting. A decentralised discussion platform is implemented as a demo, but is just one of many use cases.',
		url: 'https://showcase.ethglobal.com/hackfs/blue-coati',
		sourcecode: 'https://github.com/lichen-lab-ltd/Blue-Coati',
		tags: ['web3'],
	},

	// --- tools/libraries whose home is their repo: auto-redirect to source ---
	{
		id: 'anonctl',
		name: 'anonctl',
		title: 'Give one Unix account a leak-proof internet connection',
		description:
			'Forces everything a Unix account does (a shell, any tool, an editor, a script) through an anonymizer like Tor, enforced by the Linux kernel, fail-closed: if the anonymizer is down, that account\'s traffic is dropped, never sent in the clear. Ships a verify command that PROVES the account is anonymized instead of asking you to trust it.',
		sourcecode: 'https://github.com/wighawag/anonctl',
		tags: ['tooling', 'privacy', 'cli'],
	},
	{
		id: 'hardhat-deploy',
		name: 'hardhat-deploy',
		title: 'Hardhat plugin for contract deployment and testing',
		description:
			'The hardhat plugin of choice to deploy contracts on the various EVM chains. It boasts a multitude of features, including Hot Contract Replacement and safe retries.',
		sourcecode: 'https://github.com/wighawag/hardhat-deploy',
		featured: true,
		tags: ['tooling'],
	},

	// --- npm packages: standalone libraries & CLIs (home = npm / repo) -------
	{
		id: 'rocketh',
		name: 'rocketh',
		title: 'A framework-agnostic smart contract deployment system for Ethereum-compatible ne…',
		description: 'A framework-agnostic smart contract deployment system for Ethereum-compatible networks.',
		url: 'https://www.npmjs.com/package/rocketh',
		sourcecode: 'https://github.com/wighawag/rocketh',
		tags: ['library', 'web3'],
	},
	{
		id: 'named-logs',
		name: 'named-logs',
		title: 'minimal logging facet for libraries',
		description: 'minimal logging facet for libraries',
		url: 'https://www.npmjs.com/package/named-logs',
		sourcecode: 'https://github.com/wighawag/named-logs',
		tags: ['library'],
	},
	{
		id: 'named-logs-console',
		name: 'named-logs-console',
		title: 'console logger using named-logs facade for minimal lib overhead with full contro…',
		description: 'console logger using named-logs facade for minimal lib overhead with full control',
		url: 'https://www.npmjs.com/package/named-logs-console',
		sourcecode: 'https://github.com/wighawag/named-logs-console',
		tags: ['library'],
	},
	{
		id: 'ldenv',
		name: 'ldenv',
		title: 'load multiple env files based on mode',
		description: 'load multiple env files based on mode',
		url: 'https://www.npmjs.com/package/ldenv',
		tags: ['library'],
	},
	{
		id: 'ipfs-gateway-emulator',
		name: 'ipfs-gateway-emulator',
		title: 'A server emulating ipfs gateway behavior forked from local-web-server',
		description: 'A server emulating ipfs gateway behavior forked from local-web-server',
		url: 'https://www.npmjs.com/package/ipfs-gateway-emulator',
		sourcecode: 'https://github.com/wighawag/local-web-server',
		tags: ['library', 'web'],
	},
	{
		id: 'pwag',
		name: 'pwag',
		title: 'CLI tool to generate a set of favicons and a web manifest for pwa.',
		description: 'CLI tool to generate a set of favicons and a web manifest for pwa.',
		url: 'https://www.npmjs.com/package/pwag',
		sourcecode: 'https://github.com/wighawag/pwag',
		tags: ['library', 'web'],
	},
	{
		id: 'set-defaults',
		name: 'set-defaults',
		title: 'copy default files to their actual file name',
		description: 'copy default files to their actual file name',
		url: 'https://www.npmjs.com/package/set-defaults',
		tags: ['library'],
	},
	{
		id: 'as-soon',
		name: 'as-soon',
		title: 'watch and execute',
		description: 'watch and execute',
		url: 'https://www.npmjs.com/package/as-soon',
		sourcecode: 'https://github.com/wighawag/as-soon',
		tags: ['library'],
	},
	{
		id: 'forge-deploy',
		name: 'forge-deploy',
		title: 'A cli that goes along a set of soldity contract to keep track of deployments by…',
		description: 'A cli that goes along a set of soldity contract to keep track of deployments by name in forge.',
		url: 'https://www.npmjs.com/package/forge-deploy',
		sourcecode: 'https://github.com/wighawag/forge-deploy',
		tags: ['library', 'web3'],
	},
	{
		id: 'forge-exec',
		name: 'forge-exec',
		title: 'Execute programs from forge with an open 2-way communication channel between bot…',
		description: 'Execute programs from forge with an open 2-way communication channel between both.',
		url: 'https://www.npmjs.com/package/forge-exec',
		sourcecode: 'https://github.com/wighawag/forge-exec',
		tags: ['library', 'web3'],
	},
	{
		id: 'solidity-kit',
		name: 'solidity-kit',
		title: 'A set of base solidity contracts and utilities.',
		description: 'A set of base solidity contracts and utilities.',
		url: 'https://www.npmjs.com/package/solidity-kit',
		tags: ['library', 'web3'],
	},
	{
		id: 'solidity-proxy',
		name: 'solidity-proxy',
		title: 'Proxy contracts, including immutable router',
		description: 'Proxy contracts, including immutable router',
		url: 'https://www.npmjs.com/package/solidity-proxy',
		tags: ['library', 'web3'],
	},
	{
		id: 'remote-sql',
		name: 'remote-sql',
		title: 'TypeScript interface for remote SQL databases with batch transaction support',
		description: 'TypeScript interface for remote SQL databases with batch transaction support',
		url: 'https://www.npmjs.com/package/remote-sql',
		sourcecode: 'https://github.com/wighawag/remote-sql',
		tags: ['library'],
	},
	{
		id: 'remote-procedure-call',
		name: 'remote-procedure-call',
		title: 'A TypeScript library providing utilities for JSON-RPC clients with optional rate…',
		description: 'A TypeScript library providing utilities for JSON-RPC clients with optional rate-limiting.',
		url: 'https://www.npmjs.com/package/remote-procedure-call',
		tags: ['library'],
	},
	{
		id: 'synqable',
		name: 'synqable',
		title: 'A TypeScript library for building syncable, local-first stores with multi-accoun…',
		description: 'A TypeScript library for building syncable, local-first stores with multi-account support, offline-first ops and CRDT-style conflict resolution.',
		url: 'https://www.npmjs.com/package/synqable',
		tags: ['library'],
	},
	{
		id: 'purgatory',
		name: 'purgatory',
		title: 'A local mempool proxy for Ethereum that intercepts, holds and controls transacti…',
		description: 'A local mempool proxy for Ethereum that intercepts, holds and controls transaction forwarding to upstream nodes. Great for debugging and testing.',
		url: 'https://www.npmjs.com/package/purgatory',
		tags: ['library', 'web3'],
	},
	{
		id: 'prepare-for-web',
		name: 'prepare-for-web',
		title: 'cli to prepare web folder with favicons / pwa files, etc..., based on a configur…',
		description: 'cli to prepare web folder with favicons / pwa files, etc..., based on a configuration file',
		url: 'https://www.npmjs.com/package/prepare-for-web',
		tags: ['library', 'web'],
	},
	{
		id: 'dotenv-set',
		name: 'dotenv-set',
		title: 'load multiple env files based on mode',
		description: 'load multiple env files based on mode',
		url: 'https://www.npmjs.com/package/dotenv-set',
		tags: ['library'],
	},
	{
		id: 'radiate',
		name: 'radiate',
		title: 'A minimal, type-safe event emitter for TypeScript with zero dependencies',
		description: 'A minimal, type-safe event emitter for TypeScript with zero dependencies',
		url: 'https://www.npmjs.com/package/radiate',
		sourcecode: 'https://github.com/wighawag/radiate',
		tags: ['library'],
	},
	{
		id: 'ethereum-tx-observer',
		name: 'ethereum-tx-observer',
		title: 'A lightweight TypeScript library for tracking and monitoring Ethereum transactio…',
		description: 'A lightweight TypeScript library for tracking and monitoring Ethereum transactions throughout their lifecycle with reactive updates',
		url: 'https://www.npmjs.com/package/ethereum-tx-observer',
		sourcecode: 'https://github.com/wighawag/ethereum-tx-observer',
		tags: ['library', 'web3'],
	},
	{
		id: 'webveil',
		name: 'webveil',
		title: 'Anonymous-capable, self-hosted, account-free web search and fetch for agents. CL…',
		description: 'Anonymous-capable, self-hosted, account-free web search and fetch for agents. CLI + MCP (built on incur), pi-agnostic. Swappable backend and egress (direct, http proxy, socks5/Tor).',
		url: 'https://www.npmjs.com/package/webveil',
		sourcecode: 'https://github.com/wighawag/webveil',
		tags: ['tooling'],
	},
	{
		id: 'eip-1193',
		name: 'eip-1193',
		title: 'Types for EIP-1193 ethereum provider',
		description: 'Types for EIP-1193 ethereum provider',
		url: 'https://www.npmjs.com/package/eip-1193',
		tags: ['library', 'web3'],
	},
	{
		id: 'ethereum-indexer',
		name: 'ethereum-indexer',
		title: 'A lightweight, modular Ethereum event indexer that runs anywhere (browser, node,…',
		description: 'A lightweight, modular Ethereum event indexer that runs anywhere (browser, node, workers) with pluggable processors and stores.',
		url: 'https://www.npmjs.com/package/ethereum-indexer',
		tags: ['library', 'web3'],
	},
	{
		id: 'missiv',
		name: 'missiv',
		title: 'A messaging system for ethereum addresses',
		description: 'A messaging system for ethereum addresses',
		url: 'https://www.npmjs.com/package/missiv',
		tags: ['library'],
	},
	{
		id: 'zellij-launcher',
		name: 'zellij-launcher',
		title: 'launch zellij and handle EXITED sessions',
		description: 'launch zellij and handle EXITED sessions',
		url: 'https://www.npmjs.com/package/zellij-launcher',
		tags: ['library'],
	},
	{
		id: 'observator',
		name: 'observator',
		title: 'Type-safe observable store that emits events for each top-level field change wit…',
		description: 'Type-safe observable store that emits events for each top-level field change with JSON Patch arrays.',
		url: 'https://www.npmjs.com/package/observator',
		sourcecode: 'https://github.com/wighawag/observator',
		tags: ['library'],
	},
	{
		id: 'picopilot',
		name: 'picopilot',
		title: 'An agent-first toolchain for PICO-8 game development, built on the incur CLI fra…',
		description: 'An agent-first toolchain for PICO-8 game development, built on the incur CLI framework.',
		url: 'https://www.npmjs.com/package/picopilot',
		sourcecode: 'https://github.com/wighawag/picopilot',
		tags: ['tooling'],
	},
];

export function bySlug(id: string): Project | undefined {
	return projects.find((p) => p.id === id);
}

/**
 * Resolve the effective kind for a project, applying the default when `kind`
 * is omitted: url -> redirect, else sourcecode -> redirect, else page.
 */
export function resolveKind(p: Project): ResolvedKind {
	if (p.kind) return p.kind;
	if (p.url || p.sourcecode) return 'redirect';
	return 'page';
}

/** The URL a redirect for this project should send visitors to (url first). */
export function redirectTarget(p: Project): string | undefined {
	return p.url ?? p.sourcecode;
}

/** Effective embed frame for a project (default 'docked'). */
export function resolveFrame(p: Project): EmbedFrame {
	return p.frame ?? 'docked';
}

export const embeddedProjects = projects.filter((p) => resolveKind(p) === 'embed');
