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
    ; __append("<!-- Footer -->\r\n<footer class=\"footer\">\r\n    <div class=\"container\">\r\n        <div class=\"row\">\r\n            <div class=\"col-lg-4 mb-4\">\r\n                <a class=\"navbar-brand\" href=\"/\" style=\"display: inline-block; margin-bottom: 1rem;\">\r\n                    <img src=\"/images/UzyHomes.png\" alt=\"UZY HOMES\" class=\"footer-logo\" style=\"height: 190px; width: auto; display: block;\">\r\n                </a>\r\n                <p class=\"footer-text\" style=\"margin-top: 8rem !important; clear: both;\">\r\n                  Quiet luxury bedding, interiors, and décor designed with intention. \r\n                  Crafted for discerning eyes, calm souls, and homes that deserve more.\r\n                </p>\r\n            </div>\r\n            <!-- ... rest of your footer columns ... -->\r\n        </div>\r\n        \r\n        <hr class=\"footer-divider\">\r\n        \r\n        <div class=\"row\">\r\n            <div class=\"col-md-6\">\r\n                <p class=\"copyright\">\r\n                    &copy; 2026 UZY HOMES — Quiet Luxury Living. All rights reserved.\r\n                </p>\r\n            </div>\r\n            <div class=\"col-md-6 text-md-end\">\r\n                <ul class=\"footer-links inline\">\r\n                    <li><a href=\"/privacy\">Privacy Policy</a></li>\r\n                    <li><a href=\"/terms\">Terms of Service</a></li>\r\n                    <li><a href=\"/shipping\">Shipping Policy</a></li>\r\n                </ul>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</footer>\r\n\r\n    <!-- Floating Social Widget -->\r\n    <div class=\"floating-social-widget\">\r\n        <div class=\"social-widget-toggle\">\r\n            <i class=\"fas fa-comment-alt\"></i>\r\n        </div>\r\n        <div class=\"social-widget-content\">\r\n            <div class=\"social-widget-header\">\r\n                <h6>Connect With Us</h6>\r\n                <p>Follow for inspiration & updates</p>\r\n            </div>\r\n            <div class=\"social-widget-links\">\r\n                <a href=\"#\" class=\"social-icon instagram\" title=\"Instagram\">\r\n                    <i class=\"fab fa-instagram\"></i>\r\n                    <span>Instagram</span>\r\n                </a>\r\n                <a href=\"#\" class=\"social-icon pinterest\" title=\"Pinterest\">\r\n                    <i class=\"fab fa-pinterest\"></i>\r\n                    <span>Pinterest</span>\r\n                </a>\r\n                <a href=\"#\" class=\"social-icon facebook\" title=\"Facebook\">\r\n                    <i class=\"fab fa-facebook-f\"></i>\r\n                    <span>Facebook</span>\r\n                </a>\r\n                <a href=\"#\" class=\"social-icon youtube\" title=\"YouTube\">\r\n                    <i class=\"fab fa-youtube\"></i>\r\n                    <span>YouTube</span>\r\n                </a>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <script>\r\ndocument.addEventListener('DOMContentLoaded', function() {\r\n    const widget = document.querySelector('.floating-social-widget');\r\n    const toggle = document.querySelector('.social-widget-toggle');\r\n    \r\n    // Toggle widget on click\r\n    toggle.addEventListener('click', function(e) {\r\n        e.preventDefault();\r\n        e.stopPropagation();\r\n        widget.classList.toggle('active');\r\n    });\r\n    \r\n    // Close widget when clicking outside\r\n    document.addEventListener('click', function(e) {\r\n        if (!widget.contains(e.target)) {\r\n            widget.classList.remove('active');\r\n        }\r\n    });\r\n    \r\n    // Close widget on escape key\r\n    document.addEventListener('keydown', function(e) {\r\n        if (e.key === 'Escape') {\r\n            widget.classList.remove('active');\r\n        }\r\n    });\r\n    \r\n    // Optional: Add hover functionality for desktop only\r\n    if (window.innerWidth > 768) {\r\n        let hoverTimer;\r\n        \r\n        widget.addEventListener('mouseenter', function() {\r\n            clearTimeout(hoverTimer);\r\n            widget.classList.add('active');\r\n        });\r\n        \r\n        widget.addEventListener('mouseleave', function() {\r\n            hoverTimer = setTimeout(() => {\r\n                widget.classList.remove('active');\r\n            }, 300);\r\n        });\r\n    }\r\n});\r\n</script>")
  return __output;

};
