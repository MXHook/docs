import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'MXHook',
  description: 'Open-source inbound email webhook platform — receive email, deliver structured JSON.',
  cleanUrls: true,
  appearance: 'dark',

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap', rel: 'stylesheet' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'MXHook Docs' }],
    ['meta', { property: 'og:description', content: 'Documentation for MXHook — open-source inbound email webhooks' }],
  ],

  themeConfig: {
    logo: undefined,
    siteTitle: 'MXHook',

    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'API Reference', link: '/api/' },
      { text: 'CLI', link: '/cli/' },
      { text: 'Website', link: 'https://mxhook.dev' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Quick Start', link: '/guide/quick-start' },
            { text: 'Concepts', link: '/guide/concepts' },
          ],
        },
        {
          text: 'Installation',
          items: [
            { text: 'Docker', link: '/guide/installation/docker' },
            { text: 'Binary', link: '/guide/installation/binary' },
            { text: 'Configuration', link: '/guide/installation/configuration' },
          ],
        },
        {
          text: 'Guides',
          items: [
            { text: 'MX Records', link: '/guide/guides/mx-records' },
            { text: 'Domain Management', link: '/guide/guides/domains' },
            { text: 'Routing Rules', link: '/guide/guides/routing' },
            { text: 'Webhook Payloads', link: '/guide/guides/webhooks' },
            { text: 'Webhook Verification', link: '/guide/guides/verification' },
            { text: 'Attachments', link: '/guide/guides/attachments' },
            { text: 'Dead Letter Queue', link: '/guide/guides/dlq' },
            { text: 'Replay', link: '/guide/guides/replay' },
          ],
        },
        {
          text: 'Enterprise',
          items: [
            { text: 'Overview', link: '/guide/enterprise/overview' },
            { text: 'Advanced Routing', link: '/guide/enterprise/advanced-routing' },
          ],
        },
        {
          text: 'Operations',
          items: [
            { text: 'Monitoring', link: '/guide/operations/monitoring' },
            { text: 'Security', link: '/guide/operations/security' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API Reference',
          items: [
            { text: 'Overview', link: '/api/' },
            { text: 'Authentication', link: '/api/authentication' },
            { text: 'Domains', link: '/api/domains' },
            { text: 'Routes', link: '/api/routes' },
            { text: 'Messages', link: '/api/messages' },
            { text: 'Dead Letter Queue', link: '/api/dlq' },
            { text: 'Replay', link: '/api/replay' },
          ],
        },
      ],
      '/cli/': [
        {
          text: 'CLI Reference',
          items: [
            { text: 'Overview', link: '/cli/' },
            { text: 'start', link: '/cli/start' },
            { text: 'domain', link: '/cli/domain' },
            { text: 'route', link: '/cli/route' },
            { text: 'logs', link: '/cli/logs' },
            { text: 'replay', link: '/cli/replay' },
            { text: 'status', link: '/cli/status' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mxhook/mxhook' },
    ],

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/mxhook/mxhook-docs/edit/main/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Released under the Apache 2.0 License.',
      copyright: 'Copyright 2024-present MXHook',
    },
  },
})
