// Cuts the still of every loop out of the loop itself, at the moment written in src/assets/loops/stills.json. The page starts
// the loop at that same moment, so the still simply begins to move. Run it after changing a loop: npm run stills (needs ffmpeg)
// (The colours are converted on the way: a JPEG stores them differently from a video.)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const folder = new URL('../src/assets/loops/', import.meta.url).pathname;
for (const [id, at] of Object.entries(JSON.parse(readFileSync(`${folder}stills.json`, 'utf8')))) {
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(at), '-i', `${folder}${id}.mp4`, '-frames:v', '1', '-vf', 'scale=out_color_matrix=bt601:out_range=pc', '-q:v', '2', `${folder}${id}.jpg`]);
}
