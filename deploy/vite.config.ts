import process from 'node:process';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
const rawBase = process.env.BASE_PATH;
const base = rawBase?.startsWith('/') ? (rawBase as `/${string}`) : '';

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({
			extensions: ['.svx', '.md'],
			templates: {
				blog: '#lib/layouts/blog.svelte',
			}
		}),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({}),
			paths: {
				base: process.argv.includes('dev') ? '' : base
			},
		}),
	]
});
