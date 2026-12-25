// Everything the site says lives in this file.
// Text in [square brackets](https://example.com) becomes a link.

export const site = {
  name: 'Mehul Kumar',
  role: 'Full-stack developer',
  headline:
    'I’m a full-stack developer building web apps, AI tools and games.',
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
  'I’m available for full-time remote roles, contract work and collaborations.',
  'I also take commissions for games, in Unreal, Unity or Godot. If the idea is right, I’ll help you turn it into something people can play.',
];

// `period` is shown beside the entry, e.g. '2025 – now'. Leave it empty ('') and nothing is shown.
export const experience = [
  {
    org: 'Cynthius Studios',
    role: 'Full-stack developer',
    period: '',
    href: '',
    detail: 'Web apps in TypeScript, with Next.js, NestJS, PostgreSQL and Prisma, on Google Cloud Run.',
  },
  {
    org: 'Independent',
    role: 'AI tools and automations for startups',
    period: '',
    href: '',
    detail: 'From the first working version to launch.',
  },
  {
    org: 'Tiffin Games',
    role: 'Small puzzle games',
    period: '',
    href: 'https://tiffingames.com',
    detail: 'For Android, the browser and Reddit.',
  },
];

export const education = [
  {
    org: 'Galgotias College of Engineering and Technology',
    role: 'B.Tech, Computer Science and Engineering',
    period: '2021 – 2025',
  },
];

// The tools, and where each one was used. Pointing at a tool shows that place: `show` is the id of a loop in
// src/assets/loops, or 'my-sins' for the picture. Without it only the sentence is shown. Logos: src/components/Icon.astro.
export type Tool = { name: string; icon: string; use: string; show?: string };
export const stack: { group: string; items: Tool[] }[] = [
  {
    group: 'Web',
    items: [
      { name: 'TypeScript', icon: 'typescript', show: 'platform-zero', use: 'All of Platform Zero, and most of my work at Cynthius Studios.' },
      { name: 'JavaScript', icon: 'javascript', show: 'resume-templates', use: 'Nineteen resume websites with no build step.' },
      { name: 'React', icon: 'react', show: 'platform-zero', use: 'The interface of Platform Zero, and the React lessons inside it.' },
      { name: 'Next.js', icon: 'nextdotjs', use: 'Web apps at Cynthius Studios.' },
      { name: 'NestJS', icon: 'nestjs', use: 'The servers behind the web apps at Cynthius Studios.' },
      { name: 'Node.js', icon: 'nodedotjs', use: 'Servers at Cynthius Studios, and the scripts that check every Platform Zero lesson.' },
      { name: 'Astro', icon: 'astro', use: 'The page you are reading.' },
      { name: 'Three.js', icon: 'threedotjs', show: 'resume-templates', use: 'The resumes you can throw, pop and knock over.' },
      { name: 'WebAssembly', icon: 'webassembly', show: 'platform-zero', use: 'Real Python, Go and C++ running in a browser tab.' },
    ],
  },
  {
    group: 'Data and cloud',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', use: 'The databases behind the web apps at Cynthius Studios.' },
      { name: 'Prisma', icon: 'prisma', use: 'Between NestJS and PostgreSQL at Cynthius Studios.' },
      { name: 'SQLite', icon: 'sqlite', show: 'screenshelf', use: 'Screenshelf’s search. The whole index stays on the phone.' },
      { name: 'Google Cloud', icon: 'googlecloud', use: 'Where the web apps at Cynthius Studios run.' },
      { name: 'Docker', icon: 'docker', use: 'In projects that aren’t public.' },
      { name: 'GitHub Actions', icon: 'githubactions', show: 'platform-zero', use: 'Runs the code in every Platform Zero lesson before it is published.' },
    ],
  },
  {
    group: 'Mobile',
    items: [
      { name: 'React Native', icon: 'react', show: 'screenshelf', use: 'Screenshelf, on Android and iPhone from one codebase.' },
      { name: 'Expo', icon: 'expo', show: 'screenshelf', use: 'Screenshelf’s builds, storage and voice search.' },
      { name: 'Kotlin', icon: 'kotlin', show: 'wearable-freedom', use: 'Wearable Freedom, and the part of Screenshelf that reads text on Android.' },
      { name: 'Jetpack Compose', icon: 'jetpackcompose', show: 'wearable-freedom', use: 'Every screen of Wearable Freedom.' },
      { name: 'Swift', icon: 'swift', show: 'screenshelf', use: 'The part of Screenshelf that reads text on iPhone.' },
    ],
  },
  {
    group: 'Systems',
    items: [
      { name: 'Rust', icon: 'rust', show: 'overheard', use: 'Overheard’s search engine. It indexes 50,000 posts in about 2.5 seconds.' },
      { name: 'C++', icon: 'cplusplus', show: 'topbar', use: 'TopBar, a whole Windows status bar in under 1 MB.' },
      { name: 'Python', icon: 'python', show: 'skillaudit', use: 'skillaudit and Boardlift.' },
      { name: 'Java', icon: 'openjdk', use: 'In projects that aren’t public.' },
      { name: 'Lua', icon: 'lua', show: 'hyprland', use: 'The settings of my Linux desktop.' },
      { name: 'OpenCV', icon: 'opencv', show: 'boardlift', use: 'Finds the board in Boardlift, and puts its pieces back together.' },
      { name: 'Linux', icon: 'linux', show: 'hyprland', use: 'My own desktop, on Arch.' },
    ],
  },
  {
    group: 'Games',
    items: [
      { name: 'Unreal Engine', icon: 'unrealengine', show: 'my-sins', use: 'My Sins, a survival horror game I’m making with a small team.' },
      { name: 'Unity', icon: 'unity', use: 'In games that aren’t public.' },
      { name: 'Godot', icon: 'godotengine', show: 'sushi-loop', use: 'Sushi Loop, Halves and Label Hunt.' },
      { name: 'Reddit Devvit', icon: 'reddit', show: 'siesta', use: 'Siesta, a daily puzzle that runs inside a Reddit post.' },
    ],
  },
];

