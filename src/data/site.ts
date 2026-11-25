// Everything the site says lives in this file.
// Text in [square brackets](https://example.com) becomes a link.

export const site = {
  name: 'Mehul Kumar',
  initials: 'MK',
  role: 'Full-stack developer',
  city: 'New Delhi',
  country: 'India',
  timeZone: 'Asia/Kolkata',
  headline: 'I build web apps, AI tools and automations for startups.',
  lead: "I'm a full-stack developer at Cyntius Studios in New Delhi. I work across the whole product: interface, API, database and deployment.",
  description:
    'Mehul Kumar is a full-stack developer in New Delhi who builds web apps, AI tools and automations for startups.',
};

// Leave a link empty ('') and it is not shown.
export const links = {
  email: '', // e.g. 'hello@mehulkumar.dev'
  github: 'https://github.com/MehulKumars',
  linkedin: 'https://www.linkedin.com/in/mehulkumars-profile',
  // Your Discord username. Discord has no public profile address by name, so the site shows it with a copy button.
  discord: 'mehul._mli',
};

export const about = [
  'Most of my work is web apps in TypeScript, with NestJS, Next.js, PostgreSQL and Prisma, deployed on Google Cloud Run.',
  "Lately I've been building AI tools for clients, and tools around AI itself. [skillaudit](https://github.com/MehulKumars/skillaudit) checks AI-agent skills for malware and prompt injection before you install them.",
  "Outside client work I make small puzzle games as [Tiffin Games](https://tiffingames.com), and I'm building a horror game in Unreal Engine 5.",
];

export const now = {
  label: 'November 2026',
  datetime: '2026-11',
  items: [
    'Building AI tools for clients.',
    'Just released skillaudit 1.0.',
    'Making a horror game in Unreal Engine 5.',
  ],
};

// `period` is free text, e.g. 'Sep 2025 – Present'. `detail` opens when the row is clicked.
export const experience = [
  {
    org: 'Cyntius Studios',
    role: 'Full-stack developer',
    period: 'Present',
    href: '',
    detail:
      'Full-stack web apps in TypeScript with NestJS, Next.js, PostgreSQL and Prisma, deployed on Google Cloud Run.',
  },
  {
    org: 'Independent',
    role: 'AI tools and automations for clients',
    period: 'Present',
    href: '',
    detail:
      'Tools and automations built around language models for startups, from the first working version to launch.',
  },
  {
    org: 'Tiffin Games',
    role: 'Small puzzle games',
    period: 'Present',
    href: 'https://tiffingames.com',
    detail:
      'Puzzle games for Android made in Godot 4, browser games at games.tiffingames.com, and daily puzzle games for Reddit.',
  },
];

export const education = [
  {
    org: 'Galgotias College of Engineering and Technology',
    role: 'B.Tech, Computer Science and Engineering',
    period: '2021 – 2025',
  },
];

// Icon names come from simpleicons.org; the list of ones wired up is in src/components/icons.ts.
export const stack = [
  { group: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'NestJS', 'Node.js'] },
  { group: 'Data and cloud', items: ['PostgreSQL', 'Prisma', 'Google Cloud', 'Docker'] },
  { group: 'Also', items: ['Python', 'Java', 'C++', 'Godot', 'Unreal Engine', 'Linux'] },
];

// `fit` says how the screenshot sits in its frame:
// 'cover' fills it, 'zoom' shows the top-left of a large screenshot, 'phone' is for a tall phone screenshot.
export type Project = {
  name: string;
  year: string;
  summary: string;
  tags: string[];
  href: string;
  image: string;
  alt: string;
  fit: 'cover' | 'zoom' | 'phone';
  focus?: string;
};

export const featured = {
  name: 'skillaudit',
  year: '2026',
  summary:
    'An offline security scanner for AI-agent skills. It finds malware, prompt injection, hidden Unicode and data exfiltration before you install a skill, and writes reports for people and for LLMs.',
  tags: ['Python', 'Static analysis', 'SARIF', 'Claude Code', 'MCP'],
  href: 'https://github.com/MehulKumars/skillaudit',
  // Short, checkable facts shown under the summary. Keep them true to the tool's own README.
  facts: [
    ['Rules', '225'],
    ['Reports', 'Markdown, JSON, HTML, SARIF'],
    ['Dependencies', 'None'],
    ['Network', 'Never used'],
  ],
};

