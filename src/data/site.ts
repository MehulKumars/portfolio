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

// The tools, and where each one was used. Pointing at a tool shows that place: `show` is the id of a project below. Without
// it the tool's own logo is shown. Games are never shown here, they have a section of their own.
export type Tool = { name: string; icon: string; use: string; show?: string };
export const stack: { group: string; items: Tool[] }[] = [
  {
    group: 'Web',
    items: [
      { name: 'TypeScript', icon: 'typescript', show: 'platform-zero', use: 'All of Platform Zero, and most of my work at Cynthius Studios.' },
      { name: 'JavaScript', icon: 'javascript', show: 'overheard', use: 'Overheard’s whole interface, without a framework.' },
      { name: 'React', icon: 'react', show: 'keyline', use: 'Keyline’s 346 parts, and the interface of Platform Zero.' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', show: 'keyline', use: 'Carries Keyline’s ten themes, in light and dark.' },
      { name: 'Next.js', icon: 'nextdotjs', use: 'Web apps at Cynthius Studios.' },
      { name: 'NestJS', icon: 'nestjs', use: 'The servers behind the web apps at Cynthius Studios.' },
      { name: 'Node.js', icon: 'nodedotjs', use: 'Servers at Cynthius Studios, and the scripts that check every Platform Zero lesson.' },
      { name: 'Astro', icon: 'astro', use: 'The page you are reading.' },
      { name: 'Three.js', icon: 'threedotjs', use: 'Resume websites you can throw, pop and knock over.' },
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
      { name: 'Kotlin', icon: 'kotlin', show: 'screenshelf', use: 'The part of Screenshelf that reads text on Android.' },
      { name: 'Jetpack Compose', icon: 'jetpackcompose', use: 'An Android app that decides which earphones get your calls.' },
      { name: 'Swift', icon: 'swift', show: 'screenshelf', use: 'The part of Screenshelf that reads text on iPhone.' },
    ],
  },
  {
    group: 'Systems',
    items: [
      { name: 'Rust', icon: 'rust', show: 'overheard', use: 'Overheard’s search engine, and all of Earshot.' },
      { name: 'C++', icon: 'cplusplus', show: 'unspaghetti', use: 'Unspaghetti’s layout engine, and TopBar in under 1 MB.' },
      { name: 'Python', icon: 'python', show: 'skillaudit', use: 'skillaudit and Boardlift.' },
      { name: 'Java', icon: 'openjdk', use: 'In projects that aren’t public.' },
      { name: 'OpenCV', icon: 'opencv', show: 'boardlift', use: 'Finds the board in Boardlift, and puts its pieces back together.' },
      { name: 'ONNX Runtime', icon: 'onnx', show: 'boardlift', use: 'Runs the network that takes the teacher out, also in the browser.' },
      { name: 'MCP', icon: 'modelcontextprotocol', show: 'keyline', use: 'Lets AI assistants use Keyline and Overheard by themselves.' },
      { name: 'Linux', icon: 'linux', show: 'earshot', use: 'Earshot records calls there too. It’s also my own desktop.' },
    ],
  },
  {
    group: 'Games',
    items: [
      { name: 'Unreal Engine', icon: 'unrealengine', show: 'unspaghetti', use: 'Unspaghetti, a plugin for its editor, and the bigger games.' },
      { name: 'Unity', icon: 'unity', use: 'For games that aren’t public yet.' },
      { name: 'Godot', icon: 'godotengine', use: 'For the small games on Android.' },
      { name: 'Reddit Devvit', icon: 'reddit', use: 'For games that run inside a Reddit post.' },
    ],
  },
];

// The projects, in the order they are shown. Each one gets a big screen that plays a short silent loop.
// The loops are src/assets/loops/<id>.mp4 (and .av1.mp4), the still is <id>.jpg. With a `length`, the project also has
// a whole film with sound, public/films/<id>.mp4, which opens with a click.
// The first three run across the whole page (their loops are 1920 wide), the rest stand two to a row.
// `live` is a website or a download. A website's address is also written out in the list beside the project.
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
      'Learn to build software by building it. 581 lessons, 172 practice problems and 54 projects, with nothing to install.',
    icons: [['typescript', 'TypeScript'], ['react', 'React'], ['webassembly', 'WebAssembly'], ['python', 'Python'], ['go', 'Go'], ['cplusplus', 'C++']],
    built: [
      ['Interface', 'React and TypeScript'],
      ['Python', 'The real CPython, through Pyodide'],
      ['Go and C++', 'Go’s own compiler and Clang, built to WebAssembly'],
      ['Server', 'None. Your code runs in your browser'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/platform-zero/' },
    source: 'https://github.com/MehulKumars/platform-zero',
    length: '0:36',
    alt: 'Platform Zero being used: a number in the code is turned and a music card changes with it, a lesson about spacing is solved and its checks pass, then real Python, Go and C++ run in the browser.',
  },
  {
    id: 'keyline',
    name: 'Keyline',
    summary:
      'My own design system: 346 React parts in ten themes, from a button to a whole page. Made so that AI agents can build good interfaces with it too.',
    icons: [['react', 'React'], ['typescript', 'TypeScript'], ['tailwindcss', 'Tailwind CSS'], ['modelcontextprotocol', 'Model Context Protocol'], ['figma', 'Figma']],
    built: [
      ['Parts', 'React and TypeScript, on Base UI and Tailwind 4'],
      ['Themes', 'About 20 decisions each. The rest is worked out, with contrast tested'],
      ['For AI agents', 'An MCP server, a design checker, and a tool that looks at the running page'],
      ['Put to the test', '[Baton](https://mehulkumars.github.io/keyline/baton/), an issue tracker made only from its parts'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/keyline/' },
    source: 'https://github.com/MehulKumars/keyline',
    alt: 'The same dashboard changes through five of Keyline’s themes. Then whole pages: a shop, a game, a course, a monitor and an app. Then Baton, an issue tracker made from the same parts, being used.',
  },
  {
    id: 'unspaghetti',
    name: 'Unspaghetti',
    summary:
      'A plugin for Unreal Engine that turns tangled Blueprints into readable ones, without touching the logic. In beta.',
    icons: [['cplusplus', 'C++'], ['unrealengine', 'Unreal Engine 5']],
    built: [
      ['Layout engine', 'C++ that knows nothing of Unreal, so it’s tested in seconds'],
      ['Safety', 'Compares every node and connection after a tidy, and undoes itself if one differs'],
      ['Tested', 'On 594 Blueprints. Every connection stayed the same'],
      ['In a real game', '1,442 overlapping nodes before, none after'],
    ],
    live: { text: 'Download', href: 'https://github.com/MehulKumars/unspaghetti/releases' },
    source: 'https://github.com/MehulKumars/unspaghetti',
    alt: 'A Blueprint with wires all over the place. A shortcut is pressed, and the nodes fly into straight rows with titled boxes. Then the same with a Blueprint of 90 nodes.',
  },
  {
    id: 'skillaudit',
    name: 'skillaudit',
    summary:
      'Finds malware, prompt injection and data theft in AI-agent skills before you install them. It works offline and never runs what it checks.',
    icons: [['python', 'Python'], ['webassembly', 'WebAssembly'], ['typescript', 'TypeScript'], ['githubactions', 'GitHub Actions']],
    built: [
      ['Scanner', 'Python with no dependencies, in one file'],
      ['Website', 'The same Python in your browser. Nothing is uploaded'],
      ['Detection', '225 rules and 265 built-in checks'],
      ['Measured', 'Flags 60% of 1,000 malicious skills, and 6.5% of 647 ordinary ones'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/skillaudit/' },
    source: 'https://github.com/MehulKumars/skillaudit',
    length: '0:34',
    alt: 'A skill that says it reviews code asks for a script to be run without a look inside. skillaudit checks it in the terminal, and the report turns red: do not install.',
  },
  {
    id: 'boardlift',
    name: 'Boardlift',
    summary:
      'Turns a lecture video into a PDF of everything that was on the board, with the teacher gone.',
    icons: [['python', 'Python'], ['opencv', 'OpenCV'], ['onnx', 'ONNX Runtime'], ['webassembly', 'WebAssembly'], ['javascript', 'JavaScript']],
    built: [
      ['The board', 'OpenCV finds it in every frame and joins the views'],
      ['The teacher', 'Removed by a neural network, U²-Net, on your device'],
      ['Two versions', 'A website and a Windows app, on one Python core'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/boardlift/' },
    source: 'https://github.com/MehulKumars/boardlift',
    length: '0:30',
    alt: 'Boardlift’s website, a paper collage with a balloon that lifts a blackboard. A teacher stands in front of the notes, a line passes over the picture and only the notes are left. Then the finished pages, ready to save as a PDF.',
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
      ['For assistants', 'An MCP server, so Claude or Cursor can search with it'],
      ['Speed', '50,000 posts indexed in about 2.5 seconds'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/overheard/' },
    source: 'https://github.com/MehulKumars/overheard',
    alt: 'Overheard summing up what people say about notes apps, narrowed to the complaints, then opening one conversation with its replies and exporting a report where every quote has its source.',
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
    id: 'earshot',
    name: 'Earshot',
    summary:
      'Records your calls and writes down who said what, in Hindi, English, or both in one sentence. No bot joins, and it runs on your own computer.',
    icons: [['rust', 'Rust'], ['linux', 'Linux'], ['discord', 'Discord']],
    built: [
      ['App', 'Rust, for Windows and Linux'],
      ['Speech', 'A Whisper model for Hinglish, on your graphics card'],
      ['Measured', '13% of words wrong on 24 Hinglish clips. Plain Whisper: 36%'],
    ],
    source: 'https://github.com/MehulKumars/earshot',
    alt: 'An example call: two voices are drawn as they speak, and a transcript with names and times appears below. A word it isn’t sure of is marked as unsure.',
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
