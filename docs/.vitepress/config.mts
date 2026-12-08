import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Exit Fresh',
  description: 'IS117 group business research: an interior car-care kit that comes with a scent.',
  base: '/is117-group-business/',
  cleanUrls: true,
  appearance: false,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Try the store', link: 'https://konradsikorski5.github.io/is117-group-business/store/a.html', target: '_self' },
      { text: 'Research', link: '/research' },
      { text: 'Plan', link: '/plan' },
      { text: 'Build A/B', link: '/build' },
      { text: 'Improve', link: '/improve' },
      { text: 'Team', link: '/team' }
    ],
    sidebar: [
      { text: 'Start here', items: [{ text: 'Overview', link: '/' }] },
      {
        text: 'Research',
        items: [
          { text: 'Research findings', link: '/research' },
          { text: 'Sources & check dates', link: '/sources' }
        ]
      },
      { text: 'Plan', items: [{ text: 'Group plan', link: '/plan' }] },
      { text: 'Build', items: [{ text: 'Build A/B', link: '/build' }, { text: 'Improve', link: '/improve' }] },
      { text: 'Team', items: [{ text: 'Team, contributions & reviews', link: '/team' }] }
    ],
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
    footer: {
      message: '<a href="/is117-group-business/sources">Sources</a> · <a href="https://github.com/KonradSikorski5/is117-group-business">Code on GitHub</a> · <a href="https://konradsikorski5.github.io/portfolio/projects/exit-fresh">Konrad\'s project page</a> · <a href="https://konradsikorski5.github.io/portfolio/">Konrad\'s portfolio</a>',
      copyright: 'Class project for IS117-005 (NJIT). Exit Fresh is a fictional business. Demo orders are never charged or shipped.'
    }
  }
})
