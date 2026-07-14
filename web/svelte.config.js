import adapter from '@sveltejs/adapter-static';
import {execSync} from 'node:child_process';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';

let VERSION = `timestamp_${Date.now()}`;
try {
	VERSION = execSync('git rev-parse --short HEAD', {
		stdio: ['ignore', 'pipe', 'ignore'],
	})
		.toString()
		.trim();
	try {
		const output = execSync('git status --porcelain', {encoding: 'utf8'});
		if (output.trim().length > 0) {
			VERSION += '-dirty';
			console.warn(`[!] repo has some uncommited changes...`);
		}
	} catch (error) {
		console.error('Error checking git status:', error);
	}
} catch (e) {
	console.error(e);
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		version: {name: VERSION},
		adapter: adapter({
			assets: 'build',
			pages: 'build',
			// SPA fallback: any unknown deep path (including embedded-project
			// sub-paths that are not prerendered) still lands on our hub instead
			// of a hard 404. This is the sub-folder-catalog benefit we want.
			fallback: '404.html',
			strict: false,
		}),
		prerender: {
			// The wrapped-embed pages iframe `./_site/`, which does not exist at
			// prerender time (it is copied in by scripts/embed-projects.mjs after the
			// build). Don't fail the build on that missing internal link.
			handleHttpError: ({path, message}) => {
				if (path.endsWith('/_site/') || path.includes('/_site/')) return;
				throw new Error(message);
			},
		},
		serviceWorker: {
			register: false,
		},
		paths: {
			// relative paths so the site works under any base path (IPFS-safe,
			// and lets embedded project builds resolve their own assets).
			relative: true,
		},
	},
};

export default config;
