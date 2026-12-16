// @ts-check
import { defineConfig } from 'astro/config';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';

// Host-neutral adapter: content pages prerender to static HTML, and the one
// on-demand route (/tina-island, the visual-editing endpoint) is served by
// whichever host built the site. Local builds fall back to a Node server.
async function getAdapter() {
	const nodeStandalone = async () => (await import('@astrojs/node')).default({ mode: 'standalone' });
	const cloudflare = async () => (await import('@astrojs/cloudflare')).default();

	switch (process.env.DEPLOY_ADAPTER) {
		case 'cloudflare': return cloudflare();
		case 'node': return nodeStandalone();
		case undefined: break;
		default:
			console.warn(`[astro.config] Unknown DEPLOY_ADAPTER "${process.env.DEPLOY_ADAPTER}"`);
	}
	if (process.env.WORKERS_CI || process.env.CF_PAGES) return cloudflare();
	return nodeStandalone();
}

function getSiteUrl() {
	if (process.env.SITE_URL) return process.env.SITE_URL;
	if (process.env.CF_PAGES_URL) return process.env.CF_PAGES_URL;
	return 'http://localhost:4321';
}

export default defineConfig({
	site: getSiteUrl(),
	output: 'static',
	adapter: await getAdapter(),
	build: { format: 'file' },
	integrations: [tina()],
	vite: {
		plugins: [tinaAdminDevRedirect()],
		ssr: {
			noExternal: ['@tinacms/astro', '@tinacms/bridge'],
		},
	},
});
