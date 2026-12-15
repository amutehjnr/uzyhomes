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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"description\" content=\"UZYHOMES Blog - Inspiration and insights for quiet luxury living, interior design, and thoughtful home curation.\">\r\n    <title>")
    ; __append(escapeFn( title ))
    ; __append("</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- AOS Animation -->\r\n    <link href=\"https://unpkg.com/aos@2.3.1/dist/aos.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Custom CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    \r\n    <!-- Favicon -->\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n    \r\n    <style>\r\n        /* ===== BLOG PAGE STYLES ===== */\r\n        :root {\r\n            --primary: #A68A6F;\r\n            --dark: #2D2D2D;\r\n            --light: #FAF9F7;\r\n            --sand: #E8E4DD;\r\n            --grey: #777777;\r\n            --white: #FFFFFF;\r\n            --transition: all 0.3s ease;\r\n        }\r\n\r\n        body {\r\n            font-family: 'Inter', sans-serif;\r\n            color: var(--dark);\r\n            background-color: var(--light);\r\n            overflow-x: hidden;\r\n        }\r\n\r\n        /* Alert Messages */\r\n        .alert {\r\n            padding: 1rem;\r\n            margin-bottom: 2rem;\r\n            border: 1px solid transparent;\r\n            text-align: center;\r\n        }\r\n        \r\n        .alert-success {\r\n            background: #d4edda;\r\n            color: #155724;\r\n            border-color: #c3e6cb;\r\n        }\r\n        \r\n        .alert-error {\r\n            background: #f8d7da;\r\n            color: #721c24;\r\n            border-color: #f5c6cb;\r\n        }\r\n\r\n        /* Blog Hero */\r\n        .blog-hero {\r\n            padding: 8rem 0 4rem;\r\n            background: linear-gradient(135deg, var(--light) 0%, var(--white) 100%);\r\n            text-align: center;\r\n        }\r\n\r\n        .blog-hero h1 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 3.5rem;\r\n            font-weight: 400;\r\n            color: var(--dark);\r\n            margin-bottom: 1rem;\r\n        }\r\n\r\n        .blog-hero p {\r\n            font-size: 1.2rem;\r\n            color: var(--grey);\r\n            max-width: 600px;\r\n            margin: 0 auto;\r\n        }\r\n\r\n        /* Category Filter */\r\n        .blog-categories {\r\n            padding: 2rem 0;\r\n            background: var(--white);\r\n            border-bottom: 1px solid var(--sand);\r\n        }\r\n\r\n        .category-filter {\r\n            display: flex;\r\n            justify-content: center;\r\n            flex-wrap: wrap;\r\n            gap: 1rem;\r\n            list-style: none;\r\n            padding: 0;\r\n            margin: 0;\r\n        }\r\n\r\n        .category-filter li a {\r\n            display: block;\r\n            padding: 0.5rem 1.5rem;\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n            font-size: 0.9rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n            transition: var(--transition);\r\n            border: 1px solid transparent;\r\n        }\r\n\r\n        .category-filter li a:hover,\r\n        .category-filter li a.active {\r\n            color: var(--primary);\r\n            border-color: var(--sand);\r\n        }\r\n\r\n        /* Featured Post */\r\n        .featured-post {\r\n            padding: 4rem 0;\r\n            background: var(--white);\r\n        }\r\n\r\n        .featured-card {\r\n            display: block;\r\n            text-decoration: none;\r\n            color: inherit;\r\n            background: var(--light);\r\n            transition: var(--transition);\r\n            border: 1px solid var(--sand);\r\n        }\r\n\r\n        .featured-card:hover {\r\n            transform: translateY(-5px);\r\n            box-shadow: 0 10px 30px rgba(0,0,0,0.05);\r\n        }\r\n\r\n        .featured-image {\r\n            height: 450px;\r\n            overflow: hidden;\r\n        }\r\n\r\n        .featured-image img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .featured-card:hover .featured-image img {\r\n            transform: scale(1.05);\r\n        }\r\n\r\n        .featured-content {\r\n            padding: 3rem;\r\n            background: var(--white);\r\n            height: 100%;\r\n            display: flex;\r\n            flex-direction: column;\r\n            justify-content: center;\r\n        }\r\n\r\n        .featured-meta {\r\n            display: flex;\r\n            gap: 2rem;\r\n            margin-bottom: 1rem;\r\n            font-size: 0.85rem;\r\n            color: var(--grey);\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n        }\r\n\r\n        .featured-category {\r\n            color: var(--primary);\r\n        }\r\n\r\n        .featured-content h2 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 2.2rem;\r\n            font-weight: 400;\r\n            color: var(--dark);\r\n            margin-bottom: 1rem;\r\n            line-height: 1.3;\r\n        }\r\n\r\n        .featured-excerpt {\r\n            font-size: 1.1rem;\r\n            color: var(--grey);\r\n            margin-bottom: 2rem;\r\n            line-height: 1.8;\r\n        }\r\n\r\n        .read-more {\r\n            color: var(--primary);\r\n            font-size: 0.9rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n            text-decoration: none;\r\n            transition: var(--transition);\r\n            display: inline-flex;\r\n            align-items: center;\r\n            gap: 0.5rem;\r\n        }\r\n\r\n        .read-more:hover {\r\n            color: var(--dark);\r\n            gap: 1rem;\r\n        }\r\n\r\n        /* Blog Grid */\r\n        .blog-grid-section {\r\n            padding: 4rem 0;\r\n            background: var(--light);\r\n        }\r\n\r\n        .blog-card {\r\n            display: block;\r\n            text-decoration: none;\r\n            color: inherit;\r\n            background: var(--white);\r\n            transition: var(--transition);\r\n            height: 100%;\r\n            border: 1px solid var(--sand);\r\n        }\r\n\r\n        .blog-card:hover {\r\n            transform: translateY(-5px);\r\n            box-shadow: 0 10px 30px rgba(0,0,0,0.05);\r\n        }\r\n\r\n        .blog-card-image {\r\n            height: 250px;\r\n            overflow: hidden;\r\n        }\r\n\r\n        .blog-card-image img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .blog-card:hover .blog-card-image img {\r\n            transform: scale(1.05);\r\n        }\r\n\r\n        .blog-card-content {\r\n            padding: 2rem;\r\n        }\r\n\r\n        .blog-card-meta {\r\n            display: flex;\r\n            justify-content: space-between;\r\n            margin-bottom: 1rem;\r\n            font-size: 0.8rem;\r\n            color: var(--grey);\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n        }\r\n\r\n        .blog-card-category {\r\n            color: var(--primary);\r\n        }\r\n\r\n        .blog-card h3 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1.3rem;\r\n            font-weight: 400;\r\n            color: var(--dark);\r\n            margin-bottom: 1rem;\r\n            line-height: 1.4;\r\n        }\r\n\r\n        .blog-card p {\r\n            font-size: 0.95rem;\r\n            color: var(--grey);\r\n            margin-bottom: 1.5rem;\r\n            line-height: 1.6;\r\n        }\r\n\r\n        /* Pagination */\r\n        .pagination-section {\r\n            padding: 3rem 0 0;\r\n        }\r\n\r\n        .pagination {\r\n            display: flex;\r\n            justify-content: center;\r\n            gap: 0.5rem;\r\n            list-style: none;\r\n            padding: 0;\r\n            margin: 0;\r\n        }\r\n\r\n        .pagination li a,\r\n        .pagination li span {\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            width: 45px;\r\n            height: 45px;\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n            border: 1px solid var(--sand);\r\n            transition: var(--transition);\r\n            font-size: 0.95rem;\r\n        }\r\n\r\n        .pagination li a:hover {\r\n            background: var(--dark);\r\n            color: var(--white);\r\n            border-color: var(--dark);\r\n        }\r\n\r\n        .pagination li.active span {\r\n            background: var(--dark);\r\n            color: var(--white);\r\n            border-color: var(--dark);\r\n        }\r\n\r\n        /* Sidebar */\r\n        .sidebar {\r\n            padding-left: 2rem;\r\n        }\r\n\r\n        .sidebar-widget {\r\n            margin-bottom: 3rem;\r\n        }\r\n\r\n        .sidebar-widget h4 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1.3rem;\r\n            margin-bottom: 1.5rem;\r\n            padding-bottom: 1rem;\r\n            border-bottom: 1px solid var(--sand);\r\n            color: var(--dark);\r\n        }\r\n\r\n        .sidebar-about p {\r\n            color: var(--grey);\r\n            line-height: 1.8;\r\n        }\r\n\r\n        .popular-posts {\r\n            margin-top: 1rem;\r\n        }\r\n\r\n        .popular-post-item {\r\n            display: flex;\r\n            gap: 1rem;\r\n            margin-bottom: 1.5rem;\r\n            padding-bottom: 1.5rem;\r\n            border-bottom: 1px solid var(--sand);\r\n        }\r\n\r\n        .popular-post-item:last-child {\r\n            border-bottom: none;\r\n            margin-bottom: 0;\r\n            padding-bottom: 0;\r\n        }\r\n\r\n        .popular-post-image {\r\n            width: 80px;\r\n            height: 80px;\r\n            flex-shrink: 0;\r\n        }\r\n\r\n        .popular-post-image img {\r\n            width: 100%;\r\n            height: 100%;\r\n            object-fit: cover;\r\n        }\r\n\r\n        .popular-post-content h4 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1rem;\r\n            margin-bottom: 0.5rem;\r\n            line-height: 1.4;\r\n        }\r\n\r\n        .popular-post-content h4 a {\r\n            color: var(--dark);\r\n            text-decoration: none;\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .popular-post-content h4 a:hover {\r\n            color: var(--primary);\r\n        }\r\n\r\n        .popular-post-date {\r\n            font-size: 0.8rem;\r\n            color: var(--grey);\r\n        }\r\n\r\n        .category-list {\r\n            list-style: none;\r\n            padding: 0;\r\n        }\r\n\r\n        .category-list li {\r\n            margin-bottom: 1rem;\r\n        }\r\n\r\n        .category-list li a {\r\n            display: flex;\r\n            justify-content: space-between;\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .category-list li a:hover {\r\n            color: var(--primary);\r\n            padding-left: 5px;\r\n        }\r\n\r\n        .category-list li a span {\r\n            color: var(--sand);\r\n        }\r\n\r\n        .tag-cloud {\r\n            display: flex;\r\n            flex-wrap: wrap;\r\n            gap: 0.5rem;\r\n        }\r\n\r\n        .tag-cloud a {\r\n            display: inline-block;\r\n            padding: 0.3rem 1rem;\r\n            background: var(--light);\r\n            color: var(--grey);\r\n            text-decoration: none;\r\n            font-size: 0.85rem;\r\n            border: 1px solid var(--sand);\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .tag-cloud a:hover {\r\n            background: var(--dark);\r\n            color: var(--white);\r\n            border-color: var(--dark);\r\n        }\r\n\r\n        /* Newsletter */\r\n        .newsletter-section {\r\n            padding: 5rem 0;\r\n            background: var(--white);\r\n            text-align: center;\r\n        }\r\n\r\n        .newsletter-wrapper {\r\n            max-width: 600px;\r\n            margin: 0 auto;\r\n            padding: 3rem;\r\n            background: var(--light);\r\n            border: 1px solid var(--sand);\r\n        }\r\n\r\n        .newsletter-wrapper h3 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 2rem;\r\n            font-weight: 400;\r\n            color: var(--dark);\r\n            margin-bottom: 1rem;\r\n        }\r\n\r\n        .newsletter-wrapper p {\r\n            color: var(--grey);\r\n            margin-bottom: 2rem;\r\n        }\r\n\r\n        .newsletter-form {\r\n            display: flex;\r\n            gap: 1rem;\r\n        }\r\n\r\n        .newsletter-form input {\r\n            flex: 1;\r\n            padding: 0.8rem 1rem;\r\n            border: 1px solid var(--sand);\r\n            background: var(--white);\r\n            font-family: 'Inter', sans-serif;\r\n            font-size: 0.95rem;\r\n        }\r\n\r\n        .newsletter-form input:focus {\r\n            outline: none;\r\n            border-color: var(--primary);\r\n        }\r\n\r\n        .newsletter-form button {\r\n            padding: 0.8rem 2rem;\r\n            background: var(--dark);\r\n            color: var(--white);\r\n            border: 1px solid var(--dark);\r\n            font-size: 0.9rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 1px;\r\n            cursor: pointer;\r\n            transition: var(--transition);\r\n        }\r\n\r\n        .newsletter-form button:hover {\r\n            background: transparent;\r\n            color: var(--dark);\r\n        }\r\n\r\n        /* No Results */\r\n        .no-results {\r\n            text-align: center;\r\n            padding: 4rem;\r\n            background: var(--white);\r\n            border: 1px solid var(--sand);\r\n        }\r\n\r\n        .no-results h3 {\r\n            font-family: 'Playfair Display', serif;\r\n            font-size: 1.8rem;\r\n            margin-bottom: 1rem;\r\n            color: var(--dark);\r\n        }\r\n\r\n        .no-results p {\r\n            color: var(--grey);\r\n        }\r\n\r\n        /* Responsive Design */\r\n        @media (max-width: 992px) {\r\n            .blog-hero h1 {\r\n                font-size: 3rem;\r\n            }\r\n            \r\n            .featured-image {\r\n                height: 350px;\r\n            }\r\n            \r\n            .featured-content {\r\n                padding: 2.5rem;\r\n            }\r\n            \r\n            .featured-content h2 {\r\n                font-size: 2rem;\r\n            }\r\n            \r\n            .sidebar {\r\n                padding-left: 0;\r\n                margin-top: 4rem;\r\n            }\r\n        }\r\n\r\n        @media (max-width: 768px) {\r\n            .blog-hero {\r\n                padding: 6rem 0 3rem;\r\n            }\r\n            \r\n            .blog-hero h1 {\r\n                font-size: 2.5rem;\r\n            }\r\n            \r\n            .blog-hero p {\r\n                font-size: 1.1rem;\r\n            }\r\n            \r\n            .featured-image {\r\n                height: 300px;\r\n            }\r\n            \r\n            .featured-content {\r\n                padding: 2rem;\r\n            }\r\n            \r\n            .featured-content h2 {\r\n                font-size: 1.8rem;\r\n            }\r\n            \r\n            .featured-meta {\r\n                gap: 1rem;\r\n                flex-wrap: wrap;\r\n            }\r\n            \r\n            .blog-card-image {\r\n                height: 220px;\r\n            }\r\n            \r\n            .newsletter-form {\r\n                flex-direction: column;\r\n            }\r\n            \r\n            .category-filter {\r\n                gap: 0.5rem;\r\n            }\r\n            \r\n            .category-filter li a {\r\n                padding: 0.4rem 1rem;\r\n                font-size: 0.8rem;\r\n            }\r\n        }\r\n\r\n        @media (max-width: 576px) {\r\n            .blog-hero h1 {\r\n                font-size: 2rem;\r\n            }\r\n            \r\n            .blog-hero p {\r\n                font-size: 1rem;\r\n            }\r\n            \r\n            .featured-image {\r\n                height: 250px;\r\n            }\r\n            \r\n            .featured-content {\r\n                padding: 1.5rem;\r\n            }\r\n            \r\n            .featured-content h2 {\r\n                font-size: 1.5rem;\r\n            }\r\n            \r\n            .blog-card-image {\r\n                height: 200px;\r\n            }\r\n            \r\n            .blog-card-content {\r\n                padding: 1.5rem;\r\n            }\r\n            \r\n            .popular-post-item {\r\n                flex-direction: column;\r\n                gap: 0.5rem;\r\n            }\r\n            \r\n            .popular-post-image {\r\n                width: 100%;\r\n                height: 150px;\r\n            }\r\n            \r\n            .newsletter-wrapper {\r\n                padding: 2rem;\r\n            }\r\n            \r\n            .newsletter-wrapper h3 {\r\n                font-size: 1.5rem;\r\n            }\r\n            \r\n            .pagination li a,\r\n            .pagination li span {\r\n                width: 35px;\r\n                height: 35px;\r\n                font-size: 0.85rem;\r\n            }\r\n        }\r\n    </style>\r\n</head>\r\n<body class=\"quiet-luxury\">\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <!-- Flash Messages -->\r\n    ")
    ;  if (messages && messages.error) { 
    ; __append("\r\n        <div class=\"container mt-4\">\r\n            <div class=\"alert alert-error\">")
    ; __append(escapeFn( messages.error ))
    ; __append("</div>\r\n        </div>\r\n    ")
    ;  } 
    ; __append("\r\n    ")
    ;  if (messages && messages.success) { 
    ; __append("\r\n        <div class=\"container mt-4\">\r\n            <div class=\"alert alert-success\">")
    ; __append(escapeFn( messages.success ))
    ; __append("</div>\r\n        </div>\r\n    ")
    ;  } 
    ; __append("\r\n\r\n    <!-- Blog Hero -->\r\n    <section class=\"blog-hero\">\r\n        <div class=\"container\">\r\n            <h1 data-aos=\"fade-up\">Stories & Inspiration</h1>\r\n            <p data-aos=\"fade-up\" data-aos-delay=\"100\">Thoughts on quiet luxury, intentional living, and creating spaces that nurture the soul.</p>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Categories -->\r\n    <section class=\"blog-categories\">\r\n        <div class=\"container\">\r\n            <ul class=\"category-filter\" data-aos=\"fade-up\">\r\n                <li><a href=\"/blog?category=all\" class=\"")
    ; __append(escapeFn( !filters || filters.category === 'all' ? 'active' : '' ))
    ; __append("\">All</a></li>\r\n                <li><a href=\"/blog?category=interior-design\" class=\"")
    ; __append(escapeFn( filters && filters.category === 'interior-design' ? 'active' : '' ))
    ; __append("\">Interior Design</a></li>\r\n                <li><a href=\"/blog?category=quiet-luxury\" class=\"")
    ; __append(escapeFn( filters && filters.category === 'quiet-luxury' ? 'active' : '' ))
    ; __append("\">Quiet Luxury</a></li>\r\n                <li><a href=\"/blog?category=home-styling\" class=\"")
    ; __append(escapeFn( filters && filters.category === 'home-styling' ? 'active' : '' ))
    ; __append("\">Home Styling</a></li>\r\n                <li><a href=\"/blog?category=behind-the-scenes\" class=\"")
    ; __append(escapeFn( filters && filters.category === 'behind-the-scenes' ? 'active' : '' ))
    ; __append("\">Behind the Scenes</a></li>\r\n                <li><a href=\"/blog?category=client-stories\" class=\"")
    ; __append(escapeFn( filters && filters.category === 'client-stories' ? 'active' : '' ))
    ; __append("\">Client Stories</a></li>\r\n            </ul>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Featured Post -->\r\n    ")
    ;  if (featuredPost) { 
    ; __append("\r\n    <section class=\"featured-post\">\r\n        <div class=\"container\">\r\n            <div class=\"row g-0\">\r\n                <div class=\"col-lg-6\" data-aos=\"fade-right\">\r\n                    <div class=\"featured-image\">\r\n                        <img src=\"")
    ; __append(escapeFn( featuredPost.image ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( featuredPost.title ))
    ; __append("\">\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-lg-6\" data-aos=\"fade-left\">\r\n                    <div class=\"featured-content\">\r\n                        <div class=\"featured-meta\">\r\n                            <span class=\"featured-category\">")
    ; __append(escapeFn( featuredPost.category ))
    ; __append("</span>\r\n                            <span class=\"featured-date\">")
    ; __append(escapeFn( featuredPost.date ))
    ; __append("</span>\r\n                        </div>\r\n                        <h2>")
    ; __append(escapeFn( featuredPost.title ))
    ; __append("</h2>\r\n                        <p class=\"featured-excerpt\">")
    ; __append(escapeFn( featuredPost.excerpt ))
    ; __append("</p>\r\n                        <a href=\"/blog/")
    ; __append(escapeFn( featuredPost.slug ))
    ; __append("\" class=\"read-more\">Read Article <i class=\"fas fa-arrow-right\"></i></a>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n    ")
    ;  } 
    ; __append("\r\n\r\n    <!-- Blog Grid with Sidebar -->\r\n    <section class=\"blog-grid-section\">\r\n        <div class=\"container\">\r\n            <div class=\"row\">\r\n                <!-- Main Content -->\r\n                <div class=\"col-lg-8\">\r\n                    ")
    ;  if (posts && posts.length > 0) { 
    ; __append("\r\n                    <div class=\"row g-4\">\r\n                        ")
    ;  posts.forEach((post, index) => { 
    ; __append("\r\n                        <div class=\"col-md-6\" data-aos=\"fade-up\" data-aos-delay=\"")
    ; __append(escapeFn( index * 50 ))
    ; __append("\">\r\n                            <a href=\"/blog/")
    ; __append(escapeFn( post.slug ))
    ; __append("\" class=\"blog-card\">\r\n                                <div class=\"blog-card-image\">\r\n                                    <img src=\"")
    ; __append(escapeFn( post.image ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( post.title ))
    ; __append("\">\r\n                                </div>\r\n                                <div class=\"blog-card-content\">\r\n                                    <div class=\"blog-card-meta\">\r\n                                        <span class=\"blog-card-category\">")
    ; __append(escapeFn( post.category ))
    ; __append("</span>\r\n                                        <span class=\"blog-card-date\">")
    ; __append(escapeFn( post.date ))
    ; __append("</span>\r\n                                    </div>\r\n                                    <h3>")
    ; __append(escapeFn( post.title ))
    ; __append("</h3>\r\n                                    <p>")
    ; __append(escapeFn( post.excerpt.length > 100 ? post.excerpt.substring(0, 100) + '...' : post.excerpt ))
    ; __append("</p>\r\n                                    <span class=\"read-more\">Read More <i class=\"fas fa-arrow-right\"></i></span>\r\n                                </div>\r\n                            </a>\r\n                        </div>\r\n                        ")
    ;  }) 
    ; __append("\r\n                    </div>\r\n\r\n                    <!-- Pagination -->\r\n                    ")
    ;  if (pagination && pagination.totalPages > 1) { 
    ; __append("\r\n                    <div class=\"pagination-section\" data-aos=\"fade-up\">\r\n                        <ul class=\"pagination\">\r\n                            ")
    ;  if (pagination.hasPrev) { 
    ; __append("\r\n                            <li><a href=\"/blog?page=")
    ; __append(escapeFn( pagination.prevPage ))
    ; __append(escapeFn( filters && filters.category !== 'all' ? '&category=' + filters.category : '' ))
    ; __append("\"><i class=\"fas fa-chevron-left\"></i></a></li>\r\n                            ")
    ;  } 
    ; __append("\r\n                            \r\n                            ")
    ;  for(let i = 1; i <= pagination.totalPages; i++) { 
    ; __append("\r\n                                ")
    ;  if (i === pagination.page) { 
    ; __append("\r\n                                    <li class=\"active\"><span>")
    ; __append(escapeFn( i ))
    ; __append("</span></li>\r\n                                ")
    ;  } else { 
    ; __append("\r\n                                    <li><a href=\"/blog?page=")
    ; __append(escapeFn( i ))
    ; __append(escapeFn( filters && filters.category !== 'all' ? '&category=' + filters.category : '' ))
    ; __append("\">")
    ; __append(escapeFn( i ))
    ; __append("</a></li>\r\n                                ")
    ;  } 
    ; __append("\r\n                            ")
    ;  } 
    ; __append("\r\n                            \r\n                            ")
    ;  if (pagination.hasNext) { 
    ; __append("\r\n                            <li><a href=\"/blog?page=")
    ; __append(escapeFn( pagination.nextPage ))
    ; __append(escapeFn( filters && filters.category !== 'all' ? '&category=' + filters.category : '' ))
    ; __append("\"><i class=\"fas fa-chevron-right\"></i></a></li>\r\n                            ")
    ;  } 
    ; __append("\r\n                        </ul>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                    \r\n                    ")
    ;  } else { 
    ; __append("\r\n                    <!-- No Posts Found -->\r\n                    <div class=\"no-results\">\r\n                        <h3>No posts found</h3>\r\n                        <p>Try adjusting your category filter or check back later for new content.</p>\r\n                        <a href=\"/blog\" class=\"btn btn-outline-dark mt-3\">View All Posts</a>\r\n                    </div>\r\n                    ")
    ;  } 
    ; __append("\r\n                </div>\r\n\r\n                <!-- Sidebar -->\r\n                <div class=\"col-lg-4\">\r\n                    <div class=\"sidebar\" data-aos=\"fade-left\">\r\n                        <!-- About -->\r\n                        <div class=\"sidebar-widget\">\r\n                            <h4>About the Blog</h4>\r\n                            <div class=\"sidebar-about\">\r\n                                <img src=\"/images/studio.jpg\" alt=\"UZYHOMES Studio\" class=\"img-fluid mb-3\">\r\n                                <p>Welcome to our journal, where we share insights on quiet luxury, design philosophy, and stories from our projects. Join us on this journey of creating more intentional spaces.</p>\r\n                            </div>\r\n                        </div>\r\n\r\n                        <!-- Popular Posts -->\r\n                        ")
    ;  if (popularPosts && popularPosts.length > 0) { 
    ; __append("\r\n                        <div class=\"sidebar-widget\">\r\n                            <h4>Popular Posts</h4>\r\n                            <div class=\"popular-posts\">\r\n                                ")
    ;  popularPosts.forEach(post => { 
    ; __append("\r\n                                <div class=\"popular-post-item\">\r\n                                    <div class=\"popular-post-image\">\r\n                                        <img src=\"")
    ; __append(escapeFn( post.image ))
    ; __append("\" alt=\"")
    ; __append(escapeFn( post.title ))
    ; __append("\">\r\n                                    </div>\r\n                                    <div class=\"popular-post-content\">\r\n                                        <h4><a href=\"/blog/")
    ; __append(escapeFn( post.slug ))
    ; __append("\">")
    ; __append(escapeFn( post.title ))
    ; __append("</a></h4>\r\n                                        <span class=\"popular-post-date\">")
    ; __append(escapeFn( post.date ))
    ; __append("</span>\r\n                                    </div>\r\n                                </div>\r\n                                ")
    ;  }) 
    ; __append("\r\n                            </div>\r\n                        </div>\r\n                        ")
    ;  } 
    ; __append("\r\n\r\n                        <!-- Categories -->\r\n                        <div class=\"sidebar-widget\">\r\n                            <h4>Categories</h4>\r\n                            <ul class=\"category-list\">\r\n                                ")
    ;  if (categories && categories.length > 0) { 
    ; __append("\r\n                                    ")
    ;  categories.forEach(cat => { 
    ; __append("\r\n                                    <li><a href=\"/blog?category=")
    ; __append(escapeFn( cat.slug ))
    ; __append("\">")
    ; __append(escapeFn( cat.name ))
    ; __append(" <span>(")
    ; __append(escapeFn( cat.count ))
    ; __append(")</span></a></li>\r\n                                    ")
    ;  }) 
    ; __append("\r\n                                ")
    ;  } else { 
    ; __append("\r\n                                    <li class=\"text-muted\">No categories yet</li>\r\n                                ")
    ;  } 
    ; __append("\r\n                            </ul>\r\n                        </div>\r\n\r\n                        <!-- Tags -->\r\n                        <div class=\"sidebar-widget\">\r\n                            <h4>Tags</h4>\r\n                            <div class=\"tag-cloud\">\r\n                                ")
    ;  if (tags && tags.length > 0) { 
    ; __append("\r\n                                    ")
    ;  tags.forEach(tag => { 
    ; __append("\r\n                                    <a href=\"/blog/tag/")
    ; __append(escapeFn( tag.replace(/ /g, '-') ))
    ; __append("\">")
    ; __append(escapeFn( tag ))
    ; __append("</a>\r\n                                    ")
    ;  }) 
    ; __append("\r\n                                ")
    ;  } else { 
    ; __append("\r\n                                    <p class=\"text-muted\">No tags yet</p>\r\n                                ")
    ;  } 
    ; __append("\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Newsletter -->\r\n    <section class=\"newsletter-section\">\r\n        <div class=\"container\">\r\n            <div class=\"newsletter-wrapper\" data-aos=\"fade-up\">\r\n                <h3>Subscribe to Our Journal</h3>\r\n                <p>Get inspiration and insights delivered to your inbox.</p>\r\n                <form class=\"newsletter-form\" action=\"/blog/newsletter/subscribe\" method=\"POST\">\r\n                    <input type=\"email\" name=\"email\" placeholder=\"Your email address\" required>\r\n                    <button type=\"submit\">Subscribe</button>\r\n                </form>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n\r\n    <!-- Scripts -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script src=\"https://unpkg.com/aos@2.3.1/dist/aos.js\"></script>\r\n    <script src=\"/js/auth.js\"></script>\r\n    <script src=\"/js/cart.js\"></script>\r\n    \r\n    <script>\r\n        AOS.init({\r\n            duration: 800,\r\n            once: true,\r\n            offset: 100\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
