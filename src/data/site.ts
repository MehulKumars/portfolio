// Everything the site says lives in this file.
// Text in [square brackets](https://example.com) becomes a link.

export const site = {
  name: 'Mehul Kumar',
  role: 'Full-stack developer',
  headline:
    'I’m a full-stack developer. I build web apps, AI tools and automations, and games on the side in Unreal and Unity.',
  description:
    'Mehul Kumar is a full-stack developer who builds web apps, AI tools, automations and games. Available for full-time remote roles, contract work and game commissions.',
};

// Leave a link empty ('') and it is not shown.
export const links = {
  email: '', // e.g. 'hello@mehulkumar.dev'
  github: 'https://github.com/MehulKumars',
  linkedin: 'https://www.linkedin.com/in/mehulkumars-profile',
  x: 'https://x.com/lordlitachi', // not shown on the page; it tells search engines which profiles are mine
  // Your Discord username. Discord has no public profile address by name, so it is shown as text.
  discord: 'mehul._mli',
};

export const about = [
  'I’m available for full-time remote roles, contract work and collaborations. I work on the whole product, from the first screen to the database and the launch.',
  'I also take commissions for games. If the idea is right, I’ll help you turn it into something people can play. [Tell me about it](#contact).',
];

// `period` is shown beside the entry, e.g. '2025 – now'. Leave it empty ('') and nothing is shown.
export const experience = [
  {
    org: 'Cynthius Studios',
    role: 'Full-stack developer',
    period: '',
    href: '',
    detail:
      'Web apps in TypeScript, with Next.js, NestJS, PostgreSQL and Prisma, on Google Cloud Run.',
  },
  {
    org: 'Independent',
    role: 'AI tools and automations for startups',
    period: '',
    href: '',
    detail:
      'Built around language models, from the first working version to launch.',
  },
  {
    org: 'Tiffin Games',
    role: 'Small puzzle games',
    period: '',
    href: 'https://tiffingames.com',
    detail:
      'For Android, the browser and Reddit.',
  },
];

export const education = [
  {
    org: 'Galgotias College of Engineering and Technology',
    role: 'B.Tech, Computer Science and Engineering',
    period: '2021 – 2025',
  },
];

export const stack = [
  { group: 'Web', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'NestJS', 'Node.js', 'Astro', 'Three.js', 'WebAssembly'] },
  { group: 'Data and cloud', items: ['PostgreSQL', 'Prisma', 'SQLite', 'Google Cloud', 'Docker', 'GitHub Actions'] },
  { group: 'Mobile', items: ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose', 'Swift'] },
  { group: 'Systems and tools', items: ['Rust', 'C++', 'Python', 'Java', 'Lua', 'OpenCV', 'Linux'] },
  { group: 'Games', items: ['Unreal Engine', 'Unity', 'Godot', 'Reddit Devvit'] },
];

// The projects, in the order they are shown. Each one gets a big screen that plays a short silent loop.
// The loops are src/assets/loops/<id>.mp4 (and .av1.mp4), the still is <id>.jpg. With a `length`, the project also has
// a whole film with sound, public/films/<id>.mp4, which opens with a click.
// The first one is shown across the whole page, the rest two to a row.
export type Project = {
  id: string;
  name: string;
  summary: string;
  tags: string[];
  live?: { text: string; href: string };
  source: string;
  length?: string;
  alt: string;
};

