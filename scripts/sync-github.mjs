// Refreshes src/data/github.json, the numbers behind the activity chart.
// Needs the GitHub CLI, signed in as you: https://cli.github.com
// Run it with: npm run sync
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const query =
  '{ viewer { login contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }';
const reply = execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], { encoding: 'utf8' });
const viewer = JSON.parse(reply).data.viewer;
const days = viewer.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays);

const data = {
  login: viewer.login,
  synced: days.at(-1).date, // the last day the chart covers, as GitHub dates it
  from: days[0].date, // counts run day by day from this date
  counts: days.map((day) => day.contributionCount),
};

writeFileSync(new URL('../src/data/github.json', import.meta.url), JSON.stringify(data) + '\n');
const total = data.counts.reduce((sum, n) => sum + n, 0);
console.log(`${total} contributions from ${data.from} to ${days.at(-1).date}`);
