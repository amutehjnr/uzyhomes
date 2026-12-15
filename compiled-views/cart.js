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
    ; __append("<!-- views/cart.ejs -->\r\n<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"description\" content=\"UZYHOMES Shopping Cart - Your selected quiet luxury bedding, interiors, and décor items.\">\r\n    <title>")
    ; __append(escapeFn( title || 'Shopping Cart' ))
    ; __append(" — UZYHOMES</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- Custom CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    <link rel=\"stylesheet\" href=\"/css/cart.css\">\r\n    \r\n    <!-- Favicon -->\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n    \r\n    <style>\r\n        /* Cart specific styles */\r\n        .cart-item {\r\n            transition: opacity 0.3s ease, transform 0.3s ease;\r\n            border-bottom: 1px solid #f0f0f0;\r\n            padding: 1.5rem 0;\r\n        }\r\n        \r\n        .cart-item:last-child {\r\n            border-bottom: none;\r\n        }\r\n        \r\n        .cart-item-image {\r\n            border-radius: 8px;\r\n            overflow: hidden;\r\n            background: #f8f9fa;\r\n        }\r\n        \r\n        .cart-item-title {\r\n            font-size: 1.1rem;\r\n            font-weight: 400;\r\n            margin-bottom: 0.5rem;\r\n        }\r\n        \r\n        .cart-item-title a {\r\n            color: #1a1a1a;\r\n            text-decoration: none;\r\n        }\r\n        \r\n        .cart-item-title a:hover {\r\n            text-decoration: underline;\r\n        }\r\n        \r\n        .cart-item-collection {\r\n            font-size: 0.9rem;\r\n            color: #6c757d;\r\n            margin-bottom: 0.5rem;\r\n        }\r\n        \r\n        .cart-item-options {\r\n            font-size: 0.85rem;\r\n            color: #6c757d;\r\n        }\r\n        \r\n        .cart-item-options span {\r\n            margin-right: 1rem;\r\n            display: inline-block;\r\n            margin-bottom: 0.25rem;\r\n        }\r\n        \r\n        .quantity-control {\r\n            display: flex;\r\n            align-items: center;\r\n            border: 1px solid #dee2e6;\r\n            border-radius: 30px;\r\n            overflow: hidden;\r\n            width: fit-content;\r\n            background: white;\r\n        }\r\n        \r\n        .quantity-btn {\r\n            width: 40px;\r\n            height: 40px;\r\n            border: none;\r\n            background: transparent;\r\n            font-size: 1.2rem;\r\n            cursor: pointer;\r\n            transition: background 0.2s ease;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            color: #1a1a1a;\r\n        }\r\n        \r\n        .quantity-btn:hover:not(:disabled) {\r\n            background: #f8f9fa;\r\n        }\r\n        \r\n        .quantity-btn:disabled {\r\n            opacity: 0.5;\r\n            cursor: not-allowed;\r\n        }\r\n        \r\n        .quantity-input {\r\n            width: 60px;\r\n            height: 40px;\r\n            border: none;\r\n            border-left: 1px solid #dee2e6;\r\n            border-right: 1px solid #dee2e6;\r\n            text-align: center;\r\n            -moz-appearance: textfield;\r\n            font-size: 1rem;\r\n        }\r\n        \r\n        .quantity-input:focus {\r\n            outline: none;\r\n        }\r\n        \r\n        .quantity-input::-webkit-outer-spin-button,\r\n        .quantity-input::-webkit-inner-spin-button {\r\n            -webkit-appearance: none;\r\n            margin: 0;\r\n        }\r\n        \r\n        .cart-item-price .price {\r\n            font-size: 1.1rem;\r\n            font-weight: 500;\r\n            color: #1a1a1a;\r\n        }\r\n        \r\n        .original-price {\r\n            font-size: 0.9rem;\r\n            color: #6c757d;\r\n        }\r\n        \r\n        .btn-remove {\r\n            width: 40px;\r\n            height: 40px;\r\n            border-radius: 50%;\r\n            border: 1px solid #dee2e6;\r\n            background: transparent;\r\n            color: #6c757d;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            transition: all 0.2s ease;\r\n            margin-left: auto;\r\n        }\r\n        \r\n        .btn-remove:hover {\r\n            background: #dc3545;\r\n            border-color: #dc3545;\r\n            color: white;\r\n        }\r\n        \r\n        .order-summary {\r\n            background: #f8f9fa;\r\n            padding: 1.5rem;\r\n            border-radius: 12px;\r\n            position: sticky;\r\n            top: 100px;\r\n        }\r\n        \r\n        .summary-title {\r\n            font-size: 1.25rem;\r\n            font-weight: 500;\r\n            margin-bottom: 1.5rem;\r\n            padding-bottom: 1rem;\r\n            border-bottom: 1px solid #dee2e6;\r\n        }\r\n        \r\n        .summary-item {\r\n            display: flex;\r\n            justify-content: space-between;\r\n            margin-bottom: 1rem;\r\n            font-size: 0.95rem;\r\n        }\r\n        \r\n        .summary-divider {\r\n            height: 1px;\r\n            background: #dee2e6;\r\n            margin: 1rem 0;\r\n        }\r\n        \r\n        .summary-total {\r\n            display: flex;\r\n            justify-content: space-between;\r\n            font-size: 1.2rem;\r\n            font-weight: 600;\r\n            color: #1a1a1a;\r\n        }\r\n        \r\n        .summary-note {\r\n            margin-top: 1.5rem;\r\n            padding-top: 1rem;\r\n            border-top: 1px solid #dee2e6;\r\n            font-size: 0.9rem;\r\n            color: #6c757d;\r\n        }\r\n        \r\n        .summary-note p {\r\n            margin-bottom: 0.5rem;\r\n        }\r\n        \r\n        .payment-icon {\r\n            font-size: 1.5rem;\r\n            color: #6c757d;\r\n            transition: color 0.2s ease;\r\n        }\r\n        \r\n        .payment-icon:hover {\r\n            color: #1a1a1a;\r\n        }\r\n        \r\n        .recommended-product {\r\n            transition: transform 0.3s ease;\r\n        }\r\n        \r\n        .recommended-product:hover {\r\n            transform: translateY(-5px);\r\n        }\r\n        \r\n        .recommended-image {\r\n            border-radius: 8px;\r\n            overflow: hidden;\r\n            margin-bottom: 1rem;\r\n            aspect-ratio: 1 / 1;\r\n        }\r\n        \r\n        .recommended-image img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: transform 0.3s ease;\r\n        }\r\n        \r\n        .recommended-product:hover .recommended-image img {\r\n            transform: scale(1.05);\r\n        }\r\n        \r\n        .recommended-info h4 {\r\n            font-size: 1rem;\r\n            font-weight: 400;\r\n            margin-bottom: 0.5rem;\r\n            color: #1a1a1a;\r\n        }\r\n        \r\n        .recommended-price {\r\n            font-weight: 500;\r\n            color: #1a1a1a;\r\n            margin-bottom: 0.5rem;\r\n        }\r\n        \r\n        .btn-add-to-cart {\r\n            width: 100%;\r\n            padding: 0.5rem;\r\n            background: transparent;\r\n            border: 1px solid #1a1a1a;\r\n            border-radius: 30px;\r\n            color: #1a1a1a;\r\n            transition: all 0.3s ease;\r\n            font-size: 0.9rem;\r\n        }\r\n        \r\n        .btn-add-to-cart:hover:not(:disabled) {\r\n            background: #1a1a1a;\r\n            color: white;\r\n        }\r\n        \r\n        .btn-add-to-cart:disabled {\r\n            opacity: 0.5;\r\n            cursor: not-allowed;\r\n        }\r\n        \r\n        .empty-cart {\r\n            padding: 4rem 0;\r\n        }\r\n        \r\n        .empty-cart-icon {\r\n            color: #dee2e6;\r\n        }\r\n        \r\n        /* Loading spinner */\r\n        .spinner-border-sm {\r\n            width: 1rem;\r\n            height: 1rem;\r\n            border-width: 0.15em;\r\n        }\r\n        \r\n        /* Notification container */\r\n        #notification-container {\r\n            position: fixed;\r\n            top: 20px;\r\n            right: 20px;\r\n            z-index: 9999;\r\n        }\r\n        \r\n        /* Cart count badge */\r\n        .cart-count {\r\n            background: #1a1a1a;\r\n            color: white;\r\n            font-size: 0.7rem;\r\n            padding: 0.2rem 0.5rem;\r\n            border-radius: 20px;\r\n            position: absolute;\r\n            top: -8px;\r\n            right: -8px;\r\n            min-width: 20px;\r\n            text-align: center;\r\n        }\r\n        \r\n        /* Applied coupon styles */\r\n        .applied-coupon {\r\n            background: #f8f9fa;\r\n            border-radius: 8px;\r\n            padding: 1rem;\r\n            margin-top: 1rem;\r\n        }\r\n        \r\n        .coupon-badge {\r\n            background: #28a745;\r\n            color: white;\r\n            padding: 0.25rem 0.75rem;\r\n            border-radius: 20px;\r\n            font-size: 0.85rem;\r\n            margin-right: 0.5rem;\r\n        }\r\n        \r\n        /* Quantity label for mobile */\r\n        .quantity-label {\r\n            font-size: 0.9rem;\r\n            color: #6c757d;\r\n            margin-bottom: 0.25rem;\r\n        }\r\n        \r\n        /* Responsive adjustments */\r\n        @media (max-width: 767px) {\r\n            .cart-item {\r\n                padding: 1rem 0;\r\n            }\r\n            \r\n            .cart-item-image {\r\n                max-width: 100px;\r\n            }\r\n            \r\n            .btn-remove {\r\n                margin-left: 0;\r\n            }\r\n            \r\n            .order-summary {\r\n                position: static;\r\n                margin-top: 2rem;\r\n            }\r\n            \r\n            .quantity-control {\r\n                margin-bottom: 0.5rem;\r\n            }\r\n            \r\n            .cart-item-price {\r\n                text-align: left !important;\r\n            }\r\n        }\r\n    </style>\r\n</head>\r\n<body class=\"quiet-luxury\">\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <!-- Cart Header -->\r\n    <section class=\"cart-header section-py\" style=\"padding-top: 120px;\">\r\n        <div class=\"container\">\r\n            <div class=\"row\">\r\n                <div class=\"col-12\">\r\n                    <h1 class=\"display-5 mb-3\">Your Shopping Cart</h1>\r\n                    <p class=\"lead\" id=\"cart-header-text\">\r\n                        ")
    ;  if (!cart || !cart.items || cart.items.length === 0) { 
    ; __append("\r\n                            Your cart is empty\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            You have <span id=\"cart-items-count\">")
    ; __append(escapeFn( cart.items.reduce((total, item) => total + (item.quantity || 0), 0) ))
    ; __append("</span> item(s) in your cart\r\n                        ")
    ;  } 
    ; __append("\r\n                    </p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Cart Content -->\r\n    <section class=\"section-py\" style=\"padding-top: 0;\">\r\n        <div class=\"container\">\r\n            ")
    ;  if (!cart || !cart.items || cart.items.length === 0) { 
    ; __append("\r\n                <!-- Empty Cart -->\r\n                <div class=\"empty-cart text-center py-5\">\r\n                    <div class=\"empty-cart-icon mb-4\">\r\n                        <i class=\"fas fa-shopping-bag fa-4x text-muted\"></i>\r\n                    </div>\r\n                    <h3 class=\"mb-3\">Your cart is empty</h3>\r\n                    <p class=\"text-muted mb-4\">Discover our quiet luxury collection</p>\r\n                    <a href=\"/bedding\" class=\"btn btn-dark\">\r\n                        <i class=\"fas fa-arrow-left me-2\"></i>Start Shopping\r\n                    </a>\r\n                </div>\r\n            ")
    ;  } else { 
    ; __append("\r\n                <div class=\"row\">\r\n                    <div class=\"col-lg-8\">\r\n                        <!-- Cart Items -->\r\n                        <div class=\"cart-items\">\r\n                            ")
    ;  cart.items.forEach((item, index) => { 
    ; __append("\r\n                                ")
    ;  
                                    // Safely access product data
                                    const product = item.product || {};
                                    const price = product.discountPrice || product.price || 0;
                                    const itemTotal = price * (item.quantity || 1);
                                    const itemId = item._id || item.productId || `temp-${index}`;
                                    const productId = product._id || item.productId;
                                    const stock = product.stock || 999;
                                    const imageUrl = product.images && product.images.length > 0 
                                        ? product.images[0].url 
                                        : '/images/placeholder.jpg';
                                
    ; __append("\r\n                                <div class=\"cart-item\" data-item-id=\"")
    ; __append(escapeFn( itemId ))
    ; __append("\" data-product-id=\"")
    ; __append(escapeFn( productId ))
    ; __append("\" data-item-index=\"")
    ; __append(escapeFn( index ))
    ; __append("\">\r\n                                    <div class=\"row align-items-center\">\r\n                                        <div class=\"col-md-2 col-4\">\r\n                                            <div class=\"cart-item-image\">\r\n                                                <img src=\"")
    ; __append(escapeFn( imageUrl ))
    ; __append("\" \r\n                                                     alt=\"")
    ; __append(escapeFn( product.name || 'Product' ))
    ; __append("\" \r\n                                                     class=\"img-fluid\"\r\n                                                     loading=\"lazy\">\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-md-5 col-8\">\r\n                                            <div class=\"cart-item-details\">\r\n                                                <h3 class=\"cart-item-title\">\r\n                                                    <a href=\"/product/")
    ; __append(escapeFn( productId ))
    ; __append("\" class=\"text-decoration-none text-dark\">\r\n                                                        ")
    ; __append(escapeFn( product.name || 'Product' ))
    ; __append("\r\n                                                    </a>\r\n                                                </h3>\r\n                                                <p class=\"cart-item-collection\">")
    ; __append(escapeFn( product.category || 'Uncategorized' ))
    ; __append("</p>\r\n                                                <div class=\"cart-item-options\">\r\n                                                    ")
    ;  if (product.specifications) { 
    ; __append("\r\n                                                        ")
    ;  if (product.specifications.size) { 
    ; __append("\r\n                                                            <span><i class=\"fas fa-ruler me-1\"></i>Size: ")
    ; __append(escapeFn( product.specifications.size ))
    ; __append("</span>\r\n                                                        ")
    ;  } 
    ; __append("\r\n                                                        ")
    ;  if (product.specifications.color) { 
    ; __append("\r\n                                                            <span><i class=\"fas fa-palette me-1\"></i>Color: ")
    ; __append(escapeFn( product.specifications.color ))
    ; __append("</span>\r\n                                                        ")
    ;  } 
    ; __append("\r\n                                                        ")
    ;  if (product.specifications.material) { 
    ; __append("\r\n                                                            <span><i class=\"fas fa-tag me-1\"></i>Material: ")
    ; __append(escapeFn( product.specifications.material ))
    ; __append("</span>\r\n                                                        ")
    ;  } 
    ; __append("\r\n                                                    ")
    ;  } 
    ; __append("\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-md-2 col-6 mt-3 mt-md-0\">\r\n                                            <div class=\"cart-item-quantity\">\r\n                                                <div class=\"quantity-label d-md-none\">Quantity:</div>\r\n                                                <div class=\"quantity-control\">\r\n                                                    <button class=\"quantity-btn\" type=\"button\" data-action=\"decrease\" aria-label=\"Decrease quantity\" ")
    ; __append(escapeFn( item.quantity <= 1 ? 'disabled' : '' ))
    ; __append(">−</button>\r\n                                                    <input type=\"number\" class=\"quantity-input\" \r\n                                                           value=\"")
    ; __append(escapeFn( item.quantity || 1 ))
    ; __append("\" \r\n                                                           min=\"1\" \r\n                                                           max=\"")
    ; __append(escapeFn( stock ))
    ; __append("\"\r\n                                                           data-product-stock=\"")
    ; __append(escapeFn( stock ))
    ; __append("\"\r\n                                                           data-item-id=\"")
    ; __append(escapeFn( itemId ))
    ; __append("\"\r\n                                                           aria-label=\"Quantity\"\r\n                                                           readonly>\r\n                                                    <button class=\"quantity-btn\" type=\"button\" data-action=\"increase\" aria-label=\"Increase quantity\" ")
    ; __append(escapeFn( item.quantity >= stock ? 'disabled' : '' ))
    ; __append(">+</button>\r\n                                                </div>\r\n                                                ")
    ;  if (stock < 10) { 
    ; __append("\r\n                                                    <small class=\"text-warning d-block mt-1\">Only ")
    ; __append(escapeFn( stock ))
    ; __append(" left</small>\r\n                                                ")
    ;  } 
    ; __append("\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-md-2 col-6 mt-3 mt-md-0\">\r\n                                            <div class=\"cart-item-price text-md-end\">\r\n                                                <div class=\"quantity-label d-md-none\">Price:</div>\r\n                                                <span class=\"price\">₦")
    ; __append(escapeFn( Number(price).toLocaleString() ))
    ; __append("</span>\r\n                                                ")
    ;  if (product.discountPrice) { 
    ; __append("\r\n                                                    <span class=\"original-price text-muted text-decoration-line-through d-block\">\r\n                                                        ₦")
    ; __append(escapeFn( Number(product.price).toLocaleString() ))
    ; __append("\r\n                                                    </span>\r\n                                                ")
    ;  } 
    ; __append("\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-md-1 col-12 mt-3 mt-md-0\">\r\n                                            <div class=\"cart-item-remove text-md-end\">\r\n                                                <button class=\"btn-remove remove-item-btn\" data-item-id=\"")
    ; __append(escapeFn( itemId ))
    ; __append("\" aria-label=\"Remove item\">\r\n                                                   <i class=\"fas fa-times\"></i>\r\n                                                </button>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            ")
    ;  }) 
    ; __append("\r\n                        </div>\r\n                        \r\n                        <!-- Cart Actions -->\r\n                        <div class=\"cart-actions mt-5\">\r\n                            <div class=\"row\">\r\n                                <div class=\"col-md-6\">\r\n                                    <a href=\"/bedding\" class=\"btn btn-outline-dark\">\r\n                                        <i class=\"fas fa-arrow-left me-2\"></i>Continue Shopping\r\n                                    </a>\r\n                                </div>\r\n                                <div class=\"col-md-6 text-md-end mt-3 mt-md-0\">\r\n                                    <button class=\"btn btn-outline-dark\" id=\"clearCartBtn\">\r\n                                       <i class=\"fas fa-trash-alt me-2\"></i>Clear Cart\r\n                                    </button>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        \r\n                        <!-- Promo Code -->\r\n                        <div class=\"promo-code mt-5\">\r\n                            <h4 class=\"mb-3\">Have a Promo Code?</h4>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-md-8\">\r\n                                    <div class=\"input-group\">\r\n                                        <input type=\"text\" class=\"form-control\" id=\"couponCode\" \r\n                                               placeholder=\"Enter promo code\"\r\n                                               value=\"")
    ; __append(escapeFn( cart.couponCode || '' ))
    ; __append("\"\r\n                                               aria-label=\"Coupon code\">\r\n                                        <button class=\"btn btn-outline-dark\" type=\"button\" id=\"applyCouponBtn\">\r\n                                            Apply\r\n                                        </button>\r\n                                    </div>\r\n                                    \r\n                                    <!-- Coupon Message Display -->\r\n                                    <div id=\"coupon-message\" class=\"mt-3\"></div>\r\n                                    \r\n                                    ")
    ;  if (cart.couponCode) { 
    ; __append("\r\n                                        <div class=\"applied-coupon mt-3\">\r\n                                            <div class=\"d-flex justify-content-between align-items-center\">\r\n                                                <div>\r\n                                                    <span class=\"coupon-badge\">Applied</span>\r\n                                                    <strong>")
    ; __append(escapeFn( cart.couponCode ))
    ; __append("</strong>\r\n                                                    <span class=\"text-success ms-2\">-₦")
    ; __append(escapeFn( Number(cart.couponDiscount || 0).toLocaleString() ))
    ; __append("</span>\r\n                                                </div>\r\n                                                <button class=\"btn btn-sm btn-outline-danger remove-coupon-btn\">\r\n                                                   <i class=\"fas fa-times\"></i> Remove\r\n                                                </button>\r\n                                            </div>\r\n                                        </div>\r\n                                    ")
    ;  } 
    ; __append("\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    \r\n                    <!-- Order Summary -->\r\n                    <div class=\"col-lg-4 mt-5 mt-lg-0\">\r\n                        <div class=\"order-summary\">\r\n                            <h3 class=\"summary-title\">Order Summary</h3>\r\n                            \r\n                            <div class=\"summary-items\">\r\n                                <div class=\"summary-item\">\r\n                                    <span>Subtotal (<span id=\"summary-item-count\">")
    ; __append(escapeFn( cart.items.reduce((total, item) => total + (item.quantity || 0), 0) ))
    ; __append("</span> items)</span>\r\n                                    <span id=\"summary-subtotal\">₦")
    ; __append(escapeFn( Number(cart.subtotal || 0).toLocaleString() ))
    ; __append("</span>\r\n                                </div>\r\n                                <div class=\"summary-item\">\r\n                                    <span>Tax (8%)</span>\r\n                                    <span id=\"summary-tax\">₦")
    ; __append(escapeFn( Number(cart.tax || 0).toLocaleString() ))
    ; __append("</span>\r\n                                </div>\r\n                                <div class=\"summary-item\">\r\n                                    <span>Shipping</span>\r\n                                    <span id=\"summary-shipping\">\r\n                                        ")
    ;  if (cart.shippingCost === 0 || cart.shipping === 0) { 
    ; __append("\r\n                                            <span class=\"text-success\">Free</span>\r\n                                        ")
    ;  } else { 
    ; __append("\r\n                                            ₦")
    ; __append(escapeFn( Number(cart.shippingCost || cart.shipping || 0).toLocaleString() ))
    ; __append("\r\n                                        ")
    ;  } 
    ; __append("\r\n                                    </span>\r\n                                </div>\r\n                                ")
    ;  if (cart.couponDiscount && cart.couponDiscount > 0) { 
    ; __append("\r\n                                    <div class=\"summary-item\" id=\"discount-row\">\r\n                                        <span>Discount (")
    ; __append(escapeFn( cart.couponCode ))
    ; __append(")</span>\r\n                                        <span class=\"text-success\" id=\"summary-discount\">-₦")
    ; __append(escapeFn( Number(cart.couponDiscount).toLocaleString() ))
    ; __append("</span>\r\n                                    </div>\r\n                                ")
    ;  } 
    ; __append("\r\n                                <div class=\"summary-divider\"></div>\r\n                                <div class=\"summary-total\">\r\n                                    <span>Total</span>\r\n                                    <span class=\"total-amount\" id=\"summary-total\">₦")
    ; __append(escapeFn( Number(cart.total || 0).toLocaleString() ))
    ; __append("</span>\r\n                                </div>\r\n                            </div>\r\n                            \r\n                            <div class=\"summary-note\">\r\n                                <p><i class=\"fas fa-info-circle me-2\"></i>Shipping calculated at checkout</p>\r\n                                <p><i class=\"fas fa-undo me-2\"></i>30-day return policy</p>\r\n                                <p><i class=\"fas fa-shield-alt me-2\"></i>Secure checkout</p>\r\n                            </div>\r\n                            \r\n                            <a href=\"/cart/checkout\" class=\"btn btn-dark btn-lg w-100 mt-4\" id=\"checkout-btn\">\r\n                                <i class=\"fas fa-lock me-2\"></i>Proceed to Checkout\r\n                            </a>\r\n                            \r\n                            <div class=\"payment-methods mt-4\">\r\n                                <p class=\"text-center mb-3\">We accept</p>\r\n                                <div class=\"d-flex justify-content-center gap-4\">\r\n                                    <i class=\"fab fa-cc-visa fa-2x payment-icon\"></i>\r\n                                    <i class=\"fab fa-cc-mastercard fa-2x payment-icon\"></i>\r\n                                    <i class=\"fab fa-cc-amex fa-2x payment-icon\"></i>\r\n                                    <i class=\"fab fa-cc-paypal fa-2x payment-icon\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        \r\n                        <!-- Customer Support -->\r\n                        <div class=\"customer-support mt-5\">\r\n                            <h4 class=\"mb-3\">Need Help?</h4>\r\n                            <div class=\"support-contact bg-light p-4 rounded\">\r\n                                <p class=\"mb-3\">\r\n                                    <i class=\"fas fa-phone me-2 text-dark\"></i>\r\n                                    <a href=\"tel:+2347047511911\" class=\"text-decoration-none text-dark\">+234 704 751 1911</a>\r\n                                </p>\r\n                                <p class=\"mb-3\">\r\n                                    <i class=\"fas fa-envelope me-2 text-dark\"></i>\r\n                                    <a href=\"mailto:support@uzyhomes.com\" class=\"text-decoration-none text-dark\">support@uzyhomes.com</a>\r\n                                </p>\r\n                                <p class=\"mb-0\">\r\n                                    <i class=\"fas fa-clock me-2 text-dark\"></i>\r\n                                    Mon-Fri 9am-6pm, Sat 10am-4pm\r\n                                </p>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            ")
    ;  } 
    ; __append("\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Recommended Products -->\r\n    <section class=\"section-py bg-light\">\r\n        <div class=\"container\">\r\n            <div class=\"row mb-5\">\r\n                <div class=\"col-12 text-center\">\r\n                    <h3 class=\"section-title\">You Might Also Like</h3>\r\n                    <p class=\"text-muted\">Complete your collection with these pieces</p>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"row g-4\" id=\"recommended-products\">\r\n                <!-- Loading state -->\r\n                <div class=\"col-12 text-center py-5\">\r\n                    <div class=\"spinner-border text-secondary\" role=\"status\">\r\n                        <span class=\"visually-hidden\">Loading recommendations...</span>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n\r\n    <!-- Bootstrap JS -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    \r\n    <!-- Custom JS -->\r\n    <script src=\"/js/auth.js\"></script> \r\n    <script src=\"/js/cart.js\"></script>\r\n\r\n    <!-- Initialize cart on page load -->\r\n    <script>\r\n        document.addEventListener('DOMContentLoaded', function() {\r\n            // Update cart count on page load\r\n            if (typeof updateCartCount === 'function') {\r\n                updateCartCount();\r\n            }\r\n            \r\n            // Initialize any additional cart functionality\r\n            console.log('Cart page loaded');\r\n        });\r\n    </script>\r\n    \r\n</body>\r\n</html>")
  return __output;

};