export const projects: Project[] = [
  {
    id: 'platform-zero',
    name: 'Platform Zero',
    summary:
      'Learn to build software by building it. 226 lessons, 52 practice problems and 48 projects, with Python, Go, C++ and React running inside the page. Nothing to install, no account.',
    tags: ['TypeScript', 'React', 'WebAssembly'],
    live: { text: 'Start learning', href: 'https://mehulkumars.github.io/platform-zero/' },
    source: 'https://github.com/MehulKumars/platform-zero',
    length: '1:18',
    alt: 'Lessons in Platform Zero being used: a search algorithm runs step by step, and a server is given more visitors than it can take.',
  },
  {
    id: 'screenshelf',
    name: 'Screenshelf',
    summary:
      'Find any screenshot by describing it. Search “shoes” and it finds the sneakers, even with a typo, even in Hinglish. Nothing leaves your phone.',
    tags: ['React Native', 'Kotlin', 'Swift'],
    source: 'https://github.com/MehulKumars/Screenshelf',
    length: '0:48',
    alt: 'Screenshelf finding screenshots for the words paisa, sneekers and flight.',
  },
  {
    id: 'overheard',
    name: 'Overheard',
    summary:
      'See what people really say about something. One search across forums, videos and app reviews, with every quote linked to its source. The engine is Rust and runs in your browser.',
    tags: ['Rust', 'WebAssembly', 'JavaScript'],
    live: { text: 'Open Overheard', href: 'https://mehulkumars.github.io/overheard/' },
    source: 'https://github.com/MehulKumars/overheard',
    alt: 'Overheard summing up what people say about notes apps, narrowed to the complaints, then opening one conversation with its replies.',
  },
  {
    id: 'boardlift',
    name: 'Boardlift',
    summary:
      'Turns a lecture video into a PDF of everything that was on the board. Every slide once, the handwriting kept, the teacher gone. It runs on your own PC.',
    tags: ['Python', 'OpenCV', 'JavaScript'],
    live: { text: 'Download', href: 'https://github.com/MehulKumars/boardlift/releases/latest' },
    source: 'https://github.com/MehulKumars/boardlift',
    length: '0:30',
    alt: 'A teacher stands in front of the notes in a lecture video. A line passes over the picture and only the notes are left.',
  },
  {
    id: 'skillaudit',
    name: 'skillaudit',
    summary:
      'A security scanner for AI-agent skills. It finds malware, prompt injection and data theft before you install one. 225 rules, no dependencies, never goes online.',
    tags: ['Python', 'Static analysis', 'SARIF'],
    source: 'https://github.com/MehulKumars/skillaudit',
    alt: 'A skillaudit report: a skill that looks harmless is rated critical, 100 out of 100, and the reasons are listed.',
  },
  {
    id: 'resume-templates',
    name: 'Awesome Resume Templates',
    summary:
      'Nineteen free resume websites you can throw, pop and knock over. Fill in one file and pick the one that looks like you.',
    tags: ['JavaScript', 'WebGL', 'CSS'],
    live: { text: 'Try them all', href: 'https://mehulkumars.github.io/awesome-resume-templates/' },
    source: 'https://github.com/MehulKumars/awesome-resume-templates',
    length: '0:31',
    alt: 'A sea of identical resumes flips over into nineteen different websites, and some of them are played with.',
  },
  {
    id: 'hyprland',
    name: 'Hyprland dotfiles',
    summary:
      'My Arch Linux desktop: a hand-written bar, my own launcher and clipboard menus, the config moved to Lua, and one command to undo a bad update.',
    tags: ['Lua', 'Python', 'Shell'],
    source: 'https://github.com/MehulKumars/hyprland-dotfiles',
    alt: 'My Linux desktop: the app launcher opens, then the list of keyboard shortcuts, then the animated power menu.',
  },
  {
    id: 'wearable-freedom',
    name: 'Wearable Freedom',
    summary:
      "You’re wearing earphones and a watch, and a call comes in. Android picks whichever connected last. This app lets you choose. Early test build.",
    tags: ['Kotlin', 'Jetpack Compose'],
    source: 'https://github.com/MehulKumars/Wearable-Freedom',
    length: '0:55',
    alt: 'Wearable Freedom: devices are dragged into order, and calls go to the first one.',
  },
  {
    id: 'topbar',
    name: 'TopBar',
    summary:
      'A status bar for Windows. Your open apps, the clock and the whole system in one line, with a card of details when you hover. One file, under 1 MB.',
    tags: ['C++', 'Windows'],
    source: 'https://github.com/MehulKumars/topbar',
    alt: 'The pointer moves along TopBar, and cards for the processor, graphics, memory and storage drop down.',
  },
];

// The big one. A picture across the whole page, above the small games: src/assets/my-sins.jpg
export const horror = {
  name: 'My Sins',
  tags: ['Unreal Engine 5'],
  summary:
    'A realistic survival horror game built around a strong story, inspired by A Christmas Carol, with new mechanics. Made with a small team.',
  news: 'An in-game shot, and all I can show for now. Planned for January 2027.',
  alt: 'In the game: a dim hospital office at night, with a leather sofa under the window, a heavy steel door and a desk in the foreground.',
};

// The small games. Each one plays on its own phone: src/assets/loops/<id>.mp4, 480 wide, recorded from the game itself.
export type Game = { id: string; name: string; summary: string; tags: string[]; href: string; alt: string };

export const games: Game[] = [
  {
    id: 'sushi-loop',
    name: 'Sushi Loop',
    summary: 'Plates ride the belt one step every time you take one. Pack each bento with three of a kind.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/sushi-loop',
    alt: 'A level of Sushi Loop being played: plates leave the belt and fill the bento boxes.',
  },
  {
    id: 'halves',
    name: 'Halves',
    summary: 'A calm mahjong-style puzzle where you match mirror-cut halves.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/halves',
    alt: 'A level of Halves being played: matching halves snap together over Tokyo at night.',
  },
  {
    id: 'label-hunt',
    name: 'Label Hunt',
    summary: 'A word game: sort the cards into jars by a category you have to work out.',
    tags: ['Godot 4', 'Android'],
    href: 'https://github.com/MehulKumars/Label-Hunt',
    alt: 'A level of Label Hunt being played: word cards are sorted into jars until every label is found.',
  },
  {
    id: 'siesta',
    name: 'Siesta',
    summary: 'A daily puzzle inside a Reddit post. Place the houses so every cat naps in the shade.',
    tags: ['TypeScript', 'Three.js'],
    href: 'https://github.com/MehulKumars/siesta-town',
    alt: 'A Siesta puzzle being solved: four houses are placed, the sun crosses the sky and every cat falls asleep.',
  },
];

export const contact = {
  text: 'Hiring, or have an idea worth building? Let’s talk.',
  available: 'Full-time remote, contract, collaboration, game commissions',
};
