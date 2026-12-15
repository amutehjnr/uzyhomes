module.exports = function anonymous(locals, escapeFn, include, rethrow
) {
"use strict";
escapeFn = escapeFn || function (markup) {
    return markup == undefined
        ? ''
        : String(markup)
            .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  var __locals = (locals || {}),
user = __locals.user,
  isLoggedIn = __locals.isLoggedIn,
  session = __locals.session,
  query = __locals.query,
  messages = __locals.messages,
  error = __locals.error,
  success = __locals.success,
  title = __locals.title,
  body = __locals.body,
  message = __locals.message,
  currentPage = __locals.currentPage,
  total = __locals.total,
  page = __locals.page,
  pages = __locals.pages,
  products = __locals.products,
  product = __locals.product,
  results = __locals.results,
  categories = __locals.categories,
  category = __locals.category,
  cart = __locals.cart,
  wishlist = __locals.wishlist,
  orders = __locals.orders,
  order = __locals.order,
  orderId = __locals.orderId,
  order_id = __locals.order_id,
  payment_status = __locals.payment_status,
  payments = __locals.payments,
  payment = __locals.payment,
  transactionId = __locals.transactionId,
  transactions = __locals.transactions,
  contacts = __locals.contacts,
  contact = __locals.contact,
  posts = __locals.posts,
  post = __locals.post,
  subscribers = __locals.subscribers,
  users = __locals.users,
  settings = __locals.settings,
  coupons = __locals.coupons,
  stats = __locals.stats,
  admin = __locals.admin,
  filename = __locals.filename,
  path = __locals.path,
  sheetsCount = __locals.sheetsCount,
  duvetCount = __locals.duvetCount,
  pillowsCount = __locals.pillowsCount,
  towelsCount = __locals.towelsCount,
  throwsCount = __locals.throwsCount,
  robesCount = __locals.robesCount,
  wallArtCount = __locals.wallArtCount,
  vasesCount = __locals.vasesCount,
  bowlsTraysCount = __locals.bowlsTraysCount,
  booksObjectsCount = __locals.booksObjectsCount,
  accessoriesCount = __locals.accessoriesCount,
  sofasCount = __locals.sofasCount,
  armchairsCount = __locals.armchairsCount,
  coffeeTablesCount = __locals.coffeeTablesCount,
  sideboardsCount = __locals.sideboardsCount,
  bookshelvesCount = __locals.bookshelvesCount,
  pagination = __locals.pagination,
  filters = __locals.filters,
  featuredPost = __locals.featuredPost,
  popularPosts = __locals.popularPosts,
  relatedPosts = __locals.relatedPosts,
  tags = __locals.tags,
  tag = __locals.tag;
    ; __append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Transactions — UZYHOMES Admin</title>\n  <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\n  <link rel=\"stylesheet\" href=\"/css/admin.css\">\n</head>\n<body data-page=\"transactions\">\n\n")
    ; __append( include('./partials/sidebar', { currentPage: 'transactions', user: user }) )
    ; __append("\n\n<div class=\"admin-main\">\n  ")
    ; __append( include('./partials/header', { pageTitle: 'Transactions', user: user }) )
    ; __append("\n\n  <div class=\"admin-content\">\n\n    <div class=\"page-header\">\n      <div>\n        <h1 class=\"page-title\">Transactions</h1>\n        <p class=\"page-subtitle\">Payment history and revenue overview</p>\n      </div>\n      <div class=\"page-actions\">\n        <button class=\"btn btn-secondary\" onclick=\"Transactions.loadTable()\"><i class=\"fas fa-sync-alt\"></i> Refresh</button>\n        <button class=\"btn btn-secondary\" onclick=\"window.open('/admin/transactions/export','_blank')\"><i class=\"fas fa-download\"></i> Export</button>\n      </div>\n    </div>\n\n    <!-- Revenue Stats -->\n    <div class=\"stat-grid\">\n      <div class=\"stat-card\">\n        <div class=\"stat-icon gold\"><i class=\"fas fa-naira-sign\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Total Revenue</div>\n          <div class=\"stat-value\">₦")
    ; __append(escapeFn( totalRevenue ? Number(totalRevenue).toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon green\"><i class=\"fas fa-check-circle\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Successful</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.successful ? stats.successful.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon red\"><i class=\"fas fa-times-circle\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Failed</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.failed ? stats.failed.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon purple\"><i class=\"fas fa-undo-alt\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Refunded</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.refunded ? stats.refunded.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Filters -->\n    <div class=\"filter-bar\">\n      <div class=\"search-input-wrap\">\n        <i class=\"fas fa-search\"></i>\n        <input type=\"text\" id=\"txSearch\" class=\"form-control\" placeholder=\"Search reference or customer...\" data-search=\"transactions\">\n      </div>\n      <select id=\"txStatus\" class=\"form-control\" data-filter=\"transactions\">\n        <option value=\"\">All Status</option>\n        <option value=\"completed\">Completed</option>\n        <option value=\"pending\">Pending</option>\n        <option value=\"failed\">Failed</option>\n        <option value=\"refunded\">Refunded</option>\n      </select>\n      <input type=\"date\" id=\"txDate\" class=\"form-control\" data-filter=\"transactions\" style=\"max-width:180px\">\n    </div>\n\n    <!-- Table -->\n    <div class=\"card\">\n      <div class=\"table-wrapper\">\n        <table class=\"admin-table\">\n          <thead>\n            <tr>\n              <th>Reference</th>\n              <th>Customer</th>\n              <th>Amount</th>\n              <th>Method</th>\n              <th>Status</th>\n              <th>Date</th>\n            </tr>\n          </thead>\n          <tbody id=\"transactionsTableBody\">\n            <tr><td colspan=\"6\" class=\"text-center\" style=\"padding:40px\"><div class=\"spinner\"></div></td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"pagination-wrap\" id=\"paginationWrap\"></div>\n    </div>\n\n  </div>\n</div>\n\n<div id=\"toastContainer\" class=\"toast-container\"></div>\n<script src=\"/js/admin.js\"></script>\n</body>\n</html>")
  return __output;

};
