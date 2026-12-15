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
    ; __append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Orders — UZYHOMES Admin</title>\n  <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\n  <link rel=\"stylesheet\" href=\"/css/admin.css\">\n</head>\n<body data-page=\"orders\">\n\n<!-- FIXED: Pass both currentPage and user to sidebar -->\n")
    ; __append( include('./partials/sidebar', { currentPage: 'orders', user: user }) )
    ; __append("\n\n<div class=\"admin-main\">\n  <!-- FIXED: Pass user to header instead of admin -->\n  ")
    ; __append( include('./partials/header', { pageTitle: 'Orders', user: user }) )
    ; __append("\n\n  <div class=\"admin-content\">\n\n    <div class=\"page-header\">\n      <div>\n        <h1 class=\"page-title\">Orders</h1>\n        <p class=\"page-subtitle\">Track and manage all customer orders</p>\n      </div>\n      <div class=\"page-actions\">\n        <button class=\"btn btn-secondary\" onclick=\"Orders.loadTable()\"><i class=\"fas fa-sync-alt\"></i> Refresh</button>\n        <button class=\"btn btn-secondary\" onclick=\"exportOrders()\"><i class=\"fas fa-download\"></i> Export</button>\n      </div>\n    </div>\n\n    <!-- Stats -->\n    <div class=\"stat-grid\">\n      <div class=\"stat-card\">\n        <div class=\"stat-icon gold\"><i class=\"fas fa-shopping-bag\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Total Orders</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.total ? stats.total.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon orange\"><i class=\"fas fa-clock\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Pending</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.pending ? stats.pending.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon blue\"><i class=\"fas fa-truck\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Shipped</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.shipped ? stats.shipped.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-icon green\"><i class=\"fas fa-check-double\"></i></div>\n        <div class=\"stat-body\">\n          <div class=\"stat-label\">Delivered</div>\n          <div class=\"stat-value\">")
    ; __append(escapeFn( stats && stats.delivered ? stats.delivered.toLocaleString() : '0' ))
    ; __append("</div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Status Tabs -->\n    <div style=\"display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap\">\n      <button class=\"btn btn-secondary btn-sm status-tab active\" data-status=\"\" onclick=\"setOrderTab(this, '')\">All</button>\n      <button class=\"btn btn-secondary btn-sm status-tab\" data-status=\"pending\" onclick=\"setOrderTab(this, 'pending')\"><span class=\"badge badge-warning\" style=\"font-size:0.7rem\">●</span> Pending</button>\n      <button class=\"btn btn-secondary btn-sm status-tab\" data-status=\"processing\" onclick=\"setOrderTab(this, 'processing')\"><span class=\"badge badge-info\" style=\"font-size:0.7rem\">●</span> Processing</button>\n      <button class=\"btn btn-secondary btn-sm status-tab\" data-status=\"shipped\" onclick=\"setOrderTab(this, 'shipped')\"><span class=\"badge badge-purple\" style=\"font-size:0.7rem\">●</span> Shipped</button>\n      <button class=\"btn btn-secondary btn-sm status-tab\" data-status=\"delivered\" onclick=\"setOrderTab(this, 'delivered')\"><span class=\"badge badge-success\" style=\"font-size:0.7rem\">●</span> Delivered</button>\n      <button class=\"btn btn-secondary btn-sm status-tab\" data-status=\"cancelled\" onclick=\"setOrderTab(this, 'cancelled')\"><span class=\"badge badge-danger\" style=\"font-size:0.7rem\">●</span> Cancelled</button>\n    </div>\n\n    <!-- Filters -->\n    <div class=\"filter-bar\">\n      <div class=\"search-input-wrap\">\n        <i class=\"fas fa-search\"></i>\n        <input type=\"text\" id=\"orderSearch\" class=\"form-control\" placeholder=\"Search order # or customer...\" data-search-for=\"orders\">\n      </div>\n      <input type=\"date\" id=\"orderDate\" class=\"form-control\" data-filter-for=\"orders\" style=\"max-width:180px\">\n      <select id=\"orderStatus\" class=\"form-control\" data-filter-for=\"orders\" style=\"display:none\">\n        <option value=\"\">All Status</option>\n        <option value=\"pending\">Pending</option>\n        <option value=\"processing\">Processing</option>\n        <option value=\"shipped\">Shipped</option>\n        <option value=\"delivered\">Delivered</option>\n        <option value=\"cancelled\">Cancelled</option>\n      </select>\n    </div>\n\n    <!-- Table -->\n    <div class=\"card\">\n      <div class=\"table-wrapper\">\n        <table class=\"admin-table\">\n          <thead>\n            <tr>\n              <th>Order #</th>\n              <th>Customer</th>\n              <th>Items</th>\n              <th>Total</th>\n              <th>Status</th>\n              <th>Date</th>\n              <th>Actions</th>\n            </tr>\n          </thead>\n          <tbody id=\"ordersTableBody\">\n            <tr><td colspan=\"7\" class=\"text-center\" style=\"padding:40px\"><div class=\"spinner\"></div></td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"pagination-wrap\" id=\"paginationWrap\"></div>\n    </div>\n\n  </div>\n</div>\n\n<!-- Update Status Modal -->\n<div class=\"modal-overlay\" id=\"statusModal\">\n  <div class=\"modal\" style=\"max-width:460px\">\n    <div class=\"modal-header\">\n      <h2 class=\"modal-title\">Update Order Status</h2>\n      <button class=\"modal-close\" onclick=\"Modal.close('statusModal')\"><i class=\"fas fa-times\"></i></button>\n    </div>\n    <div class=\"modal-body\">\n      <div class=\"form-group\">\n        <label class=\"form-label\">New Status <span style=\"color:var(--red)\">*</span></label>\n        <select id=\"orderStatusSelect\" class=\"form-control\">\n          <option value=\"pending\">Pending</option>\n          <option value=\"processing\">Processing</option>\n          <option value=\"shipped\">Shipped</option>\n          <option value=\"delivered\">Delivered</option>\n          <option value=\"cancelled\">Cancelled</option>\n        </select>\n      </div>\n      <div class=\"form-group\">\n        <label class=\"form-label\">Tracking Number</label>\n        <input type=\"text\" id=\"trackingNumber\" class=\"form-control\" placeholder=\"Optional — e.g. WAYBILL123456\">\n      </div>\n      <div class=\"form-group\">\n        <label class=\"form-label\">Note / Message to Customer</label>\n        <textarea id=\"statusNote\" class=\"form-control\" placeholder=\"Optional note...\" style=\"min-height:80px\"></textarea>\n      </div>\n    </div>\n    <div class=\"modal-footer\">\n      <button class=\"btn btn-ghost\" onclick=\"Modal.close('statusModal')\">Cancel</button>\n      <button class=\"btn btn-primary\" onclick=\"Orders.updateStatus()\"><i class=\"fas fa-check\"></i> Update Status</button>\n    </div>\n  </div>\n</div>\n\n<div id=\"toastContainer\" class=\"toast-container\"></div>\n<script src=\"/js/admin.js\"></script>\n<script>\nfunction setOrderTab(btn, status) {\n  document.querySelectorAll('.status-tab').forEach(b => b.classList.remove('active', 'btn-primary'));\n  document.querySelectorAll('.status-tab').forEach(b => b.classList.add('btn-secondary'));\n  btn.classList.remove('btn-secondary');\n  btn.classList.add('active', 'btn-primary');\n  document.getElementById('orderStatus').value = status;\n  Orders.loadTable('status=' + status);\n}\n\nfunction exportOrders() {\n  window.open('/admin/orders/export', '_blank');\n}\n\n// Initialize on page load\ndocument.addEventListener('DOMContentLoaded', function() {\n  // Check if Orders object exists and has loadTable method\n  if (typeof Orders !== 'undefined' && Orders.loadTable) {\n    Orders.loadTable();\n  }\n});\n</script>\n</body>\n</html>")
  return __output;

};
