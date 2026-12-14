const path = require('path');
const templates = require('../compiled-views/registry');

function normalizeViewName(viewPath) {
  let name = String(viewPath).replace(/\\/g, '/').replace(/\.ejs$/i, '');
  for (const marker of ['/views/', '/compiled-views/']) {
    const idx = name.lastIndexOf(marker);
    if (idx !== -1) {
      name = name.slice(idx + marker.length);
      break;
    }
  }
  if (!templates[name] && name.includes('/')) {
    const base = path.basename(name);
    if (templates[base]) name = base;
  }
  return name.replace(/^\.\//, '');
}

function precompiledEngine(viewPath, options, callback) {
  try {
    const name = normalizeViewName(viewPath);
    const renderFn = templates[name];
    if (!renderFn) {
      return callback(
        new Error(
          `Precompiled template not found: ${name}. Available: ${Object.keys(templates).sort().join(', ')}`
        )
      );
    }

    const include = (includePath, data) => {
      let key = String(includePath)
        .replace(/\\/g, '/')
        .replace(/\.ejs$/i, '')
        .replace(/^\.\//, '');
      if (!templates[key] && name.includes('/')) {
        const dir = name.slice(0, name.lastIndexOf('/') + 1);
        if (templates[dir + key]) key = dir + key;
      }
      const partial = templates[key];
      if (!partial) throw new Error(`Precompiled include not found: ${key}`);
      return partial(data || options, null, include);
    };

    return callback(null, renderFn(options, null, include));
  } catch (err) {
    return callback(err);
  }
}

module.exports = precompiledEngine;