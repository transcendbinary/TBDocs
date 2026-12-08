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
                        'general-support/contact-us',
                        'general-support/miles',
                        'general-support/schedule-a-callback',
                        'general-support/service-status'
                    ]
                },
                {
                    label: 'Purchase Support',
                    items: [
                        'purchase-support/ebay-orders',
                        'purchase-support/sticker-orders'
                    ]
                },
                {
                    label: 'Software',
                    items: [
                        'software/eol',
                        'software/media-converter',
                        'software/sonic-tracker',
                        {
                            label: 'TB App',
                            items: [
                                'software/tb-app/android',
                                'software/tb-app/cli',
                                'software/tb-app/ios',
                                'software/tb-app/windows'
                            ]
                        }
                    ]
                },
                {
                    label: 'Developer Resources',
                    items: [
                        'developer-resources/open-source-contributions',
                        {
                            label: 'API',
                            items: [
                                'developer-resources/api/blog',
                                'developer-resources/api/motd',
                                'developer-resources/api/products',
                                'developer-resources/api/updates'
                            ]
                        }
                    ]
                }
            ]
		}),
	],
});
