// precompile-ejs.js  (repo root)
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const ROOT = __dirname;
const VIEWS_DIR = path.join(ROOT, 'views');
const OUT_DIR = path.join(ROOT, 'compiled-views');

// Locals used across views/partials. Add names here if you get ReferenceError: x is not defined
const DESTRUCTURED_LOCALS = [
  // auth / session
  'user',
  'isLoggedIn',
  'session',

  // common page / flash
  'query',
  'messages',
  'error',
  'success',
  'title',
  'body',
  'message',
  'currentPage',

  // search / lists
  'total',
  'page',
  'pages',
  'products',
  'product',
  'results',
  'categories',
  'category',

  // cart / checkout / orders / payments
  'cart',
  'wishlist',
  'orders',
  'order',
  'orderId',
  'order_id',
  'payment_status',
  'payments',
  'payment',
  'transactionId',
  'transactions',

  // admin / content
  'contacts',
  'contact',
  'posts',
  'post',
  'subscribers',
  'users',
  'settings',
  'coupons',
  'stats',
  'admin',
  'filename',
  'path',

  // category page counts (bedding)
  'sheetsCount',
  'duvetCount',
  'pillowsCount',
  'towelsCount',
  'throwsCount',
  'robesCount',

  // category page counts (decor)
  'wallArtCount',
  'vasesCount',
  'bowlsTraysCount',
  'booksObjectsCount',
  'accessoriesCount',

  // category page counts (furniture)
  'sofasCount',
  'armchairsCount',
  'coffeeTablesCount',
  'sideboardsCount',
  'bookshelvesCount',

  // pagination / filters
  'pagination',
  'filters',

  // blog
  'featuredPost',
  'popularPosts',
  'relatedPosts',
  'tags',
  'tag'
];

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

    // strict: true is required for Cloudflare Workers (ESM = always strict).
    // _with: false is implied. destructuredLocals keeps bare names working.
    const fn = ejs.compile(source, {
      filename: file,
      client: true,
      compileDebug: false,
      strict: true,
      _with: false,
      destructuredLocals: DESTRUCTURED_LOCALS
    });

    const outFile = path.join(OUT_DIR, `${name}.js`);
    ensureDir(outFile);

    // Do not prepend an extra "use strict"; EJS already emits it when strict: true.
    fs.writeFileSync(outFile, `module.exports = ${fn.toString()};\n`, 'utf8');
    names.push(name);
    console.log('compiled:', name);
  }

  // Static registry so Wrangler can bundle every template
  const lines = [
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

  // Optional manifest for ejsPrecompiledEngine.js
  const manifest = {};
  for (const name of names) {
    manifest[name] = `${name}.js`;
  }
  fs.writeFileSync(
    path.join(OUT_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8'
  );

  console.log(`\nDone. ${names.length} templates → compiled-views/`);
}

main();