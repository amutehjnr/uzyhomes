// Precompile every EJS template during Worker startup.
// Cloudflare Workers blocks new Function() during request handling. The
// allow_eval_during_startup compatibility flag permits this one-time compile.
const fs = require('fs');
const path = require('path');

const TEMPLATE_FILES = [
  "404.ejs",
  "about.ejs",
  "account.ejs",
  "bedding.ejs",
  "blog-post.ejs",
  "blog.ejs",
  "cart.ejs",
  "checkout.ejs",
  "contact.ejs",
  "decor.ejs",
  "error.ejs",
  "furniture.ejs",
  "index.ejs",
  "interiors.ejs",
  "login.ejs",
  "nature-collection.ejs",
  "order-details.ejs",
  "payment-failed.ejs",
  "payment-success.ejs",
  "portfolio.ejs",
  "product-detail.ejs",
  "register.ejs",
  "search.ejs",
  "transaction-details.ejs",
  "unsubscribe.ejs",
  "admin/blog-edit.ejs",
  "admin/blog.ejs",
  "admin/contacts.ejs",
  "admin/coupons.ejs",
  "admin/dashboard.ejs",
  "admin/login.ejs",
  "admin/order-details.ejs",
  "admin/orders.ejs",
  "admin/products.ejs",
  "admin/settings.ejs",
  "admin/subscribers.ejs",
  "admin/transactions.ejs",
  "admin/users.ejs",
  "admin/partials/header.ejs",
  "admin/partials/sidebar.ejs",
  "partials/footer.ejs",
  "partials/header.ejs",
  "partials/product-grid.ejs"
];

module.exports = function preloadEjsTemplates(ejs, viewsDirectory) {
  let compiledCount = 0;

  for (const relativePath of TEMPLATE_FILES) {
    const filename = path.resolve(viewsDirectory, relativePath);
    const source = fs.readFileSync(filename, 'utf8');

    // EJS includes use the same cache. Preloading every template means
    // included partials are retrieved from cache instead of compiled per request.
    const compiled = ejs.compile(source, {
      filename,
      cache: true
    });

    ejs.cache.set(filename, compiled);
    compiledCount += 1;
  }

  return compiledCount;
};
