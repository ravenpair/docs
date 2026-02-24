import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'RavenPair',
  description: 'Documentation for the RavenPair project',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'What is RavenPair?', link: '/guide/what-is-ravenpair' },
          { text: 'Getting Started', link: '/guide/getting-started' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ravenpair/docs' },
    ],
  },
})
