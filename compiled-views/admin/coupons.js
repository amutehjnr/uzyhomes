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
    ; __append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Coupons — UZYHOMES Admin</title>\n  <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\n  <link rel=\"stylesheet\" href=\"/css/admin.css\">\n</head>\n<body data-page=\"coupons\">\n\n<!-- FIXED: Pass both currentPage and user to sidebar -->\n")
    ; __append( include('./partials/sidebar', { currentPage: 'coupons', user: user }) )
    ; __append("\n\n<div class=\"admin-main\">\n  <!-- FIXED: Pass user to header instead of admin -->\n  ")
    ; __append( include('./partials/header', { pageTitle: 'Coupons', user: user }) )
    ; __append("\n\n  <div class=\"admin-content\">\n\n    <div class=\"page-header\">\n      <div>\n        <h1 class=\"page-title\">Coupons</h1>\n        <p class=\"page-subtitle\">Create and manage discount codes</p>\n      </div>\n      <div class=\"page-actions\">\n        <button class=\"btn btn-secondary\" onclick=\"Coupons.loadTable()\"><i class=\"fas fa-sync-alt\"></i> Refresh</button>\n        <button class=\"btn btn-primary\" onclick=\"Coupons.openCreate()\"><i class=\"fas fa-plus\"></i> Create Coupon</button>\n      </div>\n    </div>\n\n    <!-- Stats -->\n    <div class=\"stat-grid\">\n      <div class=\"stat-card\">\n        <div class=\"stat-icon gold\"><i class=\"fas fa-ticket-alt\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Total Coupons</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.total ? stats.total.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon green\"><i class=\"fas fa-check-circle\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Active</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.active ? stats.active.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon red\"><i class=\"fas fa-calendar-times\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Expired</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.expired ? stats.expired.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon blue\"><i class=\"fas fa-tags\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Total Redeemed</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.totalUsage ? stats.totalUsage.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Filters -->\n    <div class=\"filter-bar\">\n      <div class=\"search-input-wrap\">\n        <i class=\"fas fa-search\"></i>\n        <input type=\"text\" id=\"couponSearch\" class=\"form-control\" placeholder=\"Search coupon code...\" data-search-for=\"coupons\">\n      </div>\n      <select id=\"couponStatus\" class=\"form-control\" data-filter-for=\"coupons\">\n        <option value=\"\">All Status</option>\n        <option value=\"active\">Active</option>\n        <option value=\"inactive\">Inactive</option>\n      </select>\n    </div>\n\n    <!-- Table -->\n    <div class=\"card\">\n      <div class=\"table-wrapper\">\n        <table class=\"admin-table\">\n          <thead>\n            <tr>\n              <th>Code</th>\n              <th>Discount</th>\n              <th>Expires</th>\n              <th>Usage</th>\n              <th>Status</th>\n              <th>Min. Order</th>\n              <th>Actions</th>\n            </tr>\n          </thead>\n          <tbody id=\"couponsTableBody\">\n            <tr><td colspan=\"7\" class=\"text-center\" style=\"padding:40px\"><div class=\"spinner\"></div></td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"pagination-wrap\" id=\"paginationWrap\"></div>\n    </div>\n\n  </div>\n</div>\n\n<!-- Coupon Modal -->\n<div class=\"modal-overlay\" id=\"couponModal\">\n  <div class=\"modal\">\n    <div class=\"modal-header\">\n      <h2 class=\"modal-title\" id=\"couponModalTitle\">Create Coupon</h2>\n      <button class=\"modal-close\" onclick=\"Modal.close('couponModal')\"><i class=\"fas fa-times\"></i></button>\n    </div>\n    <div class=\"modal-body\">\n      <form id=\"couponForm\" onsubmit=\"event.preventDefault(); Coupons.save();\">\n        <div class=\"form-row\">\n          <div class=\"form-group\">\n            <label class=\"form-label\">Coupon Code <span style=\"color:var(--red)\">*</span></label>\n            <div style=\"display:flex;gap:8px\">\n              <input type=\"text\" name=\"code\" id=\"couponCode\" class=\"form-control\" placeholder=\"e.g. UZYHOLIDAY20\" style=\"text-transform:uppercase\" required>\n              <button type=\"button\" class=\"btn btn-secondary\" onclick=\"Coupons.generateCode()\" title=\"Auto Generate\">\n                <i class=\"fas fa-random\"></i>\n              </button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\">Discount Type <span style=\"color:var(--red)\">*</span></label>\n            <select name=\"discountType\" id=\"discountType\" class=\"form-control\" required>\n              <option value=\"percentage\">Percentage (%)</option>\n              <option value=\"fixed\">Fixed Amount (₦)</option>\n            </select>\n          </div>\n        </div>\n        <div class=\"form-row\">\n          <div class=\"form-group\">\n            <label class=\"form-label\">Discount Value <span style=\"color:var(--red)\">*</span></label>\n            <input type=\"number\" name=\"discountValue\" id=\"discountValue\" class=\"form-control\" placeholder=\"e.g. 20\" min=\"0\" step=\"0.01\" required>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\">Minimum Order Amount (₦)</label>\n            <input type=\"number\" name=\"minPurchaseAmount\" id=\"minPurchaseAmount\" class=\"form-control\" placeholder=\"0\" min=\"0\" value=\"0\">\n          </div>\n        </div>\n        <div class=\"form-row\">\n          <div class=\"form-group\">\n            <label class=\"form-label\">Usage Limit</label>\n            <input type=\"number\" name=\"usageLimit\" id=\"usageLimit\" class=\"form-control\" placeholder=\"Unlimited if empty\" min=\"1\">\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\">Expiry Date <span style=\"color:var(--red)\">*</span></label>\n            <input type=\"date\" name=\"validUntil\" id=\"validUntil\" class=\"form-control\" required>\n          </div>\n        </div>\n        <div class=\"form-group\">\n          <label class=\"form-check\">\n            <input type=\"checkbox\" name=\"isActive\" id=\"isActive\" checked>\n            <span>Coupon is active</span>\n          </label>\n        </div>\n      </form>\n    </div>\n    <div class=\"modal-footer\">\n      <button class=\"btn btn-ghost\" onclick=\"Modal.close('couponModal')\">Cancel</button>\n      <button class=\"btn btn-primary\" onclick=\"Coupons.save()\"><i class=\"fas fa-save\"></i> Save Coupon</button>\n    </div>\n  </div>\n</div>\n\n<!-- Delete Modal -->\n<div class=\"modal-overlay\" id=\"deleteModal\">\n  <div class=\"modal\" style=\"max-width:420px\">\n    <div class=\"modal-header\">\n      <h2 class=\"modal-title\" id=\"deleteModalTitle\">Delete Coupon</h2>\n      <button class=\"modal-close\" onclick=\"Modal.close('deleteModal')\"><i class=\"fas fa-times\"></i></button>\n    </div>\n    <div class=\"modal-body\" style=\"text-align:center;padding:32px\">\n      <div style=\"font-size:2.5rem;margin-bottom:16px\">🗑️</div>\n      <p style=\"color:var(--text-secondary);margin-bottom:8px\">Delete coupon:</p>\n      <p class=\"fw-600 coupon-code\" id=\"deleteTargetName\" style=\"margin-bottom:16px\"></p>\n      <p style=\"font-size:0.85rem;color:var(--text-muted)\">This action cannot be undone.</p>\n    </div>\n    <div class=\"modal-footer\">\n      <button class=\"btn btn-ghost\" onclick=\"Modal.close('deleteModal')\">Cancel</button>\n      <button class=\"btn btn-danger\" onclick=\"confirmDeleteAction()\"><i class=\"fas fa-trash\"></i> Delete</button>\n    </div>\n  </div>\n</div>\n\n<div id=\"toastContainer\" class=\"toast-container\"></div>\n<script src=\"/js/admin.js\"></script>\n<script>\n// Initialize on page load\ndocument.addEventListener('DOMContentLoaded', function() {\n  if (typeof Coupons !== 'undefined' && Coupons.loadTable) {\n    Coupons.loadTable();\n  }\n});\n</script>\n</body>\n</html>")
  return __output;

};
