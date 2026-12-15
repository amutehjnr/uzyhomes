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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"description\" content=\"UZYHOMES - Quiet luxury bedding, interiors, and décor designed with intention. Crafted for discerning eyes, calm souls, and homes that deserve more.\">\r\n    <meta name=\"keywords\" content=\"luxury bedding, interior design, quiet luxury, premium décor, Abuja, Nigeria\">\r\n    \r\n    <title>UZYHOMES — Quiet Luxury Living</title>\r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Google Fonts -->\r\n    <link href=\"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome 6 -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css\">\r\n    \r\n    <!-- Custom CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/style.css\">\r\n    \r\n    <!-- Favicon -->\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/images/favicon.svg\">\r\n</head>\r\n<body class=\"quiet-luxury\">\r\n  <!-- FIXED: Pass user variable to header -->\r\n  ")
    ; __append( include('partials/header') )
    ; __append("\r\n\r\n    <!-- Hero Section -->\r\n    <section class=\"hero-section\">\r\n        <div class=\"hero-image\">\r\n            <img src=\"/videos/hero-bg.jpg\" alt=\"Hero Background\" class=\"img-fluid\">\r\n        </div>\r\n        \r\n        <div class=\"hero-content\">\r\n            <div class=\"container\">\r\n                <div class=\"row justify-content-center\">\r\n                    <div class=\"col-lg-8 text-center\">\r\n                        <h1 class=\"hero-title\">\r\n                            Crafted for discerning eyes, calm souls, and homes that deserve more.\r\n                        </h1>\r\n                        <p class=\"hero-subtitle\">\r\n                            Quiet luxury bedding, interiors, and décor designed with intention.\r\n                        </p>\r\n                        <div class=\"hero-buttons mt-5\">\r\n                            <a href=\"/bedding\" class=\"btn btn-outline-light btn-lg me-3\">Shop Bedding</a>\r\n                            <a href=\"/interiors\" class=\"btn btn-outline-light btn-lg\">Explore Interiors</a>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        \r\n        <div class=\"scroll-indicator\">\r\n            <div class=\"mouse\">\r\n                <div class=\"wheel\"></div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Brand Essence -->\r\n    <section class=\"section-py\">\r\n        <div class=\"container\">\r\n            <div class=\"row align-items-center\">\r\n                <div class=\"col-lg-6\">\r\n                    <h2 class=\"section-title mb-4\">UZYHOMES is a creative house rooted in quiet luxury and intentional living.</h2>\r\n                    <p class=\"lead\">\r\n                        We design serene interiors, refined bedding, and décor that feels personal, calm, and timeless. \r\n                        Every creation carries our signature feeling: warmth, calm, clarity, and quiet excellence.\r\n                    </p>\r\n                </div>\r\n                <div class=\"col-lg-6\">\r\n                    <div class=\"essence-image\">\r\n                        <img src=\"/images/essence.jpg\" alt=\"UZYHOMES Brand Essence\" class=\"img-fluid\">\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Featured Collection -->\r\n    <section class=\"section-py bg-light\">\r\n        <div class=\"container\">\r\n            <div class=\"row mb-5\">\r\n                <div class=\"col-lg-8 mx-auto text-center\">\r\n                    <span class=\"section-label\">New Collection</span>\r\n                    <h2 class=\"section-title\">THE BEDDING ESSENTIALS</h2>\r\n                    <p class=\"collection-subtitle\">\r\n                        Inspired by stillness. Designed for deep rest. Crafted with quiet sophistication.\r\n                    </p>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"row g-4\">\r\n                <!-- Product 1 -->\r\n                <div class=\"col-md-4\">\r\n                    <div class=\"product-card\">\r\n                        <div class=\"product-image\">\r\n                            <img src=\"/images/nature-1.jpg\" alt=\"Nature Collection Bedding\" class=\"img-fluid\">\r\n                            <div class=\"product-overlay\">\r\n                                <a href=\"/bedding\" class=\"btn btn-outline-light\">View Details</a>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"product-info\">\r\n                            <h3>Bedsheet Collection</h3>\r\n                            <p class=\"product-price\"></p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Product 2 -->\r\n                <div class=\"col-md-4\">\r\n                    <div class=\"product-card\">\r\n                        <div class=\"product-image\">\r\n                            <img src=\"/images/nature-2.jpg\" alt=\"Nature Collection Duvet\" class=\"img-fluid\">\r\n                            <div class=\"product-overlay\">\r\n                                <a href=\"/bedding\" class=\"btn btn-outline-light\">View Details</a>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"product-info\">\r\n                            <h3>Duvet Collection</h3>\r\n                            <p class=\"product-price\"></p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Product 3 -->\r\n                <div class=\"col-md-4\">\r\n                    <div class=\"product-card\">\r\n                        <div class=\"product-image\">\r\n                            <img src=\"/images/nature-3.jpg\" alt=\"Nature Collection Pillows\" class=\"img-fluid\">\r\n                            <div class=\"product-overlay\">\r\n                                <a href=\"/bedding\" class=\"btn btn-outline-light\">View Details</a>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"product-info\">\r\n                            <h3>Fiber Pillow</h3>\r\n                            <p class=\"product-price\"></p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"text-center mt-5\">\r\n                <a href=\"/bedding\" class=\"btn btn-outline-dark\">Shop Collection</a>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- What We Offer -->\r\n    <section class=\"section-py\">\r\n        <div class=\"container\">\r\n            <div class=\"row mb-5\">\r\n                <div class=\"col-lg-8 mx-auto text-center\">\r\n                    <h2 class=\"section-title\">What We Offer</h2>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"row g-4\">                \r\n                \r\n                <div class=\"col-md-4\">\r\n                    <div class=\"service-card text-center\">\r\n                        <div class=\"service-icon mb-4\">\r\n                            <i class=\"fas fa-home\"></i>\r\n                        </div>\r\n                        <h3>Interior Design</h3>\r\n                        <p>\r\n                            Serene spaces shaped by harmony, balance, and intentional detail. \r\n                            We transform rooms into peaceful sanctuaries.\r\n                        </p>\r\n                        <a href=\"/interiors\" class=\"service-link\">Our Process →</a>\r\n                    </div>\r\n                </div>\r\n                \r\n                <div class=\"col-md-4\">\r\n                    <div class=\"service-card text-center\">\r\n                        <div class=\"service-icon mb-4\">\r\n                            <i class=\"fas fa-couch\"></i>\r\n                        </div>\r\n                        <h3>Décor Collections</h3>\r\n                        <p>\r\n                            Thoughtfully selected pieces that elevate your home subtly. \r\n                            Each item is chosen for its beauty, quality, and quiet presence.\r\n                        </p>\r\n                        <a href=\"/decor\" class=\"service-link\">View Décor →</a>\r\n                    </div>\r\n                </div>\r\n\r\n                <div class=\"col-md-4\">\r\n                    <div class=\"service-card text-center\">\r\n                        <div class=\"service-icon mb-4\">\r\n                            <i class=\"fas fa-feather-alt\"></i>\r\n                        </div>\r\n                        <h3>Luxury Bedding</h3>\r\n                        <p>\r\n                            Soft, premium bedding curated for calm, comfort, and refined living. \r\n                            Each piece is designed with intention and crafted for deep rest.\r\n                        </p>\r\n                        <a href=\"/bedding\" class=\"service-link\">Explore Bedding →</a>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Interiors Feature -->\r\n    <section class=\"section-py bg-light\">\r\n        <div class=\"container\">\r\n            <div class=\"row align-items-center\">\r\n                <div class=\"col-lg-6\">\r\n                    <div class=\"before-after-slider\">\r\n                        <div class=\"slider-container\">\r\n                            <div class=\"before-image\">\r\n                                <img src=\"/images/before.jpg\" alt=\"Before interior\">\r\n                            </div>\r\n                            <div class=\"after-image\">\r\n                                <img src=\"/images/after.jpg\" alt=\"After interior\">\r\n                            </div>\r\n                            <div class=\"slider-handle\"></div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <div class=\"col-lg-6 ps-lg-5\">\r\n                    <h2 class=\"section-title mb-4\">\r\n                        Transforming spaces with calm, beauty, and intention.\r\n                    </h2>\r\n                    <p class=\"lead mb-4\">\r\n                        Eliminating the superfluous to proiritize peace.\r\n                        At Uzy Homes, we specialize in high-end minimalisim that proritizes warmth and comfort. \r\n                        We design enviroments that don't just house life; but instead they enhance it. \r\n                    </p>\r\n                    <div class=\"mt-4\">\r\n                        <a href=\"/portfolio\" class=\"btn btn-outline-dark me-3\">View Portfolio</a>\r\n                        <a href=\"/contact\" class=\"btn btn-dark\">Book Consultation</a>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Portfolio Preview -->\r\n    <section class=\"section-py\">\r\n        <div class=\"container\">\r\n            <div class=\"row mb-5\">\r\n                <div class=\"col-lg-8 mx-auto text-center\">\r\n                    <h2 class=\"section-title\">Portfolio Preview</h2>\r\n                    <p class=\"lead\">A gallery of our creative story and completed projects.</p>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"row g-3\">\r\n                <div class=\"col-md-6 col-lg-3\">\r\n                    <a href=\"/portfolio\" class=\"portfolio-item\">\r\n                        <img src=\"/images/1.jpg\" alt=\"Bedding Campaign\" class=\"img-fluid\">\r\n                        <div class=\"portfolio-overlay\">\r\n                            <span>Bedding Campaign</span>\r\n                        </div>\r\n                    </a>\r\n                </div>\r\n                \r\n                <div class=\"col-md-6 col-lg-3\">\r\n                    <a href=\"/portfolio\" class=\"portfolio-item\">\r\n                        <img src=\"/images/2.jpg\" alt=\"Living Room Design\" class=\"img-fluid\">\r\n                        <div class=\"portfolio-overlay\">\r\n                            <span>Living Room</span>\r\n                        </div>\r\n                    </a>\r\n                </div>\r\n                \r\n                <div class=\"col-md-6 col-lg-3\">\r\n                    <a href=\"/portfolio\" class=\"portfolio-item\">\r\n                        <img src=\"/images/3.jpg\" alt=\"Bedroom Styling\" class=\"img-fluid\">\r\n                        <div class=\"portfolio-overlay\">\r\n                            <span>Bedroom Styling</span>\r\n                        </div>\r\n                    </a>\r\n                </div>\r\n                \r\n                <div class=\"col-md-6 col-lg-3\">\r\n                    <a href=\"/portfolio\" class=\"portfolio-item\">\r\n                        <img src=\"/images/4.jpg\" alt=\"Décor Details\" class=\"img-fluid\">\r\n                        <div class=\"portfolio-overlay\">\r\n                            <span>Décor Details</span>\r\n                        </div>\r\n                    </a>\r\n                </div>\r\n            </div>\r\n            \r\n            <div class=\"text-center mt-5\">\r\n                <a href=\"/portfolio\" class=\"btn btn-outline-dark\">View Full Portfolio</a>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Press Section -->\r\n    <section class=\"section-py bg-light\">\r\n        <div class=\"container\">\r\n            <div class=\"row\">\r\n                <div class=\"col-lg-8 mx-auto text-center\">\r\n                    <span class=\"section-label\">As featured in</span>\r\n                    <h2 class=\"section-title mb-4\">Affluence Magazine</h2>\r\n                    <blockquote class=\"testimonial\">\r\n                        \"UZYHOMES brings a new standard of comfort and quiet luxury to Nigerian interiors. \r\n                        Their attention to detail and commitment to intentional design is truly remarkable.\"\r\n                    </blockquote>\r\n                    <p class=\"testimonial-author\">— Affluence Magazine, October 2025</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Final CTA -->\r\n    <section class=\"section-py cta-section\">\r\n        <div class=\"container\">\r\n            <div class=\"row\">\r\n                <div class=\"col-lg-8 mx-auto text-center\">\r\n                    <h2 class=\"section-title mb-4\">Design a space that feels like a deep breath.</h2>\r\n                    <p class=\"lead mb-5\">\r\n                        Your home should be your sanctuary. Let us help you create a space that \r\n                        reflects your essence and nurtures your wellbeing.\r\n                    </p>\r\n                    <div class=\"cta-buttons\">\r\n                        <a href=\"/bedding\" class=\"btn btn-dark btn-lg me-3\">Shop Bedding</a>\r\n                        <a href=\"/contact\" class=\"btn btn-outline-dark btn-lg\">Work With Us</a>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n\r\n    ")
    ; __append( include('partials/footer') )
    ; __append("\r\n    <!-- Custom JS -->\r\n     <script src=\"/js/auth.js\"></script>\r\n     <script src=\"/js/cart.js\"></script>\r\n    <script src=\"/js/main.js\"></script>\r\n\r\n    <!-- Bootstrap JS -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n</body>\r\n</html>")
  return __output;

};
