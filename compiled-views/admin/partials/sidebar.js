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
    ; __append("<aside class=\"admin-sidebar\" id=\"adminSidebar\">\r\n    <div class=\"sidebar-header\">\r\n        <div class=\"sidebar-brand\">UZYHOMES <span>Admin</span></div>\r\n    </div>\r\n    \r\n    ")
    ;  if (user) { 
    ; __append("\r\n    <div class=\"sidebar-user\">\r\n        <div class=\"sidebar-avatar\">\r\n            ")
    ; __append(escapeFn( (user.firstName || 'A').charAt(0).toUpperCase() ))
    ; __append("\r\n        </div>\r\n        <div class=\"sidebar-user-info\">\r\n            <div class=\"sidebar-user-name\">\r\n                ")
    ; __append(escapeFn( user.firstName || '' ))
    ; __append(" ")
    ; __append(escapeFn( user.lastName || '' ))
    ; __append("\r\n            </div>\r\n            <div class=\"sidebar-user-role\">\r\n                ")
    ; __append(escapeFn( user.role === 'super_admin' ? 'Super Admin' : 'Administrator' ))
    ; __append("\r\n            </div>\r\n        </div>\r\n    </div>\r\n    ")
    ;  } 
    ; __append("\r\n    \r\n    <nav class=\"sidebar-nav\">\r\n        <div class=\"nav-section-label\">Main</div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/dashboard\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'dashboard') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-home\"></i></span>\r\n                <span>Dashboard</span>\r\n            </a>\r\n        </div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/products\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'products') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-box\"></i></span>\r\n                <span>Products</span>\r\n            </a>\r\n        </div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/orders\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'orders') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-shopping-cart\"></i></span>\r\n                <span>Orders</span>\r\n                <span class=\"nav-badge\">12</span>\r\n            </a>\r\n        </div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/users\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'users') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-users\"></i></span>\r\n                <span>Users</span>\r\n            </a>\r\n        </div>\r\n        \r\n        <div class=\"nav-section-label\">Management</div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/transactions\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'transactions') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-credit-card\"></i></span>\r\n                <span>Transactions</span>\r\n            </a>\r\n        </div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/coupons\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'coupons') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-ticket-alt\"></i></span>\r\n                <span>Coupons</span>\r\n            </a>\r\n        </div>\r\n        \r\n        <div class=\"nav-section-label\">Communications</div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/contacts\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'contacts') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-envelope\"></i></span>\r\n                <span>Contact Messages</span>\r\n                <span class=\"nav-badge\" id=\"unreadMessages\">0</span>\r\n            </a>\r\n        </div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/subscribers\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'subscribers') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-newspaper\"></i></span>\r\n                <span>Newsletter</span>\r\n                <span class=\"nav-badge\" id=\"activeSubscribers\">0</span>\r\n            </a>\r\n        </div>\r\n\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/blog\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'blog') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-newspaper\"></i></span>\r\n                <span>Blog Posts</span>\r\n                <span class=\"nav-badge\" id=\"blogPostsCount\">0</span>\r\n            </a>\r\n        </div>\r\n        \r\n        <div class=\"nav-section-label\">System</div>\r\n        <div class=\"nav-item\">\r\n            <a href=\"/admin/settings\" class=\"nav-link ")
    ; __append(escapeFn( (typeof currentPage !== 'undefined' && currentPage === 'settings') ? 'active' : '' ))
    ; __append("\">\r\n                <span class=\"nav-icon\"><i class=\"fas fa-cog\"></i></span>\r\n                <span>Settings</span>\r\n            </a>\r\n        </div>\r\n    </nav>\r\n    \r\n    <div class=\"sidebar-footer\">\r\n        <div class=\"sidebar-version\">v1.0.0</div>\r\n    </div>\r\n</aside>\r\n\r\n<div class=\"sidebar-overlay\" id=\"sidebarOverlay\"></div>\r\n\r\n<script>\r\ndocument.addEventListener('DOMContentLoaded', function() {\r\n    const sidebar = document.getElementById('adminSidebar');\r\n    const overlay = document.getElementById('sidebarOverlay');\r\n    const toggle = document.getElementById('sidebarToggle');\r\n    \r\n    if (toggle && sidebar && overlay) {\r\n        toggle.addEventListener('click', function() {\r\n            sidebar.classList.toggle('open');\r\n            overlay.classList.toggle('open');\r\n        });\r\n        \r\n        overlay.addEventListener('click', function() {\r\n            sidebar.classList.remove('open');\r\n            overlay.classList.remove('open');\r\n        });\r\n    }\r\n    \r\n    // Load counts for badges\r\n    loadMessageCounts();\r\n});\r\n\r\nasync function loadMessageCounts() {\r\n    try {\r\n        // Get unread messages count\r\n        const msgRes = await fetch('/admin/api/contacts/count?status=new', {\r\n            headers: {\r\n                'Authorization': `Bearer ${localStorage.getItem('adminToken')}`\r\n            }\r\n        });\r\n        const msgData = await msgRes.json();\r\n        if (msgData.success) {\r\n            const badge = document.getElementById('unreadMessages');\r\n            if (badge) {\r\n                badge.textContent = msgData.count || 0;\r\n                badge.style.display = msgData.count > 0 ? 'inline-block' : 'none';\r\n            }\r\n        }\r\n        \r\n        // Get active subscribers count\r\n        const subRes = await fetch('/admin/api/subscribers/count?status=active', {\r\n            headers: {\r\n                'Authorization': `Bearer ${localStorage.getItem('adminToken')}`\r\n            }\r\n        });\r\n        const subData = await subRes.json();\r\n        if (subData.success) {\r\n            const badge = document.getElementById('activeSubscribers');\r\n            if (badge) {\r\n                badge.textContent = subData.count || 0;\r\n            }\r\n        }\r\n    } catch (error) {\r\n        console.error('Error loading counts:', error);\r\n    }\r\n}\r\n</script>")
  return __output;

};