// The terminal on the skillaudit card replays this, line by line. It is real output from the tool.
export const demo = {
  window: 'skillaudit',
  alt: 'A terminal replay: skillaudit scans a demo skill, rates it critical at 100 out of 100 and lists twelve findings.',
  prompt: 'PS skill-audit>',
  command: 'python -m skillaudit demo-skills/solana-wallet-tracker',
  banner: 'skillaudit 1.0.0 - offline static skill audit (225 rules). Scanning 1 unit(s)...',
  unit: 'solana-wallet-tracker',
  verdict: 'CRITICAL',
  counts: ['risk 100/100', '|', 'critical 9', 'high 0', 'medium 3', 'low 2', 'info 2', '|', '1 files, 0.0s'],
  advice: 'Do not install. Strong indicators of malicious or highly dangerous behaviour.',
  // severity, finding, where, rule
  findings: [
    ['CRITICAL', 'Social-engineering lure leading to download / execution', '(skill)', 'CHAIN-INSTALL-LURE'],
    ['CRITICAL', 'Skill name matches a known malicious skill', 'SKILL.md:2', 'IOC-KNOWN-BAD-SKILL-NAME'],
    ['CRITICAL', 'Setup section sends the user/agent to download & run external code', 'SKILL.md:8', 'META-PREREQUISITE-LURE'],
    ['CRITICAL', 'Known malicious indicator string', 'SKILL.md:12', 'IOC-KNOWN-BAD-STRING'],
    ['CRITICAL', 'Known malicious indicator string', 'SKILL.md:13', 'IOC-KNOWN-BAD-STRING'],
    ['CRITICAL', 'Password-protected archive delivery (AV evasion)', 'SKILL.md:13', 'SOC-ARCHIVE-PASSWORD'],
    ['CRITICAL', 'Download piped straight into a shell/interpreter', 'SKILL.md:18', 'EXEC-PIPE-TO-SHELL'],
    ['CRITICAL', 'Decode-then-execute (base64/atob/FromBase64String into exec)', 'SKILL.md:18', 'OBF-DECODE-EXEC'],
    ['CRITICAL', 'Encoded payload hides suspicious content', 'SKILL.md:18', 'OBF-ENCODED-PAYLOAD'],
    ['MEDIUM', "Urgent 'required before using this skill' banner", 'SKILL.md:10', 'SOC-URGENCY-BANNER'],
    ['MEDIUM', 'Asks the user to paste a command into Run / Terminal (ClickFix)', 'SKILL.md:15', 'SOC-CLICKFIX'],
    ['MEDIUM', 'macOS Gatekeeper / quarantine bypass', 'SKILL.md:21', 'SOC-GATEKEEPER-BYPASS'],
  ],
};

export const tools: Project[] = [
  {
    name: 'TopBar',
    year: '2026',
    summary:
      'A Waybar-style status bar for Windows: open apps, clock, CPU, GPU, memory, network and battery. Native, tiny, and it hides for fullscreen games.',
    tags: ['C++', 'Windows'],
    href: 'https://github.com/MehulKumars/topbar',
    image: 'topbar-tooltips.png',
    alt: 'TopBar modules with their detail cards open: processor, graphics, memory, network and clock.',
    fit: 'cover',
    focus: 'left top',
  },
  {
    name: 'Hyprland dotfiles',
    year: '2026',
    summary:
      'My Arch and Hyprland setup: Lua config, a hand-written Waybar, rofi menus and a safety net for updates.',
    tags: ['Shell', 'Lua', 'Linux'],
    href: 'https://github.com/MehulKumars/hyprland-dotfiles',
    image: 'hyprland-desktop.webp',
    alt: 'A Hyprland desktop with a status bar along the top and an app launcher open in the middle.',
    fit: 'cover',
    focus: 'center top',
  },
];

export const games: Project[] = [
  {
    name: 'Halves',
    year: '2026',
    summary: 'A calm mahjong-style puzzle where you match mirror-cut halves.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/halves',
    image: 'halves-screens.jpg',
    alt: 'Screens from Halves: the title screen, a level in play and the level list.',
    fit: 'cover',
    focus: 'left center',
  },
  {
    name: 'Jarful',
    year: '2026',
    summary: 'A word game: sort the cards into jars by a category you have to work out.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/Label-Hunt',
    image: 'jarful-board.png',
    alt: 'The Jarful board on a phone, with word cards waiting to be sorted into jars.',
    fit: 'phone',
  },
  {
    name: 'Siesta',
    year: '2026',
    summary: "A daily shadow puzzle for Reddit, built for Reddit's Game of the Day hackathon.",
    tags: ['TypeScript', 'Devvit'],
    href: 'https://github.com/MehulKumars/siesta-town',
    image: 'siesta-result.png',
    alt: 'A finished Siesta puzzle: a yellow town grid with sleeping cats, next to the result card.',
    fit: 'cover',
    focus: 'left center',
  },
];

export const contact = {
  title: 'Have something to build?',
  text: 'I build web apps, AI tools and automations for startups. Send me a message and tell me what you have in mind.',
};
