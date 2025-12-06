import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics — Essentials',
  tagline: 'Learn to build intelligent physical systems with AI',
  favicon: 'img/favicon.ico',

  url: 'https://yourusername.github.io',
  baseUrl: '/',

  organizationName: 'yourusername',
  projectName: 'physical-ai-textbook',

  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/yourusername/physical-ai-textbook/tree/main/website/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },
    navbar: {
      title: 'Physical AI Textbook',
      logo: {alt: 'Physical AI Logo', src: 'img/logo.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'textbookSidebar', position: 'left', label: 'Chapters'},
        {href: 'https://github.com/yourusername/physical-ai-textbook', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Textbook',
          items: [
            {label: 'Chapter 1: Introduction', to: '/docs/chapter-1-introduction-to-physical-ai'},
            {label: 'Chapter 6: Capstone', to: '/docs/chapter-6-capstone-ai-robot-pipeline'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'ROS 2 Docs', href: 'https://docs.ros.org/'},
            {label: 'Gazebo Simulator', href: 'https://gazebosim.org/'},
            {label: 'NVIDIA Isaac Sim', href: 'https://developer.nvidia.com/isaac-sim'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'GitHub', href: 'https://github.com/yourusername/physical-ai-textbook'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Physical AI Textbook.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'typescript', 'yaml', 'bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
