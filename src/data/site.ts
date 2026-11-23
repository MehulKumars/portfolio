// Everything the site says lives here. Edit this file to change the words.

export const site = {
  first: 'Mehul',
  last: 'Kumar',
  initials: 'MK',
  role: 'Full-stack developer',
  tagline: 'I build AI tools, automations and the products around them.',
  // Shown to search engines and in link previews.
  description:
    'Mehul Kumar is a full-stack developer who builds AI tools, automations and products for startups.',
};

// Contact links. Leave a value empty and that link is not shown.
export const links: { label: string; href: string }[] = [
  { label: 'Email', href: '' }, // e.g. 'mailto:you@your-domain.com'
  { label: 'GitHub', href: 'https://github.com/MehulKumars' },
  { label: 'LinkedIn', href: '' }, // e.g. 'https://www.linkedin.com/in/your-handle'
];

// The same story at three lengths. Each entry is one paragraph.
export const bio = {
  short: "I'm Mehul. I build AI tools and automations, and I help startups get their products launched.",
  mid: [
    "I'm Mehul, a full-stack developer who works mostly with AI.",
    'Most of what I build sits where a product meets a model: generative AI features, machine-learning pipelines, and the automation that ties them together. I like taking something from a rough idea to a launched product, including the brand it ships under.',
    "When I'm not building for someone else, I build tools for myself. The latest are a security scanner for AI-agent skills and a status bar for Windows that fits in under 1 MB.",
  ],
  // Added after the paragraphs above when a visitor picks "The long version".
  more: [] as string[],
};

export const craft: { name: string; line: string }[] = [
  { name: 'Full-stack web', line: 'Interface, backend, database and deployment. I build the whole thing.' },
  { name: 'Generative AI', line: 'Features built on language models, grounded in real data and tested before they ship.' },
  { name: 'Automation', line: "Agents and pipelines that take repetitive work off people's plates." },
  { name: 'Machine learning', line: 'Models trained and tuned for one job, then put into production.' },
  { name: 'Launch and branding', line: 'Naming, identity and the landing page, so a product arrives looking finished.' },
];

// Add a project: put its image in src/assets and add an entry here.
// `shape` is 'window' for a normal screenshot or 'strip' for a very wide, short one.
export const projects: {
  name: string;
  summary: string;
  image: string;
  alt: string;
  shape: 'window' | 'strip';
  href?: string;
}[] = [
  {
    name: 'skillaudit',
    summary:
      'A security scanner for AI-agent skills. It finds malware, prompt injection and hidden payloads before anything is installed, and it runs fully offline.',
    image: 'skillaudit-terminal.png',
    alt: 'skillaudit in a terminal, marking a malicious demo skill as critical',
    shape: 'window',
  },
  {
    name: 'TopBar',
    summary: 'A native status bar for Windows. One executable under 1 MB that uses about 0.04% of the CPU.',
    image: 'topbar-right.png',
    alt: 'TopBar showing CPU, GPU, memory, disk, volume and battery readings',
    shape: 'strip',
  },
];

export const now = {
  datetime: '2026-11',
  label: 'November 2026',
  items: [
    'Building AI tools and automations for startups.',
    'Just released skillaudit 1.0.',
    'Putting this site together.',
  ],
};
