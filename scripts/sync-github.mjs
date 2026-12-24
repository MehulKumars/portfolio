// Refreshes src/data/github.json, the numbers behind the activity chart and the squares.
//
// By hand:  npm run sync   (needs the GitHub CLI, signed in: https://cli.github.com)
// On GitHub, the build does it by itself every day with the token GitHub gives it (.github/workflows/site.yml).
// The numbers are the ones my public profile shows.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../src/data/github.json', import.meta.url);
const { login } = JSON.parse(readFileSync(file, 'utf8'));
const query = `{ user(login: "${login}") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }`;

const token = process.env.GITHUB_TOKEN ?? execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const reply = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
});
const { data, errors } = await reply.json();
if (!data?.user) throw new Error(`GitHub did not answer with the numbers: ${JSON.stringify(errors ?? reply.status)}`);

const days = data.user.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays);
const counts = days.map((day) => day.contributionCount);
const total = counts.reduce((sum, n) => sum + n, 0);
if (days.length < 360 || !total) throw new Error('That does not look like a whole year, so the old numbers stay.');

writeFileSync(file, JSON.stringify({ login, synced: days.at(-1).date, from: days[0].date, counts }) + '\n');
console.log(`${total} contributions from ${days[0].date} to ${days.at(-1).date}`);
