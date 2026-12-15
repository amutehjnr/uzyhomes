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
    ; __append("<!-- views/payment-failed.ejs -->\r\n<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <title>Payment Failed — UZYHOMES</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <style>\r\n        body {\r\n            background: #f8f9fa;\r\n        }\r\n        .failed-container {\r\n            min-height: 80vh;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            padding: 2rem;\r\n        }\r\n        .failed-card {\r\n            background: white;\r\n            border-radius: 16px;\r\n            padding: 3rem;\r\n            text-align: center;\r\n            box-shadow: 0 10px 30px rgba(0,0,0,0.1);\r\n            max-width: 500px;\r\n            width: 100%;\r\n        }\r\n        .failed-icon {\r\n            font-size: 5rem;\r\n            color: #dc3545;\r\n            margin-bottom: 1.5rem;\r\n        }\r\n        .failed-title {\r\n            font-size: 2rem;\r\n            font-weight: 500;\r\n            margin-bottom: 1rem;\r\n            color: #1a1a1a;\r\n        }\r\n        .failed-message {\r\n            color: #6c757d;\r\n            margin-bottom: 2rem;\r\n            font-size: 1.1rem;\r\n        }\r\n        .error-details {\r\n            background: #f8f9fa;\r\n            border-radius: 12px;\r\n            padding: 1.5rem;\r\n            margin-bottom: 2rem;\r\n            text-align: left;\r\n            color: #dc3545;\r\n            border-left: 4px solid #dc3545;\r\n        }\r\n        .btn-container {\r\n            display: flex;\r\n            gap: 1rem;\r\n            justify-content: center;\r\n        }\r\n        .btn {\r\n            padding: 0.75rem 2rem;\r\n            border-radius: 30px;\r\n            font-weight: 500;\r\n        }\r\n        .btn-dark {\r\n            background: #1a1a1a;\r\n            border: none;\r\n        }\r\n        .btn-dark:hover {\r\n            background: #333;\r\n        }\r\n        .btn-outline-dark {\r\n            border: 1px solid #1a1a1a;\r\n            color: #1a1a1a;\r\n        }\r\n        .btn-outline-dark:hover {\r\n            background: #1a1a1a;\r\n            color: white;\r\n        }\r\n        .support-text {\r\n            margin-top: 2rem;\r\n            font-size: 0.9rem;\r\n            color: #6c757d;\r\n        }\r\n        .support-text a {\r\n            color: #1a1a1a;\r\n            text-decoration: none;\r\n            font-weight: 500;\r\n        }\r\n        .support-text a:hover {\r\n            text-decoration: underline;\r\n        }\r\n    </style>\r\n</head>\r\n<body>\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n    \r\n    <section class=\"failed-container\">\r\n        <div class=\"failed-card\">\r\n            <div class=\"failed-icon\">\r\n                <i class=\"fas fa-times-circle\"></i>\r\n            </div>\r\n            <h1 class=\"failed-title\">Payment Failed</h1>\r\n            <p class=\"failed-message\">We couldn't process your payment. Please try again.</p>\r\n            \r\n            <div class=\"error-details\" id=\"errorDetails\">\r\n                <strong>Reason:</strong> <span id=\"errorMessage\">Transaction could not be completed</span>\r\n            </div>\r\n            \r\n            <div class=\"btn-container\">\r\n                <a href=\"/cart\" class=\"btn btn-dark\">Return to Cart</a>\r\n                <a href=\"/bedding\" class=\"btn btn-outline-dark\">Continue Shopping</a>\r\n            </div>\r\n            \r\n            <div class=\"support-text\">\r\n                Need help? <a href=\"/contact\">Contact Support</a>\r\n            </div>\r\n        </div>\r\n    </section>\r\n    \r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n    \r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    \r\n    <script>\r\n        document.addEventListener('DOMContentLoaded', function() {\r\n            const urlParams = new URLSearchParams(window.location.search);\r\n            const error = urlParams.get('error');\r\n            const orderId = urlParams.get('order');\r\n            \r\n            if (error) {\r\n                document.getElementById('errorMessage').textContent = decodeURIComponent(error);\r\n            }\r\n            \r\n            if (orderId) {\r\n                console.log('Failed payment for order:', orderId);\r\n            }\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
