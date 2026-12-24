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
    'Mehul Kumar is a full-stack developer in New Delhi. He builds web apps, AI tools and automations for startups, and open source like Platform Zero and Screenshelf.',
};

// Leave a link empty ('') and it is not shown.
export const links = {
  email: '', // e.g. 'hello@mehulkumar.dev'
  github: 'https://github.com/MehulKumars',
  linkedin: 'https://www.linkedin.com/in/mehulkumars-profile',
  x: 'https://x.com/lordlitachi', // not shown on the page; it tells search engines which profiles are mine
  // Your Discord username. Discord has no public profile address by name, so the site shows it with a copy button.
  discord: 'mehul._mli',
};

export const about = [
  'Most of my work is web apps in TypeScript, with NestJS, Next.js, PostgreSQL and Prisma, deployed on Google Cloud Run.',
  'Lately I have been building AI tools for clients. In my own time I build open source: a place to learn to code, a search engine for your screenshots, a security scanner for AI‑agent skills.',
  "I also make small puzzle games as [Tiffin Games](https://tiffingames.com), and I'm building a horror game in Unreal Engine 5.",
];

export const now = {
  label: 'December 2026',
  datetime: '2026-12',
  items: [
    'Building AI tools for clients.',
    'Growing Platform Zero, a free place to learn to code.',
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

// The projects with a film. Each one gets a big screen that plays a short silent loop; a click opens the whole film.
// The loops are src/assets/loops/<id>.mp4 (and .av1.mp4), the still is <id>.jpg, the whole film is public/films/<id>.mp4.
// `scene` is what the squares on both sides of the page draw while the project is on screen: see src/scripts/scenes.ts.
export type Film = {
  id: string;
  name: string;
  summary: string;
  facts: [string, string][];
  tags: string[];
  live?: { text: string; href: string };
  source: string;
  length: string;
  scene: string;
  alt: string;
};

export const films: Film[] = [
  {
    id: 'platform-zero',
    name: 'Platform Zero',
    summary:
      'Learn to build software by building it. Python, Go, C++ and React run inside the page, so there is nothing to install and no account to make.',
    facts: [
      ['Lessons', '226'],
      ['Practice problems', '52'],
      ['Projects', '48'],
    ],
    tags: ['TypeScript', 'React', 'WebAssembly'],
    live: { text: 'Start learning', href: 'https://mehulkumars.github.io/platform-zero/' },
    source: 'https://github.com/MehulKumars/platform-zero',
    length: '1:18',
    scene: 'sort',
    alt: 'Lessons in Platform Zero being used: a search algorithm runs step by step, and a server is given more visitors than it can take.',
  },
  {
    id: 'screenshelf',
    name: 'Screenshelf',
    summary:
      'Find any screenshot by describing it. Search "shoes" and it finds the sneakers, even with a typo, even in Hinglish. Nothing leaves your phone.',
    facts: [
      ['Runs on', 'Android and iOS'],
      ['Uploads', 'None'],
      ['Account', 'None'],
    ],
    tags: ['React Native', 'Kotlin', 'Swift'],
    source: 'https://github.com/MehulKumars/Screenshelf',
    length: '0:48',
    scene: 'shelf',
    alt: 'Screenshelf finding screenshots for the words paisa, sneekers and flight.',
  },
  {
    id: 'resume-templates',
    name: 'Awesome Resume Templates',
    summary:
      'Resume websites you can throw, pop and knock over. Fill in one file and pick the one that looks like you.',
    facts: [
      ['Templates', '19'],
      ['Files to fill in', '1'],
      ['Price', 'Free'],
    ],
    tags: ['JavaScript', 'WebGL', 'CSS'],
    live: { text: 'Try them all', href: 'https://mehulkumars.github.io/awesome-resume-templates/' },
    source: 'https://github.com/MehulKumars/awesome-resume-templates',
    length: '0:31',
    scene: 'flips',
    alt: 'A sea of identical resumes flips over into nineteen different websites, and some of them are played with.',
  },
  {
    id: 'wearable-freedom',
    name: 'Wearable Freedom',
    summary:
      "You're wearing earphones and a watch, and a call comes in. Android picks whichever connected last. This app lets you choose, without the maker's app.",
    facts: [
      ['Runs on', 'Android 12 and newer'],
      ['Internet access', 'None'],
      ['Status', 'Early test build'],
    ],
    tags: ['Kotlin', 'Jetpack Compose'],
    source: 'https://github.com/MehulKumars/Wearable-Freedom',
    length: '0:55',
    scene: 'routes',
    alt: 'Wearable Freedom: devices are dragged into order, and calls go to the first one.',
  },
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
  scene?: string;
  // `loop` plays src/assets/loops/<loop>.mp4 in place of the still; `before` turns the still into a before-and-after slider
  loop?: string;
  before?: string;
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
    name: 'Overheard',
    year: '2026',
    summary:
      'See what people really say about something. One search across Reddit, YouTube, Hacker News and more, with every quote linked to its source. The engine is Rust and runs in your browser.',
    tags: ['Rust', 'WebAssembly', 'JavaScript'],
    href: 'https://mehulkumars.github.io/overheard/',
    image: 'overheard.jpg',
    alt: 'Overheard summing up what people complain about, then opening one conversation with its replies.',
    fit: 'cover',
    focus: 'center top',
    scene: 'threads',
    loop: 'overheard',
  },
  {
    name: 'Boardlift',
    year: '2026',
    summary:
      'Turns a lecture video into a PDF of everything that was on the board. Every slide once, the handwriting kept, the teacher gone.',
    tags: ['Python', 'OpenCV', 'Windows'],
    href: 'https://github.com/MehulKumars/boardlift',
    image: 'boardlift-after.jpg',
    before: 'boardlift-before.jpg',
    alt: 'The page Boardlift made from the video, with nobody in front of it.',
    fit: 'cover',
    focus: 'center',
    scene: 'chalk',
  },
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
    scene: 'meters',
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
    scene: 'petals',
  },
];

export const games: Project[] = [
  {
    name: 'Sushi Loop',
    year: '2026',
    summary: 'Plates ride the belt one step every time you take one. Pack each bento with three of a kind.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/sushi-loop',
    image: 'sushi-screens.png',
    alt: 'Screens from Sushi Loop: the title screen, two levels in play and the level list.',
    fit: 'cover',
    focus: 'left center',
  },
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
    name: 'Label Hunt',
    year: '2026',
    summary: 'A word game: sort the cards into jars by a category you have to work out.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/Label-Hunt',
    image: 'jarful-board.png',
    alt: 'The Label Hunt board on a phone, with word cards waiting to be sorted into jars.',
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
