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
    ; __append(escapeFn( post.excerpt ))
    ; __append("\">\r\n    <title>")
    ; __append(escapeFn( title ))
    ; __append("</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- AOS Animation -->\r\n    <link href=\"https://unpkg.com/aos@2.3.1/dist/aos.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Custom CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    \r\n    <!-- Favicon -->\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n    \r\n    <style>\r\n        /* Post Specific Styles */\r\n        .blog-post-hero {\r\n            padding: 8rem 0 4rem;\r\n            background: linear-gradient(135deg, var(--light) 0%, var(--white) 100%);\r\n            text-align: center;\r\n        }\r\n\r\n        .blog-post-hero h1 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 3rem;\r\n            font-weight: 400;\r\n            color: var(--dark);\r\n            margin-bottom: 1rem;\r\n            max-width: 800px;\r\n            margin-left: auto;\r\n            margin-right: auto;\r\n        }\r\n\r\n        .post-meta {\r\n            display: flex;\r\n            justify-content: center;\r\n            gap: 2rem;\r\n            color: var(--grey);\r\n            font-size: 0.9rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n        }\r\n\r\n        .post-category {\r\n            color: var(--primary);\r\n        }\r\n\r\n        .post-featured-image {\r\n            margin: 3rem 0;\r\n        }\r\n\r\n        .post-featured-image img {\r\n            width: 100%;\r\n            max-height: 600px;\r\n            object-fit: cover;\r\n        }\r\n\r\n        .post-content {\r\n            max-width: 800px;\r\n            margin: 0 auto;\r\n            padding: 2rem 0;\r\n        }\r\n\r\n        .post-content h2,\r\n        .post-content h3 {\r\n            font-family: 'Playfair Display', serif;\r\n            margin: 2rem 0 1rem;\r\n            color: var(--dark);\r\n        }\r\n\r\n        .post-content h2 {\r\n            font-size: 2rem;\r\n        }\r\n\r\n        .post-content h3 {\r\n            font-size: 1.5rem;\r\n        }\r\n\r\n        .post-content p {\r\n            font-size: 1.1rem;\r\n            line-height: 1.8;\r\n            color: var(--grey);\r\n            margin-bottom: 1.5rem;\r\n        }\r\n\r\n        .post-content ul {\r\n            margin-bottom: 1.5rem;\r\n            padding-left: 2rem;\r\n        }\r\n\r\n        .post-content li {\r\n            color: var(--grey);\r\n            margin-bottom: 0.5rem;\r\n        }\r\n\r\n        .post-share {\r\n            margin: 3rem 0;\r\n            padding: 2rem 0;\r\n            border-top: 1px solid var(--sand);\r\n            border-bottom: 1px solid var(--sand);\r\n            text-align: center;\r\n        }\r\n\r\n        .post-share h4 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1.2rem;\r\n            margin-bottom: 1rem;\r\n        }\r\n\r\n        .share-links {\r\n            display: flex;\r\n            justify-content: center;\r\n            gap: 1rem;\r\n        }\r\n\r\n        .share-links a {\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            width: 40px;\r\n            height: 40px;\r\n            border: 1px solid var(--sand);\r\n            color: var(--grey);\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .share-links a:hover {\r\n            background: var(--dark);\r\n            color: var(--white);\r\n            border-color: var(--dark);\r\n        }\r\n\r\n        .related-posts {\r\n            margin-top: 4rem;\r\n        }\r\n\r\n        .related-posts h3 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1.8rem;\r\n            text-align: center;\r\n            margin-bottom: 2rem;\r\n        }\r\n\r\n        @media (max-width: 768px) {\r\n            .blog-post-hero h1 {\r\n                font-size: 2.2rem;\r\n            }\r\n            \r\n            .post-meta {\r\n                flex-direction: column;\r\n                gap: 0.5rem;\r\n            }\r\n        }\r\n    </style>\r\n</head>\r\n<body class=\"quiet-luxury\">\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <!-- Post Hero -->\r\n    <section class=\"blog-post-hero\">\r\n        <div class=\"container\">\r\n            <h1 data-aos=\"fade-up\">")
    ; __append(escapeFn( post.title ))
    ; __append("</h1>\r\n            <div class=\"post-meta\" data-aos=\"fade-up\" data-aos-delay=\"100\">\r\n                <span class=\"post-category\">")
    ; __append(escapeFn( post.category ))
    ; __append("</span>\r\n                <span class=\"post-date\">")
    ; __append(escapeFn( post.date ))
    ; __append("</span>\r\n                <span class=\"post-author\">By ")
    ; __append(escapeFn( post.author || 'UZYHOMES Design Team' ))
    ; __append("</span>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Featured Image -->\r\n    <div class=\"container\">\r\n        <div class=\"post-featured-image\" data-aos=\"fade-up\">\r\n            <img src=\"")
    ; __append(escapeFn( post.image ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( post.title ))
    ; __append("\" class=\"img-fluid\">\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Post Content -->\r\n    <section class=\"post-content\">\r\n        <div class=\"container\">\r\n            <div data-aos=\"fade-up\">\r\n                ")
    ; __append( post.content )
    ; __append("\r\n            </div>\r\n\r\n            <!-- Share -->\r\n            <div class=\"post-share\" data-aos=\"fade-up\">\r\n                <h4>Share this article</h4>\r\n                <div class=\"share-links\">\r\n                    <a href=\"https://www.facebook.com/sharer/sharer.php?u=")
    ; __append(escapeFn( encodeURIComponent('https://uzyhomes.com/blog/' + post.slug) 
))
    ; __append("\" target=\"_blank\"><i class=\"fab fa-facebook-f\"></i></a>\r\n                    <a href=\"https://twitter.com/intent/tweet?url=")
    ; __append(escapeFn( encodeURIComponent('https://uzyhomes.com/blog/' + post.slug) 
))
    ; __append("&text=")
    ; __append(escapeFn( encodeURIComponent(post.title) ))
    ; __append("\" target=\"_blank\"><i class=\"fab fa-twitter\"></i></a>\r\n                    <a href=\"https://www.linkedin.com/shareArticle?mini=true&url=")
    ; __append(escapeFn( encodeURIComponent('https://uzyhomes.com/blog/' + post.slug) 
))
    ; __append("\" target=\"_blank\"><i class=\"fab fa-linkedin-in\"></i></a>\r\n                    <a href=\"https://pinterest.com/pin/create/button/?url=")
    ; __append(escapeFn( encodeURIComponent('https://uzyhomes.com/blog/' + post.slug) 
))
    ; __append("&media=")
    ; __append(escapeFn( encodeURIComponent(post.image) ))
    ; __append("&description=")
    ; __append(escapeFn( encodeURIComponent(post.title) ))
    ; __append("\" target=\"_blank\"><i class=\"fab fa-pinterest\"></i></a>\r\n                    <a href=\"mailto:?subject=")
    ; __append(escapeFn( encodeURIComponent(post.title) ))
    ; __append("&body=")
    ; __append(escapeFn( encodeURIComponent('I thought you might enjoy this: https://uzyhomes.com/blog/' + post.slug) 
))
    ; __append("\"><i class=\"fas fa-envelope\"></i></a>\r\n                </div>\r\n            </div>\r\n\r\n            <!-- Related Posts -->\r\n            ")
    ;  if (relatedPosts && relatedPosts.length > 0) { 
    ; __append("\r\n            <div class=\"related-posts\" data-aos=\"fade-up\">\r\n                <h3>You Might Also Like</h3>\r\n                <div class=\"row g-4\">\r\n                    ")
    ;  relatedPosts.forEach(post => { 
    ; __append("\r\n                    <div class=\"col-md-4\">\r\n                        <a href=\"/blog/")
    ; __append(escapeFn( post.slug ))
    ; __append("\" class=\"blog-card\">\r\n                            <div class=\"blog-card-content\">\r\n                                <h4>")
    ; __append(escapeFn( post.title ))
    ; __append("</h4>\r\n                                <span class=\"read-more\">Read More <i class=\"fas fa-arrow-right\"></i></span>\r\n                            </div>\r\n                        </a>\r\n                    </div>\r\n                    ")
    ;  }) 
    ; __append("\r\n                </div>\r\n            </div>\r\n            ")
    ;  } 
    ; __append("\r\n\r\n            <!-- Back to Blog -->\r\n            <div class=\"text-center mt-5\">\r\n                <a href=\"/blog\" class=\"btn btn-outline-custom\"><i class=\"fas fa-arrow-left me-2\"></i>Back to Blog</a>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n\r\n    <!-- Scripts -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script src=\"https://unpkg.com/aos@2.3.1/dist/aos.js\"></script>\r\n    <script src=\"/js/auth.js\"></script>\r\n    <script src=\"/js/cart.js\"></script>\r\n    \r\n    <script>\r\n        AOS.init({\r\n            duration: 800,\r\n            once: true,\r\n            offset: 100\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
