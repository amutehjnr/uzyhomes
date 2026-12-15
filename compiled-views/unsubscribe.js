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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <title>")
    ; __append(escapeFn( title ))
    ; __append("</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- Custom CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    \r\n    <style>\r\n        .unsubscribe-container {\r\n            min-height: 70vh;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            padding: 2rem;\r\n        }\r\n        .unsubscribe-card {\r\n            background: white;\r\n            border-radius: 12px;\r\n            padding: 3rem;\r\n            text-align: center;\r\n            box-shadow: 0 4px 12px rgba(0,0,0,0.1);\r\n            max-width: 500px;\r\n        }\r\n        .unsubscribe-icon {\r\n            font-size: 4rem;\r\n            color: #1a1a1a;\r\n            margin-bottom: 1.5rem;\r\n        }\r\n        .unsubscribe-title {\r\n            font-size: 2rem;\r\n            margin-bottom: 1rem;\r\n        }\r\n        .unsubscribe-message {\r\n            color: #6c757d;\r\n            margin-bottom: 2rem;\r\n        }\r\n        .btn-resubscribe {\r\n            margin-top: 1rem;\r\n        }\r\n    </style>\r\n</head>\r\n<body>\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n    \r\n    <section class=\"unsubscribe-container\">\r\n        <div class=\"unsubscribe-card\">\r\n            <div class=\"unsubscribe-icon\">\r\n                <i class=\"fas fa-envelope-open-text\"></i>\r\n            </div>\r\n            <h1 class=\"unsubscribe-title\">Unsubscribed</h1>\r\n            <p class=\"unsubscribe-message\">\r\n                <strong>")
    ; __append(escapeFn( email ))
    ; __append("</strong> has been removed from our mailing list.\r\n            </p>\r\n            <p class=\"text-muted\">\r\n                You'll no longer receive newsletters from UZYHOMES.\r\n            </p>\r\n            <hr class=\"my-4\">\r\n            <p class=\"small text-muted\">\r\n                Changed your mind? \r\n                <a href=\"#\" id=\"resubscribe\" class=\"text-decoration-none\">Click here to resubscribe</a>\r\n            </p>\r\n        </div>\r\n    </section>\r\n    \r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n    \r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script>\r\n        document.getElementById('resubscribe')?.addEventListener('click', async (e) => {\r\n            e.preventDefault();\r\n            \r\n            const email = '")
    ; __append(escapeFn( email ))
    ; __append("';\r\n            \r\n            try {\r\n                const response = await fetch('/api/contact/newsletter/subscribe', {\r\n                    method: 'POST',\r\n                    headers: {\r\n                        'Content-Type': 'application/json'\r\n                    },\r\n                    body: JSON.stringify({ email })\r\n                });\r\n                \r\n                const data = await response.json();\r\n                \r\n                if (response.ok && data.success) {\r\n                    alert('Successfully resubscribed!');\r\n                    window.location.href = '/';\r\n                } else {\r\n                    alert(data.message || 'Error resubscribing');\r\n                }\r\n            } catch (error) {\r\n                console.error('Resubscribe error:', error);\r\n                alert('Network error. Please try again.');\r\n            }\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
