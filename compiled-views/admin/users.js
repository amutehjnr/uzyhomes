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
    ; __append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Users — UZYHOMES Admin</title>\n  <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\n  <link rel=\"stylesheet\" href=\"/css/admin.css\">\n</head>\n<body data-page=\"users\">\n\n<!-- FIXED: Added missing closing ")
    ; __append(" tag -->\n")
    ; __append( include('./partials/sidebar', { currentPage: 'users', user: user }) )
    ; __append("\n\n<div class=\"admin-main\">\n  ")
    ; __append( include('./partials/header', { pageTitle: 'Users', user: user }) )
    ; __append("\n\n  <div class=\"admin-content\">\n\n    <div class=\"page-header\">\n      <div>\n        <h1 class=\"page-title\">Users</h1>\n        <p class=\"page-subtitle\">Manage customer accounts and access</p>\n      </div>\n      <div class=\"page-actions\">\n        <button class=\"btn btn-secondary\" onclick=\"Users.loadTable()\"><i class=\"fas fa-sync-alt\"></i> Refresh</button>\n      </div>\n    </div>\n\n    <!-- Stats -->\n    <div class=\"stat-grid\">\n      <div class=\"stat-card\">\n        <div class=\"stat-icon blue\"><i class=\"fas fa-users\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Total Users</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.total ? stats.total.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon green\"><i class=\"fas fa-user-check\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Active</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.active ? stats.active.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon gold\"><i class=\"fas fa-user-plus\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">New This Month</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.new ? stats.new.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon red\"><i class=\"fas fa-user-slash\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Inactive</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.inactive ? stats.inactive.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Filters -->\n    <div class=\"filter-bar\">\n      <div class=\"search-input-wrap\">\n        <i class=\"fas fa-search\"></i>\n        <input type=\"text\" id=\"userSearch\" class=\"form-control\" placeholder=\"Search by name or email...\" data-search-for=\"users\">\n      </div>\n      <select id=\"userStatus\" class=\"form-control\" data-filter-for=\"users\">\n        <option value=\"\">All Status</option>\n        <option value=\"active\">Active</option>\n        <option value=\"inactive\">Inactive</option>\n      </select>\n      <select id=\"userSort\" class=\"form-control\" data-filter-for=\"users\">\n        <option value=\"newest\">Newest First</option>\n        <option value=\"oldest\">Oldest First</option>\n        <option value=\"most-orders\">Most Orders</option>\n        <option value=\"most-spent\">Highest Spend</option>\n      </select>\n    </div>\n\n    <!-- Table -->\n    <div class=\"card\">\n      <div class=\"table-wrapper\">\n        <table class=\"admin-table\">\n          <thead>\n            <tr>\n              <th>Customer</th>\n              <th>Phone</th>\n              <th>Orders</th>\n              <th>Total Spent</th>\n              <th>Status</th>\n              <th>Actions</th>\n            </tr>\n          </thead>\n          <tbody id=\"usersTableBody\">\n            <tr><td colspan=\"6\" class=\"text-center\" style=\"padding:40px\"><div class=\"spinner\"></div></td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"pagination-wrap\" id=\"paginationWrap\"></div>\n    </div>\n\n  </div>\n</div>\n\n<!-- Delete Modal -->\n<div class=\"modal-overlay\" id=\"deleteModal\">\n  <div class=\"modal\" style=\"max-width:420px\">\n    <div class=\"modal-header\">\n      <h2 class=\"modal-title\" id=\"deleteModalTitle\">Delete User</h2>\n      <button class=\"modal-close\" onclick=\"Modal.close('deleteModal')\"><i class=\"fas fa-times\"></i></button>\n    </div>\n    <div class=\"modal-body\" style=\"text-align:center;padding:32px\">\n      <div style=\"font-size:2.5rem;margin-bottom:16px\">⚠️</div>\n      <p style=\"color:var(--text-secondary);margin-bottom:8px\">You are about to permanently delete:</p>\n      <p class=\"fw-600\" id=\"deleteTargetName\" style=\"color:var(--text-primary);margin-bottom:16px\"></p>\n      <p style=\"font-size:0.85rem;color:var(--text-muted)\">All user data including orders and history will be removed.</p>\n    </div>\n    <div class=\"modal-footer\">\n      <button class=\"btn btn-ghost\" onclick=\"Modal.close('deleteModal')\">Cancel</button>\n      <button class=\"btn btn-danger\" onclick=\"confirmDeleteAction()\"><i class=\"fas fa-trash\"></i> Delete User</button>\n    </div>\n  </div>\n</div>\n\n<div id=\"toastContainer\" class=\"toast-container\"></div>\n<script src=\"/js/admin.js\"></script>\n<script>\n// Initialize on page load\ndocument.addEventListener('DOMContentLoaded', function() {\n  if (typeof Users !== 'undefined' && Users.loadTable) {\n    Users.loadTable();\n  }\n});\n</script>\n</body>\n</html>")
  return __output;

};
