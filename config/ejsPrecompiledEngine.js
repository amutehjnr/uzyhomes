// config/ejsPrecompiledEngine.js
const path = require('path');
const fs = require('fs');

const COMPILED_DIR = path.join(process.cwd(), 'compiled-views');

let templates = null;

function loadTemplates() {
  if (templates) return templates;

  templates = Object.create(null);
  const manifestPath = path.join(COMPILED_DIR, 'manifest.json');

  if (!fs.existsSync(manifestPath)) {
    throw new Error(
      'compiled-views/manifest.json missing. Run: node scripts/precompile-ejs.js'
    );
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  for (const [name, rel] of Object.entries(manifest)) {
    // eslint-disable-next-line import/no-dynamic-require, global-require
    templates[name] = require(path.join(COMPILED_DIR, rel));
  }

  return templates;
}

/**
 * Express view engine:
 *   res.render('index', locals)
 *   res.render('partials/header', locals)
 *   res.render('admin/dashboard', locals)
 */
function precompiledEngine(viewPath, options, callback) {
  try {
    const map = loadTemplates();

    // Express passes absolute path like .../views/index.ejs
    // Normalize to the same keys used in the manifest
    let name = viewPath
      .replace(/\\/g, '/')
      .replace(/\.ejs$/, '');

    const viewsMarker = '/views/';
    const idx = name.lastIndexOf(viewsMarker);
    if (idx !== -1) {
      name = name.slice(idx + viewsMarker.length);
    } else {
      // fallback: basename without extension
      name = path.basename(name, path.extname(name));
    }

    const renderFn = map[name];
    if (!renderFn) {
      return callback(new Error(`Precompiled template not found: ${name}`));
    }

    // Include helper for <%- include('partials/header') %>
    // EJS client functions call: include(path, data)
    const include = (includePath, data) => {
      let key = String(includePath).replace(/\\/g, '/').replace(/\.ejs$/, '');
      // allow include('partials/header') and include('./partials/header')
      key = key.replace(/^\.\//, '');
      const partial = map[key];
      if (!partial) {
        throw new Error(`Precompiled include not found: ${key}`);
      }
      return partial(data || options, null, include);
    };

    const html = renderFn(options, null, include);
    return callback(null, html);
  } catch (err) {
    return callback(err);
  }
}

module.exports = precompiledEngine;