import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const assetsDir = path.join(root, 'dist', 'assets');
const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith('.css'));
if (!cssFile) throw new Error('Missing built CSS in dist/assets. Run vite build first.');

const css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
const js = execFileSync(
  path.join(root, 'node_modules', '.bin', 'esbuild'),
  [
    'src/main.tsx',
    '--bundle',
    '--minify',
    '--format=iife',
    '--loader:.css=empty',
    '--loader:.jpg=dataurl',
    '--loader:.png=dataurl',
    '--define:process.env.NODE_ENV="production"',
  ],
  { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student Entrance — Entrance Exam Prep & Previous Year Question Papers</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
    <style>${css}</style>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>
    <script>${js.replace(/<\/script>/g, '<\\/script>')}</script>
  </body>
</html>
`;

fs.writeFileSync(path.join(root, 'Student-Entrance-Open-Me.html'), html, 'utf8');
console.log('Generated Student-Entrance-Open-Me.html (' + Math.round(html.length / 1024) + ' KB)');
