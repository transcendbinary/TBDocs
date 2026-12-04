// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Transcend Binary',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/transcendbinary' }],
			customCss: ['./src/styles/style.css',],
            sidebar: [
                'index',
                'glossary',
                {
                    label: 'General Support',
                    items: [
                        { autogenerate: { directory: 'General Support' } }
                    ]
                },
                {
                    label: 'Purchase Support',
                    items: [
                        { autogenerate: { directory: 'Purchase Support' } }
                    ]
                },
                {
                    label: 'Software',
                    items: [
                        { autogenerate: { directory: 'Software' } }
                    ]
                },
                {
                    label: 'Developer Resources',
                    items: [
                        { autogenerate: { directory: 'Developer Resources' } }
                    ]
                }
            ]
		}),
	],
});
