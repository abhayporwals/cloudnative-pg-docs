import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'CloudNativePG',
  tagline: 'Kubernetes-native PostgreSQL operator',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://cloudnative-pg.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'cloudnative-pg', // Usually your GitHub org/user name.
  projectName: 'cloudnative-pg', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/cloudnative-pg/cloudnative-pg/tree/main/docs/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/cloudnative-pg/cloudnative-pg/tree/main/docs/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/cloudnative-pg-social-card.jpg',
    navbar: {
      title: 'CloudNativePG',
      logo: {
        alt: 'CloudNativePG Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'dropdown',
          label: 'Community',
          position: 'right',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg',
            },
            {
              label: 'Slack',
              href: 'https://cloud-native.slack.com/archives/C02V9A1N9DD',
            },
            {
              label: 'Discussions',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/discussions',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Resources',
          position: 'right',
          items: [
            {
              label: 'Releases',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/releases',
            },
            {
              label: 'Container Images',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/pkgs/container/cloudnative-pg',
            },
            {
              label: 'CNCF Project',
              href: 'https://www.cncf.io/projects/cloudnative-pg/',
            },
          ],
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/intro',
            },
            {
              label: 'Architecture',
              to: '/docs/architecture',
            },
            {
              label: 'Quick Start',
              to: '/docs/quickstart',
            },
            {
              label: 'Samples',
              to: '/docs/samples',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg',
            },
            {
              label: 'Slack',
              href: 'https://cloud-native.slack.com/archives/C02V9A1N9DD',
            },
            {
              label: 'Discussions',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/discussions',
            },
            {
              label: 'Contributing',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/blob/main/CONTRIBUTING.md',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'Releases',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/releases',
            },
            {
              label: 'Container Images',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/pkgs/container/cloudnative-pg',
            },
            {
              label: 'CNCF Project',
              href: 'https://www.cncf.io/projects/cloudnative-pg/',
            },
            {
              label: 'Adopters',
              href: 'https://github.com/cloudnative-pg/cloudnative-pg/blob/main/ADOPTERS.md',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} CloudNativePG a Series of LF Projects, LLC. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['yaml', 'bash', 'json'],
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
