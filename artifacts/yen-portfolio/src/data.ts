export const github = 'https://github.com/yentheterrible';
export const docs = 'https://monolith.yentheterrible.workers.dev/docs/';
export const havoc = 'https://havocbot.pages.dev/';
export const setupSteps = [
  {
    command: ',setup',
    description: 'Check permissions without changing the server.',
  },
  {
    command: ',log add #server-log moderation',
    description: 'Send moderation events to a dedicated channel.',
  },
  {
    command: ',config view',
    description: 'Review the active logging routes and roles.',
  },
];

export const email = 'yenthet3rrible@gmail.com';
export const discord = 'yentheterrible_';

export const screenshots = [
  {
    file: 'Theme-Midnight',
    name: 'Midnight theme',
    alt: 'Monolith appearance panel with theme, accent color, text size and navigation preferences',
    width: 1940,
    height: 1260,
  },
  {
    file: 'Monolith-Hub',
    name: 'Monolith Hub',
    alt: 'Game settings with grouped navigation and a field of view slider',
    width: 2160,
    height: 1460,
  },
  {
    file: 'Drift',
    name: 'Drift',
    alt: 'Lap timing dashboard with a sector chart and top speed bars',
    width: 1940,
    height: 1260,
  },
  {
    file: 'Color-Editor',
    name: 'Color editor',
    alt: 'Color picker with channel sliders, transparency and saved swatches',
    width: 1972,
    height: 1564,
  },
  {
    file: 'Axiom',
    name: 'Axiom',
    alt: 'Light layout with keybinds and input toggles for party controls',
    width: 1940,
    height: 1292,
  },
];

export const repositories = [
  {
    name: 'RL-bot',
    slug: 'RL-bot',
    language: 'Python',
    description:
      'Rocket League experiment using ball prediction to pick an intercept and PID control to steer.',
  },
  {
    name: 'Havoc Visual Engine',
    slug: 'havoc-visual-engine',
    language: 'Python / Luau',
    description:
      'Windows prototype that draws the latest frame of Roblox character geometry in a Qt overlay.',
  },
  {
    name: 'Winds',
    slug: 'winds',
    language: 'TypeScript',
    description:
      'The website for Winds, built with React, Vite and Tailwind CSS.',
  },
];

export const communities = [
  {
    name: 'H4xScripts',
    role: 'Bot development & management',
    description:
      'I built and managed Discord bots, wrote commands and connected them to external APIs.',
  },
  {
    name: 'Ronix',
    role: 'Former administrator',
    description:
      'I helped run the community and worked on moderation workflows and automation integrations.',
  },
  {
    name: 'Snowy Hub',
    role: 'Former developer',
    description:
      'I developed moderation tools and protection features for the community.',
  },
];
