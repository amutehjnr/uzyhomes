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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"description\" content=\"Luxury Bedding Collection — Bedsheets, Duvets, Pillows, Towels, Throw Blankets, and Robes at UZYHOMES\">\r\n    <title>Bedding Collection | UZYHOMES</title>\r\n\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n\r\n    <style>\r\n        :root {\r\n            --ivory: #FAF9F7;\r\n            --stone: #F5F3F0;\r\n            --sand: #E8E4DD;\r\n            --charcoal: #2D2D2D;\r\n            --grey: #777777;\r\n            --clay: #A68A6F;\r\n            --linen: #D9D1C7;\r\n            --font-serif: 'Playfair Display', Georgia, serif;\r\n            --font-sans: 'Inter', sans-serif;\r\n            --ease: all 0.3s cubic-bezier(0.4,0,0.2,1);\r\n        }\r\n\r\n        body { font-family: var(--font-sans); font-weight: 300; color: var(--charcoal); background: var(--ivory); }\r\n\r\n        .page-hero {\r\n            padding: 120px 0 60px;\r\n            text-align: center;\r\n            background: linear-gradient(to bottom, var(--stone), var(--ivory));\r\n        }\r\n        .page-hero .eyebrow {\r\n            font-size: 0.72rem; letter-spacing: 3px; text-transform: uppercase;\r\n            color: var(--grey); margin-bottom: 14px; display: block;\r\n        }\r\n        .page-hero h1 {\r\n            font-family: var(--font-serif); font-size: clamp(2rem, 4.5vw, 3.2rem);\r\n            font-weight: 400; max-width: 640px; margin: 0 auto 14px; line-height: 1.18;\r\n        }\r\n        .page-hero .subtitle {\r\n            font-size: 1rem; color: var(--grey); max-width: 440px; margin: 0 auto;\r\n        }\r\n\r\n        .category-tabs {\r\n            background: white;\r\n            border-bottom: 1px solid rgba(0,0,0,0.06);\r\n            position: sticky;\r\n            top: 70px;\r\n            z-index: 99;\r\n            overflow-x: auto;\r\n            scrollbar-width: none;\r\n        }\r\n        .category-tabs::-webkit-scrollbar { display: none; }\r\n        .category-tabs .inner {\r\n            display: flex;\r\n            padding: 0 24px;\r\n            gap: 0;\r\n            justify-content: center;\r\n        }\r\n        .cat-tab {\r\n            padding: 14px 24px;\r\n            font-size: 0.85rem;\r\n            letter-spacing: 0.5px;\r\n            border: none;\r\n            background: none;\r\n            color: var(--grey);\r\n            cursor: pointer;\r\n            white-space: nowrap;\r\n            border-bottom: 2px solid transparent;\r\n            transition: var(--ease);\r\n            font-weight: 400;\r\n        }\r\n        .cat-tab:hover { color: var(--charcoal); }\r\n        .cat-tab.active { \r\n            color: var(--charcoal); \r\n            border-bottom-color: var(--charcoal); \r\n            font-weight: 500;\r\n        }\r\n\r\n        .cat-grid {\r\n            display: grid;\r\n            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\r\n            gap: 16px;\r\n            margin-bottom: 50px;\r\n            margin-top: 30px;\r\n        }\r\n        .cat-card {\r\n            padding: 24px 16px;\r\n            background: white;\r\n            border-radius: 12px;\r\n            text-align: center;\r\n            text-decoration: none;\r\n            color: var(--charcoal);\r\n            border: 1px solid rgba(0,0,0,0.05);\r\n            transition: var(--ease);\r\n            cursor: pointer;\r\n        }\r\n        .cat-card:hover {\r\n            transform: translateY(-4px);\r\n            box-shadow: 0 8px 24px rgba(0,0,0,0.08);\r\n        }\r\n        .cat-card.active {\r\n            border-color: var(--charcoal);\r\n            background: var(--charcoal);\r\n            color: white;\r\n        }\r\n        .cat-card.active .cat-icon {\r\n            color: white;\r\n        }\r\n        .cat-card.active .cat-name {\r\n            color: white;\r\n        }\r\n        .cat-card.active .cat-count {\r\n            color: rgba(255,255,255,0.7);\r\n        }\r\n        .cat-icon {\r\n            font-size: 1.8rem;\r\n            margin-bottom: 10px;\r\n            color: var(--clay);\r\n        }\r\n        .cat-name {\r\n            font-size: 0.9rem;\r\n            font-weight: 500;\r\n            margin-bottom: 2px;\r\n        }\r\n        .cat-count {\r\n            font-size: 0.75rem;\r\n            color: var(--grey);\r\n        }\r\n\r\n        .prod-grid {\r\n            display: grid;\r\n            grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\r\n            gap: 24px;\r\n            padding: 20px 0 60px;\r\n        }\r\n        .prod-card {\r\n            background: white;\r\n            border-radius: 12px;\r\n            overflow: hidden;\r\n            text-decoration: none;\r\n            color: inherit;\r\n            transition: var(--ease);\r\n            border: 1px solid rgba(0,0,0,0.05);\r\n        }\r\n        .prod-card:hover {\r\n            transform: translateY(-5px);\r\n            box-shadow: 0 15px 35px rgba(0,0,0,0.08);\r\n            text-decoration: none;\r\n            color: inherit;\r\n        }\r\n        .prod-img {\r\n            aspect-ratio: 1/1;\r\n            background: var(--stone);\r\n            overflow: hidden;\r\n        }\r\n        .prod-img img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: transform 0.5s ease;\r\n        }\r\n        .prod-card:hover .prod-img img {\r\n            transform: scale(1.05);\r\n        }\r\n        .prod-info {\r\n            padding: 18px;\r\n        }\r\n        .prod-subcat {\r\n            font-size: 0.7rem;\r\n            letter-spacing: 1.5px;\r\n            text-transform: uppercase;\r\n            color: var(--clay);\r\n            margin-bottom: 6px;\r\n        }\r\n        .prod-name {\r\n            font-size: 1rem;\r\n            font-weight: 500;\r\n            margin-bottom: 6px;\r\n            line-height: 1.3;\r\n        }\r\n        .prod-price {\r\n            font-size: 0.9rem;\r\n            color: var(--grey);\r\n            margin-bottom: 8px;\r\n        }\r\n        .btn-add {\r\n            width: 100%;\r\n            padding: 10px;\r\n            background: transparent;\r\n            border: 1px solid var(--charcoal);\r\n            border-radius: 40px;\r\n            font-size: 0.85rem;\r\n            cursor: pointer;\r\n            transition: var(--ease);\r\n            margin-top: 10px;\r\n        }\r\n        .btn-add:hover {\r\n            background: var(--charcoal);\r\n            color: white;\r\n        }\r\n        .empty-state {\r\n            text-align: center;\r\n            padding: 80px 20px;\r\n            grid-column: 1/-1;\r\n        }\r\n        .empty-state i {\r\n            font-size: 3rem;\r\n            color: var(--linen);\r\n            margin-bottom: 20px;\r\n        }\r\n        .breadcrumb {\r\n            background: transparent;\r\n            padding: 20px 0 0;\r\n            margin-bottom: 0;\r\n        }\r\n        .breadcrumb a {\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n        }\r\n        .breadcrumb a:hover {\r\n            color: var(--charcoal);\r\n        }\r\n\r\n        @media (max-width: 768px) {\r\n            .cat-grid {\r\n                grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));\r\n                gap: 12px;\r\n            }\r\n            .cat-card {\r\n                padding: 16px 12px;\r\n            }\r\n            .cat-icon {\r\n                font-size: 1.4rem;\r\n            }\r\n            .prod-grid {\r\n                grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\r\n                gap: 16px;\r\n            }\r\n            .cat-tab {\r\n                padding: 10px 16px;\r\n                font-size: 0.75rem;\r\n            }\r\n        }\r\n    </style>\r\n</head>\r\n<body>\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <div class=\"container\">\r\n        <nav aria-label=\"breadcrumb\">\r\n            <ol class=\"breadcrumb\">\r\n                <li class=\"breadcrumb-item\"><a href=\"/\">Home</a></li>\r\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Bedding</li>\r\n            </ol>\r\n        </nav>\r\n    </div>\r\n\r\n    <section class=\"page-hero\">\r\n        <span class=\"eyebrow\">Luxury Bedding</span>\r\n        <h1>Designed for deep rest</h1>\r\n        <p class=\"subtitle\">Experience the pinnacle of comfort with our premium bedding collection</p>\r\n    </section>\r\n\r\n    <div class=\"category-tabs\">\r\n        <div class=\"inner\">\r\n            <button class=\"cat-tab active\" data-category=\"all\">All Bedding</button>\r\n            <button class=\"cat-tab\" data-category=\"sheets\">Bedsheets</button>\r\n            <button class=\"cat-tab\" data-category=\"duvet\">Duvets</button>\r\n            <button class=\"cat-tab\" data-category=\"pillows\">Pillows</button>\r\n            <button class=\"cat-tab\" data-category=\"towels\">Towels</button>\r\n            <button class=\"cat-tab\" data-category=\"throws\">Throw Blankets</button>\r\n            <button class=\"cat-tab\" data-category=\"robes\">Robes</button>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"container\">\r\n        <div class=\"cat-grid\">\r\n            <div class=\"cat-card active\" data-category=\"all\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-bed\"></i></div>\r\n                <div class=\"cat-name\">All Bedding</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( products ? products.length : 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"sheets\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-bed\"></i></div>\r\n                <div class=\"cat-name\">Bedsheets</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( sheetsCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"duvet\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-tshirt\"></i></div>\r\n                <div class=\"cat-name\">Duvets</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( duvetCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"pillows\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-bed\"></i></div>\r\n                <div class=\"cat-name\">Pillows</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( pillowsCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"towels\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-hand-peace\"></i></div>\r\n                <div class=\"cat-name\">Towels</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( towelsCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"throws\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-thermometer-half\"></i></div>\r\n                <div class=\"cat-name\">Throw Blankets</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( throwsCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n            <div class=\"cat-card\" data-category=\"robes\">\r\n                <div class=\"cat-icon\"><i class=\"fas fa-user\"></i></div>\r\n                <div class=\"cat-name\">Robes</div>\r\n                <div class=\"cat-count\">")
    ; __append(escapeFn( robesCount || 0 ))
    ; __append(" items</div>\r\n            </div>\r\n        </div>\r\n\r\n        <div class=\"prod-grid\" id=\"productsGrid\">\r\n            ")
    ;  if (products && products.length > 0) { 
    ; __append("\r\n                ")
    ;  products.forEach(p => { 
    ; __append("\r\n                <a href=\"/product/")
    ; __append(escapeFn( p._id ))
    ; __append("\" class=\"prod-card\" data-subcategory=\"")
    ; __append(escapeFn( p.subcategory || '' ))
    ; __append("\">\r\n                    <div class=\"prod-img\">\r\n                        ")
    ;  if (p.images && p.images[0]) { 
    ; __append("\r\n                            <img src=\"")
    ; __append(escapeFn( p.images[0].url ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( p.name ))
    ; __append("\">\r\n                        ")
    ;  } else { 
    ; __append("\r\n                            <div class=\"no-img\" style=\"display: flex; align-items: center; justify-content: center; height: 100%;\">\r\n                                <i class=\"fas fa-image fa-3x\" style=\"color:#ccc;\"></i>\r\n                            </div>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                    <div class=\"prod-info\">\r\n                        <div class=\"prod-subcat\">")
    ; __append(escapeFn( p.subcategory || p.category ))
    ; __append("</div>\r\n                        <div class=\"prod-name\">")
    ; __append(escapeFn( p.name ))
    ; __append("</div>\r\n                        <div class=\"prod-price\">₦")
    ; __append(escapeFn( Number(p.discountPrice || p.price).toLocaleString() ))
    ; __append("</div>\r\n                        <button class=\"btn-add add-to-cart-btn\" data-id=\"")
    ; __append(escapeFn( p._id ))
    ; __append("\" onclick=\"event.stopPropagation(); addToCart(event, '")
    ; __append(escapeFn( p._id ))
    ; __append("')\" ")
    ; __append(escapeFn( p.stock === 0 ? 'disabled' : '' ))
    ; __append(">\r\n                            ")
    ; __append(escapeFn( p.stock === 0 ? 'Out of Stock' : 'Add to Cart' ))
    ; __append("\r\n                        </button>\r\n                    </div>\r\n                </a>\r\n                ")
    ;  }) 
    ; __append("\r\n            ")
    ;  } else { 
    ; __append("\r\n                <div class=\"empty-state\">\r\n                    <i class=\"fas fa-bed\"></i>\r\n                    <h3>Coming Soon</h3>\r\n                    <p>Our luxury bedding collection is being curated. Check back soon!</p>\r\n                </div>\r\n            ")
    ;  } 
    ; __append("\r\n        </div>\r\n    </div>\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script>\r\n        const tabs = document.querySelectorAll('.cat-tab');\r\n        const catCards = document.querySelectorAll('.cat-card');\r\n        const products = document.querySelectorAll('.prod-card');\r\n\r\n        tabs.forEach(tab => {\r\n            tab.addEventListener('click', () => {\r\n                const category = tab.dataset.category;\r\n                \r\n                tabs.forEach(t => t.classList.remove('active'));\r\n                tab.classList.add('active');\r\n                \r\n                catCards.forEach(card => {\r\n                    if (card.dataset.category === category) {\r\n                        card.classList.add('active');\r\n                    } else {\r\n                        card.classList.remove('active');\r\n                    }\r\n                });\r\n                \r\n                products.forEach(product => {\r\n                    if (category === 'all') {\r\n                        product.style.display = 'block';\r\n                    } else {\r\n                        const productCat = product.dataset.subcategory?.toLowerCase();\r\n                        if (productCat === category.toLowerCase()) {\r\n                            product.style.display = 'block';\r\n                        } else {\r\n                            product.style.display = 'none';\r\n                        }\r\n                    }\r\n                });\r\n            });\r\n        });\r\n\r\n        catCards.forEach(card => {\r\n            card.addEventListener('click', () => {\r\n                const category = card.dataset.category;\r\n                \r\n                catCards.forEach(c => c.classList.remove('active'));\r\n                card.classList.add('active');\r\n                \r\n                tabs.forEach(tab => {\r\n                    if (tab.dataset.category === category) {\r\n                        tab.classList.add('active');\r\n                    } else {\r\n                        tab.classList.remove('active');\r\n                    }\r\n                });\r\n                \r\n                products.forEach(product => {\r\n                    if (category === 'all') {\r\n                        product.style.display = 'block';\r\n                    } else {\r\n                        const productCat = product.dataset.subcategory?.toLowerCase();\r\n                        if (productCat === category.toLowerCase()) {\r\n                            product.style.display = 'block';\r\n                        } else {\r\n                            product.style.display = 'none';\r\n                        }\r\n                    }\r\n                });\r\n            });\r\n        });\r\n\r\n        async function addToCart(event, productId) {\r\n    event.preventDefault();\r\n    event.stopPropagation();\r\n    \r\n    const button = event.target;\r\n    const originalText = button.textContent;\r\n    button.disabled = true;\r\n    button.textContent = 'Adding...';\r\n\r\n    try {\r\n        const response = await fetch('/cart/add', {\r\n            method: 'POST',\r\n            headers: { 'Content-Type': 'application/json' },\r\n            credentials: 'same-origin',\r\n            body: JSON.stringify({ productId, quantity: 1 })\r\n        });\r\n\r\n        const data = await response.json();\r\n\r\n        if (data.success) {\r\n            button.textContent = '✓ Added';\r\n            \r\n            // Update cart count badges\r\n            const count = data.cartItemCount || 0;\r\n            document.querySelectorAll('#cartCount, #mobileCartCount, .cart-count').forEach(el => {\r\n                el.textContent = count;\r\n                el.style.display = count > 0 ? 'flex' : 'none';\r\n            });\r\n            \r\n            // Show success toast\r\n            showCartToast('Item added to cart successfully!');\r\n            \r\n            setTimeout(() => {\r\n                button.textContent = originalText;\r\n                button.disabled = false;\r\n            }, 1500);\r\n        } else {\r\n            showCartToast(data.message || 'Could not add to cart', 'error');\r\n            button.textContent = originalText;\r\n            button.disabled = false;\r\n        }\r\n    } catch (err) {\r\n        console.error('Error:', err);\r\n        showCartToast('Error adding to cart', 'error');\r\n        button.textContent = originalText;\r\n        button.disabled = false;\r\n    }\r\n}\r\n\r\nfunction showCartToast(message, type = 'success') {\r\n    // Remove existing toast\r\n    const existing = document.getElementById('cartToast');\r\n    if (existing) existing.remove();\r\n    \r\n    const toast = document.createElement('div');\r\n    toast.id = 'cartToast';\r\n    toast.style.cssText = `\r\n        position: fixed;\r\n        bottom: 30px;\r\n        right: 30px;\r\n        background: ${type === 'success' ? '#2D2D2D' : '#dc3545'};\r\n        color: white;\r\n        padding: 14px 24px;\r\n        border-radius: 4px;\r\n        font-size: 0.9rem;\r\n        z-index: 9999;\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 10px;\r\n        box-shadow: 0 4px 20px rgba(0,0,0,0.2);\r\n        animation: slideIn 0.3s ease;\r\n    `;\r\n    toast.innerHTML = `\r\n        <i class=\"fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}\"></i>\r\n        ${message}\r\n    `;\r\n    \r\n    // Add animation style\r\n    if (!document.getElementById('toastStyle')) {\r\n        const style = document.createElement('style');\r\n        style.id = 'toastStyle';\r\n        style.textContent = `\r\n            @keyframes slideIn {\r\n                from { transform: translateX(100px); opacity: 0; }\r\n                to { transform: translateX(0); opacity: 1; }\r\n            }\r\n        `;\r\n        document.head.appendChild(style);\r\n    }\r\n    \r\n    document.body.appendChild(toast);\r\n    \r\n    setTimeout(() => {\r\n        toast.style.animation = 'slideIn 0.3s ease reverse';\r\n        setTimeout(() => toast.remove(), 300);\r\n    }, 3000);\r\n}\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
