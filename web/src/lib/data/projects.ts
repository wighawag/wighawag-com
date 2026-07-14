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
		// not featured (no thumbnail yet)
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
		image: '/images/portfolio/ethernal-preview.png',
		featured: true,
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
		image: '/images/portfolio/jolly-roger-preview.png',
		featured: true,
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
		id: 'catacombs',
		name: 'Catacombs',
		title: 'A fully decentralised dungeon game',
		description:
			'A fully decentralised dungeon crawler where players enter at their own risk. Built as a fully on-chain, decentralised app and game, with pixel art by VEXED.',
		sourcecode: 'https://github.com/wighawag/catacombs',
		tags: ['game', 'onchain'],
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
		id: 'netcage',
		name: 'netcage',
		title: 'Run any containerized tool with its egress forced through a proxy, fail-closed',
		description:
			'Wraps a container image and command so ALL of its TCP and DNS egress is forced through a SOCKS5h proxy by the network layer (not the tool\'s own proxy awareness), fail-closed: if the proxy is unreachable, traffic is dropped, never sent to the host network. Ships a verify leak-test that proves no traffic escapes the proxy.',
		sourcecode: 'https://github.com/wighawag/netcage',
		tags: ['tooling', 'privacy', 'cli'],
	},
	{
		id: 'hardhat-deploy',
		name: 'hardhat-deploy',
		title: 'Hardhat plugin for contract deployment and testing',
		description:
			'The hardhat plugin of choice to deploy contracts on the various EVM chains. It boasts a multitude of features, including Hot Contract Replacement and safe retries.',
		sourcecode: 'https://github.com/wighawag/hardhat-deploy',
		image: '/images/portfolio/hardhat-deploy-preview.png',
		featured: true,
		tags: ['tooling'],
	},

	// --- agent & developer tooling (home = repo) ----------------------------
	{
		id: 'webhands',
		name: 'webhands',
		title: 'Let your AI agent drive a real, logged-in browser on your own machine',
		description:
			'A small CLI (and MCP server) that gives an agent hands on a real Chromium browser. It reuses a browser YOU logged into yourself, on your machine and your IP, so the agent can read and act on the web apps you already use, via composable page verbs (goto, snapshot, click, type, eval, script, wait).',
		sourcecode: 'https://github.com/wighawag/webhands',
		tags: ['tooling', 'agents'],
	},
	{
		id: 'distilly',
		name: 'distilly',
		title: 'Distill HTML into clean, token-efficient markdown for agents',
		description:
			'Turns HTML into clean, token-efficient markdown for AI agents. The main entry point is pure and local: you hand it HTML you already have and it returns markdown, with no network I/O by default and adjustable output sizes.',
		sourcecode: 'https://github.com/wighawag/distilly',
		tags: ['tooling', 'agents'],
	},
	{
		id: 'wherever',
		name: 'Wherever',
		title: 'Multi-session remote control for the pi coding agent',
		description:
			'A modern, multi-session remote control platform for the pi coding agent: a standalone server, a web dashboard, and a CLI bridge extension. Manage many pi sessions concurrently across your workspace directories from the browser while your terminal CLI stays synced in real time.',
		sourcecode: 'https://github.com/wighawag/wherever',
		tags: ['tooling', 'agents'],
	},
	{
		id: 'iamhuman',
		name: 'iamhuman',
		title: 'An AI-driven CAPTCHA red-team and benchmarking toolkit',
		description:
			'A modular, AI-driven toolkit for benchmarking CAPTCHA defenses against live challenges (hCaptcha first). A shared perceive/plan/act core is driven by interchangeable front-ends (a browser extension and a Playwright driver) with pluggable solver brains. For authorized security testing only.',
		sourcecode: 'https://github.com/wighawag/iamhuman',
		tags: ['tooling', 'security'],
	},
	{
		id: 'skillfinder',
		name: 'skillfinder',
		title: 'Interactively link AI skills into a target directory via symlinks',
		description:
			'A CLI that recursively discovers AI skills (any directory containing a SKILL.md) under a source root, then lets you interactively toggle which ones are symlinked into a target directory (default ~/.agents/skills), grouped by their folder hierarchy.',
		sourcecode: 'https://github.com/wighawag/find-skills',
		tags: ['tooling', 'cli', 'agents'],
	},

	// --- npm packages: standalone libraries & CLIs (home = npm / repo) -------
	{
		id: 'rocketh',
		name: 'rocketh',
		title: 'A framework-agnostic smart contract deployment system for Ethereum',
		description:
			'A framework-agnostic deployment system for Ethereum-compatible networks: write deploy scripts once and run them anywhere (including in the browser), with deterministic CREATE2 / CREATE3 deployments and no lock-in to a single dev toolchain.',
		url: 'https://www.npmjs.com/package/rocketh',
		sourcecode: 'https://github.com/wighawag/rocketh',
		tags: ['library', 'web3'],
	},
	{
		id: 'named-logs',
		name: 'named-logs',
		title: 'A minimal logging facade for libraries',
		description:
			'A tiny, zero-cost logging facade a library can depend on without imposing a logger on its users: the library logs through named-logs, and the host app decides at runtime whether (and how) those logs are shown by plugging in an implementation like named-logs-console.',
		url: 'https://www.npmjs.com/package/named-logs',
		sourcecode: 'https://github.com/wighawag/named-logs',
		tags: ['library'],
	},
	{
		id: 'named-logs-console',
		name: 'named-logs-console',
		title: 'A console implementation of the named-logs facade',
		description:
			'The console-backed implementation of the named-logs facade: it routes every log call to the browser/node console while preserving the original file and line, and supports per-namespace filtering (like debug) and log levels, so an app gets full control over library logging.',
		url: 'https://www.npmjs.com/package/named-logs-console',
		sourcecode: 'https://github.com/wighawag/named-logs-console',
		tags: ['library'],
	},
	{
		id: 'ldenv',
		name: 'ldenv',
		title: 'Load .env files by mode and run a command with them set',
		description:
			'Both a CLI and an importable module: it loads your .env / .env.local (and mode-specific) files and runs a command with that environment set, and can even resolve variable references directly inside the command line itself.',
		url: 'https://www.npmjs.com/package/ldenv',
		tags: ['library', 'cli'],
	},
	{
		id: 'ipfs-gateway-emulator',
		name: 'ipfs-gateway-emulator',
		title: 'A local dev server that emulates IPFS gateway behavior',
		description:
			'A local static server (built on lws / local-web-server) that emulates how an IPFS gateway serves a site: trailing-slash redirects and /ipfs/<hash> URLs, so you can test an IPFS-bound build locally before you pin it and be confident the paths resolve.',
		url: 'https://www.npmjs.com/package/ipfs-gateway-emulator',
		sourcecode: 'https://github.com/wighawag/local-web-server',
		tags: ['library', 'web'],
	},
	{
		id: 'pwag',
		name: 'pwag',
		title: 'Generate an optimized set of favicons and a PWA web manifest',
		description:
			'A CLI that generates an optimized, deliberately small set of favicons and a web manifest from a single input image and a config file, following modern favicon best practice, and can optionally inject the matching PWA meta tags into your HTML.',
		url: 'https://www.npmjs.com/package/pwag',
		sourcecode: 'https://github.com/wighawag/pwag',
		tags: ['library', 'web'],
	},
	{
		id: 'set-defaults',
		name: 'set-defaults',
		title: 'Copy checked-in default files to their real, git-ignored names',
		description:
			'A small helper that copies committed default files (e.g. a `foo.default.json`) to their actual, usually git-ignored, filename (`foo.json`), so a fresh checkout gets working local config in one step.',
		url: 'https://www.npmjs.com/package/set-defaults',
		tags: ['library'],
	},
	{
		id: 'as-soon',
		name: 'as-soon',
		title: 'Watch files and run a command as soon as they change',
		description:
			'A lightweight file watcher that runs a command as soon as watched files or directories change, with debounced execution, support for watching files that do not exist yet, and automatic re-subscription when a watched directory is deleted and recreated. Handy for rebuild/test/restart dev loops.',
		url: 'https://www.npmjs.com/package/as-soon',
		sourcecode: 'https://github.com/wighawag/as-soon',
		tags: ['library', 'cli'],
	},
	{
		id: 'forge-deploy',
		name: 'forge-deploy',
		title: 'Track and reuse named contract deployments in Foundry',
		description:
			'A CLI and companion contracts that keep track of Foundry (forge) deployments by name and let you reuse them in Solidity, bringing a hardhat-deploy-style deployment system to Foundry with the minimal set of functions to make it elegant.',
		url: 'https://www.npmjs.com/package/forge-deploy',
		sourcecode: 'https://github.com/wighawag/forge-deploy',
		tags: ['library', 'web3'],
	},
	{
		id: 'forge-exec',
		name: 'forge-exec',
		title: 'Run external programs from Forge over a 2-way channel',
		description:
			'Lets a Foundry (forge) script execute an external program and talk to it over an open two-way communication channel, so a Solidity test or deploy script can drive and exchange data with tooling outside the EVM.',
		url: 'https://www.npmjs.com/package/forge-exec',
		sourcecode: 'https://github.com/wighawag/forge-exec',
		tags: ['library', 'web3'],
	},
	{
		id: 'solidity-kit',
		name: 'solidity-kit',
		title: 'Base Solidity contracts and utilities',
		description:
			'A set of reusable base Solidity contracts and utilities: ERC20 (with ERC2612 permit), ERC721 (with ERC4494 and on-chain tokenURI helpers), ERC165 and ERC173 building blocks, plus utilities like Multicall and a Guardian, ready to build production token contracts on.',
		url: 'https://www.npmjs.com/package/solidity-kit',
		tags: ['library', 'web3'],
	},
	{
		id: 'solidity-proxy',
		name: 'solidity-proxy',
		title: 'Upgradeable proxy contracts, including an immutable router',
		description:
			'A collection of Solidity proxy patterns for upgradeable contracts: ERC1967 storage, ERC173 ownership, a Diamond (multi-facet) implementation, and an immutable router that dispatches calls to fixed implementations without a mutable storage slot.',
		url: 'https://www.npmjs.com/package/solidity-proxy',
		tags: ['library', 'web3'],
	},
	{
		id: 'remote-sql',
		name: 'remote-sql',
		title: 'A unified TypeScript interface for batch-based remote SQL',
		description:
			'A type-safe TypeScript interface that abstracts remote SQL databases which only support batch transactions, with prepared statements and parameter binding and ready-made backends for Cloudflare D1 and LibSQL behind one common API.',
		url: 'https://www.npmjs.com/package/remote-sql',
		sourcecode: 'https://github.com/wighawag/remote-sql',
		tags: ['library'],
	},
	{
		id: 'remote-procedure-call',
		name: 'remote-procedure-call',
		title: 'Type-safe JSON-RPC clients with optional rate-limiting',
		description:
			'A TypeScript library for building JSON-RPC clients with full type safety (pass a method map and every call is typed), plus error handling and optional rate-limiting, offered as both a curried and a proxied API.',
		url: 'https://www.npmjs.com/package/remote-procedure-call',
		tags: ['library'],
	},
	{
		id: 'synqable',
		name: 'synqable',
		title: 'Build syncable, local-first stores with CRDT conflict resolution',
		description:
			'A TypeScript library for building local-first stores: data lives locally and syncs to a server when available, with last-writer-wins CRDT merges, multi-account switching, a type-safe schema, and pluggable storage. Works as a Svelte store out of the box.',
		url: 'https://www.npmjs.com/package/synqable',
		tags: ['library'],
	},
	{
		id: 'purgatory',
		name: 'purgatory',
		title: 'A local mempool proxy to intercept and hold Ethereum transactions',
		description:
			'An RPC proxy that sits between your app and an Ethereum node: it intercepts `eth_sendRawTransaction`, holds transactions in a local mempool, and gives you full control (including gas-price filtering) over when and how they are forwarded upstream. Ideal for debugging and testing mempool behavior.',
		url: 'https://www.npmjs.com/package/purgatory',
		tags: ['library', 'web3'],
	},
	{
		id: 'prepare-for-web',
		name: 'prepare-for-web',
		title: 'Prepare a web folder with favicons and PWA files from a config',
		description:
			'A CLI that prepares a web output folder from a configuration file: generating favicons, PWA manifest files and related assets in one step so a build is ready to ship.',
		url: 'https://www.npmjs.com/package/prepare-for-web',
		tags: ['library', 'web'],
	},
	{
		id: 'dotenv-set',
		name: 'dotenv-set',
		title: 'Load multiple .env files based on the current mode',
		description:
			'Loads several .env files at once, layered by the active mode (e.g. base, then mode-specific, then local), so an app picks up the right environment for development, staging or production without hand-managing which file wins.',
		url: 'https://www.npmjs.com/package/dotenv-set',
		tags: ['library'],
	},
	{
		id: 'radiate',
		name: 'radiate',
		title: 'A minimal, type-safe event emitter for TypeScript',
		description:
			'A tiny, tree-shakeable, zero-dependency event emitter for TypeScript with fully typed event maps and listeners and a simple `on` / `off` / `once` / `emit` API. The event-emission core behind observator.',
		url: 'https://www.npmjs.com/package/radiate',
		sourcecode: 'https://github.com/wighawag/radiate',
		tags: ['library'],
	},
	{
		id: 'ethereum-tx-observer',
		name: 'ethereum-tx-observer',
		title: 'Track Ethereum transactions through their lifecycle, reactively',
		description:
			'A lightweight TypeScript library that tracks Ethereum transactions across their whole lifecycle (pending, mined, confirmed, dropped) and emits reactive updates as their status changes. Now part of the etherkit collection as @etherkit/tx-observer.',
		url: 'https://www.npmjs.com/package/ethereum-tx-observer',
		sourcecode: 'https://github.com/wighawag/ethereum-tx-observer',
		tags: ['library', 'web3'],
	},
	{
		id: 'webveil',
		name: 'webveil',
		title: 'Anonymous-capable, self-hosted, account-free web search and fetch for agents',
		description: 'Anonymous-capable, self-hosted, account-free web search and fetch for agents. CLI + MCP (built on incur), pi-agnostic. Swappable backend and egress (direct, http proxy, socks5/Tor).',
		url: 'https://www.npmjs.com/package/webveil',
		sourcecode: 'https://github.com/wighawag/webveil',
		tags: ['tooling'],
	},
	{
		id: 'eip-1193',
		name: 'eip-1193',
		title: 'TypeScript types for the EIP-1193 Ethereum provider',
		description:
			'A dependency-free set of TypeScript type definitions for the EIP-1193 Ethereum provider interface (the request/event contract every wallet and dapp speaks), so your code can talk to any injected provider with full type safety.',
		url: 'https://www.npmjs.com/package/eip-1193',
		tags: ['library', 'web3'],
	},
	{
		id: 'ethereum-indexer',
		name: 'ethereum-indexer',
		title: 'A lightweight, modular Ethereum event indexer that runs anywhere',
		description:
			'A lightweight, modular Ethereum event indexer that runs anywhere JavaScript does (browser, node, or workers). You supply a processor that folds contract events into state and a store to persist it, and it handles the fetch/reorg/replay loop, so an app can index directly on the client with no backend.',
		url: 'https://www.npmjs.com/package/ethereum-indexer',
		tags: ['library', 'web3'],
	},
	{
		id: 'missiv',
		name: 'missiv',
		title: 'A messaging system for Ethereum accounts',
		description:
			'Lets Ethereum accounts send each other encrypted messages, stored by a backend (Bun or Cloudflare Workers) and retrieved by clients, with real-time delivery over WebSockets. When a recipient has no public key on record yet, the sender can reach them with a clear-text introduction to make first contact.',
		url: 'https://www.npmjs.com/package/missiv',
		sourcecode: 'https://github.com/wighawag/missiv',
		tags: ['library', 'web3'],
	},
	{
		id: 'observator',
		name: 'observator',
		title: 'A type-safe observable store that emits JSON Patch on each change',
		description:
			'A type-safe observable store that emits an event for each top-level field change, with the callback receiving a JSON Patch (RFC 6902) array. Supports fine-grained keyed and value-based subscriptions and id-based array tracking. Built on patch-recorder and radiate.',
		url: 'https://www.npmjs.com/package/observator',
		sourcecode: 'https://github.com/wighawag/observator',
		tags: ['library'],
	},
	{
		id: 'unisig',
		name: 'unisig',
		title: 'Universal signals: a facade over any signal library',
		description:
			'A framework-agnostic, zero-dependency facade over any signal library\'s reactive primitives (reactive, signal, effect), with pluggable adapters for Svelte 5 and Solid.js so libraries can stay reactivity-agnostic.',
		sourcecode: 'https://github.com/wighawag/unisig',
		tags: ['library'],
	},
	{
		id: 'schema-for',
		name: 'schema-for',
		title: 'Pin a Zod schema to your canonical TypeScript types by exact identity',
		description:
			'A tiny, zero-dependency Zod 4 helper that forces, at compile time, a schema\'s input and output types to be EXACTLY your hand-written canonical types (not just assignable), so it catches extra keys and narrowed values the usual annotation lets through. Transform-aware and zero runtime cost.',
		sourcecode: 'https://github.com/wighawag/schema-for',
		tags: ['library'],
	},
	{
		id: 'picopilot',
		name: 'picopilot',
		title: 'An agent-first toolchain for PICO-8 game development',
		description:
			'An agent-first toolchain that makes PICO-8 game development easy with an LLM, built on the incur CLI framework: text-based tools for sprites, SFX/music, running, playtesting and exporting a cart, all designed to be driven by a coding agent.',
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
