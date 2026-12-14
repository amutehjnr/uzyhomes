// precompile-ejs.js  (repo root — NOT under scripts/)
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const ROOT = __dirname;
const VIEWS_DIR = path.join(ROOT, 'views');
const OUT_DIR = path.join(ROOT, 'compiled-views');

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.ejs')) files.push(full);
  }
  return files;
}

function relativeViewName(absPath) {
  return path
    .relative(VIEWS_DIR, absPath)
    .replace(/\\/g, '/')
    .replace(/\.ejs$/, '');
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function main() {
  if (fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const files = walk(VIEWS_DIR).sort();
  const names = [];

  for (const file of files) {
    const name = relativeViewName(file);
    const source = fs.readFileSync(file, 'utf8');

    const fn = ejs.compile(source, {
      filename: file,
      client: true,
      compileDebug: false,
      strict: false,
      _with: true
    });

    const outFile = path.join(OUT_DIR, `${name}.js`);
    ensureDir(outFile);
    fs.writeFileSync(
      outFile,
      `module.exports = ${fn.toString()};\n`,  // no "use strict"
      'utf8'
    );
    names.push(name);
    console.log('compiled:', name);
  }

  // Static registry so Wrangler bundles every template
  const lines = [
    '"use strict";',
    'const templates = Object.create(null);',
    ''
  ];
  for (const name of names) {
    lines.push(
      `templates[${JSON.stringify(name)}] = require(${JSON.stringify('./' + name)});`
    );
  }
  lines.push('', 'module.exports = templates;', '');
  fs.writeFileSync(path.join(OUT_DIR, 'registry.js'), lines.join('\n'), 'utf8');

  console.log(`\nDone. ${names.length} templates → compiled-views/registry.js`);
}

main();