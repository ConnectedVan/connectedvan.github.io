// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ConnectedVan',
  tagline: 'Open-source hardware modules & Home Assistant integrations for smart vans, RVs, and boats',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://connected-van.com',
  // Set the /<baseUrl>/ pathname of your site.
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'ConnectedVan',
  projectName: 'connectedvan.github.io',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,

        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/CVan-icon_v3.0 200px.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'ConnectedVan',
        logo: {
          alt: 'ConnectedVan Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'dropdown',
            label: 'Documentation',
            position: 'left',
            items: [
              {
                label: 'Ecosystem Overview',
                to: '/docs/',
              },
              {
                label: 'Hardware Modules',
                to: '/docs/category/hardware-modules',
              },
              {
                label: 'Home Assistant Integrations',
                to: '/docs/category/home-assistant-integrations',
              },
            ],
          },
          {
            href: 'https://github.com/ConnectedVan',
            label: 'GitHub',
            position: 'right',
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
                label: 'Ecosystem Overview',
                to: '/docs/',
              },
              {
                label: 'Hardware Modules',
                to: '/docs/category/hardware-modules',
              },
              {
                label: 'Home Assistant Integrations',
                to: '/docs/category/home-assistant-integrations',
              },
            ],
          },
          {
            title: 'Projects',
            items: [
              {
                label: 'Autoterm Heater Module',
                to: '/docs/hardware-modules/autoterm-heater',
              },
              {
                label: 'Teltonika RutOS Manager',
                to: '/docs/home-assistant-integrations/teltonika-rutos-manager',
              },
              {
                label: 'Teltonika Dashboard Cards & Demo',
                to: '/docs/home-assistant-integrations/teltonika-rutos-manager/dashboard-cards',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub Organization',
                href: 'https://github.com/ConnectedVan',
              },
              {
                label: 'Teltonika RutOS Manager (GitHub)',
                href: 'https://github.com/ConnectedVan/ha-teltonika-rutos-manager',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} ConnectedVan. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
