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
                        'General Support/contact-us',
                        'General Support/miles',
                        'General Support/schedule-a-callback',
                        'General Support/service-status'
                    ]
                },
                {
                    label: 'Purchase Support',
                    items: [
                        'Purchase Support/ebay-orders',
                        'Purchase Support/sticker-orders'
                    ]
                },
                {
                    label: 'Software',
                    items: [
                        'Software/eol',
                        'Software/media-converter',
                        'Software/sonic-tracker',
                        {
                            label: 'TB App',
                            items: [
                                'Software/tb-app/android',
                                'Software/tb-app/cli',
                                'Software/tb-app/ios',
                                'Software/tb-app/windows'
                            ]
                        }
                    ]
                },
                {
                    label: 'Developer Resources',
                    items: [
                        'Developer Resources/open-source-contributions',
                        {
                            label: 'API',
                            items: [
                                'Developer Resources/api/blog',
                                'Developer Resources/api/motd',
                                'Developer Resources/api/products',
                                'Developer Resources/api/updates'
                            ]
                        }
                    ]
                }
            ]
		}),
	],
});
