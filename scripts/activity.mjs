// Refreshes src/data/activity.json, the squares of the last year. The numbers are the ones on my public profile.
//
// By hand:  npm run activity   (needs the GitHub CLI, signed in: https://cli.github.com)
// On GitHub it runs by itself before each build, with the token GitHub gives the build (.github/workflows/site.yml).
// If GitHub doesn't answer properly, nothing is written and the site keeps the numbers it has.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../src/data/activity.json', import.meta.url);
const { login } = JSON.parse(readFileSync(file, 'utf8'));
const query = `{ user(login: "${login}") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }`;

const token = process.env.GITHUB_TOKEN ?? execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const reply = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
  signal: AbortSignal.timeout(20_000),
});
const { data, errors } = await reply.json();
const days = data?.user?.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays) ?? [];
const counts = days.map((day) => day.contributionCount);
const total = counts.reduce((sum, n) => sum + n, 0);

if (days.length < 360 || !total) {
  console.log(`::notice::GitHub did not send a whole year, so the old numbers stay. ${errors ? JSON.stringify(errors) : reply.status}`);
} else {
  writeFileSync(file, JSON.stringify({ login, from: days[0].date, synced: days.at(-1).date, counts }) + '\n');
  console.log(`${total} contributions from ${days[0].date} to ${days.at(-1).date}`);
}
