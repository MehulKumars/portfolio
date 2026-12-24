// Icons are drawn into the page at build time, so no icon files are downloaded by visitors.
import {
  siTypescript,
  siJavascript,
  siReact,
  siNextdotjs,
  siNestjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siGooglecloud,
  siDocker,
  siPython,
  siOpenjdk,
  siCplusplus,
  siGodotengine,
  siUnrealengine,
  siLinux,
  siGithub,
  siDiscord,
} from 'simple-icons';

type Brand = { path: string; hex: string };

// Brand marks, by the name used in src/data/site.ts. To add one, import it above and list it here.
export const brand: Record<string, Brand> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  'Next.js': siNextdotjs,
  NestJS: siNestjs,
  'Node.js': siNodedotjs,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  'Google Cloud': siGooglecloud,
  Docker: siDocker,
  Python: siPython,
  Java: siOpenjdk,
  'C++': siCplusplus,
  Godot: siGodotengine,
  'Unreal Engine': siUnrealengine,
  Linux: siLinux,
  GitHub: siGithub,
  Discord: siDiscord,
  LinkedIn: {
    hex: '0A66C2',
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  },
};

// The name an icon goes by inside the sprite: "C++" becomes "cpp", "Next.js" becomes "next-js".
export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/\+/g, 'p')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// These two sit in the first screen, so they are drawn into the page itself. The rest load from /icons.svg.
export const inlineBrands = ['GitHub', 'LinkedIn'];

// A brand colour that is close to black would vanish on the dark theme, so those keep the text colour.
export const brandColour = (name: string) => {
  const hex = brand[name]?.hex;
  if (!hex) return undefined;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return light < 0.2 ? undefined : `#${hex}`;
};

// Line icons for the interface, on a 24 by 24 grid.
export const ui: Record<string, string> = {
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  section: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="2.5"/>',
  top: '<path d="m5 12 7-7 7 7M12 19V5"/>',
};
