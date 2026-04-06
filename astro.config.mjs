// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	integrations: [
		starlight({
			title: 'BookSkeleton',
			description: 'A very simple book skeleton built with Astro and Starlight.',
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Home', link: '/' },
				{ label: 'Introduction', slug: 'introduction' },
				{
					label: 'Part One: Foundations',
					items: [
						{ label: 'Overview', slug: 'part-one' },
						{ label: 'Chapter 1', slug: 'part-one/chapter-1' },
						{ label: 'Chapter 2', slug: 'part-one/chapter-2' },
					],
				},
				{
					label: 'Part Two: Practice',
					items: [
						{ label: 'Overview', slug: 'part-two' },
						{ label: 'Chapter 3', slug: 'part-two/chapter-3' },
						{ label: 'Chapter 4', slug: 'part-two/chapter-4' },
						{ label: 'Appendix', slug: 'appendix' },
						{ label: 'References Guide', slug: 'references' },
						{ label: 'Bibliography', slug: 'bibliography' },
					],
				},
			],
		}),
	],
});