// The projects, in the order they are shown. Each one gets a big screen that plays a short silent loop.
// The loops are src/assets/loops/<id>.mp4 (and .av1.mp4), the still is <id>.jpg. With a `length`, the project also has
// a whole film with sound, public/films/<id>.mp4, which opens with a click.
// The first two run across the whole page (their loops are 1920 wide), the next four stand two to a row, and the rest
// three to a row.
export type Project = {
  id: string;
  name: string;
  summary: string;
  /** Logos beside the name: [slug, name]. */
  icons: [string, string][];
  /** How it is built, one part per line. */
  built: [string, string][];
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
      'Learn to build software by building it. 226 lessons, 52 practice problems and 48 projects, with nothing to install.',
    icons: [['typescript', 'TypeScript'], ['react', 'React'], ['webassembly', 'WebAssembly'], ['python', 'Python'], ['go', 'Go'], ['cplusplus', 'C++']],
    built: [
      ['Interface', 'React and TypeScript'],
      ['Python', 'The real CPython, through Pyodide'],
      ['Go and C++', 'Go’s own compiler and Clang, built to WebAssembly'],
      ['Server', 'None. Your code runs in your browser'],
    ],
    live: { text: 'Start learning', href: 'https://mehulkumars.github.io/platform-zero/' },
    source: 'https://github.com/MehulKumars/platform-zero',
    length: '1:18',
    alt: 'Lessons in Platform Zero being used: a search algorithm runs step by step, and a server is given more visitors than it can take.',
  },
  {
    id: 'skillaudit',
    name: 'skillaudit',
    summary:
      'Finds malware, prompt injection and data theft in AI-agent skills before you install them. It works offline and never runs what it checks.',
    icons: [['python', 'Python'], ['githubactions', 'GitHub Actions']],
    built: [
      ['Scanner', 'Python with no dependencies, in one 290 KB file'],
      ['Detection', '225 rules and 265 built-in checks'],
      ['Hidden text', 'Decoded and scanned again, up to four layers deep'],
      ['Measured', 'Flags 60% of 1,000 malicious skills, and 6.5% of 647 ordinary ones'],
    ],
    live: { text: 'Download', href: 'https://github.com/MehulKumars/skillaudit/releases/latest' },
    source: 'https://github.com/MehulKumars/skillaudit',
    length: '0:32',
    alt: 'A harmless-looking skill, then the same file as an AI agent reads it, with a hidden instruction in red. skillaudit marks the lines that steal a key, and its verdict is: do not install.',
  },
  {
    id: 'screenshelf',
    name: 'Screenshelf',
    summary:
      'Find any screenshot by describing it, typos and Hinglish included. Nothing leaves your phone.',
    icons: [['react', 'React Native'], ['expo', 'Expo'], ['typescript', 'TypeScript'], ['kotlin', 'Kotlin'], ['swift', 'Swift'], ['sqlite', 'SQLite']],
    built: [
      ['App', 'React Native and Expo, in TypeScript'],
      ['Reading text', 'My own native module, in Kotlin and Swift'],
      ['Search', 'SQLite full-text search, on the phone'],
    ],
    source: 'https://github.com/MehulKumars/Screenshelf',
    length: '0:48',
    alt: 'Screenshelf finding screenshots for the words paisa, sneekers and flight.',
  },
  {
    id: 'overheard',
    name: 'Overheard',
    summary:
      'See what people really say about something. One search across forums, videos and app reviews, with every quote linked to its source.',
    icons: [['rust', 'Rust'], ['webassembly', 'WebAssembly'], ['javascript', 'JavaScript']],
    built: [
      ['Search engine', 'Rust, built to WebAssembly'],
      ['Interface', 'Plain JavaScript, no framework'],
      ['Speed', '50,000 posts indexed in about 2.5 seconds'],
    ],
    live: { text: 'Open Overheard', href: 'https://mehulkumars.github.io/overheard/' },
    source: 'https://github.com/MehulKumars/overheard',
    alt: 'Overheard summing up what people say about notes apps, narrowed to the complaints, then opening one conversation with its replies.',
  },
  {
    id: 'boardlift',
    name: 'Boardlift',
    summary:
      'Turns a lecture video into a PDF of everything that was on the board, with the teacher gone.',
    icons: [['python', 'Python'], ['opencv', 'OpenCV'], ['onnx', 'ONNX Runtime'], ['javascript', 'JavaScript']],
    built: [
      ['The board', 'OpenCV finds it in every frame and joins the views'],
      ['The teacher', 'Removed by a neural network, U²-Net, on your PC'],
      ['App', 'Python, with a plain JavaScript interface'],
    ],
    live: { text: 'Download', href: 'https://github.com/MehulKumars/boardlift/releases/latest' },
    source: 'https://github.com/MehulKumars/boardlift',
    length: '0:30',
    alt: 'A teacher stands in front of the notes in a lecture video. A line passes over the picture and only the notes are left.',
  },
  {
    id: 'resume-templates',
    name: 'Awesome Resume Templates',
    summary:
      'Nineteen free resume websites. Fill in one file and pick the one that looks like you.',
    icons: [['javascript', 'JavaScript'], ['threedotjs', 'Three.js'], ['webgl', 'WebGL'], ['css', 'CSS']],
    built: [
      ['3D', 'Three.js, and shaders written by hand'],
      ['Setup', 'One JavaScript file, nothing to install'],
    ],
    live: { text: 'Try them all', href: 'https://mehulkumars.github.io/awesome-resume-templates/' },
    source: 'https://github.com/MehulKumars/awesome-resume-templates',
    length: '0:31',
    alt: 'A sea of identical resumes flips over into nineteen different websites, and some of them are played with.',
  },
  {
    id: 'hyprland',
    name: 'Hyprland dotfiles',
    summary:
      'My Arch Linux desktop: my own bar, launcher and menus, and one command to undo a bad update.',
    icons: [['linux', 'Linux'], ['lua', 'Lua'], ['python', 'Python'], ['gnubash', 'Shell']],
    built: [
      ['Settings', 'Hyprland, moved to Lua by hand'],
      ['Bar and menus', 'Waybar and rofi, with Python and shell scripts'],
    ],
    source: 'https://github.com/MehulKumars/hyprland-dotfiles',
    alt: 'My Linux desktop: the app launcher opens, then the list of keyboard shortcuts, then the animated power menu.',
  },
  {
    id: 'wearable-freedom',
    name: 'Wearable Freedom',
    summary:
      'You’re wearing earphones and a watch, and a call comes in. This app lets you choose which one gets it. Early test build.',
    icons: [['kotlin', 'Kotlin'], ['jetpackcompose', 'Jetpack Compose'], ['android', 'Android']],
    built: [
      ['App', 'Kotlin and Jetpack Compose'],
      ['Moving a call', 'Android’s own audio routing'],
    ],
    source: 'https://github.com/MehulKumars/Wearable-Freedom',
    length: '0:55',
    alt: 'Wearable Freedom: devices are dragged into order, and calls go to the first one.',
  },
  {
    id: 'topbar',
    name: 'TopBar',
    summary:
      'A status bar for Windows: your open apps, the clock and the whole system in one line.',
    icons: [['cplusplus', 'C++']],
    built: [
      ['App', 'C++ and the Windows API, one file under 1 MB'],
      ['Drawing', 'Direct2D'],
      ['Cost', 'About 0.04% of the processor'],
    ],
    source: 'https://github.com/MehulKumars/topbar',
    alt: 'The pointer moves along TopBar, and cards for the processor, graphics, memory and storage drop down.',
  },
];

