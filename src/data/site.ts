// Everything the site says lives in this file.
// Text in [square brackets](https://example.com) becomes a link.

export const site = {
  name: 'Mehul Kumar',
  role: 'Full-stack developer',
  headline:
    'I’m a full-stack developer building web apps, AI\u00a0tools and games.',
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
  'I also make games on commission, in Unreal, Unity or Godot, if the idea is right.',
];

// `period` is shown beside the entry, e.g. '2025–now'. Leave it empty ('') and nothing is shown.
export const experience = [
  {
    org: 'Cynthius Studios',
    role: 'Full-stack developer',
    period: '',
    href: '',
    detail: 'Web apps in TypeScript, with Next.js, NestJS, Prisma and PostgreSQL, hosted on Google Cloud Run.',
  },
  {
    org: 'Independent',
    role: 'AI tools and automations for startups',
    period: '',
    href: '',
    detail: 'Built from the first working version up to launch.',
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
    period: '2021–2025',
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
      { name: 'JavaScript', icon: 'javascript', show: 'overheard', use: 'Overheard’s interface, without a framework.' },
      { name: 'React', icon: 'react', show: 'keyline', use: 'Keyline’s 346 components, and the interface of Platform Zero.' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', show: 'keyline', use: 'Keyline’s ten themes, in light and dark.' },
      { name: 'Next.js', icon: 'nextdotjs', use: 'Web apps at Cynthius Studios.' },
      { name: 'NestJS', icon: 'nestjs', use: 'The servers at Cynthius Studios.' },
      { name: 'Node.js', icon: 'nodedotjs', use: 'Servers at Cynthius Studios, and the checks for every Platform Zero lesson.' },
      { name: 'Astro', icon: 'astro', use: 'This website.' },
      { name: 'Three.js', icon: 'threedotjs', use: 'Resume website templates, with things you can throw, pop and knock over.' },
      { name: 'WebAssembly', icon: 'webassembly', show: 'platform-zero', use: 'Platform Zero, where Python, Go and C++ run in the browser.' },
    ],
  },
  {
    group: 'Data and cloud',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', use: 'The databases at Cynthius Studios.' },
      { name: 'Prisma', icon: 'prisma', use: 'The data layer of the web apps at Cynthius Studios.' },
      { name: 'SQLite', icon: 'sqlite', show: 'screenshelf', use: 'Screenshelf’s search, all of it on the phone.' },
      { name: 'Google Cloud', icon: 'googlecloud', use: 'Hosting for the web apps at Cynthius Studios.' },
      { name: 'Docker', icon: 'docker', use: 'Projects that aren’t public.' },
      { name: 'GitHub Actions', icon: 'githubactions', show: 'platform-zero', use: 'Platform Zero, to run the code in every lesson before it’s published.' },
    ],
  },
  {
    group: 'Mobile',
    items: [
      { name: 'React Native', icon: 'react', show: 'screenshelf', use: 'Screenshelf, on Android and iPhone from one codebase.' },
      { name: 'Expo', icon: 'expo', show: 'screenshelf', use: 'Screenshelf’s builds, storage and voice search.' },
      { name: 'Kotlin', icon: 'kotlin', show: 'screenshelf', use: 'Text recognition in Screenshelf, on Android.' },
      { name: 'Jetpack Compose', icon: 'jetpackcompose', use: 'An Android app that decides which earphones get your calls.' },
      { name: 'Swift', icon: 'swift', show: 'screenshelf', use: 'Text recognition in Screenshelf, on iPhone.' },
    ],
  },
  {
    group: 'Systems',
    items: [
      { name: 'Rust', icon: 'rust', show: 'overheard', use: 'Overheard’s search engine, and all of Earshot.' },
      { name: 'C++', icon: 'cplusplus', show: 'unspaghetti', use: 'Unspaghetti’s layout engine, and all of TopBar.' },
      { name: 'Python', icon: 'python', show: 'skillaudit', use: 'skillaudit and Boardlift.' },
      { name: 'Java', icon: 'openjdk', use: 'Projects that aren’t public.' },
      { name: 'OpenCV', icon: 'opencv', show: 'boardlift', use: 'Boardlift, to find the board and piece it together.' },
      { name: 'ONNX Runtime', icon: 'onnx', show: 'boardlift', use: 'Boardlift, to run the network that removes the teacher.' },
      { name: 'MCP', icon: 'modelcontextprotocol', show: 'keyline', use: 'Keyline and Overheard, so that AI agents can use them.' },
      { name: 'Linux', icon: 'linux', show: 'earshot', use: 'Earshot, which runs there too. It’s also my own desktop.' },
    ],
  },
  {
    group: 'Games',
    items: [
      { name: 'Unreal Engine', icon: 'unrealengine', show: 'unspaghetti', use: 'Unspaghetti, a plugin for its editor, and my bigger games.' },
      { name: 'Unity', icon: 'unity', use: 'Games that aren’t public yet.' },
      { name: 'Godot', icon: 'godotengine', use: 'My small Android games.' },
      { name: 'Reddit Devvit', icon: 'reddit', use: 'Games that run inside a Reddit post.' },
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
      'A free website for learning to code by building things, with 581 lessons, 172 practice problems and 54 projects. Nothing to install.',
    icons: [['typescript', 'TypeScript'], ['react', 'React'], ['webassembly', 'WebAssembly'], ['python', 'Python'], ['go', 'Go'], ['cplusplus', 'C++']],
    built: [
      ['Interface', 'React and TypeScript'],
      ['Python', 'CPython itself, through Pyodide'],
      ['Go and C++', 'Go’s own compiler and Clang, compiled to WebAssembly'],
      ['Where code runs', 'On your own computer, without a server'],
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
      'My design system for React. It has 346 components, 40 of them whole pages, and ten themes. AI agents can build with it too.',
    icons: [['react', 'React'], ['typescript', 'TypeScript'], ['tailwindcss', 'Tailwind CSS'], ['modelcontextprotocol', 'Model Context Protocol'], ['figma', 'Figma']],
    built: [
      ['Components', 'React and TypeScript, on Base UI and Tailwind 4'],
      ['Themes', 'About 20 choices each, with the contrast of every pair tested'],
      ['For AI agents', 'An MCP server, plus checks for the code and for the running page'],
      ['Built with it', '[Baton](https://mehulkumars.github.io/keyline/baton/), an issue tracker'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/keyline/' },
    source: 'https://github.com/MehulKumars/keyline',
    alt: 'The same dashboard changes through five of Keyline’s themes. Then whole pages: a shop, a game, a course, a monitor and an app. Then Baton, an issue tracker made from the same parts, being used.',
  },
  {
    id: 'unspaghetti',
    name: 'Unspaghetti',
    summary:
      'An Unreal Engine plugin, now in beta, that tidies tangled Blueprints without changing what they do.',
    icons: [['cplusplus', 'C++'], ['unrealengine', 'Unreal Engine 5']],
    built: [
      ['Layout engine', 'Plain C++ that knows nothing about Unreal, so its tests take seconds'],
      ['Safety', 'Checks every connection after a tidy, and undoes it if one changed'],
      ['Tested', 'On 594 Blueprints, with every connection unchanged'],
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
      'Checks AI agent skills for malware, prompt injection and data theft before you install them. It works offline and never runs the code it checks.',
    icons: [['python', 'Python'], ['webassembly', 'WebAssembly'], ['typescript', 'TypeScript'], ['githubactions', 'GitHub Actions']],
    built: [
      ['Scanner', 'One Python file with no dependencies'],
      ['Website', 'The same Python in your browser, with nothing uploaded'],
      ['Detection', '230 rules and 265 built-in checks'],
      ['Measured', 'Caught 60% of 1,000 malicious skills, with false alarms on 6.5% of 647 ordinary ones'],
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
      'Turns a lecture video into a PDF of everything on the board, minus the teacher.',
    icons: [['python', 'Python'], ['opencv', 'OpenCV'], ['onnx', 'ONNX Runtime'], ['webassembly', 'WebAssembly'], ['javascript', 'JavaScript']],
    built: [
      ['The board', 'Found in every frame with OpenCV, then pieced together'],
      ['The teacher', 'Removed on your own device by U2-Net, a neural network'],
      ['Versions', 'A website and a Windows app, sharing the same Python core'],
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
      'Searches forums, videos and app reviews at once to show what people say about something. Every quote links back to its source.',
    icons: [['rust', 'Rust'], ['webassembly', 'WebAssembly'], ['javascript', 'JavaScript']],
    built: [
      ['Search engine', 'Rust, compiled to WebAssembly'],
      ['Interface', 'Plain JavaScript, without a framework'],
      ['For AI agents', 'An MCP server that Claude and Cursor can use'],
      ['Speed', 'Indexes 50,000 posts in about 2.5 seconds'],
    ],
    live: { text: 'Open website', href: 'https://mehulkumars.github.io/overheard/' },
    source: 'https://github.com/MehulKumars/overheard',
    alt: 'Overheard summing up what people say about notes apps, narrowed to the complaints, then opening one conversation with its replies and exporting a report where every quote has its source.',
  },
  {
    id: 'screenshelf',
    name: 'Screenshelf',
    summary:
      'Finds your screenshots when you describe them, typos and Hinglish included. Nothing leaves your phone.',
    icons: [['react', 'React Native'], ['expo', 'Expo'], ['typescript', 'TypeScript'], ['kotlin', 'Kotlin'], ['swift', 'Swift'], ['sqlite', 'SQLite']],
    built: [
      ['App', 'React Native and Expo, in TypeScript'],
      ['Text recognition', 'My own native module, in Kotlin and Swift'],
      ['Search', 'SQLite full-text search, all on the phone'],
    ],
    source: 'https://github.com/MehulKumars/Screenshelf',
    length: '0:48',
    alt: 'Screenshelf finding screenshots for the words paisa, sneekers and flight.',
  },
  {
    id: 'earshot',
    name: 'Earshot',
    summary:
      'Records your calls and writes down who said what, in Hindi, English or a mix of the two. No bot joins the call, and it runs on your own computer.',
    icons: [['rust', 'Rust'], ['linux', 'Linux'], ['discord', 'Discord']],
    built: [
      ['App', 'Rust, on Windows and Linux'],
      ['Speech', 'A Whisper model for Hinglish, running on your graphics card'],
      ['Measured', '13% of words wrong in 24 Hinglish clips, against 36% with plain Whisper'],
    ],
    source: 'https://github.com/MehulKumars/earshot',
    alt: 'An example call: two voices are drawn as they speak, and a transcript with names and times appears below. A word it isn’t sure of is marked as unsure.',
  },
  {
    id: 'topbar',
    name: 'TopBar',
    summary:
      'A status bar for Windows with your open apps, the clock and live system readings.',
    icons: [['cplusplus', 'C++']],
    built: [
      ['App', 'C++ and the Windows API, in one file under 1 MB'],
      ['Drawing', 'Direct2D'],
      ['CPU use', 'About 0.04%'],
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
    'A realistic survival horror game with a story inspired by A Christmas Carol. I’m making it with a small team.',
  news: 'This is an in-game shot, and all I can show for now. Planned for January 2027.',
  alt: 'In the game: a dim hospital office at night, with a leather sofa under the window, a heavy steel door and a desk in the foreground.',
};

// The small games. Each one plays on its own phone: src/assets/loops/<id>.mp4, 480 wide, recorded from the game itself.
export type Game = { id: string; name: string; summary: string; icons: [string, string][]; href: string; alt: string };

export const games: Game[] = [
  {
    id: 'sushi-loop',
    name: 'Sushi Loop',
    summary: 'The belt moves one step each time you take a plate. Fill every bento with three of a kind.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/sushi-loop',
    alt: 'A level of Sushi Loop being played: plates leave the belt and fill the bento boxes.',
  },
  {
    id: 'halves',
    name: 'Halves',
    summary: 'Like mahjong solitaire, but you match the two mirrored halves of a shape.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/halves',
    alt: 'A level of Halves being played: matching halves snap together over Tokyo at night.',
  },
  {
    id: 'label-hunt',
    name: 'Label Hunt',
    summary: 'A word game. Sort the cards into jars, and work out what each jar is for.',
    icons: [['godotengine', 'Godot 4'], ['android', 'Android']],
    href: 'https://github.com/MehulKumars/Label-Hunt',
    alt: 'A level of Label Hunt being played: word cards are sorted into jars until every label is found.',
  },
  {
    id: 'siesta',
    name: 'Siesta',
    summary: 'A daily puzzle inside a Reddit post. Place the houses so that every cat naps in the shade.',
    icons: [['typescript', 'TypeScript'], ['threedotjs', 'Three.js'], ['reddit', 'Reddit Devvit']],
    href: 'https://github.com/MehulKumars/siesta-town',
    alt: 'A Siesta puzzle being solved: four houses are placed, the sun crosses the sky and every cat falls asleep.',
  },
];

// \u00a0 is a space where the line may not break. The other texts get theirs from src/lib/typeset.ts.
export const contact = {
  text: 'If you’re hiring, or want a\u00a0game\u00a0made, message\u00a0me.',
};
