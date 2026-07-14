import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
import {sveltekit} from '@sveltejs/kit/vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	build: {emptyOutDir: true},
	server: {host: '127.0.0.1'},
});