// The big one. A picture across the whole page, above the small games: src/assets/my-sins.jpg
export const horror = {
  name: 'My Sins',
  icons: [['unrealengine', 'Unreal Engine 5']] as [string, string][],
  summary:
    'A realistic survival horror game built around a strong story, inspired by A Christmas Carol, with new mechanics. Made with a small team.',
  news: 'An in-game shot, and all I can show for now. Planned for January 2027.',
  alt: 'In the game: a dim hospital office at night, with a leather sofa under the window, a heavy steel door and a desk in the foreground.',
};

// The small games. Each one plays on its own phone: src/assets/loops/<id>.mp4, 480 wide, recorded from the game itself.
export type Game = { id: string; name: string; summary: string; icons: [string, string][]; href: string; alt: string };

export const games: Game[] = [
  {
    id: 'sushi-loop',
    name: 'Sushi Loop',
    summary: 'Plates ride the belt one step every time you take one. Pack each bento with three of a kind.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/sushi-loop',
    alt: 'A level of Sushi Loop being played: plates leave the belt and fill the bento boxes.',
  },
  {
    id: 'halves',
    name: 'Halves',
    summary: 'A calm mahjong-style puzzle where you match mirror-cut halves.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/halves',
    alt: 'A level of Halves being played: matching halves snap together over Tokyo at night.',
  },
  {
    id: 'label-hunt',
    name: 'Label Hunt',
    summary: 'A word game: sort the cards into jars by a category you have to work out.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/Label-Hunt',
    alt: 'A level of Label Hunt being played: word cards are sorted into jars until every label is found.',
  },
  {
    id: 'siesta',
    name: 'Siesta',
    summary: 'A daily puzzle inside a Reddit post. Place the houses so every cat naps in the shade.',
    icons: [['typescript', 'TypeScript'], ['threedotjs', 'Three.js'], ['reddit', 'Reddit Devvit']],
    href: 'https://github.com/MehulKumars/siesta-town',
    alt: 'A Siesta puzzle being solved: four houses are placed, the sun crosses the sky and every cat falls asleep.',
  },
];

export const contact = {
  text: 'Hiring, or have an idea worth building? Let’s talk.',
};
