const config = {
  title: 'Dedi Prastiyo',
  tagline: 'Learn. Build. Document. Improve.',
  favicon: 'img/favicon.svg',
  url: 'https://dediprastiyo.my.id',
  baseUrl: '/',
  organizationName: 'dedip04',
  projectName: 'dediprastiyo-learning-hub',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [[
    'classic',
    {
      docs: { sidebarPath: require.resolve('./sidebars.js'), routeBasePath: 'notes', editUrl: undefined },
      blog: { showReadingTime: true, blogTitle: 'Learning Journal', blogDescription: 'Notes, experiments, and lessons from my IT learning journey.' },
      theme: { customCss: require.resolve('./src/css/custom.css') }
    }
  ]],
  themeConfig: {
    image: 'img/social-card.svg',
    navbar: {
      title: 'DEDI PRASTIYO',
      logo: { alt: 'DP', src: 'img/favicon.svg' },
      items: [
        { to: '/notes/intro', label: 'Learning Notes', position: 'left' },
        { to: '/blog', label: 'Journal', position: 'left' },
        { to: '/#labs', label: 'Labs', position: 'left' },
        { to: '/#about', label: 'About', position: 'right' },
        { href: 'https://github.com/dedip04', label: 'GitHub ↗', position: 'right' }
      ]
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'Explore', items: [{ label: 'Learning Notes', to: '/notes/intro' }, { label: 'Learning Journal', to: '/blog' }] },
        { title: 'Connect', items: [{ label: 'GitHub', href: 'https://github.com/dedip04' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/' }] }
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Dedi Prastiyo. Built with Docusaurus.`
    },
    prism: { theme: require('prism-react-renderer').themes.github, darkTheme: require('prism-react-renderer').themes.dracula }
  }
};
module.exports = config;
