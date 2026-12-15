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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"description\" content=\"")
    ; __append(escapeFn( product.description ))
    ; __append("\">\r\n    <title>")
    ; __append(escapeFn( product.name ))
    ; __append(" | UZYHOMES</title>\r\n\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n\r\n    <style>\r\n        :root {\r\n            --ivory: #FAF9F7;\r\n            --stone: #F5F3F0;\r\n            --sand: #E8E4DD;\r\n            --charcoal: #2D2D2D;\r\n            --grey: #777777;\r\n            --clay: #A68A6F;\r\n            --linen: #D9D1C7;\r\n            --font-serif: 'Playfair Display', Georgia, serif;\r\n            --font-sans: 'Inter', sans-serif;\r\n            --ease: all 0.3s cubic-bezier(0.4,0,0.2,1);\r\n        }\r\n\r\n        body { font-family: var(--font-sans); font-weight: 300; color: var(--charcoal); background: var(--ivory); }\r\n\r\n        .product-container {\r\n            max-width: 1400px;\r\n            margin: 120px auto 80px;\r\n            padding: 0 24px;\r\n        }\r\n\r\n        .breadcrumb {\r\n            background: transparent;\r\n            padding: 0;\r\n            margin-bottom: 32px;\r\n            font-size: 0.82rem;\r\n        }\r\n        .breadcrumb a {\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n            transition: var(--ease);\r\n        }\r\n        .breadcrumb a:hover {\r\n            color: var(--charcoal);\r\n        }\r\n        .breadcrumb-item.active {\r\n            color: var(--charcoal);\r\n        }\r\n\r\n        /* Gallery */\r\n        .gallery-container {\r\n            position: sticky;\r\n            top: 100px;\r\n        }\r\n        .main-image {\r\n            background: var(--stone);\r\n            border-radius: 16px;\r\n            overflow: hidden;\r\n            aspect-ratio: 1/1;\r\n            cursor: pointer;\r\n            margin-bottom: 16px;\r\n        }\r\n        .main-image img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: transform 0.5s ease;\r\n        }\r\n        .main-image:hover img {\r\n            transform: scale(1.02);\r\n        }\r\n        .thumbnail-grid {\r\n            display: grid;\r\n            grid-template-columns: repeat(4, 1fr);\r\n            gap: 12px;\r\n        }\r\n        .thumbnail {\r\n            background: var(--stone);\r\n            border-radius: 8px;\r\n            overflow: hidden;\r\n            aspect-ratio: 1/1;\r\n            cursor: pointer;\r\n            border: 2px solid transparent;\r\n            transition: var(--ease);\r\n        }\r\n        .thumbnail.active {\r\n            border-color: var(--charcoal);\r\n        }\r\n        .thumbnail img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n        }\r\n        .thumbnail:hover {\r\n            transform: translateY(-2px);\r\n        }\r\n\r\n        /* Product Info */\r\n        .product-title {\r\n            font-family: var(--font-serif);\r\n            font-size: clamp(1.6rem, 3vw, 2.2rem);\r\n            font-weight: 400;\r\n            margin-bottom: 12px;\r\n            color: var(--charcoal);\r\n        }\r\n        .product-category {\r\n            font-size: 0.72rem;\r\n            letter-spacing: 2px;\r\n            text-transform: uppercase;\r\n            color: var(--clay);\r\n            margin-bottom: 16px;\r\n            display: inline-block;\r\n        }\r\n        .product-price {\r\n            font-size: 1.4rem;\r\n            font-weight: 400;\r\n            margin-bottom: 16px;\r\n        }\r\n        .original-price {\r\n            font-size: 1rem;\r\n            color: var(--grey);\r\n            text-decoration: line-through;\r\n            margin-left: 12px;\r\n        }\r\n        .discount-badge {\r\n            background: var(--clay);\r\n            color: white;\r\n            padding: 4px 12px;\r\n            border-radius: 20px;\r\n            font-size: 0.82rem;\r\n            margin-left: 12px;\r\n        }\r\n        .product-description {\r\n            color: var(--grey);\r\n            line-height: 1.8;\r\n            margin-bottom: 32px;\r\n            font-size: 0.95rem;\r\n        }\r\n\r\n        /* Specifications */\r\n        .specs-section {\r\n            margin-bottom: 32px;\r\n            padding: 24px 0;\r\n            border-top: 1px solid rgba(0,0,0,0.06);\r\n            border-bottom: 1px solid rgba(0,0,0,0.06);\r\n        }\r\n        .specs-title {\r\n            font-weight: 500;\r\n            margin-bottom: 20px;\r\n            font-size: 1rem;\r\n        }\r\n        .spec-item {\r\n            display: flex;\r\n            justify-content: space-between;\r\n            padding: 10px 0;\r\n            border-bottom: 1px solid rgba(0,0,0,0.04);\r\n            font-size: 0.88rem;\r\n        }\r\n        .spec-label {\r\n            color: var(--grey);\r\n            font-weight: 400;\r\n        }\r\n        .spec-value {\r\n            color: var(--charcoal);\r\n            font-weight: 400;\r\n        }\r\n\r\n        /* Quantity & Add to Cart */\r\n        .quantity-section {\r\n            margin-bottom: 24px;\r\n        }\r\n        .quantity-label {\r\n            font-size: 0.82rem;\r\n            margin-bottom: 8px;\r\n            display: block;\r\n            color: var(--grey);\r\n        }\r\n        .quantity-selector {\r\n            display: flex;\r\n            align-items: center;\r\n            gap: 12px;\r\n            border: 1px solid var(--sand);\r\n            border-radius: 40px;\r\n            width: fit-content;\r\n            padding: 4px;\r\n        }\r\n        .quantity-btn {\r\n            width: 36px;\r\n            height: 36px;\r\n            border: none;\r\n            background: transparent;\r\n            border-radius: 50%;\r\n            cursor: pointer;\r\n            transition: var(--ease);\r\n            font-size: 1.2rem;\r\n        }\r\n        .quantity-btn:hover {\r\n            background: var(--stone);\r\n        }\r\n        .quantity-input {\r\n            width: 50px;\r\n            text-align: center;\r\n            border: none;\r\n            font-size: 1rem;\r\n            background: transparent;\r\n        }\r\n        .quantity-input:focus {\r\n            outline: none;\r\n        }\r\n        .stock-status {\r\n            font-size: 0.82rem;\r\n            margin-top: 8px;\r\n        }\r\n        .in-stock {\r\n            color: #2d6a4f;\r\n        }\r\n        .out-of-stock {\r\n            color: #d62828;\r\n        }\r\n\r\n        .add-to-cart-main {\r\n            width: 100%;\r\n            padding: 16px;\r\n            background: var(--charcoal);\r\n            color: white;\r\n            border: none;\r\n            border-radius: 40px;\r\n            font-size: 0.95rem;\r\n            cursor: pointer;\r\n            transition: var(--ease);\r\n            margin-bottom: 16px;\r\n        }\r\n        .add-to-cart-main:hover:not(:disabled) {\r\n            background: #444;\r\n            transform: translateY(-2px);\r\n        }\r\n        .add-to-cart-main:disabled {\r\n            opacity: 0.5;\r\n            cursor: not-allowed;\r\n        }\r\n\r\n        .buy-now {\r\n            width: 100%;\r\n            padding: 16px;\r\n            background: transparent;\r\n            color: var(--charcoal);\r\n            border: 1px solid var(--charcoal);\r\n            border-radius: 40px;\r\n            font-size: 0.95rem;\r\n            cursor: pointer;\r\n            transition: var(--ease);\r\n        }\r\n        .buy-now:hover {\r\n            background: var(--charcoal);\r\n            color: white;\r\n        }\r\n\r\n        /* Key Features */\r\n        .features-grid {\r\n            display: grid;\r\n            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n            gap: 24px;\r\n            margin: 48px 0;\r\n            padding: 32px 0;\r\n            border-top: 1px solid rgba(0,0,0,0.06);\r\n        }\r\n        .feature-item {\r\n            text-align: center;\r\n        }\r\n        .feature-icon {\r\n            font-size: 1.8rem;\r\n            color: var(--clay);\r\n            margin-bottom: 12px;\r\n        }\r\n        .feature-title {\r\n            font-size: 0.85rem;\r\n            font-weight: 500;\r\n            margin-bottom: 6px;\r\n        }\r\n        .feature-desc {\r\n            font-size: 0.78rem;\r\n            color: var(--grey);\r\n        }\r\n\r\n        /* Related Products */\r\n        .related-section {\r\n            margin-top: 64px;\r\n            padding-top: 48px;\r\n            border-top: 1px solid rgba(0,0,0,0.06);\r\n        }\r\n        .related-title {\r\n            font-family: var(--font-serif);\r\n            font-size: 1.4rem;\r\n            font-weight: 400;\r\n            margin-bottom: 32px;\r\n            text-align: center;\r\n        }\r\n        .related-grid {\r\n            display: grid;\r\n            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\r\n            gap: 20px;\r\n        }\r\n        .related-card {\r\n            background: white;\r\n            border-radius: 10px;\r\n            overflow: hidden;\r\n            text-decoration: none;\r\n            color: var(--charcoal);\r\n            transition: var(--ease);\r\n            border: 1px solid rgba(0,0,0,0.05);\r\n        }\r\n        .related-card:hover {\r\n            transform: translateY(-4px);\r\n            box-shadow: 0 10px 30px rgba(0,0,0,0.08);\r\n        }\r\n        .related-img {\r\n            aspect-ratio: 1/1;\r\n            background: var(--stone);\r\n            overflow: hidden;\r\n        }\r\n        .related-img img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: transform 0.4s ease;\r\n        }\r\n        .related-card:hover .related-img img {\r\n            transform: scale(1.04);\r\n        }\r\n        .related-info {\r\n            padding: 14px;\r\n        }\r\n        .related-name {\r\n            font-size: 0.85rem;\r\n            font-weight: 500;\r\n            margin-bottom: 4px;\r\n        }\r\n        .related-price {\r\n            font-size: 0.82rem;\r\n            color: var(--grey);\r\n        }\r\n\r\n        /* Modal for image zoom */\r\n        .image-modal {\r\n            display: none;\r\n            position: fixed;\r\n            top: 0;\r\n            left: 0;\r\n            width: 100%;\r\n            height: 100%;\r\n            background: rgba(0,0,0,0.9);\r\n            z-index: 2000;\r\n            cursor: pointer;\r\n            align-items: center;\r\n            justify-content: center;\r\n        }\r\n        .image-modal.active {\r\n            display: flex;\r\n        }\r\n        .image-modal img {\r\n            max-width: 90%;\r\n            max-height: 90%;\r\n            object-fit: contain;\r\n        }\r\n        .close-modal {\r\n            position: absolute;\r\n            top: 20px;\r\n            right: 40px;\r\n            color: white;\r\n            font-size: 40px;\r\n            cursor: pointer;\r\n        }\r\n\r\n        @media (max-width: 768px) {\r\n            .product-container {\r\n                margin: 100px auto 60px;\r\n                padding: 0 16px;\r\n            }\r\n            .gallery-container {\r\n                position: relative;\r\n                top: 0;\r\n                margin-bottom: 32px;\r\n            }\r\n            .features-grid {\r\n                grid-template-columns: 1fr;\r\n                gap: 16px;\r\n            }\r\n        }\r\n    </style>\r\n</head>\r\n<body>\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <div class=\"product-container\">\r\n        <!-- Breadcrumb -->\r\n        <nav aria-label=\"breadcrumb\">\r\n            <ol class=\"breadcrumb\">\r\n                <li class=\"breadcrumb-item\"><a href=\"/\">Home</a></li>\r\n                <li class=\"breadcrumb-item\"><a href=\"/collections\">Collection</a></li>\r\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">")
    ; __append(escapeFn( product.name ))
    ; __append("</li>\r\n            </ol>\r\n        </nav>\r\n\r\n        <div class=\"row g-5\">\r\n            <!-- Image Gallery -->\r\n            <div class=\"col-lg-7\">\r\n                <div class=\"gallery-container\">\r\n                    <div class=\"main-image\" id=\"mainImage\">\r\n                        ")
    ;  if (product.images && product.images[0]) { 
    ; __append("\r\n                            <img src=\"")
    ; __append(escapeFn( product.images[0].url ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( product.name ))
    ; __append("\" id=\"mainImageSrc\">\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            <div style=\"display: flex; align-items: center; justify-content: center; height: 100%;\">\r\n                                <i class=\"fas fa-image fa-4x\" style=\"color:#ccc;\"></i>\r\n                            </div>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                    ")
    ;  if (product.images && product.images.length > 1) { 
    ; __append("\r\n                    <div class=\"thumbnail-grid\">\r\n                        ")
    ;  product.images.forEach((img, index) => { 
    ; __append("\r\n                            <div class=\"thumbnail ")
    ; __append(escapeFn( index === 0 ? 'active' : '' ))
    ; __append("\" onclick=\"changeImage('")
    ; __append(escapeFn( img.url ))
    ; __append("', this)\">\r\n                                <img src=\"")
    ; __append(escapeFn( img.url ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( product.name ))
    ; __append(" - ")
    ; __append(escapeFn( index + 1 ))
    ; __append("\">\r\n                            </div>\r\n                        ")
    ;  }) 
    ; __append("\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                </div>\r\n            </div>\r\n\r\n            <!-- Product Info -->\r\n            <div class=\"col-lg-5\">\r\n                <span class=\"product-category\">")
    ; __append(escapeFn( product.category ))
    ; __append("</span>\r\n                <h1 class=\"product-title\">")
    ; __append(escapeFn( product.name ))
    ; __append("</h1>\r\n                \r\n                <div class=\"product-price\">\r\n                    ₦")
    ; __append(escapeFn( Number(product.discountPrice || product.price).toLocaleString() ))
    ; __append("\r\n                    ")
    ;  if (product.discountPrice) { 
    ; __append("\r\n                        <span class=\"original-price\">₦")
    ; __append(escapeFn( Number(product.price).toLocaleString() ))
    ; __append("</span>\r\n                        <span class=\"discount-badge\">\r\n                            ")
    ; __append(escapeFn( Math.round(((product.price - product.discountPrice) / product.price) * 100) ))
    ; __append("% OFF\r\n                        </span>\r\n                    ")
    ;  } 
    ; __append("\r\n                </div>\r\n\r\n                <div class=\"product-description\">\r\n                    ")
    ; __append(escapeFn( product.description ))
    ; __append("\r\n                </div>\r\n\r\n                <!-- Specifications -->\r\n                ")
    ;  if (product.specifications && Object.keys(product.specifications).length > 0) { 
    ; __append("\r\n                <div class=\"specs-section\">\r\n                    <div class=\"specs-title\">Product Details</div>\r\n                    ")
    ;  if (product.specifications.material) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Material</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.material ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.color) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Color</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.color ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.size) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Size</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.size ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.dimensions) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Dimensions</span>\r\n                        <span class=\"spec-value\">\r\n                            ")
    ; __append(escapeFn( product.specifications.dimensions.length ))
    ; __append(" x ")
    ; __append(escapeFn( product.specifications.dimensions.width ))
    ; __append("\r\n                            ")
    ;  if (product.specifications.dimensions.height) { 
    ; __append("x ")
    ; __append(escapeFn( product.specifications.dimensions.height ))
    ;  } 
    ; __append("\r\n                            ")
    ; __append(escapeFn( product.specifications.dimensions.unit || 'cm' ))
    ; __append("\r\n                        </span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.weight) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Weight</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.weight ))
    ; __append(" kg</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.artist) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Artist</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.artist ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.scent) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Scent</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.scent ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.burnTime) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Burn Time</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.burnTime ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    ")
    ;  if (product.specifications.care) { 
    ; __append("\r\n                    <div class=\"spec-item\">\r\n                        <span class=\"spec-label\">Care Instructions</span>\r\n                        <span class=\"spec-value\">")
    ; __append(escapeFn( product.specifications.care ))
    ; __append("</span>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                </div>\r\n                ")
    ;  } 
    ; __append("\r\n\r\n                <!-- Quantity & Cart -->\r\n                <div class=\"quantity-section\">\r\n                    <label class=\"quantity-label\">Quantity</label>\r\n                    <div class=\"quantity-selector\">\r\n                        <button class=\"quantity-btn\" onclick=\"updateQuantity(-1)\">−</button>\r\n                        <input type=\"number\" id=\"quantity\" class=\"quantity-input\" value=\"1\" min=\"1\" max=\"")
    ; __append(escapeFn( product.stock ))
    ; __append("\" readonly>\r\n                        <button class=\"quantity-btn\" onclick=\"updateQuantity(1)\">+</button>\r\n                    </div>\r\n                    <div class=\"stock-status\">\r\n                        ")
    ;  if (product.stock > 0) { 
    ; __append("\r\n                            <span class=\"in-stock\"><i class=\"fas fa-check-circle\"></i> In stock (")
    ; __append(escapeFn( product.stock ))
    ; __append(" available)</span>\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            <span class=\"out-of-stock\"><i class=\"fas fa-times-circle\"></i> Out of stock</span>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                </div>\r\n\r\n                <button class=\"add-to-cart-main\" id=\"addToCartBtn\" ")
    ; __append(escapeFn( product.stock === 0 ? 'disabled' : '' ))
    ; __append(">\r\n                    ")
    ; __append(escapeFn( product.stock === 0 ? 'Out of Stock' : 'Add to Cart' ))
    ; __append("\r\n                </button>\r\n                <button class=\"buy-now\" id=\"buyNowBtn\" ")
    ; __append(escapeFn( product.stock === 0 ? 'disabled' : '' ))
    ; __append(">\r\n                    Buy It Now\r\n                </button>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- Key Features -->\r\n        <div class=\"features-grid\">\r\n            <div class=\"feature-item\">\r\n                <div class=\"feature-icon\"><i class=\"fas fa-truck\"></i></div>\r\n                <div class=\"feature-title\">Free Shipping</div>\r\n                <div class=\"feature-desc\">On orders over ₦500,000</div>\r\n            </div>\r\n            <div class=\"feature-item\">\r\n                <div class=\"feature-icon\"><i class=\"fas fa-undo-alt\"></i></div>\r\n                <div class=\"feature-title\">Easy Returns</div>\r\n                <div class=\"feature-desc\">30-day return policy</div>\r\n            </div>\r\n            <div class=\"feature-item\">\r\n                <div class=\"feature-icon\"><i class=\"fas fa-shield-alt\"></i></div>\r\n                <div class=\"feature-title\">Secure Checkout</div>\r\n                <div class=\"feature-desc\">100% secure payments</div>\r\n            </div>\r\n            <div class=\"feature-item\">\r\n                <div class=\"feature-icon\"><i class=\"fas fa-headset\"></i></div>\r\n                <div class=\"feature-title\">24/7 Support</div>\r\n                <div class=\"feature-desc\">Dedicated customer care</div>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- Related Products -->\r\n        ")
    ;  if (relatedProducts && relatedProducts.length > 0) { 
    ; __append("\r\n        <div class=\"related-section\">\r\n            <h3 class=\"related-title\">You May Also Like</h3>\r\n            <div class=\"related-grid\">\r\n                ")
    ;  relatedProducts.forEach(p => { 
    ; __append("\r\n                <a href=\"/product/")
    ; __append(escapeFn( p._id ))
    ; __append("\" class=\"related-card\">\r\n                    <div class=\"related-img\">\r\n                        ")
    ;  if (p.images && p.images[0]) { 
    ; __append("\r\n                            <img src=\"")
    ; __append(escapeFn( p.images[0].url ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( p.name ))
    ; __append("\">\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            <div style=\"display: flex; align-items: center; justify-content: center; height: 100%;\">\r\n                                <i class=\"fas fa-image fa-2x\" style=\"color:#ccc;\"></i>\r\n                            </div>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                    <div class=\"related-info\">\r\n                        <div class=\"related-name\">")
    ; __append(escapeFn( p.name ))
    ; __append("</div>\r\n                        <div class=\"related-price\">₦")
    ; __append(escapeFn( Number(p.discountPrice || p.price).toLocaleString() ))
    ; __append("</div>\r\n                    </div>\r\n                </a>\r\n                ")
    ;  }) 
    ; __append("\r\n            </div>\r\n        </div>\r\n        ")
    ;  } 
    ; __append("\r\n    </div>\r\n\r\n    <!-- Image Zoom Modal -->\r\n    <div class=\"image-modal\" id=\"imageModal\" onclick=\"closeModal()\">\r\n        <span class=\"close-modal\">&times;</span>\r\n        <img src=\"\" alt=\"Zoomed image\" id=\"modalImage\">\r\n    </div>\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script src=\"/js/auth.js\"></script>\r\n    <script src=\"/js/cart.js\"></script>\r\n\r\n    <script>\r\n        let currentQuantity = 1;\r\n        const maxStock = ")
    ; __append(escapeFn( product.stock ))
    ; __append(";\r\n\r\n        function updateQuantity(change) {\r\n            const newValue = currentQuantity + change;\r\n            if (newValue >= 1 && newValue <= maxStock) {\r\n                currentQuantity = newValue;\r\n                document.getElementById('quantity').value = currentQuantity;\r\n            }\r\n        }\r\n\r\n        function changeImage(url, element) {\r\n            document.getElementById('mainImageSrc').src = url;\r\n            document.querySelectorAll('.thumbnail').forEach(thumb => {\r\n                thumb.classList.remove('active');\r\n            });\r\n            element.classList.add('active');\r\n        }\r\n\r\n        // Image zoom modal\r\n        const mainImage = document.getElementById('mainImage');\r\n        const modal = document.getElementById('imageModal');\r\n        const modalImage = document.getElementById('modalImage');\r\n\r\n        mainImage.addEventListener('click', () => {\r\n            const imgSrc = document.getElementById('mainImageSrc').src;\r\n            if (imgSrc) {\r\n                modalImage.src = imgSrc;\r\n                modal.classList.add('active');\r\n            }\r\n        });\r\n\r\n        function closeModal() {\r\n            modal.classList.remove('active');\r\n        }\r\n\r\n        // Add to Cart\r\n        document.getElementById('addToCartBtn')?.addEventListener('click', async function() {\r\n            const productId = '")
    ; __append(escapeFn( product._id ))
    ; __append("';\r\n            const quantity = currentQuantity;\r\n\r\n            this.disabled = true;\r\n            const originalText = this.textContent;\r\n            this.textContent = 'Adding...';\r\n\r\n            try {\r\n                const response = await fetch('/cart/add', {\r\n                    method: 'POST',\r\n                    headers: { 'Content-Type': 'application/json' },\r\n                    credentials: 'same-origin',\r\n                    body: JSON.stringify({ productId, quantity })\r\n                });\r\n\r\n                const data = await response.json();\r\n\r\n                if (data.success) {\r\n                    this.textContent = '✓ Added to Cart';\r\n                    \r\n                    // Update cart badge\r\n                    const cartBadge = document.querySelector('.cart-count, .cart-badge, [data-cart-count]');\r\n                    if (cartBadge && data.cartItemCount !== undefined) {\r\n                        cartBadge.textContent = data.cartItemCount;\r\n                    }\r\n\r\n                    setTimeout(() => {\r\n                        this.textContent = originalText;\r\n                        this.disabled = false;\r\n                    }, 2000);\r\n                } else {\r\n                    alert(data.message || 'Could not add to cart');\r\n                    this.textContent = originalText;\r\n                    this.disabled = false;\r\n                }\r\n            } catch (err) {\r\n                console.error('Error:', err);\r\n                alert('Error adding to cart');\r\n                this.textContent = originalText;\r\n                this.disabled = false;\r\n            }\r\n        });\r\n\r\n        // Buy Now\r\n        document.getElementById('buyNowBtn')?.addEventListener('click', async function() {\r\n            const productId = '")
    ; __append(escapeFn( product._id ))
    ; __append("';\r\n            const quantity = currentQuantity;\r\n\r\n            this.disabled = true;\r\n            this.textContent = 'Processing...';\r\n\r\n            try {\r\n                const response = await fetch('/cart/add', {\r\n                    method: 'POST',\r\n                    headers: { 'Content-Type': 'application/json' },\r\n                    credentials: 'same-origin',\r\n                    body: JSON.stringify({ productId, quantity })\r\n                });\r\n\r\n                const data = await response.json();\r\n\r\n                if (data.success) {\r\n                    window.location.href = '/checkout';\r\n                } else {\r\n                    alert(data.message || 'Could not proceed to checkout');\r\n                    this.disabled = false;\r\n                    this.textContent = 'Buy It Now';\r\n                }\r\n            } catch (err) {\r\n                console.error('Error:', err);\r\n                alert('Error processing request');\r\n                this.disabled = false;\r\n                this.textContent = 'Buy It Now';\r\n            }\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
