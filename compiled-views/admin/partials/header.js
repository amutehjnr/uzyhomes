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
    ; __append("<header class=\"admin-header\">\r\n    <div class=\"header-left\">\r\n        <button class=\"sidebar-toggle\" id=\"sidebarToggle\">\r\n            <i class=\"fas fa-bars\"></i>\r\n        </button>\r\n        <a href=\"/admin\" class=\"logo\">UZYHOMES Admin</a>\r\n    </div>\r\n    <div class=\"header-right\">\r\n        <div class=\"user-menu dropdown\">\r\n            <button class=\"btn\" data-bs-toggle=\"dropdown\">\r\n                <i class=\"fas fa-user-circle\"></i> \r\n                ")
    ;  if (user) { 
    ; __append("\r\n                    ")
    ; __append(escapeFn( user.firstName || 'Admin' ))
    ; __append("\r\n                ")
    ;  } else { 
    ; __append("\r\n                    Admin\r\n                ")
    ;  } 
    ; __append("\r\n            </button>\r\n            <ul class=\"dropdown-menu\">\r\n                <li><a class=\"dropdown-item\" href=\"/admin/profile\">\r\n                    <i class=\"fas fa-user\"></i> My Profile\r\n                </a></li>\r\n                <li><a class=\"dropdown-item\" href=\"/\" target=\"_blank\">\r\n                    <i class=\"fas fa-external-link-alt\"></i> View Site\r\n                </a></li>\r\n                <li><hr class=\"dropdown-divider\"></li>\r\n                <li><a class=\"dropdown-item text-danger\" href=\"#\" id=\"logoutBtn\">\r\n                    <i class=\"fas fa-sign-out-alt\"></i> Logout\r\n                </a></li>\r\n            </ul>\r\n        </div>\r\n    </div>\r\n</header>\r\n\r\n<script>\r\ndocument.getElementById('logoutBtn')?.addEventListener('click', async (e) => {\r\n    e.preventDefault();\r\n    try {\r\n        const response = await fetch('/admin/auth/logout', {\r\n            method: 'POST',\r\n            headers: {\r\n                'Content-Type': 'application/json'\r\n            }\r\n        });\r\n        \r\n        if (response.ok) {\r\n            localStorage.removeItem('adminToken');\r\n            localStorage.removeItem('adminRefreshToken');\r\n            window.location.href = '/admin/login';\r\n        }\r\n    } catch (error) {\r\n        console.error('Logout error:', error);\r\n        window.location.href = '/admin/login';\r\n    }\r\n});\r\n</script>")
  return __output;

};
