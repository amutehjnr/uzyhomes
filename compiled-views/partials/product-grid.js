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
    ; __append("<!-- views/partials/product-grid.ejs -->\r\n")
    ;  products.forEach(product => { 
    ; __append("\r\n    <div class=\"col-md-6 col-lg-4 product-item\">\r\n        <div class=\"product-card\">\r\n            <div class=\"product-image\">\r\n                <img src=\"")
    ; __append(escapeFn( product.images && product.images.length > 0 ? product.images[0].url : '/images/placeholder.jpg' ))
    ; __append("\" \r\n                     alt=\"")
    ; __append(escapeFn( product.name ))
    ; __append("\" \r\n                     class=\"img-fluid\">\r\n                ")
    ;  if (product.discountPrice) { 
    ; __append("\r\n                    <span class=\"product-badge\">Sale</span>\r\n                ")
    ;  } 
    ; __append("\r\n                <div class=\"product-overlay\">\r\n                    <a href=\"/products/")
    ; __append(escapeFn( product._id ))
    ; __append("\" class=\"btn btn-outline-light\">Quick View</a>\r\n                </div>\r\n            </div>\r\n            <div class=\"product-info\">\r\n                <h3>\r\n                    <a href=\"/products/")
    ; __append(escapeFn( product._id ))
    ; __append("\" class=\"text-decoration-none text-dark\">\r\n                        ")
    ; __append(escapeFn( product.name ))
    ; __append("\r\n                    </a>\r\n                </h3>\r\n                <p class=\"product-description\">")
    ; __append(escapeFn( product.description.substring(0, 80) ))
    ; __append("...</p>\r\n                <div class=\"d-flex justify-content-between align-items-center\">\r\n                    <div>\r\n                        ")
    ;  if (product.discountPrice) { 
    ; __append("\r\n                            <span class=\"product-price\">₦")
    ; __append(escapeFn( product.discountPrice.toLocaleString() ))
    ; __append("</span>\r\n                            <span class=\"product-original-price text-muted text-decoration-line-through ms-2\">\r\n                                ₦")
    ; __append(escapeFn( product.price.toLocaleString() ))
    ; __append("\r\n                            </span>\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            <span class=\"product-price\">₦")
    ; __append(escapeFn( product.price.toLocaleString() ))
    ; __append("</span>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                    <button class=\"btn-add-cart\" data-id=\"")
    ; __append(escapeFn( product._id ))
    ; __append("\">\r\n                        <i class=\"fas fa-plus me-2\"></i>Add to Cart\r\n                    </button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n")
    ;  }) 
  return __output;

};
